# Biblioteca visual de los Reels: manual de uso para Claude

1.947 piezas dibujadas en código (SVG/React) en el estilo fijo de la serie (reels/ESTILO.md, referencia Google Spain v2).
Página para verlas y buscarlas: https://claude.ai/artifact/QLzzfsop28SvQ24TQqXvJA (privada de Bitan).

## 1. Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Código de las piezas | `src/biblioteca/*.tsx` (personajes, sedes, escenas, objetos, conceptos, fondos, mapas, graficos, iconos, banderas) |
| Registro con metadatos | `src/biblioteca/registro.tsx` → `ACTIVOS` |
| API para los Reels | `src/biblioteca/index.tsx`: `Activo`, `activo(id)`, `buscar()`, y los componentes sueltos (`Persona`, `Mapa`, `Bandera`, `PintaSede`…) |
| Catálogo | `biblioteca/catalogo.json` y `biblioteca/catalogo.csv` (todos los campos del encargo) |
| SVG y PNG transparentes | `biblioteca/svg/` (en git) y `biblioteca/png/` (se generan, no van a git) |
| Página de consulta | `biblioteca/pagina/` (index.html + datos.json + svg-<CAT>.json) |
| Regenerar todo | `node biblioteca/construir.mjs` (`--sin-png`, `--solo=PREFIJO`, `--hoja=A,B` para hojas de contactos en /tmp/bib) |

Nombre de archivo = id: `CATEGORIA_QUIEN_VARIANTE_NN`, por ejemplo `PERSONAJE_PUTIN_RETRATO_SERIO_01`.

| Categoría | Piezas | Lienzo | Notas |
|---|---|---|---|
| PERSONAJE | 128 personajes políticos × 11 variantes (retrato serio, hablando, enfado, sorpresa, atril, mesa, cuerpo entero, con bandera, caminando, aplaudiendo, saludando) | 600×800 (atril y cuerpo más alto) | Personas reales con cara, en ilustración, nunca fotorrealista |
| JURISTA | 20 × 4 (retrato, hablando, estrado, cuerpo) | igual | Vitoria, Grocio, Lemkin, Lauterpacht, Cassese, Higgins… |
| FIGURA | 20 × 4 | igual | Sin cara: jueces, diplomáticos, casco azul, refugiado, periodista… |
| INSTITUCION | 44 sedes reales (Moncloa incluida) | 900×900 | Isométrico con plaza, árboles y banderas |
| INTERIOR / ESCENA | 8 salas + 33 escenas | 1080×1920 | Fondo completo; franja de subtítulos libre |
| CONCEPTO | 31 | 900×900 | Metáforas visuales de conceptos de DIP |
| OBJETO | 46 | 600×600 | Objetos exentos con sombra |
| FONDO | 39 | 1080×1920 | Cambiar de fondo = cambiar de registro y de contraste |
| MAPA | 20 | 1080×1080 | Fronteras reales (Natural Earth), sin rótulos |
| GRAFICO | 17 | 900×900 | Sin cifras escritas; datos reales con la prop `v` |
| ICONO | 51 | 300×300 | Disco de color + pictograma blanco |
| BANDERA | 90 | 360×260 | Países, organizaciones, comunidades autónomas (`es_an`, `es_ct`…) y banderas históricas |

## 2. Cómo usarlas en un Reel

```tsx
import { Activo, buscar, Persona, PERSONAS, Mapa, GRAFICOS, FONDOS } from '../biblioteca';
// Pieza tal cual, en su lienzo: el svg pone el tamaño, la composición lo coloca y lo anima
<svg viewBox="0 0 600 800" style={{ position: 'absolute', left: 240, top: 600, width: 600 }}>
  <Activo id="PERSONAJE_MERKEL_HABLANDO_01" f={frame} />
</svg>
// Variante libre de un personaje: pose y gesto a medida
<Persona fi={PERSONAS.merkel} pose="senala" gesto="duda" f={frame} />
// Mapa con otros países resaltados; enMapa(id, lon, lat) da el punto en pantalla para una chincheta
<Mapa id="ORIENTE_MEDIO" f={frame} resaltar={{ Israel: '#D6304A' }} />
// Gráfico con datos REALES (0-1) y la cifra rotulada encima por el Reel, con fuente
{GRAFICOS.BARRAS_VERTICALES.pinta(frame, [0.31, 0.44, 0.52])}
```

Todas las piezas son deterministas: el mismo `f` da el mismo dibujo, así que valen para el render de Remotion. Las animaciones de entrada terminan hacia f=60-120 (la vista fija se pinta en f=120).

## 3. Elegir según el guion

1. Lee el guion beat a beat y escribe para cada uno la idea en 2-3 palabras (quién, dónde, qué concepto, qué dato, qué emoción).
2. Busca: `buscar('veto consejo')`, `buscar('tensión', { cat: 'ESCENA' })`, o en la página con el mismo texto. Mira `funcion` y `usoReel` antes de elegir.
3. Una pieza por idea. Si la idea es una persona real, su PERSONAJE con el gesto que pida la frase (enfado para un choque, sorpresa para el giro, atril para una declaración).
4. Sitúa con INSTITUCION o MAPA, explica con CONCEPTO u OBJETO, cuantifica con GRAFICO, remata con ICONO en listas.
5. Cambia de FONDO al cambiar de registro (mesa → gris → marino → cierre) para que el contraste cambie de un bloque a otro.

