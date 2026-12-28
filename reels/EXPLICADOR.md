# Formato «explicador»: instrucciones (versión del 19-12-2026)

> **Para todos los Reels manda [ESTILO.md](ESTILO.md)** (22-12-2026). Este documento explica cómo se usa el formato por dentro.

Formato para temas prácticos: trámites, derechos, plazos, cifras y convocatorias. Se usa con `"formato": "explicador"` en `caso.json`, y `render.mjs` elige la composición `Explicador` (1080x1920 a 60 fps). El código está en `src/explicador/`. Prueba de referencia: caso `19-prueba-explicador-roaming`.

## 1. Identidad fija (no cambia de un vídeo a otro)
- **Paleta** (`theme/tokens.ts`):
  - autoridad: marino #0F1D42/#132552 y carbón #14171A;
  - editorial: crema #F4F2EC, pizarra #E6EBF1 y cuadrícula;
  - tarjetas blancas con borde #DCE2E8;
  - acentos por preset: verde #1E7E48 en mapa institucional, rojo #E04A2B en dossier de papel, naranja #E87A1E en métricas;
  - ámbar #F3E54B / #F5D547 solo para el resaltado del cierre y los interrogantes.
- **Tipos:** Inter (800/700/500) para interfaz y subtítulos; JetBrains Mono (cifras tabulares, códigos, etiquetas); Caveat solo para notas a mano.
- **Subtítulos:** arriba, a partir de y=250 (zona segura). Bloques de 3 palabras o menos y unos 20 caracteres, nunca acabados en palabra de enlace. La palabra activa va en píldora (`pill`); también hay `frame` y `underline`. Las palabras clave (`resaltar`) van en el acento de la escena. Las cifras van en dígitos (`pipeline/subtitulos.py`; corregir a mano lo que no convierte, como «uno uno dos» → 112).
- **Marca de agua:** símbolo «El marco» + web abajo a la izquierda en todas las escenas. El cierre la sustituye.
- **Cierre de 3 tiempos** (`OutroSequence`): barrido a crema; luego símbolo + frase de 2 líneas con el dominio subrayado en ámbar; luego buscador de perfil oscuro con @eldespachodeoverton y botón Seguir.
- **Fondos:** alternar oscuro (autoridad) y claro (editorial). Cambio de registro cada 6-10 s como máximo.

## 2. Escenas disponibles (`escenas[]` en caso.json)
Cada escena empieza en su ancla (`en`: primeras palabras de la frase). Sus `beats` (nombre → ancla) marcan los subestados, y `sonidos` lleva `{en: beat o segundos, s: archivo de public/sonidos, v}`.

| tipo | modos / props | para qué |
|---|---|---|
| `hook_map` | `gancho` (zoom a un punto con «?»), `red` (los países se encienden desde el origen + tarjeta +0 €), `eee` (países extra en azul), `fuera` (países fuera en rojo + píldora) | geografía, a quién se aplica |
| `breakdown` | categorías en tarjetas con píldora, calendario con marcador y círculo a mano en el año clave, fichas con cinta | desglosar en partes, plazos |
| `tactile` | mesa de papel (recortes con cinta, chincheta, conectores, sello que golpea, nota amarilla) o `modo: recibo` (ticket que se imprime + sello) | excepciones, avisos, «ojo» |
| `comparison` | `parte: medidor` (arco con zona) o `contador` (cifra que sube, monedas, interruptor de corte, pregunta) | límites, topes, comparaciones |
| `product_ui` | marcador que teclea + aviso + píldora, o `modo: avion` (ajustes rápidos con el interruptor) | qué hacer en el móvil |
| `outro` | `frase`, `dominio`, `usuario` | cierre de marca |

El mapa usa fronteras reales (Natural Earth 1:50m, dominio público) precalculadas en `data/europa.json`. Para otros grupos de países, cambiar las listas de `pipeline/mapa_europa.mjs` y regenerarlo.

