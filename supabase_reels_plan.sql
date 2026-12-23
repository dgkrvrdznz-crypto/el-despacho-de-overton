-- Gestor de planificación de Reels (/gestor-reels/). YA APLICADO en Supabase el 23-12-2026
-- (migraciones reels_plan_gestor y reels_plan_autor). Se guarda aquí como referencia.
-- Reglas de uso para Claude: reels/GESTOR.md.
create table if not exists public.reels_plan (
  id bigint generated always as identity primary key,
  idea text not null check (char_length(idea) between 1 and 4000),
  titulo text check (char_length(titulo) <= 300),
  descripcion text check (char_length(descripcion) <= 4000),
  indicaciones text check (char_length(indicaciones) <= 4000),
  prioridad text not null default 'normal' check (prioridad in ('normal','alta','urgente')),
  estado text not null default 'idea' check (estado in ('idea','investigado','en_produccion','terminado','publicado')),
  posicion integer not null default 0,
  tipo text check (char_length(tipo) <= 120),
  fecha_prevista date,
  caso_id text check (char_length(caso_id) <= 200),
  enlace text check (char_length(enlace) <= 500),
  notas_claude text check (char_length(notas_claude) <= 8000),
  origen text not null default 'bitan' check (origen in ('bitan','claude','cola-anterior')),
  eliminado_en timestamptz,
  publicado_en timestamptz,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  actualizado_por text not null default 'bitan' check (actualizado_por in ('bitan','claude')),
  orden_tocado_en timestamptz
);
create index if not exists reels_plan_cola_idx on public.reels_plan (posicion) where eliminado_en is null;

create table if not exists public.reels_estrategia (
  id bigint generated always as identity primary key,
  creada_en timestamptz not null default now(),
  resumen text not null check (char_length(resumen) <= 6000),
  orden bigint[] not null,
  motivos jsonb not null default '{}'::jsonb,
  aplicada_en timestamptz,
  descartada_en timestamptz
);

create or replace function public.reels_plan_tocar() returns trigger
language plpgsql set search_path = public as $$
begin
  new.actualizado_en := now();
  new.actualizado_por := case when auth.uid() is not null then 'bitan' else 'claude' end;
  if tg_op = 'UPDATE' and new.posicion is distinct from old.posicion and auth.uid() is not null then
    new.orden_tocado_en := now();
  end if;
  if new.estado = 'publicado' and (tg_op = 'INSERT' or old.estado is distinct from 'publicado') and new.publicado_en is null then
    new.publicado_en := now();
  end if;
  return new;
end $$;
drop trigger if exists reels_plan_tocar on public.reels_plan;
create trigger reels_plan_tocar before insert or update on public.reels_plan
  for each row execute function public.reels_plan_tocar();

create or replace function public.reels_reordenar(p_ids bigint[]) returns void
language plpgsql security invoker set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Solo administradores'; end if;
  update public.reels_plan p set posicion = x.ord
    from unnest(p_ids) with ordinality as x(id, ord)
   where p.id = x.id and p.posicion is distinct from x.ord::int;
end $$;

alter table public.reels_plan enable row level security;
alter table public.reels_estrategia enable row level security;
revoke all on public.reels_plan, public.reels_estrategia from anon;
grant select, insert, update, delete on public.reels_plan, public.reels_estrategia to authenticated;
revoke all on function public.reels_reordenar(bigint[]) from public, anon;
grant execute on function public.reels_reordenar(bigint[]) to authenticated;
create policy reels_plan_admin on public.reels_plan for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy reels_estrategia_admin on public.reels_estrategia for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