## 4. Evitar la repetición

- **Fondos (27-12-2026):** 87 fondos (39 + 48 nuevos en `fondos-tercera.tsx` y `fondos-cuarta.tsx`). Se usan por escena con `ambiente.fondo` o con `<FondoEscena id>`; la rotación entre Reels la vigila `pipeline/fondos.py` (EXPLICADOR.md §4.5).


- Antes de elegir, mira la tabla «Repertorio» de reels/ESTANDAR.md: no repetir la misma pieza para el mismo tipo de idea de un vídeo a otro.
- `buscar(texto, { excluir: [...ids ya usados] })` y apunta los ids usados en el Repertorio tras cada Reel.
- Un mismo personaje puede salir varias veces en un vídeo, pero con variantes distintas (retrato → hablando → atril).
- Ningún plano de más de 4 s con la misma pieza sin movimiento.

## 5. Combinar

- Capas: FONDO (atrás) → INSTITUCION / MAPA / INTERIOR → PERSONAJE / OBJETO / CONCEPTO → GRAFICO / ICONO → rótulos y subtítulos del Reel.
- Las piezas transparentes (todas salvo FONDO, INTERIOR, ESCENA y MAPA) van sobre cualquier fondo. Sobre fondos oscuros (marino, carbón) funcionan mejor personajes con ropa clara y objetos de colores vivos.
- Las escenas aceptan personas reales: `<ESCENAS.APRETON_MANOS.c f={f} a={PERSONAS.sanchez} b={PERSONAS.macron} paises={['es','fr']} />`.
- Composición: todo centrado en el eje x=540, lo importante entre x=140 y x=940 y entre y=470 y y=1440; la franja y=280-460 es de los subtítulos.

## 6. Animar

Todas las figuras se mueven solas con `f={frame}` (30 fps). El motor está en `movimiento.ts`: gesto con preparación, golpe, pausa y regreso; el hombro manda y codo, muñeca y dedo llegan tarde; los ojos se adelantan a la cabeza; parpadeo irregular.

| Prop de `Persona` | Para qué |
|---|---|
| `fase` | Desfase en fotogramas. Con dos figuras en el mismo plano, dar una distinta a cada una (`PS` en las escenas ya lo hace). Excepción: el apretón de manos (`saluda`) usa el mismo `f` en las dos. |
| `energia` | 1 normal, 0 quieta, 1,5 muy expresiva. Bajar a 0,4 en momentos graves o si hay texto que leer. |
| `voz` | Apertura de la boca (0-1) según el volumen de la voz real en ese fotograma (`visualizeAudio` o `getWaveformPortion` de @remotion/media-utils). Usarla siempre que hable quien suena; sin ella la boca sigue un patrón de sílabas. |

Cuándo ocurre cada gesto (contando desde el `f` que recibe la figura; restar para que caiga en la palabra):
- `atril` + `habla`: la mano sube en 10-28, marca el compás con el dedo, dice «no» en 84-144, baja en 164-186. Ciclo de 200.
- `busto` + `habla`: mano visible en 4-216, ciclo de 240. `enfado`: puño en 14-106. `sorpresa`: salto en 0 y manos abiertas en 3-104.
- `mesa`: abre la mano en 20-108 y tamborilea en 130-190. `cuerpo`: gesticula en 146-236.
- `camina`: en el sitio; escalar de 0,8 a 1 para que avance hacia la cámara, por ejemplo sobre `FONDOS.PASILLO_PODER`. `aplaude`: palmada cada 13 fotogramas.

Lo demás de cada ficha está en `animacion`. Entrada con muelle en 8-12 fotogramas; la cámara no gira ni se desplaza en lateral (reels-centrado). Los fondos también se mueven con `f`: si el plano lleva mucho texto, pasarles `f * 0.5`.

## 7. Detectar que una pieza no encaja

Descártala y busca otra (o dibuja una nueva en el mismo archivo de su categoría) si:
- su `aviso` choca con el guion (por ejemplo, una bandera histórica para hablar del presente, o un cargo que ya no ocupa);
- su emoción contradice la frase (sonrisa en una tragedia);
- la idea se entiende mejor con otra categoría (un dato pide GRAFICO, no CONCEPTO);
- ya salió en el Reel anterior para la misma idea;
- tapa la franja de subtítulos o se sale de x 140-940.

## 8. Coherencia y representación correcta