## 3. Reglas para llegar al 10
1. **Rigor primero:** cada afirmación sale de una fuente oficial anotada en `ficha.afirmaciones`. Lo que no esté confirmado no entra (aunque sea vistoso). Neutralidad.
2. **Gancho en 1 s:** pregunta concreta y personal («¿Te vas a Andorra en Navidad?») con zoom fuerte y un «?» que golpea en el fotograma 6.
3. **Una idea por plano y plano corto:** ninguna escena dura más de 4-5 s sin un subestado nuevo (beat). Si una frase dura más, se parte en dos escenas.
4. **Cada dato tiene su metáfora visual:** países que se encienden, recibo con importes «?», sello, interruptor que corta, móvil que marca. El texto en pantalla no repite la locución palabra por palabra: la resume (+0 €, «No están en la UE»).
5. **Sonido diseñado:** whoosh en barridos, golpe en píldoras, sello en sellos, monedas al subir cifras, corte en interruptores, tecleo en marcadores. Música propia (`banda.py`, estilo animado) con el giro en la frase del «pero».
6. **Zonas seguras:** lo importante, entre x=140 y x=940 (simétrico respecto a x=540), y entre y=285 y y=1500. Ver §4.4.
7. **Mezcla final:** `loudnorm I=-15 TP=-2` + `alimiter` a 192 kHz (ver `auditoria`). `qa.py` debe salir sin bloqueos (30 o 60 fps).
8. **Revisión antes de dar nota:** hoja de fotogramas (`T=… node render.mjs <id> --fotogramas`) de cada escena y beat. Corregir solapes, textos cortados y huecos vacíos. La nota se da con defectos concretos; nunca se pone un 10 automático.
9. **Publicar** según «PUBLICACIÓN AUTOMÁTICA» de ESTANDAR.md: los diarios, si superan el control; el resto, con el sí de Bitan.

## 4. Variante «referencia» (20-12-2026): recreación del Reel de prueba
Análisis plano a plano en project-files `videos/referencias/reel-prueba-2026-12-20/ANALISIS.md`. Los fotogramas de esa carpeta son solo referencia: las imágenes, la interfaz y la marca del original no se usan nunca. Todo se rehace con recursos propios. Caso de ejemplo: `20-overton-recreacion-referencia`. Se activa con `"subtitulos": {"modo": "acumula"}` y las escenas `ref_*`:

| tipo | qué hace | beats |
|---|---|---|
| `ref_mapa` | tarjeta blanca → mapa de Europa en puntos que se enciende desde Bruselas, contador grande (países → millones) | `paises`, `personas` |
| `ref_ciudad` | fila de instituciones isométricas (Comisión, Parlamento, Consejo, Tribunal) con paneo largo, etiqueta + píldora verde, pájaros; al final zoom atrás y saltan sus documentos | `comision`, `parlamento`, `consejo`, `tribunal`, `boletines` |
| `ref_explosion` | explosión de papeles con sacudida («te enteras tarde») | — |
| `ref_movil` | móvil que gira entre papeles en órbita y los absorbe; pantalla con capturas reales de nuestra web (`public/<id>/web/*.png`, hechas con Playwright) | `juntamos` |
| `ref_mesa` | mesa de madera desde arriba, hoja «Temas», tijeras que recortan y levantan cada tema | `t1`, `t2`, `t3` |
| `ref_filtros` | panel «Noticias de la UE» con chips de fuente que se seleccionan y tarjetas con «Fuente original ↗» | `tribunal`, `parlamento`, `prensa`, `enlace` |
| `ref_enlace` | petición de compartir con la norma de la casa: «Medio neutral», tres líneas y botón «Compártelo» (28-12, DIRECCION.md §8) | `perfil` (opcional: pulso del botón) |
| `ref_cierre` | el símbolo se construye + «El Despacho de Overton» + «Solo publicamos datos objetivos, sin opinión» + buscador «@eldespachodeoverton», en una sola pantalla | — |

Reglas de la variante:
- Cortes secos solo al cambiar de registro (cada 6-10 s). Dentro de cada bloque, cámara en movimiento continuo y algo que entra o sale cada 1-2 s.
- Subtítulos arriba (y=330), con lo ya dicho en tono suave, la palabra que suena en negrita y las claves en caja verde #1E8E3E.
- Pronunciación: «Overton» lleva IPA /ˈobeɾton/ en `pronunciacion-ipa.json`.
- Cifras enormes en subtítulos: `subtitulos.py` convierte 450000000 en «450 millones».

### 4.1 Pantalla llena (22-12-2026, petición de Bitan para TODOS los vídeos)

Bitan aprobó el formato, pero vio la primera prueba «vacía alrededor». Desde entonces, ninguna escena se entrega con márgenes vacíos.

