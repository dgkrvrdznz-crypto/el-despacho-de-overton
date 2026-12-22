-- ════════════════════════════════════════════════════════════════
-- Secciones «IA y Trabajo» y «Entrevistas» (22-12-2026)
-- Solo AÑADE: cuatro tablas nuevas, sus permisos y términos del glosario.
-- No toca ni borra nada de lo que ya existe (salvo una frase desfasada
-- del término 147 del glosario, al final, que se corrige).
-- Se ejecuta una vez en Supabase › SQL Editor. Se puede repetir sin daño.
--
-- Vuelta atrás (borra solo lo nuevo):
--   drop table if exists entrevistas, profesor_lecturas, profesores, ia_reflexiones cascade;
--   delete from glossary where category = 'IA y Trabajo';
-- ════════════════════════════════════════════════════════════════

-- ── Profesores y expertos (ficha pública solo si visible = true) ──
create table if not exists profesores (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  nombre        text not null,
  cargo         text,                    -- «Catedrático de Derecho Internacional Público»
  universidad   text,                    -- «Universidad Complutense de Madrid»
  area          text,                    -- «Derecho de la UE», «Derecho del trabajo»…
  bio           text,                    -- dos o tres líneas
  foto          text,                    -- URL pública (Storage › media)
  foto_credito  text,                    -- «Foto cedida por …»
  web           text,                    -- página oficial en la universidad
  visible       boolean not null default false,  -- NO se publica hasta que acepte
  orden         int not null default 0
);

-- ── Artículos del profesor que Bitan ha leído ──
create table if not exists profesor_lecturas (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  profesor_id  bigint not null references profesores(id) on delete cascade,
  titulo       text not null,
  publicacion  text,                     -- revista, libro, editorial
  anio         int,
  url          text,
  nota         text,                     -- por qué merece la pena (dos líneas)
  visible      boolean not null default true
);
create index if not exists profesor_lecturas_prof on profesor_lecturas(profesor_id);

-- ── Entrevistas (pregunta-respuesta) ──
create table if not exists entrevistas (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz,
  profesor_id   bigint references profesores(id) on delete set null,
  titulo        text not null,           -- titular de la entrevista
  entradilla    text,                    -- presentación de Bitan
  formato       text not null default 'escrita' check (formato in ('escrita','videollamada','presencial')),
  fecha         date,                    -- fecha de la conversación
  foto          text,                    -- foto de cabecera (si no, la del profesor)
  foto_credito  text,
  preguntas     jsonb not null default '[]'::jsonb,  -- [{"p":"…","r":"…"}, …]
  status        text not null default 'draft' check (status in ('draft','published')),
  publish_at    timestamptz,
  destacada     boolean not null default false
);
create index if not exists entrevistas_prof on entrevistas(profesor_id);

-- ── Reflexiones personales (vídeos de la sección IA y Trabajo) ──
create table if not exists ia_reflexiones (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  titulo       text not null,
  descripcion  text,
  video_url    text,                     -- enlace de Instagram, YouTube o TikTok
  portada      text,                     -- imagen (Storage › media)
  fecha        date,
  status       text not null default 'draft' check (status in ('draft','published'))
);

-- ── Permisos: todo el mundo lee lo publicado; solo administradores escriben ──
alter table profesores        enable row level security;
alter table profesor_lecturas enable row level security;
alter table entrevistas       enable row level security;
alter table ia_reflexiones    enable row level security;

drop policy if exists profesores_leer on profesores;
create policy profesores_leer on profesores for select using (visible or is_admin());
drop policy if exists profesores_admin on profesores;
create policy profesores_admin on profesores for all using (is_admin()) with check (is_admin());

drop policy if exists lecturas_leer on profesor_lecturas;
create policy lecturas_leer on profesor_lecturas for select using (
  is_admin() or (visible and exists (select 1 from profesores p where p.id = profesor_id and p.visible))
);
drop policy if exists lecturas_admin on profesor_lecturas;
create policy lecturas_admin on profesor_lecturas for all using (is_admin()) with check (is_admin());

drop policy if exists entrevistas_leer on entrevistas;
create policy entrevistas_leer on entrevistas for select using (
  is_admin() or (status = 'published' and (publish_at is null or publish_at <= now()))
);
drop policy if exists entrevistas_admin on entrevistas;
create policy entrevistas_admin on entrevistas for all using (is_admin()) with check (is_admin());

drop policy if exists reflexiones_leer on ia_reflexiones;
create policy reflexiones_leer on ia_reflexiones for select using (is_admin() or status = 'published');
drop policy if exists reflexiones_admin on ia_reflexiones;
create policy reflexiones_admin on ia_reflexiones for all using (is_admin()) with check (is_admin());