- Personas reales: solo en ilustración, con sus rasgos reconocibles; nunca ponerlas en una escena que no ocurrió sin rotular «Recreación». Las ESCENAS son genéricas: si llevan personas reales, rótulo «Recreación ilustrada» en pantalla.
- Comprueba el cargo de la persona en la fecha del vídeo (el campo `aviso` dice si es un cargo que cambia) y busca en una fuente oficial si hay duda.
- Mapas: las fronteras son de Natural Earth (de facto, simplificadas). En territorios disputados (Crimea, Gaza y Cisjordania, Kosovo, Taiwán, Sáhara Occidental) di su estatus en el rótulo.
- Gráficos: los valores de muestra son inventados. Usa SIEMPRE datos reales con su fuente rotulada.
- Ningún texto dentro de las piezas: todo rótulo lo pone el Reel, para poder traducir y corregir.
- Banderas: los escudos complejos están simplificados; las históricas solo en contexto histórico.

## 9. Añadir piezas nuevas

Dibuja en el archivo de su categoría con la paleta `P` de base.tsx, añade la entrada a su registro (los metadatos son obligatorios: el catálogo y la página salen de ahí), corre `node biblioteca/construir.mjs --hoja=NUEVA` y revisa la hoja de contactos antes de dar la pieza por buena. Si la pieza es débil, se descarta.

## 10. Política española

`buscar('política española')` (o el filtro del mismo nombre en la página) devuelve todo lo que sigue.

- **Personajes** (`personajes-es.ts`): PP, Vox, PSOE y Gobierno, izquierda, partidos territoriales, presidentes autonómicos, Casa Real e históricos. Claves: `feijoo`, `ayuso`, `abascal`, `yolanda_diaz`, `rufian`, `puigdemont`…
- **Escenas** (`escenas-es.tsx`): investidura, votación, moción de censura, cara a cara, consultas del Rey, jura, Consejo de Ministros, noche electoral, colegio electoral, mitin, pasillos, pacto, comisión de investigación y pódcast. Salen sin cara; para poner a alguien: `<ESCENAS_ES.DEBATE_INVESTIDURA.c f={f} a={PERSONAS.feijoo} />`, siempre con el rótulo «Recreación ilustrada».
- **Mapa** por comunidades: `<MapaEspana f={f} colores={{ '01': '#1E8E3E' }} />`, con los códigos del INE (01 Andalucía … 17 La Rioja, 18 Ceuta, 19 Melilla). Fuente que hay que citar: IGN, CC BY 4.0 (vía es-atlas).
- **Congreso**: `GRAFICO_CONGRESO_2026_01` lleva el reparto real de las generales del 29-11-2026 según prensa; comprobar en el BOE antes de rotular.

Reglas propias:
- Los cargos están comprobados a **26-12-2026** y van a cambiar: investidura prevista en enero de 2027, ministros en funciones, congresos de PSOE y Podemos. Comprobar el cargo en cada vídeo y corregir `rol` en la ficha.
- Mismo trato gráfico para todos los partidos: elegir gestos por lo que dice la frase, no por el color político.
- `feijoo_cazadora` es una PARODIA pedida por Bitan (cazadora de parches, cadenas y pendiente; parches inventados). Solo en piezas de humor y con el rótulo «sátira»; nunca en una noticia. Para todo lo demás, `feijoo`.

## 11. Acabado natural (Bitan, 2-01-2027)

Los mismos dibujos, con materiales, luz y proporciones más creíbles. Cambia la superficie, nunca el movimiento: poses, gestos, tiempos (`movimiento.ts`) y cámara son los de siempre.

- **Cuándo se aplica**: solo en los Reels desde el caso 48 (`PRIMER_NATURAL` en `src/biblioteca/natural-base.tsx`), tanto con mapa como en formato explicador. Los anteriores se vuelven a generar idénticos. `natural: false` (o `true`) en el caso manda sobre el número.
- **A mano**: `<Natural>…</Natural>` alrededor de cualquier pieza. Sin él, sale el dibujo plano.
- **Cómo funciona**: personas, edificios, mazo, balanza y mapas tienen dibujo propio (`natural*.tsx`, `mapas.tsx`). En las demás familias, la primera línea `/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */` hace que cada forma reciba luz y textura según su material, que se deduce del color (metal, acero, madera, papel, cuero, mate). Remotion necesita `@jsxRuntime automatic` en esa línea: sin eso ignora el resto y las piezas salen planas sin dar error.
- **Si el material no sale bien**: `data-mat="papel|cuero|mate|madera|metal|acero|hoja"` en la forma o en su grupo; `data-tubo` para cilindros; `data-crudo` para dejarla plana; `data-mat="cabeza"` o `"nuca"` en los discos que hacen de cabeza del público. `<Volumen k={0.6}>` baja la intensidad (fondos, gráficos e iconos ya la llevan baja).
- **Dibujos propios de un caso** (`src/mapa/casos/*.tsx`): si llevan formas dibujadas a mano, poner como primera línea `/** @jsxRuntime automatic @jsxImportSource ../../biblioteca/natural-jsx */` para que no desentonen con las piezas.
- **Recortes ceñidos a la cara** (un círculo): `<Persona primerPlano … />`. En el acabado natural la cabeza es algo más pequeña y sin eso el recorte corta la barbilla.
- Los fondos neutros (degradado con puntos o líneas) apenas cambian a propósito: están para que se lean los subtítulos.
- Luz siempre arriba a la izquierda. Una pieza nueva se revisa con y sin `<Natural>`.
