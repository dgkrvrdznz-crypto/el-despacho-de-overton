# Estilo visual definitivo de los Reels (Bitan, 22-12-2026)

**AVISO (30-12-2026): para los Reels nuevos manda primero §1 bis (formato con mapa) y MAPA.md. Lo de Google Spain v2 queda para los ya hechos y para lo que §1 bis no cambie (centrado, fuentes en pantalla, neutralidad, controles).**

**Referencia permanente:** Reel de Google Spain, versión 2. Vídeo `publicar/21-google-spain-referencia.mp4`, hoja de fotogramas `referencia/google-spain-v2.jpg`, caso `casos/21-google-spain-referencia/caso.json` y escenas `src/explicador/scenes/RefGoogle.tsx`.

Bitan (22-12, 14:29): «Este último vídeo es el estándar que quiero mantener. La prioridad es conservar esta identidad visual y esta densidad gráfica en todos los vídeos siguientes». Y: «No quiero volver al estilo anterior».

**Este documento manda en todo lo visual** y sustituye a las normas anteriores que pedían una paleta o una dirección de arte distinta en cada vídeo (`caso.arte`, `src/Arte.tsx`, vídeo de Costa como modelo de imagen). Las skills obligatorias siguen mandando en gancho, guion, ritmo, zona segura y Stories.

## 1. Lo que NO cambia entre vídeos
| Elemento | Valor |
|---|---|
| Formato | `"formato": "explicador"`, `"subtitulos": {"modo": "acumula"}`, 1080x1920, 60 fps |
| Cuatro registros | mesa de madera (objetos y documentos) · gris claro #E9EDF2 (interfaz y ciudad isométrica) · marino #13286B/#1C3488 (institución y regla) · crema #F4F1EA y carbón #101218 (cierre) |
| Acentos | verde #1E8E3E (claves, sellos, «sí») · rojo #D6304A (aviso, círculo a mano) · amarillo #F5E84B (datos sobre marino, persona destacada) · dorado #C8A85A (torres del Tribunal) |
| Tipos | Inter 700-900 (interfaz y subtítulos) · Instrument Serif (documentos y logo) · Caveat (notas a mano) · JetBrains Mono (fichas de datos) |
| Subtítulos | arriba (y≈330), acumulan: lo dicho en tono suave, la palabra que suena en negrita, claves en caja verde |
| Volumen | edificios isométricos (`components/Iso.tsx`), papeles con sombra larga, chinchetas, sellos |
| Marca de agua | símbolo + web con placa, abajo, centrada |
| Cierre | norma de la casa mientras se pide compartir (`ref_enlace`) y logo + «Solo publicamos datos objetivos, sin opinión» + buscador (`ref_cierre`), los dos con el muro de análisis (Bitan, 28-12) |
| Voz y música | Gemini concierge-4 «dinámica», interpretada por tonos (**DIRECCION.md**, se lee antes de cada guion), con Fenrir de reserva; música propia de `banda.py` que baja y sube con el tono |

## 1 bis. Formato con mapa: TODOS los Reels nuevos (norma de Bitan, 30-12-2026)
«Increíble quiero que a partir de ahora usemos este formato para todos los vídeos que se hagan. Si es solo en España usaremos solo el mapa de España con las banderas de las comunidades o lo que veamos.» Sustituye a la norma del 29-12 (solo cuando hubiera lugares) y al estilo Google Spain v2 como formato base. Referencia: `videos/nueva-etapa/reel-puigdemont-mapa-v3.mp4` (project-files); receta en **MAPA.md** (leerla antes); motor en `src/mapa` y `mapa.mjs`.
- **Desde cuándo:** los Reels sin hacer a 30-12, empezando por «How Europe Survives» y la prioridad nacional (31-12). Los ya aprobados salen como están. Los detalles que Bitan concrete después mandan sobre esta lista.
- **Solo España:** mapa de España con las comunidades. **UE o mundo:** el mapa que toque.
- **Respuestas de Bitan (30-12, 01:55):**
  1. **El mapa es solo el principio o un añadido secundario.** Lo pidió al preguntarle por los temas sin un lugar claro (una ley, un libro): se abre en el país o la sede donde se decide y luego mandan personas, objetos y documentos.
  2. **Banderas:** solo las de las comunidades que salen en la historia; todas, únicamente si el tema afecta a toda España.
  3. **Fotos reales en todos**, entre tres y ocho, mezcladas con nuestros dibujos; libres, con lugar, fecha y autor en pantalla. Cómo buscarlas, en MAPA.md.
  4. **Final fijo:** «¿Dónde lo pones tú? Del 1 al 6», con «Comenta tu número» y la línea de medio neutral.
  5. **Cadencia:** desde el 1-01, un Reel muy bueno al día a las 12:00 (desde el 2-01; Bitan, 1-01 12:48; antes, a las 19:00), alternando España e internacional; y aparte, mínimo cuatro Reels de noticias importantes extra a la semana (Bitan, 30-12 20:43); el diario no cuenta; si no hay noticias suficientes, se completa con el siguiente vídeo de la cola (Bitan, 20:44). El 31-12 salen los dos previstos.
  6. **Los dos del 31-12 se le enseñan antes** y esperan su sí; si le convencen, se vuelve a publicar solo.
