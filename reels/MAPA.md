# Reels con mapa (norma de Bitan, 29-12-2026, 21:35)

«Me encanta. A partir de ahora los Reels que tenga sentido poner un mapa deben ser así.»

**Referencia:** `reel-puigdemont-mapa-v2.mp4` (project-files `videos/nueva-etapa/`), caso `casos/41-puigdemont-mapa`, código `src/muestra/Puigdemont.tsx`.

**Cuándo:** la historia se mueve entre lugares o el lugar explica el caso (viajes, fronteras, varios países, un caso que pasa de un tribunal a otro). Si el mapa solo adornaría, se usa el formato de ESTILO.md. En estos Reels, MAPA.md manda sobre ESTILO.md en cámara, registros, subtítulos y cierre.

## La regla de oro
El mapa **guía**; lo importante **crece**. En cada parada la cámara viaja, la bandera se pinta y, desde ese punto, nace un protagonista de nuestra biblioteca (sede, personaje, objeto o documento) que llega a unos dos tercios de la pantalla. El mapa se oscurece detrás. Al irse, vuelve a su punto. Bitan pidió expresamente no dar demasiada importancia al mapa y no perder nuestros dibujos.

## Piezas (en `Puigdemont.tsx`)
| Pieza | Qué hace |
|---|---|
| `T` + `en('texto', n)` | segundo exacto en que se dice una frase; todo se ancla ahí |
| `VIAJES` | cámara: `[sale, llega, x, y, zoom, bajada]`; se aleja a mitad de viaje. Sin cortes secos |
| `Bandera` | se pinta sobre el país desde un punto |
| `GRANDES` / `Grande` | protagonistas: `a`, `b` (entra, sale), `p` (punto), `id` de la biblioteca, `vb`, `w`, `top`; `corte: true` para personas |
| `CAB` / `Titular` | nombre de la institución y fecha o dato debajo |
| `Sello`, `Objeto`, `Ley`, `Acuerdo` | palabra que golpea, objeto, documento con círculo rojo |
| `Subs` | frases enteras, lo que falta en gris, claves en amarillo |
| `Ventana` | cierre: ventana de Overton, «Comenta tu número» y «Medio neutral» |

## Cómo se hace uno nuevo
1. Guion que **nombre** las instituciones, para que haya motivo para enseñarlas. Voz por el flujo normal.
2. Copiar `src/muestra/Puigdemont.tsx` con otro nombre, apuntar `index.tsx` a él y cambiar `T`, `VIAJES`, `GRANDES`, `CAB` y las banderas. `palabras.json` es el del caso.
3. Carpeta pública `/tmp/pub`: `mapa/` = project-files `videos/nueva-etapa/fuente-mapa/{base.jpg,*.webp}`; `fuentes/` y `sonidos/` = project-files `videos/nueva-etapa/publico/`; `v/voz.wav` y `v/musica.wav` = los del caso. Las rutas `/tmp/repo`, `/tmp/pub` y `/tmp/fl` están escritas en `muestra.mjs`.
4. Fotogramas: `CHROME_PATH=/opt/pw-browsers/chromium node muestra.mjs 0.2,3,7`. Vídeo: `node muestra.mjs v` (unos 8 minutos, en segundo plano). Después, conversión habitual a yuv420p + faststart.

**Otros países u otras zonas:** el mapa base mide 6400x9728 px (Web Mercator, zoom 8) y cubre Europa occidental. Hay banderas de ESP, BEL, DEU, ITA, LUX y UE. Las demás se generan con `src/muestra/mapa-fuente/paises.py` y `ue.py`; otra zona exige repetir `tiles.py`, `relieve.py` y `sobrio.py` (datos: AWS Terrain Tiles y Natural Earth). Los puntos nuevos van en `mapa.json` > `pts`.

## Antes de entregar
- Lo clave entre x=140 y x=940; ningún brazo ni sede cortados; subtítulo sin tapar.
- Las dos posturas duran lo mismo y cada institución sale con su nombre y fecha.
- Contar palabras de `palabras.json`: si `informe-voz.txt` dice «(nada)», los tiempos de ese tramo son inventados y hay que corregirlos con el audio.
- Siguen vigentes DIRECCION.md §8 (neutralidad), la nota mínima de 85 y «Recreación ilustrada».
