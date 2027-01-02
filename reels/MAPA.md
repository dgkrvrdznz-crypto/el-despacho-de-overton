# Reels con mapa (norma de Bitan, 29-12-2026, 21:35)

«Me encanta. A partir de ahora los Reels que tenga sentido poner un mapa deben ser así.»

**Referencia:** `reel-puigdemont-mapa-v2.mp4` (project-files `videos/nueva-etapa/`), datos en `src/mapa/casos/41-puigdemont-mapa.tsx`.

**Cuándo:** la historia se mueve entre lugares o el lugar explica el caso (viajes, fronteras, varios países, un asunto que pasa de un tribunal a otro). Si el mapa solo adornaría, se usa el formato de ESTILO.md. En los Reels con mapa, este documento manda sobre ESTILO.md en cámara, registros, subtítulos y cierre.

## La regla de oro
El mapa **guía**; lo importante **crece**. En cada parada la cámara viaja, la bandera se pinta y, desde ese punto, nace un protagonista de nuestra biblioteca (sede, personaje, objeto o documento) que llega a unos dos tercios de la pantalla. El mapa se oscurece detrás. Al irse, vuelve a su punto. Bitan pidió expresamente no dar demasiada importancia al mapa y no perder nuestros dibujos.

## Archivos
| Archivo | Qué es |
|---|---|
| `src/mapa/ReelMapa.tsx` | motor común: cámara, banderas, rutas, protagonistas, rótulos, sellos, documento, subtítulos, cierre y sonidos. No se copia ni se toca por un vídeo |
| `src/mapa/casos/<id>.tsx` | solo los datos de un vídeo (`export const caso: CasoMapa`). El tipo `CasoMapa` explica cada campo |
| `src/mapa/casos/<id>.palabras.json` | tiempos de la voz de ese caso |
| `src/mapa/mapa.json` | contornos de países y puntos con nombre |
| `mapa.mjs` | prepara la carpeta pública, saca fotogramas y genera el vídeo final |
| `src/mapa/mapa-fuente/pais.py` | añade banderas y puntos |

`mapa.mjs` monta sola la carpeta pública en `/tmp/mapa-pub/<id>`:
- `mapa/` (base y banderas) desde project-files `videos/nueva-etapa/fuente-mapa/`
- `fuentes/` (Inter, Barlow Condensed, Instrument Serif) y `sonidos/` desde `videos/nueva-etapa/publico/`
- `v/voz.wav` y `v/musica.wav` desde `public/<id>/`

Las sedes, personajes y objetos no son archivos: son dibujos de `src/biblioteca`, que se piden por su `id`. Hace falta una rama que tenga la biblioteca.

## Cómo se hace uno nuevo
1. Guion que **nombre** las instituciones y los lugares, para que haya motivo para enseñarlos. Voz por el flujo normal.
2. Copiar la voz a `public/<id>/` y pasar `interpreta.py`, `banda.py` y `subtitulos.py`, como siempre. Copiar `public/<id>/palabras.json` a `src/mapa/casos/<id>.palabras.json`.
3. Copiar `casos/41-puigdemont-mapa.tsx` a `casos/<id>.tsx` y cambiar los datos. No hay que registrarlo en ningún sitio.
4. Fotogramas: `node mapa.mjs <id> 0.2,3,7.5` (salen en `/tmp/mapa-sal/<id>/`; doce tardan entre uno y dos minutos). Mirar al menos uno por parada y uno a mitad de cada viaje.
5. Vídeo: `node mapa.mjs <id> v`, en segundo plano. **38 segundos de vídeo tardaron unos 9 minutos** con 4 procesadores, y luego un minuto de conversión. Sale ya en yuv420p, faststart y -15 LUFS. **Siempre con `CON=1`** (es lo normal desde el 30-12-2026): con varias pestañas a la vez, este contenedor repetía trozos de la imagen en decenas de fotogramas. `mapa.mjs` lo comprueba al final con `pipeline/rotos.py`; si dice que hay fotogramas rotos, el vídeo no vale. Para ir más deprisa, generar dos vídeos en dos procesos, no en dos pestañas. Para corregir solo unos segundos de un vídeo ya generado: `TRAMO=630-715 node mapa.mjs <id> v` (fotogramas).

