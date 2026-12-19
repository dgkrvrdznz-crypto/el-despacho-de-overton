# Formato «explicador»: instrucciones (versión del 19-12-2026)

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
6. **Zonas seguras:** nada importante por encima de y=250, a la derecha de x=850 ni por debajo de y=1500.
7. **Mezcla final:** `loudnorm I=-15 TP=-2` + `alimiter` a 192 kHz (ver `auditoria`). `qa.py` debe salir sin bloqueos (30 o 60 fps).
8. **Revisión antes de dar nota:** hoja de fotogramas (`T=… node render.mjs <id> --fotogramas`) de cada escena y beat. Corregir solapes, textos cortados y huecos vacíos. La nota se da con defectos concretos; nunca se pone un 10 automático.
9. **No publicar** sin el sí de Bitan en tarjeta.