- **Capa de ambiente** (`components/Ambiente.tsx`), por escena en caso.json: `"ambiente": {"tipo": "mesa|gris|marino", "notas": [3 textos], "datos": [hasta 3], "iconos": [4], "gente": true}`. La escena coloca `<Detras />` entre su fondo y su contenido, así que nunca tapa el objeto principal.
- **El relleno cuenta algo del caso**: periódicos viejos, solicitud que se marca sola, barrio alrededor de las sedes, sede del Tribunal bajo la sentencia, público bajo la balanza, muro de análisis publicados en el enlace y el cierre (`<Muro />`). Nada de adornos sin relación.
- **Tres profundidades** en cada escena: fondo con textura o ciudad, objeto principal grande y detalles que se mueven.
- **Jerarquía**: el objeto principal sigue siendo lo más grande y contrastado; la franja de subtítulos (y 280-460) queda limpia, con velo si hace falta.
- **Las notas no adelantan** lo que la voz todavía no ha dicho. Los datos de las fichas salen de la fuente, igual que el guion.
- **Auditoría**: hoja de 12 fotogramas. Se rehace la escena si queda vacía una zona de más de un tercio de la pantalla, si hay texto cortado o si la marca de agua (con placa) pisa información.
- Dependencias de Python: `pip install scipy text2num`.

### 4.2 Serie «Leyes raras de la UE» (22-12-2026, piloto: caso `22-leyes-raras-espana`)

Un capítulo por país, con la misma estructura y el estilo de ESTILO.md. Escenas en `scenes/RefLeyes.tsx`, todas parametrizables:

| tipo | qué hace | beats | props |
|---|---|---|---|
| `ref_leyes` | cuatro fichas de ley sobre la silueta del país en puntos + sello VIGENTES | `vigente` | `leyes` [{n, norma, art, idea, c}], `pais` (id numérico ISO de `europa-puntos.json`, España 724) |
| `ref_corona` | libro de la norma abierto por el artículo + línea que cambia de orden | `articulo`, `leonor`, `salta` | (texto propio de España; copiarla y adaptarla para otro país) |
| `ref_multa` | móvil con publicación, sello MULTA, ticket y carpeta de reforma «DECAÍDA» | `multa`, `cajon`, `decae` | — |
| `ref_urna` | colegio electoral de noche, D-1, megáfono prohibido, rejas | `prohibido`, `carcel` | — |
| `ref_palomas` | animales que cambian de dueño al cruzar de tejado, trampa con X, hoja del código | `tuyas`, `trampa`, `codigo` | — |
| `ref_quitar` | las cuatro fichas en la mesa y rotulador: «¿cuál sobra?» | — | `leyes` |
| `ref_serie` | mapa de la UE: país del capítulo encendido, contador 1/27 y «?» en el resto | `quedan` | `pais`, `nombre`, `capital` (nombre de `puntos`) |

Estructura de cada capítulo (unos 43 s de voz): gancho con el número de leyes y «siguen vigentes» → 4 leyes, de la más polémica a la más absurda, con «uno, dos, tres, cuatro» en la voz → «¿Cuál quitarías tú?» → «Esto es solo <país>. Quedan N.» → «Mándaselo a alguien de…» (ref_enlace) → cierre que repite «leyes».

Reglas de la serie:
- **Solo normas vigentes y comprobadas en la fuente oficial** del país (boletín oficial, código consolidado). Las listas de «leyes absurdas» de internet son casi siempre bulos o normas derogadas: cada una se comprueba y las descartadas se anotan en `ficha.afirmaciones` como «descartada».
- **Polémica por los hechos, no por la opinión:** se elige la norma que más choca hoy y se cuenta exacta; la valoración la hace el público con la pregunta. Sin caras ni fotos de personas reales (siluetas).
- **Una escena nueva como mínimo por capítulo** para la ley más llamativa de ese país (los objetos del tema), además de las fijas.
- Pie con cada ley, su artículo y la pregunta por el siguiente país.

### 4.3 Atajos (25-12-2026)
- `python3 pipeline/apretar.py <id> 1.03`: recorta pausas largas y acelera un poco la voz ya grabada (máximo 1,06). Después, repetir `banda.py` y `subtitulos.py`.
- `TRAMO=220-575 node render.mjs <id>`: rehace solo esos fotogramas, sin sonido, para corregir una escena; se une al render completo con `trim` y `concat` en la conversión final.

### 4.4 Centrado en Instagram (25-12-2026)