## Sincronizar con la voz
`en('frase')` busca la frase en `palabras.json` y da el segundo en que empieza; `en('frase', 1)` es la segunda vez que se dice. Si la frase no está, el programa falla con su nombre. Con eso se llena `T`, y todo lo demás son márgenes sobre `T`. Los que funcionan:
| Qué | Cuándo |
|---|---|
| Cámara | sale 0,3 s antes de la frase y llega entre 0,5 y 0,8 s después (`bajada` 0,25 a 0,5 solo en viajes largos) |
| Bandera | se pinta desde que la cámara llega, en unos 0,8 s |
| Protagonista | entra 0,3 s antes de su nombre (tarda 0,5 s en crecer) y sale 0,3 s antes de la parada siguiente (tarda 0,32 s) |
| Cabecera | entra con el protagonista y sale antes de que entre la siguiente |
| Sello | justo en la palabra que golpea |

Medidas: sedes `vb [900,900]`, `w` 960, `top` 270 (345 si son torres altas, como el TJUE). Personas de cuerpo o busto `vb [600,800]`, `w` 800 a 850, `top` 330 a 350, `corte: true`; en atril `vb [600,960]`, `w` 740. El protagonista termina en y=1205, donde empiezan los subtítulos.

## Formato fijo para todos los Reels (Bitan, 30-12-2026, 01:52 y 01:55)
«Quiero que a partir de ahora usemos este formato para todos los vídeos.» Sus respuestas:
1. Tema sin un lugar claro (una ley de IA, un libro): el mapa va solo al principio o como añadido secundario. El resto lo llevan las fotos, los dibujos, los documentos y los sellos.
2. Temas solo de España: `mapa: 'espana'` y se pintan únicamente las comunidades que salen en la historia (todas solo si el tema afecta a toda España).
3. Fotos reales en todos los vídeos, entre tres y ocho, mezcladas con nuestros dibujos.
4. Final fijo: «¿Dónde lo pones tú? Del 1 al 6».
5. Uno muy bueno al día, y aparte, al menos cuatro noticias importantes extra a la semana; si no las hay, el siguiente vídeo de la cola.
6. Los dos primeros con este formato se le enseñan antes de publicarlos. Si le convencen, vuelven a salir solos.

## Mapa de España
- En el caso: `mapa: 'espana'` y puntos de `PE` (no de `P`). Modelo: `casos/muestra-espana.tsx`.
- Banderas: AN AR AS IB CN CB CM CL CT EX GA RI MD MC NC PV VC, y ESP para el país entero. Ceuta (CE) y Melilla (ML) están, pero son demasiado pequeñas para pintarlas: poner su punto y su bandera como imagen (`fuente-mapa-es/banderas/CE.png`).
- Puntos: madrid barcelona valencia sevilla zaragoza santiago oviedo santander vitoria bilbao pamplona logrono valladolid toledo merida murcia palma ceuta melilla malaga alicante laspalmas santacruz.
- Canarias va en un recuadro al suroeste, con su relieve real y al 75 % de su tamaño. Verla entera: cámara en (790, 6240), zoom 0,66.
- Toda España, con Baleares y el recuadro: cámara en (2800, 4000), zoom 0,197. Una comunidad mediana llena la pantalla con zoom entre 0,6 y 0,9.
- Rehacer banderas o contornos: `python3 mapa-fuente/comunidades.py [CT MD]`. Rehacer el relieve: `teselas-es.py` y `base-es.py`.
- Créditos obligatorios en el pie cuando se pinte la bandera: ver `mapa-fuente/BANDERAS.md`.