- **El mapa guía, no protagoniza.** Un solo mapa realista y sobrio; la cámara viaja entre puntos sin cortes, y se aleja a mitad de camino.
- **Lo importante crece desde su punto del mapa** hasta llenar la pantalla, con el mapa oscurecido detrás: personas, sedes (Generalitat, Congreso, Supremo, Bruselas, Parlamento Europeo, TJUE), la ley con el círculo rojo. Con los dibujos de nuestra biblioteca, sin perder los elementos gráficos.
- **Las banderas se pintan** sobre su territorio cuando se nombra el país o la Unión.
- **Manda sobre el resto de este documento** en lo que choque: aquí la cámara sí se desplaza de lado y no rotan los fondos. Siguen igual: rótulos y objetos centrados en x=540, subtítulos libres, fuentes en pantalla, «Recreación ilustrada», equilibrio entre posturas, cierre de medio neutral y todos los controles.
- **Fronteras:** Natural Earth dibuja Crimea como rusa; se repinta como Ucrania. Revisar siempre los territorios en disputa.

## 2. Composición y densidad
- **Tres profundidades en cada escena:** entorno (mesa con periódicos, barrio, cuadrícula, público), objeto principal grande y detalles que se mueven.
- **El objeto principal ocupa unos dos tercios del ancho** y es lo más contrastado. El entorno va detrás (`<Detras />`), más claro o más apagado.
- **Ninguna zona vacía de más de un tercio de la pantalla**, tampoco en el primer fotograma. Única excepción: la franja de subtítulos (y 280-460), que se mantiene limpia.
- **El relleno cuenta algo del caso.** Si se puede cambiar por el de otro vídeo sin que se note, no vale.
- **Movimiento continuo:** cámara siempre en marcha (`CameraRig`), un beat nuevo cada 1-2 s, deriva suave del entorno. Corte seco solo al cambiar de registro, cada 3-8 s.
- **Registros alternados:** nunca dos escenas seguidas con el mismo fondo.
- **Fondos rotativos (27-12-2026):** los cuatro registros siguen marcando si una escena es clara u oscura, pero el fondo concreto sale de los 87 de la biblioteca (`ambiente.fondo`), elegido por el tema de la escena y sin repetir los de los 2 Reels anteriores. Los tres de siempre, como mucho en una escena. Detalle y control: EXPLICADOR.md §4.5.
- **Centrado (Bitan, 25-12-2026, obligatorio):** el eje de todo es x=540. Las escenas nuevas se dibujan en torno a 540, con lo importante entre x=140 y x=940 (márgenes iguales) y entre y=285 y y=1440. Queda anulado el límite antiguo de x=850: obligaba a dibujar en torno a 450 y todo salía 90 px a la izquierda. La cámara no gira ni se desplaza de lado; documentos, paneles y marcadores van rectos (sellos, etiquetas y sobres sí pueden ir inclinados). Antes de publicar: `node render.mjs <id> --centrado` sin fallos.

## 3. Lo que SÍ cambia: recursos nuevos para cada guion
No se copian las escenas de Google Spain. Se conserva el lenguaje y se dibujan objetos, edificios y lugares propios del tema: al menos 4 nuevos por vídeo. Pueden repetirse los elementos de serie (sede del Tribunal, hoja de sentencia, cierre), siempre con otra composición.

| Registro | Qué se dibuja | Ejemplos por tema |
|---|---|---|
| Mesa | el documento o el objeto del conflicto y lo que tendría alrededor | contrato y llaves (Aziz) · botella y etiqueta (Cassis) · nómina y monedas (salario mínimo) |
| Gris | la pantalla o el lugar donde ocurre | ajustes de una red social y cables submarinos (Schrems II) · puerto y aduana (Van Gend) |
| Marino | quién decide y a quién afecta | sede dorada, sentencia en abanico, balanza, público |

Cada escena nueva va en `src/explicador/scenes/Ref<Caso>.tsx` y se registra en `ExplainerVideo.tsx` y `timeline.ts`. Uso de la capa de ambiente: EXPLICADOR.md §4.1.

## 4. Mejoras permitidas
Se puede mejorar un detalle (más profundidad, mejor animación, un objeto más cuidado) dentro de esta identidad. No se cambia de paleta, tipografía, subtítulos ni cierre, y las pruebas A/B se hacen sobre gancho, guion, duración o llamada, nunca sobre el estilo.

## 5. Comprobación obligatoria
**Antes de empezar:** abrir `referencia/google-spain-v2.jpg` y leer este documento. Anotar en brief.md los registros y los recursos nuevos.

**Antes de entregar:** hoja de 12 fotogramas del vídeo nuevo junto a la de referencia. Si alguna respuesta es «no», se rehace la escena:
1. ¿Parecen dos capítulos de la misma serie?
2. ¿Está igual de llena cada escena, incluido el fotograma 0?
3. ¿Hay entorno, objeto principal y detalles en todas?
4. ¿Los objetos son propios de este tema?
5. ¿Se lee todo, sin textos cortados ni tapados por la marca de agua o los subtítulos?
6. ¿Las notas y los datos son ciertos y no se adelantan a la voz?

## 6. Receta técnica
```
pip install scipy text2num
# voz: push de caso.json → workflow → copiar reels/voces/casos/voz-concierge-4/<id>/ a public/<id>/ (mirar informe-voz.txt: si pone RESERVA FENRIR, Gemini falló y conviene pasar apretar.py)
python3 pipeline/interpreta.py <id> && python3 pipeline/banda.py <id> && python3 pipeline/subtitulos.py <id> && python3 pipeline/expresion.py <id>
T=0,2,5,… node render.mjs <id> --fotogramas     # revisar antes del render completo (unos 4 min)
HILOS=4 node render.mjs <id>
ffmpeg … -crf 19 -pix_fmt yuv420p -profile:v high -level 4.2 -af "loudnorm=I=-15:TP=-2.5:LRA=11,alimiter=limit=0.8:level=false" … publicar/<id>.mp4
```