- **Origen del fallo:** para esquivar los botones de Instagram se dejaban 230 px libres solo a la derecha, así que escenas, subtítulos y marca de agua se componían en torno a x=450 en vez de 540. El zoom de la cámara acercaba además el lado izquierdo al borde, y la cámara giraba hasta 0,8 grados.
- **Arreglo en el sistema:** `CameraRig` lleva el contenido al eje (`centro={450}` en las escenas antiguas; las nuevas se dibujan en 540 y no lo ponen), ignora `x` y `rot` salvo `libre`, y los subtítulos, la franja de datos y la marca de agua van centrados. `ZONA` (theme/tokens.ts) es simétrica.
- **Fondos:** los suelos y paredes dentro de la cámara van de x=-260 a 1340, para que el desplazamiento no deje huecos.
- **Control:** `node render.mjs <id> --centrado` (unos 10 s) mide dos momentos por escena; `PASO=30` recorre todo el vídeo. Falla si el conjunto se desvía más de 30 px del eje, si un texto queda a menos de 60 px del borde, si hay un hueco en el fondo o si una escena no se puede medir. Con `PASO` pueden salir avisos de un sello en pleno golpe de entrada: se miran y, si duran unos fotogramas, valen.
- Las escenas de vídeos ya publicados (RefSchrems, RefReloj, RefFinal, RefConstitucion, RefChorizo) no se han revisado una a una: si se reutiliza una, tiene que pasar el control.

### 4.5 Fondos rotativos (27-12-2026, Bitan: «que no se usen los tres de siempre»)

Los tres fondos de siempre (azul noche con rejilla, mesa de madera con papeles y gris con puntos) dejan de ser la opción por defecto. Ahora hay 87 fondos en la biblioteca: 48 nuevos con sitios reales, sitios del día a día, neutros de todos los colores y mesas. Se eligen por escena según lo que cuenta y van rotando de un Reel a otro.

- **Cómo:** en cada escena de caso.json, `"ambiente": { "tipo": "marino", "fondo": "CONGRESO_LEONES" }`. `<Detras />` pinta ese fondo, con movimiento y un velo suave bajo los subtítulos, en lugar del ambiente de siempre. Los subtítulos y la marca de agua cambian de tinta solos según el fondo sea claro u oscuro.
- **Elegir:** `python3 pipeline/fondos.py sugerir <caso>` propone tres fondos por escena. Mira el texto de la locución de esa escena, si la escena está dibujada para fondo oscuro o claro y lo que salió en los Reels anteriores. Con `--escribir` pone el primero en caso.json. Es un punto de partida: se cambia a mano el que no encaje con lo que cuenta la escena. Catálogo con claves y «contrasta con» en `biblioteca/fondos-catalogo.json`.
- **Reglas (casos 35-89, las comprueba `fondos.py control`):** fondo de la biblioteca en todas las escenas salvo el cierre y, como mucho, una con un fondo de siempre. Al menos 3 fondos distintos, nunca el mismo en dos escenas seguidas y ninguno de los 2 Reels anteriores. Fondo oscuro para escenas oscuras y claro para escenas claras.
- **Control automático:** `node render.mjs <id>` y `--centrado` se paran si el control falla (`SIN_CONTROL_FONDOS=1` solo para pruebas). Al terminar un render completo, los fondos se apuntan en `biblioteca/fondos-usados.json` para que el Reel siguiente no los repita.
- **Ojo con el cupo de voz:** cambiar caso.json lanza el workflow de voz. Los fondos se escriben antes del push de la voz o en el mismo commit.
- **Escenas nuevas:** siguen pintando su fondo de siempre y llamando a `<Detras />` justo después. Así el fondo de la biblioteca lo tapa cuando el caso lo pide y la escena vale para los dos casos.

### Atajos del 25-12 (tarde, Reel 29)
- `tarde` (segundos) en una escena la retrasa respecto a su ancla: sirve para que el cierre entre después del remate, y no encima.
- Los subtítulos ya no convierten «cientos», «miles» o «decenas» en cifras (salía «100 de mujeres»).
- Comprobar tipos (no hay tsconfig, `npx tsc -p .` no comprueba nada): `npx tsc --noEmit --jsx react-jsx --skipLibCheck --esModuleInterop --resolveJsonModule --module esnext --moduleResolution bundler --target es2022 --strict src/explicador/compositions/ExplainerVideo.tsx`. Los errores de `europa.json` y `recursos/` son antiguos.
- `ref_multa` es la del reparto de refugiados; la de las leyes raras pasa a `ref_multaley`.