## Piezas de la v3 (30-12-2026, `casos/41-puigdemont-mapa-v3.tsx` es el modelo)
- `Avanza`: personaje que camina hacia la cámara desde un lado. Ya se ve en el fotograma 0; el mapa viaja detrás.
- `golpes`: segundos en los que la pantalla se sacude (sellos importantes, máximo cuatro).
- `contador`: número que sube en cada parada, bajo los subtítulos. Solo cifras reales: años cumplidos en la fecha de esa parada. `fin` lo esconde.
- `Foto`: foto real con lugar, fecha, autor y licencia impresos. Se guarda en project-files `videos/nueva-etapa/fotos/<id>/`. Con fotos, `aviso: 'Dibujos: recreación'` y créditos también en el pie.
- `Choque`: dos posturas a pantalla partida, una cita real por lado, mismo tamaño y mismo tiempo. Las dos citas se leen desde el principio.
- Intriga: decir en el segundo 3 qué lo cambió todo («siete votos») y explicarlo a mitad.

### Fotos: de dónde salen
- Solo licencia comprobada (CC0, CC BY, CC BY-SA o fuente oficial). Las de prensa que mande Bitan sin autor no se usan sin permiso.
- Commons limita esta IP: poner las categorías en `casos/<id>/medios.json` (`"categorias"`, `"fuentes": ["commons_web"]`) y subirlo sin `[skip ci]`; a los 4 minutos están en `reels/medios/<id>/` de la rama, con `creditos.json`.
- Congreso: `ffmpeg -ss <s> -i <mp4 de static.congreso.es> -frames:v 1` saca un fotograma sin bajar el vídeo. Citar fuente y fecha.
- Comprobar que la fecha y el lugar de la foto son los de la parada; si no, la fecha real va en la foto.

## Mapa natural, portada, final en bucle y votos (Bitan, 30-12-2026 13:44): en TODOS los Reels
- **Mapa:** tierra verde con bosques, cultivos y ciudades reales (ESA WorldCover), relieve y nieve; mar azul que se oscurece con la profundidad. Sin colores planos ni aspecto de videojuego. Fronteras, etiquetas y animaciones no se tocan. Está en `fuente-mapa/base.jpg` y `fuente-mapa-es/base.jpg` (project-files); el oscuro de antes, en `antes/`.
- **Crédito obligatorio en el pie:** «Mapa: ESA WorldCover 2021 (CC BY 4.0), con datos Copernicus Sentinel modificados.»
- **Rehacerlo:** `mapa-fuente/natural.py` (instrucciones dentro; de uno en uno, porque dos a la vez no caben en memoria).
- **Portada:** campo `portada: { seg, a, b, s }` del caso; `node mapa.mjs <id> p` crea `portada.jpg`. Copiarla a `publicar/<id>.jpg` ANTES de subir el .json: la publicación la pone sola en Instagram. Titular de dos líneas y máximo seis palabras, entendible en pequeño; todo lo importante entre y=240 e y=1680 (recorte de la cuadrícula).
- **Final en bucle:** automático. En los últimos 0,6 s el cierre se abre en círculo y deja el primer fotograma. En el guion, que la primera frase pueda leerse como respuesta a la última.
- **Votos:** el flujo «Instagram · comentarios» cuenta los votos del 1 al 6 (líneas `VOTOS` del registro; un voto por persona). Con 10 o más y un ganador claro, ponerlos en el cierre del Reel siguiente: `cierre.antes: { tema: 'LA AMNISTÍA', votos: [n1..n6] }`. Con menos, no se enseñan. Nunca inventar ni redondear, y no llamarlo encuesta.

## Biblioteca real (Bitan, 2-01-2027)
Con `real: true` en el caso, las piezas de la biblioteca salen en su versión fotográfica (objetos en 3D, banderas de tela, sedes en foto). Lista en `src/biblioteca/real.json`, criterio y uso en `biblioteca/taller/LEEME.md`, modelo en `src/mapa/casos/muestra-real.tsx`. Las fotos de sedes llevan su autor y licencia: ponerlos en `aviso`.

## Países y puntos
Ya hechas: ESP, BEL, DEU, ITA, LUX, FRA, NLD, PRT, GBR, IRL, CHE, AUT, POL y UE (pinta los 27 a la vez, con las estrellas).
```
pip install numpy pillow scipy fiona shapely rasterio cairosvg
cd src/mapa/mapa-fuente
python3 pais.py DNK CZE                  # bandera nueva: código ISO de 3 letras, un segundo cada una
python3 pais.py --punto haya 4.30 52.07  # punto nuevo: nombre, longitud, latitud
```
Las banderas quedan en project-files, para todos los hilos; los contornos y puntos quedan en `mapa.json`, que hay que subir a la rama.

