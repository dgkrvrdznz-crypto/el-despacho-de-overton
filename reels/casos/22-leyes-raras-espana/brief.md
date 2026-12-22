# Brief · Leyes raras de España (piloto de la serie «Leyes raras de la UE», 22-12-2026)

- Pedido de Bitan (22-12 15:08 y 15:09): serie sobre las leyes más extrañas de cada país de la UE; ahora solo el ejemplo de España, con el mismo formato de los Reels actuales y «bastante polémico». Es un encargo: se publica solo con su sí.
- Idea: cuatro normas españolas vigentes que chocan en 2026 (Corona, ofensas religiosas, jornada de reflexión, palomas). Polémica por los hechos, no por opinión: la pregunta final («¿cuál quitarías?») la pone el público.
- Descartados por bulo o por no ser ley: «prohibido morir en Lanjarón» (bando simbólico de 1999), «prohibido conducir en chanclas» (no hay norma expresa), «gafas de repuesto obligatorias».

## Ganchos (hookscore sobre traducción fiel)
| # | Gancho | hookscore |
|---|---|---|
| 1 | Cuatro leyes españolas rarísimas, y siguen vigentes. | 62,6 OK (elegido) |
| 2 | La Constitución aún pone al hombre por delante de la mujer. | 59,6 OK |
| 3 | Si las palomas del vecino se mudan a tu palomar, son tuyas. | 35,0 |

## Hipótesis A/B (marketing-skills:ab-testing; para cuando haya datos)
Porque los Reels con dato concreto en el primer segundo retienen más, creemos que abrir con la ley más polémica (gancho 2) en vez de la lista (gancho 1) subirá la retención a 3 s en al menos un 15 % en no seguidores. Métrica principal: retención a 3 s; secundaria: comentarios por cada mil reproducciones; control: compartidos. Se prueba en el capítulo 2 (otro país), nunca tocando el estilo.

## Dirección de arte (ESTILO.md)
- Registros alternos: gris (fichas, palomas) · marino (Constitución, víspera electoral, mapa) · mesa (multa, «¿cuál quitarías?») · cierre fijo.
- Recursos nuevos (src/explicador/scenes/RefLeyes.tsx): fichas de ley con sello VIGENTES sobre la silueta del país en puntos; Constitución abierta por el art. 57.1 con círculo a mano y línea de sucesión que cambia de orden sobre un palacio isométrico; móvil con publicación de burla, sello MULTA, ticket del art. 525 y carpeta de la reforma «DECAÍDA»; colegio electoral de noche, calendario D-1, megáfono prohibido y rejas; palomas que vuelan de un palomar a otro, trampa de grano con X y hoja del Código Civil; mesa de fichas con rotulador; mapa de la serie (1/27, «quedan 26»).
- Sin caras reales: Leonor y el hermano hipotético son siluetas.

## Auditoría (22-12, antes de entregar)
- Técnica (qa.py): 45,9 s · 1080x1920 · 60 fps · yuv420p · -15,3 LUFS · pico -2,3 dBFS · sin negros ni congelados. Avisos del formato continuo (planos >4 s y cortes cada 3 s), iguales que en Google Spain: la cámara no para y hay un beat nuevo cada 1-2 s.
- Comparación con la referencia (ESTILO §5): 1 sí (misma serie) · 2 sí tras corregir el fotograma 0, que salía vacío · 3 sí · 4 sí (palomar, urna, Constitución, multa) · 5 sí tras mover «¡VÓTAME!», la etiqueta de España y el contador, que pisaban bordes o la marca de agua · 6 sí.
- Rúbrica: 86/100. Puntos flojos: las palomas se ven pequeñas en el plano general; el gancho hablado puntúa 62,6 (OK, no fuerte) y la locución de Chirp no sube el tono en la pregunta.