grant select on profesores, profesor_lecturas, entrevistas, ia_reflexiones to anon, authenticated;
grant insert, update, delete on profesores, profesor_lecturas, entrevistas, ia_reflexiones to authenticated;

-- ── Glosario: categoría «IA y Trabajo» (aparece en la sección y en el glosario general) ──
insert into glossary (term, category, source, definition, simple_explanation, practical_example, why_it_matters)
select v.* from (values
 ('Sistema de inteligencia artificial', 'IA y Trabajo', 'Reglamento (UE) 2024/1689, art. 3.1',
  'Sistema basado en una máquina, diseñado para funcionar con distintos niveles de autonomía, que puede adaptarse tras su despliegue y que, a partir de la información que recibe, infiere cómo generar resultados (predicciones, contenidos, recomendaciones o decisiones) que pueden influir en entornos físicos o virtuales.',
  'Un programa que no solo sigue reglas fijas: aprende o deduce a partir de datos y produce una respuesta.',
  'Una herramienta que ordena los currículos de una oferta según su «encaje» con el puesto es un sistema de IA; una hoja de cálculo que filtra por años de experiencia, no.',
  'Es la puerta de entrada al Reglamento: si un programa no es un sistema de IA, nada de lo demás se le aplica.'),
 ('Responsable del despliegue', 'IA y Trabajo', 'Reglamento (UE) 2024/1689, arts. 3.4 y 26',
  'Persona física o jurídica, autoridad u organismo que utiliza un sistema de IA bajo su propia autoridad, salvo en una actividad personal no profesional. Tiene obligaciones propias: usar el sistema según sus instrucciones, asignar supervisión humana competente, vigilar su funcionamiento y conservar los registros.',
  'Quien usa la IA en su organización, aunque no la haya fabricado. En el trabajo, casi siempre la empresa.',
  'Una cadena de supermercados que compra un programa para organizar turnos con IA es responsable del despliegue; la empresa que lo vende es el proveedor.',
  'El Reglamento no solo obliga a quien fabrica la IA: la empresa que la usa con sus trabajadores también responde.'),
 ('IA de alto riesgo en el empleo', 'IA y Trabajo', 'Reglamento (UE) 2024/1689, art. 6.2 y anexo III, punto 4',
  'Son de alto riesgo los sistemas de IA destinados a la contratación o selección de personas (anuncios dirigidos, filtrado de solicitudes, evaluación de candidatos) y a tomar decisiones sobre las condiciones de trabajo, ascensos o despidos, asignar tareas según el comportamiento o los rasgos personales, o supervisar y evaluar el rendimiento. Tras el Reglamento (UE) 2026/1744, sus obligaciones se aplican desde el 2 de diciembre de 2027.',
  'La IA que decide quién entra, quién sube y quién se va de una empresa está en la categoría más vigilada.',
  'Un programa que analiza entrevistas en vídeo y puntúa a los candidatos, o uno que mide la productividad de los repartidores y propone sanciones.',
  'Es el corazón de la relación entre IA y trabajo: estos sistemas necesitarán gestión de riesgos, datos de calidad, registros y supervisión humana.'),
 ('Reconocimiento de emociones en el trabajo', 'IA y Trabajo', 'Reglamento (UE) 2024/1689, art. 5.1.f',
  'Práctica prohibida desde el 2 de febrero de 2025: introducir en el mercado o utilizar sistemas de IA para inferir las emociones de una persona en el lugar de trabajo o en centros educativos, salvo que se haga por motivos médicos o de seguridad.',
  'Ninguna empresa puede usar IA para adivinar si estás contento, aburrido o enfadado mientras trabajas.',
  'Una cámara que analiza la cara de los teleoperadores para medir su «actitud» durante las llamadas está prohibida en toda la UE.',
  'Es una de las pocas líneas rojas absolutas del Reglamento y se aplica ya, sin esperar a 2027.'),
 ('Información a los representantes de los trabajadores', 'IA y Trabajo', 'Reglamento (UE) 2024/1689, art. 26.7; Estatuto de los Trabajadores, art. 64.4.d',
  'Antes de poner en servicio o utilizar un sistema de IA de alto riesgo en el lugar de trabajo, el empleador debe informar a los representantes de los trabajadores y a los trabajadores afectados. En España, además, el comité de empresa tiene derecho a conocer los parámetros, reglas e instrucciones de los algoritmos o sistemas de IA que afectan a decisiones sobre condiciones de trabajo, acceso y mantenimiento del empleo, incluida la elaboración de perfiles (art. 64.4.d ET, introducido por la Ley 12/2021, «ley rider»).',
  'Si la empresa va a usar un algoritmo que te afecta, tus representantes tienen derecho a saberlo y a saber cómo funciona.',
  'Una empresa de reparto que cambia el algoritmo que reparte pedidos debe explicar al comité de empresa qué criterios usa.',
  'España se adelantó a Europa: el derecho a conocer el algoritmo existe en el Estatuto de los Trabajadores desde 2021.'),
 ('Supervisión humana', 'IA y Trabajo', 'Reglamento (UE) 2024/1689, arts. 14 y 26.2',
  'Los sistemas de IA de alto riesgo deben diseñarse para que personas físicas puedan vigilarlos mientras se usan: entender sus capacidades y límites, detectar fallos, no fiarse ciegamente de sus resultados («sesgo de automatización»), poder ignorarlos o corregirlos y detenerlos. El responsable del despliegue debe asignar esa supervisión a personas con la competencia, la formación y la autoridad necesarias.',
  'Detrás de la máquina tiene que haber una persona capaz de entenderla y de llevarle la contraria.',
  'Si un sistema propone despedir a un trabajador por bajo rendimiento, alguien con autoridad debe revisar el caso antes de decidir.',
  'Evita que «lo dijo el algoritmo» sirva como excusa para decisiones que nadie ha revisado.'),
 ('Alfabetización en IA', 'IA y Trabajo', 'Reglamento (UE) 2024/1689, art. 4 (modificado por el Reglamento (UE) 2026/1744)',
  'Obligación de proveedores y responsables del despliegue de adoptar medidas para favorecer un nivel suficiente de conocimientos sobre IA entre su personal y las demás personas que usan sistemas de IA en su nombre. Se aplica desde el 2 de febrero de 2025; el Ómnibus digital de 2026 la suavizó (de «garantizar» a «apoyar») y pidió a la Comisión y a los Estados miembros que la faciliten.',
  'Quien trabaja con IA debe recibir formación para entender qué hace la herramienta y qué riesgos tiene.',
  'Una gestoría que empieza a usar un asistente de IA para redactar escritos forma a su plantilla sobre errores habituales y datos personales.',
  'Es la obligación más amplia del Reglamento: afecta a casi cualquier empresa que use IA, sea o no de alto riesgo.'),
 ('Gestión algorítmica', 'IA y Trabajo', 'Directiva (UE) 2024/2831, capítulo III',
  'Uso de sistemas automatizados para supervisar el trabajo o tomar decisiones que afectan a las personas que trabajan en plataformas digitales. La Directiva prohíbe tratar ciertos datos (como el estado emocional o las conversaciones privadas), exige informar sobre estos sistemas, que haya supervisión humana y que las decisiones importantes, como suspender una cuenta, las revise una persona. El plazo de transposición terminó el 2 de diciembre de 2026.',
  'Cuando tu jefe es, en la práctica, una aplicación, la ley te da derecho a saber cómo decide y a que lo revise un humano.',
  'Un conductor de una plataforma de transporte al que se le desactiva la cuenta puede pedir una explicación y la revisión por una persona.',
  'Es la primera norma europea que regula al «jefe algorítmico» y completa al Reglamento de IA en el mundo del trabajo.'),
 ('AESIA', 'IA y Trabajo', 'Real Decreto 729/2023',
  'Agencia Española de Supervisión de la Inteligencia Artificial, con sede en A Coruña. Es la autoridad española encargada de supervisar la aplicación del Reglamento de IA, junto con otras autoridades sectoriales.',
  'El organismo español que vigila que la IA cumpla las normas.',
  'Si una empresa española usa un sistema prohibido, la AESIA puede investigarla y sancionarla.',
  'Es la primera agencia de supervisión de la IA creada en la UE y el lugar donde se aplicará en la práctica el Reglamento en España.')
) as v(term, category, source, definition, simple_explanation, practical_example, why_it_matters)
where not exists (select 1 from glossary g where g.term = v.term);

-- ── Corrección: el término 147 decía que el Reglamento se aplica «entre 2025 y 2027» ──
update glossary
set definition = replace(definition, 'se aplica de forma escalonada entre 2025 y 2027.', 'se aplica de forma escalonada entre 2025 y 2028: el Reglamento (UE) 2026/1744 (Ómnibus digital sobre IA) aplazó las obligaciones de alto riesgo al 2 de diciembre de 2027 (anexo III) y al 2 de agosto de 2028 (anexo I).')
where id = 147 and definition like '%entre 2025 y 2027.%';