**Hasta dónde llega el mapa:** de 14° O a 21° E y de 20° N a 59° N (Lisboa, Londres, Berlín, Roma, Varsovia sí; Atenas, Kiev, Helsinki o Estados Unidos no). `pais.py` avisa si algo cae fuera.

**Mapa del mundo** (31-12-2026): `mapa: 'mundo'` y puntos de `PM`. Va de 112° O a 67° E y de 13° S a 71° N, aproximadamente. Banderas y puntos nuevos: `mapa-fuente/mundo.py ISO3…` y `--punto nombre lon lat`. Zoom mínimo 0,38. Como no caben dos continentes a la vez, para enseñar varios países juntos se usan banderas redondas (`Cinco`, en `casos/45-noticia-onu-sin-jefe.tsx`, que es el modelo).

**Ampliar la zona** no está automatizado. Hay que rehacer la base en una carpeta nueva y cambiar a mano los límites en cada paso:
1. `tiles.py`: baja las teselas de altura (`x0,x1` salen de la longitud; `y0,y1`, de la latitud). Necesita una carpeta `t/`.
2. `relieve.py`: une las teselas y calcula las sombras. Necesita en `r1/` el mapa `NE1_HR_LC_SR_W_DR` de Natural Earth (324 MB).
3. `sobrio.py`: pinta la base oscura y el mar. Necesita en `shp/` `ne_10m_admin_0_countries`.
4. `paises.py` y `ue.py`: contornos, banderas y `mapa.json` (`paises.py` lo escribe de cero con seis países: después hay que repetir `pais.py` con los demás y sus puntos; la ruta del repositorio está escrita en los dos).
5. `MW` y `MH` en `ReelMapa.tsx` y `x0, y0, W, H` en `pais.py`.

Los datos salen de `naturalearth.s3.amazonaws.com` y `s3.amazonaws.com/elevation-tiles-prod`, los dos permitidos (naciscdn.org no lo está). Para un caso mundial conviene más una base nueva a menor zoom que ampliar esta.

## Errores corregidos entre la v1 y la v2
| Fallo | Regla |
|---|---|
| En la v1 el mapa era el protagonista y las instituciones, fichas pequeñas | Una parada, un protagonista a dos tercios de pantalla |
| Puigdemont cortado por la barbilla y el brazo cortado por el lateral | Ver cabeza y hombros enteros; el motor deja margen a los lados con `corte: true` |
| El mazo tapaba la sede y no se veía sobre su color | Los objetos van en un hueco del mapa, no encima del edificio |
| El papel del acuerdo tapaba la cara de Sánchez | Los papeles van por debajo de y=900 si hay una cara |
| «Impunidad» y «Pasar página» seguían puestos sobre los tribunales | Al salir una institución, la cabecera dice su nombre y su fecha; la opinión se rotula solo en su frase |
| Subtítulos con una palabra suelta («causa.») | El motor muestra frases enteras y parte las largas por el centro |
| El detector de palabras no oyó «avaló casi entera» y se inventó sus tiempos | Leer `informe-voz.txt`: si dice «(nada)» o faltan palabras, transcribir ese tramo aparte y corregir los segundos a mano |
| Un `git pull` hecho antes de que acabara la voz traía la voz vieja | Comprobar que el número de palabras del informe coincide con el guion |
| Bandera de Luxemburgo tapada por la ficha | En países pequeños, encuadrar la bandera de la UE alrededor y no poner nada encima |

## Antes de entregar
- Lo clave entre x=140 y x=940; nada cortado; subtítulo sin tapar.
- Las dos posturas duran lo mismo (en el 41, 5,4 s cada una).
- Siguen vigentes DIRECCION.md §8 (neutralidad), la nota mínima de 85 y «Recreación ilustrada».

