# Carruseles de Instagram

Plan de crecimiento (16-12-2026): un carrusel por análisis, los días sin Reel, con la identidad gráfica de la web.

1. Escribe `casos/<id>.json` (mismo id que el análisis y el Reel). De 2 a 10 diapositivas: `portada`, las intermedias con `etiqueta`, `titulo` y `texto`, y `cierre` con la pregunta de debate y la fuente oficial. Todo sale del análisis publicado en la web: nada de datos nuevos sin fuente.
2. Genera las imágenes: `node carruseles/render.mjs <id>` → `salida/<id>/01.jpg…` (1080×1350). El script falla si algún texto no cabe.
3. Revisa las imágenes y pide el visto bueno de Bitan con una tarjeta.
4. Solo con su sí: crea `publicar/<id>.json` (`{"id","aprobado_por","aprobado"}`) y súbelo a la rama claude/… El workflow `instagram-carrusel.yml` lo publica.
