# Gestor de planificación de Reels (desde el 23-12-2026)

La planificación de los Reels vive en el **gestor**: https://eldespachodeoverton.es/gestor-reels/
(solo cuentas de administrador). Sustituye a `reels/COLA.md`: ese archivo queda como
histórico y **no** se usa para decidir qué toca.

Bitan escribe ideas en lenguaje libre, las ordena (arrastrando, ↑ ↓, «Mover a», «Intercambiar»),
añade indicaciones, cambia estados y elimina o recupera entradas. Todo se guarda en Supabase
(proyecto `dlqnrlenosemcsfyhltc`).

## Dónde están los datos

- `public.reels_plan`: una fila por Reel.
  - `idea`: lo que escribió Bitan. Es la **referencia editorial**: no se borra ni se reescribe.
  - `titulo`, `descripcion`: los rellena Claude al investigar (el título de trabajo puede cambiar).
  - `indicaciones`: instrucciones de Bitan para ese Reel. Obligatorias.
  - `prioridad`: normal | alta | urgente.
  - `estado`: idea (pendiente) | investigado | en_produccion | terminado | publicado.
  - `posicion`: orden de la cola (1 = siguiente). **Solo lo cambia Bitan.**
  - `tipo`, `fecha_prevista`, `caso_id` (carpeta `reels/casos/<id>`), `enlace` (URL publicada),
    `notas_claude` (fuentes y hallazgos, resumidos).
  - `eliminado_en` no nulo = en la papelera: no se produce.
  - `actualizado_por` lo pone un disparador: `bitan` si el cambio viene de la web, `claude` si viene de SQL.
  - `orden_tocado_en`: última vez que Bitan movió esa tarjeta.
- `public.reels_estrategia`: propuestas de orden de Claude (`resumen`, `orden` = ids, `motivos` por id).
  Bitan las ve en la pestaña «Propuesta de Claude» y decide si aplicarlas.

Se accede con la herramienta de Supabase (`execute_sql`, proyecto `dlqnrlenosemcsfyhltc`).
Fuera de una sesión con esa herramienta: REST con la clave de servicio (secreto `SUPABASE_SERVICE_KEY`
del repo), `GET /rest/v1/reels_plan?eliminado_en=is.null&estado=neq.publicado&order=posicion`.

## Leer la cola vigente (siempre, antes de cada Reel)

```sql
select id, posicion, estado, prioridad, coalesce(titulo, idea) as tema, idea,
       indicaciones, descripcion, tipo, fecha_prevista, caso_id, notas_claude
  from reels_plan
 where eliminado_en is null and estado <> 'publicado'
 order by posicion, id;
```

El **siguiente Reel** es la primera fila de esa consulta cuyo estado no sea `terminado`
(un `terminado` ya está hecho y espera su fecha). Si una fila está `en_produccion`, se continúa esa.
Prioridad `urgente` no reordena: solo avisa de que Bitan quiere que salga ya; si no está la primera,
se pregunta con tarjeta en vez de saltarse el orden.

## Reglas para Claude

1. **El orden de Bitan manda.** Nunca cambiar `posicion` por cuenta propia, ni copiar el orden de
   COLA.md, de la memoria o de otro documento. Si el orden parece un error (por ejemplo, una fecha
   obligada que no cuadra), se pregunta; no se corrige.
2. Una idea nueva **no** dispara producción. Se desarrolla cuando le toca por orden.
3. Al desarrollar una idea: investigar, comprobar hechos y fuentes oficiales y su actualidad,
   elegir el ángulo para Instagram y seguir el flujo habitual (ESTILO.md, ESTANDAR.md, EXPLICADOR.md,
   skills obligatorias ig-reel, ig-story y ab-testing, auditoría y control de 85/100).
   La `idea` y las `indicaciones` de Bitan se respetan en el guion.
4. Al avanzar, actualizar solo estos campos de la fila (nunca `idea`, `indicaciones`, `prioridad` ni `posicion`):
   ```sql
   update reels_plan set estado = 'investigado', titulo = '…', descripcion = '…',
          notas_claude = 'Fuentes: … · Ángulo: …' where id = <id>;
   update reels_plan set estado = 'en_produccion', caso_id = '<id-del-caso>' where id = <id>;
   update reels_plan set estado = 'terminado' where id = <id>;
   update reels_plan set estado = 'publicado', enlace = 'https://www.instagram.com/reel/…' where id = <id>;
   ```
5. Estrategia: para proponer otro orden se inserta una fila en `reels_estrategia`; jamás se toca la cola.
   ```sql
   insert into reels_estrategia (resumen, orden, motivos)
   values ('…', array[<ids en el orden propuesto>]::bigint[], '{"<id>": "motivo"}'::jsonb);
   ```
   Criterios: viralidad y retención, actualidad, diversidad temática, continuidad narrativa,
   equilibrio entre polémica, actualidad, análisis jurídico e información, y no encadenar vídeos parecidos.
6. Las ideas que proponga Claude se insertan con `origen = 'claude'` al final de la cola
   (`posicion` = máximo + 1) solo si Bitan lo pide; si no, van en una propuesta.
7. Nada se borra con `delete`: si hay que retirar algo, se pregunta a Bitan (él usa la papelera).