## Desde el 30-12-2026 (peticiones de Bitan)
- **Arranque de la voz:** `interpreta.py` deja 0,3 s antes de la primera palabra (`ENTRADA`) y quita chasquidos. Antes empezaba en el instante 0 y el móvil se comía la primera décima («Puigdemont» → «Pins de Montes»). La imagen, la música y el contador sí empiezan en 0. No quitarlo para ganar tiempo.
- **Primera palabra limpia:** en el primer segundo no suena nada por encima de 0,12 (ni tictac ni whoosh). Comprobarlo transcribiendo el vídeo FINAL, no solo la voz, y otra vez quitándole los primeros 0,15 y 0,25 s.
- **Contador de años = libreta que pasa hojas, SOLO si el vídeo cuenta una historia en el tiempo** (Bitan, 30-12 14:48: «no tienen que estar en todos»): `anos` es opcional. Prueba: si el guion no salta al menos entre tres años distintos, no se pone. Sí: Puigdemont (2017-2026), Europa (años 60-2026). No: prioridad nacional (todo en 2026). Formato: `[segundo, '2017']`, o con rótulo delante: `'años 60 1960'`. Levanta las hojas solo, con roce de papel.
- **Etiqueta de IA:** la publicación la activa sola en Instagram (`is_ai_generated`) y en TikTok (`isAiGenerated`).
- **Sin pausas raras** (Bitan, 30-12 12:49): prohibidos los puntos suspensivos, las rayas y las marcas `‖` en `voz.frases`. `interpreta.py` iguala solo los huecos: 0,17 s entre ideas (cada elemento de `voz.frases`), 0,17 s entre frases y 0,07 s dentro.
- **Velocidad** (Bitan, 30-12 14:48: «van demasiado rápidos […] ralentizarlos un pelín»): objetivo, 214-228 palabras por minuto; `interpreta.py` la dice al terminar. Se ajusta con `"general"` en `voz` (1,0 por defecto: Bitan probó 0,92 y 0,98 y pidió volver al ritmo original, 30-12 16:34; no ralentizar; más alto, más rápido). Un guion de 110-116 palabras da 31-35 s: si se pasa de 40 s, se recorta el guion, no se acelera la voz. Cada idea lleva un solo dato nuevo en pantalla.
- **Oír la voz final con el modelo grande:** `python3 pipeline/oye.py <vídeo>`. Si una palabra del gancho no se entiende, se rehace; si está bien dicha en otra frase del mismo audio, se puede copiar de ahí (así se arregló «siete votos» en el 41).
- **Música aparte del dibujo:** `MUSICA=<pista> DESDE=<segundo> node mapa.mjs <id> v`. Para cambiar solo música o efectos sin volver a dibujar (1 minuto): `SONIDO=1 MUSICA=… node mapa.mjs <id> v`. 
- **La música va cambiando** (Bitan, 30-12 14:48; sustituye a «Rising Tide» en todos): rotar cuatro familias del catálogo por turno, no por tema, para poder comparar: intriga electrónica, electrónica reflexiva, suspense con pulso y tensión política (guitarra); con víctimas, menores o guerra, saltarse la que no pegue. No repetir pista en cuatro Reels. Apuntar cada Reel en `sonido/registro-musica.csv` y rellenar sus datos a los siete días (informe de los lunes). Se compara el porcentaje visto y los saltos, nunca las visitas solas. Primero se compara la música, con los efectos iguales; con cuatro Reels por familia (hacia el 15-01) se le enseña a Bitan y se pasa a comparar efectos.
- **Sonido:** biblioteca y catálogo en project-files videos/OVERTON_AUDIO_LIBRARY/ (leer `SISTEMA.md` y elegir en `catalogo.csv`). Efectos en el hueco ANTES o DESPUÉS de la palabra clave, nunca encima; de 8 a 14 por vídeo; el mismo golpe para las dos posturas; firma de seis pasos al acabar la voz (`firma: false` la quita).
- **Crédito de la música en el pie** si es CC BY: «Música: «Título», de Autor (web), CC BY 4.0.»
