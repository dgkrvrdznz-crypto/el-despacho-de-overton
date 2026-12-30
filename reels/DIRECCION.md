# Dirección creativa de los Reels: la voz dirige el vídeo (Bitan, 25-12-2026, 14:19)

**Se lee antes de cada guion.** Texto completo de Bitan: su mensaje del 25-12-2026 a las 14:19 en el chat del proyecto (cmsg_014w6hCjasytkdc4aPW3shtZ1wwsPNBv5WFihp8fyiq2ao). Manda en guion, interpretación, montaje y auditoría. La identidad visual (ESTILO.md) y el centrado no cambian.

Idea central, en sus palabras: «El guion debe estar escrito para ser interpretado, no simplemente para ser leído» y «La voz debe dirigir el vídeo y el vídeo debe reforzar la voz».

## 1. Orden de trabajo (no hay fases sueltas)
1. **Concepto.** Tema, datos comprobados y objetivo. En `brief.md`, la lista de oportunidades: qué es absurdo, qué indigna, qué sorprende, dónde hay que ponerse serio.
2. **Partitura.** Una tabla en `brief.md` con una fila por frase: texto · tono · palabra con énfasis · silencio · **qué hace la imagen en ese instante** · música. Si una frase no tiene respuesta visual, se cambia la frase o la escena antes de generar nada.
3. **Voz.** Se genera una vez (cupo: 10 audios al día, compartido).
4. **Medir.** `expresion.py`: cadencia, tono, silencios y sincronía con la imagen.
5. **Montar sobre la voz real.** Los beats se anclan a las palabras tal como han salido.
6. **Volver atrás si mejora.** Silencios y ritmo se retocan gratis con `interpreta.py`. Si una frase no funciona, se reescribe y se gasta otro audio: como mucho dos generaciones por Reel, salvo fallo.
7. **Revisión completa** (apartado 5) y corrección.

## 2. Tonos
| Tono | Cuándo | Qué hacen cámara, luz y música (automático) | Qué debe hacer la escena |
|---|---|---|---|
| ironia | contradicción entre lo dicho y lo hecho | se acerca despacio; música al 70 % | un objeto desmiente la frase |
| sarcasmo | falsa admiración | golpe seco en la clave; música al 60 % | celebración ridícula: medalla, confeti, sello |
| indignacion | abuso o incumplimiento **probado** | golpe con sacudida, bordes oscuros; música sube | algo se rompe, cae o se estampa |
| incredulidad | absurdo, vergüenza ajena | se aleja; música al 55 % | la escena se queda parada un instante |
| sorpresa | revelación, giro | salto rápido; música sube | aparece lo que nadie esperaba |
| gravedad | víctimas, derechos, muerte | casi quieta, bordes oscuros; música a la mitad | una sola imagen, sin chistes |
| expectacion | justo antes de la revelación | se acerca, se oscurece; música al 45 % | algo a medio abrir |
| complicidad | hablarle a quien mira, el «mándaselo» | neutra | gesto cotidiano |
| contundencia | dato que tiene que quedarse, remate | golpe corto | la cifra o la palabra, sola |

Lo automático es el fondo común. El chiste o la revelación los pone siempre la escena.

## 3. Escribir para esta voz
- La palabra importante va **al final** de la frase o justo después de un silencio.
- Se alternan frases de 2 a 5 palabras (golpe) con otras de 12 a 18 (preparan). Nunca tres seguidas de la misma longitud.
- Entre tres y cinco tonos por vídeo y ninguno de más de 9 s. No se meten todos ni se cambia porque sí: cada cambio responde a algo del contenido.
- Un silencio de 0,4 a 0,7 s antes de la revelación principal, y como mucho tres así en todo el vídeo. El primero nunca antes del segundo 2, salvo que sea el gancho.
- Un énfasis por frase como máximo, y unos 6 u 8 en total. Si todo se subraya, no se subraya nada.
- Vocalizaciones (`<chuckle>`, `<sigh>`, `<pff>`): cero o una por vídeo.
- Fuera lo difícil de decir: siglas seguidas, choques de sonidos, incisos largos, cifras con decimales que se puedan redondear sin mentir.
- Estructura de apoyo, no plantilla: gancho, contexto rápido, desarrollo, escalada, momento expresivo y remate. Se cambia el orden y el tipo de remate de un vídeo a otro.
- **Límites:** la ironía y la indignación van contra decisiones e instituciones, nunca contra víctimas ni colectivos, y con la misma dureza para todos los partidos. El tono no puede afirmar más que la fuente: si el dato es «incumplió en parte», la voz no canta victoria.

## 4. Cómo se escribe en caso.json
```json
{"t": "Venían de un solo país. ‖{0.6} *Alemania*.", "tono": "expectacion", "ritmo": 0.94, "silencio": 0.3}
```
**Desde el 30-12-2026 no se usan `‖`, puntos suspensivos ni silencios largos: a Bitan le suenan rarísimos. `interpreta.py` los recorta.**

`*palabra*` énfasis · `‖` respiración corta · `‖{0.6}` silencio exacto · `silencio` al acabar la frase · `ritmo` de 0.85 a 1.1. Sin estos campos todo funciona como antes. Con la voz de reserva (Fenrir) no hay tonos en la voz, pero sí silencios, ritmo, énfasis de cámara y música.

```
# tras traer la voz del workflow (voz-concierge-4/<id>/, con voz-base.wav y palabras-base.json)
python3 pipeline/interpreta.py <id>      # monta silencios y ritmo; se repite gratis
python3 pipeline/banda.py <id> && python3 pipeline/subtitulos.py <id>
python3 pipeline/expresion.py <id>       # mide variedad y sincronía
node render.mjs <id> --centrado          # y luego hoja de fotogramas y render
```
`expresion.py` mide tono, volumen y velocidad, pero no sabe si algo suena irónico. Claude no puede oír: al entregar se dice qué se ha medido y nunca «suena irónico».

## 5. Auditoría final (cada «no» se corrige antes de publicar)
1. ¿Se aprovecha la voz: tres tonos o más, con motivo?
2. ¿El guion está escrito para decirse en voz alta?
3. ¿Cada cambio de tono tiene respuesta en la imagen a menos de 0,5 s?
4. ¿Los silencios muestran algo o preparan algo?
5. ¿Voz e imagen se contradicen sin querer?
6. ¿Hay al menos un momento que alguien contaría a un amigo?
7. ¿El remate cierra lo que abrió el gancho?
8. ¿La música respira con la voz y nunca la tapa?
9. ¿Alternan momentos intensos y calma, sin cortar a mitad de una frase importante?
10. ¿La estructura y el tipo de chiste son distintos de los dos Reels anteriores?

Se suma a la rúbrica de ESTANDAR.md (85/100): un «no» en 1, 3, 5 o 7 bloquea la publicación automática.

## 6. Lo que se ha medido de la voz (26-12-2026, tres audios reales del otro hilo; medición, no escucha)
- Un audio con varios tonos funciona y mantiene la misma voz. `<chuckle>` y `<sigh>` no se leen como palabras.
- Con tonos dura más: 38,9 s ya acelerado frente a unos 30. **Guion de 95 a 105 palabras**, no 118.
- «gravedad» no frena sola: frase corta y silencio (o `ritmo` 0.95).
- «indignacion» no suena más fuerte que «sorpresa»: `*énfasis*` y frases muy cortas.
- La ironía con «levanta una ceja» sonaba a pregunta: corregida en TONOS. Comprobar en la transcripción que las frases irónicas no salen con «¿?».

## 7. Música y pausas (corrección de Bitan, 26-12-2026)

«Hay ciertos momentos de vídeo donde la música se para y las pausas son rarillas.» Medido en el Reel 31: la música caía al 12 % en las 16 pausas marcadas, y además se callaba 0,35 s antes del giro. Y cada pausa pedida se sumaba a la que ya trae la voz: pedíamos 0,45 s y se oían hasta 0,8.

- La música **nunca se para**. Sostiene las pausas; con el tono solo varía entre el 80 y el 110 %, con transiciones de un segundo. Esto sustituye los porcentajes de la tabla de tonos.
- Antes del giro baja un poco y vuelve; no hay corte.
- `interpreta.py` limita la pausa **total** que se oye: 0,5 s en las tres más largas y 0,3 s en el resto. Se marca menos y se deja que la voz respire.
- Al auditar: medir los huecos de la voz y comprobar que la música sigue sonando en cada uno.

## 8. Comienzo de todos los Reels (Bitan, 27-12-2026)

«Quiero que sean así todos los comienzos de los vídeos, con ese tipo de declaraciones polémicas, también los de derecho internacional.» Se aplica a los dos Reels diarios a partir del 27-12 a las 19:00 (el de Grecia ya estaba aprobado).

- El primer segundo es una **declaración muy polémica**. Se alternan dos tipos: una cita real (persona, cargo, medio y fecha en pantalla; literal en al menos dos fuentes) o una exageración nuestra que el propio vídeo desmonta y rotula como exageración.
- **Nunca se inventa una cita.** Si se recorta, la frase completa va en pantalla o en el pie, y el recorte no cambia el sentido.
- El titular y el gancho son **afirmaciones, no preguntas**. En política española llevan «En España» siempre que encaje.
- Después se explican **las dos partes** con sus mejores argumentos. No se elige bando: la misma dureza para todos, y se alterna a quién le toca la crítica inicial.
- **El gancho lo escribe Bitan** (27-12: «tú sigues el guión en base a la frase de apertura que ponga yo»). Está en el campo `gancho` del gestor. Si tiene texto, es la primera frase, palabra por palabra, y el guion nace de ella; no se cambia para subir la nota de hookscore. Si contiene un dato falso o una cita sin comprobar, se le avisa antes de grabar. Si está vacío al empezar, lo pone Claude y el vídeo sale igual («si no pongo la frase, utilízala tú»). Se relee antes de grabar la voz y antes de publicar.
- **Si `gancho` está vacío, se usa `gancho_claude` literal** (Bitan lo ve en la tarjeta: «Si no escribes nada, usaré: …»). Para cambiarlo, se cambia antes en ese campo. Esto manda sobre lo de improvisar uno y guardarlo en `notas_claude` que dicen las tareas diarias. Al preparar el resumen de un Reel se escribe también su `gancho_claude`, con los datos comprobados antes de grabar.
- **Ajuste del 27-12, 13:56 (manda sobre lo anterior y sobre el texto de las tareas diarias):** la frase de Bitan se puede retocar un poco si está mal escrita o no encaja con el guion («es como una especie de modelo a seguir»), sin cambiar la idea. La versión retocada va en `gancho_final`; `gancho` no se toca. Los ganchos de Claude imitan los suyos: 5-10 palabras, afirmación rotunda, lenguaje de la calle, sin cifras ni nombres de normas, a menudo una exageración que el vídeo matiza («Europa nos ha mentido a todos», «Las empresas saben todo de ti»).
- **Ni de izquierdas ni de derechas** (27-12): muy polémico, «pero nunca en favor de un partido». Antes de publicar, repasar los últimos cinco Reels españoles: la crítica inicial tiene que estar repartida.
- **Las dos posturas pesan lo mismo** (Bitan, 28-12-2026, 10:10: «En vez de bajar el tono yo creo que simplemente habría que mostrar las dos posturas no solo una y sin defender a una más que la otra»). El tono polémico y los ganchos siguen igual. **Control obligatorio de equilibrio** en todo Reel con dos posturas, con los tiempos reales de `palabras.json`:
  1. Segundos de cada lado, sin contar el gancho ni la petición: el menor tiene al menos el 80 % del mayor.
  2. El mismo número de argumentos, a su mejor nivel, con dato o cita y fuente en cada lado.
  3. La misma energía: el sarcasmo y la ironía no van solo contra uno, y la defensa no se rebate en la frase siguiente.
  4. Las promesas y las últimas palabras van repartidas; el cierre no se inclina.
  5. El pie también: el mismo número de puntos para cada lado.
  Si falla uno, se corrige antes de publicar. El resultado se anota en la fila del registro.
- **Medio neutral** (Bitan, 28-12-2026, 11:56 y 11:58; vale para TODOS los Reels, los de las 12:00 y los de las 19:00). Va al final, sin pantalla añadida ni alargar el vídeo:
  1. La petición de compartir («Mándaselo a…») usa siempre la escena `ref_enlace`, que ya lleva escrito: «Medio neutral · Sin afiliación a partidos · Debate con respeto · Faltas de respeto, no». La frase de la voz dura al menos 1,8 s para que se lea; si dura menos, se alarga la frase o la pausa.
  2. El cierre `ref_cierre` lleva «Solo publicamos datos objetivos, sin opinión» bajo el nombre del medio.
  3. El pie lleva siempre, antes de las fuentes: «Somos un medio neutral, sin afiliación a ningún partido: publicamos datos objetivos, no opiniones. Aquí se debate con respeto; las faltas de respeto no se toleran.»
  4. El guion y el pie lo cumplen: ninguna frase da la opinión del medio.
  5. El pie entero, con esa línea, no pasa de 2.200 caracteres: Instagram rechaza el vídeo si se pasa (ocurrió con el Reel 36).

## 9. Noticias de última hora (Bitan, 28-12-2026)

«Es esto a lo que tienes que estar atento […] si para la próxima vez sucede algo así, sigue esta estructura de guión, dando datos objetivos, con un gancho al principio que no dé mucha información, que sea como lo que no te cuentan de…» Modelo: el Reel de Cuba (`casos/36-noticia-cuba`). Vale para las noticias gordas internacionales y de España.

1. **Gancho corto que no destripa la noticia:** «Lo que está pasando en Cuba y nadie te cuenta». Dice el lugar o el asunto, nunca el desenlace. Sin víctimas en el gancho.
2. **Contexto:** cómo se vive allí o cómo era la situación antes, con dos o tres datos cotidianos y su fuente.
3. **Los hechos:** qué ha pasado, cuándo y quién lo confirma. Lo que no se sabe todavía se dice.
4. **Qué dice el derecho:** la norma concreta. «Incumple» solo como hecho si lo recoge una resolución o una sentencia; si no, va con el nombre de quien lo afirma.
5. **Las posturas,** con el mismo peso (§8), y el cierre de medio neutral.

**Nombres primero y sin esperar** (Bitan, 30-12-2026 20:23: «sube el video nada más lo tengas y prioriza nombres y personajes importantes»): entre noticias parecidas va antes la que tenga un personaje o una institución conocidos, y se le ve en los primeros 5 segundos. Se publica en cuanto supera el control; si está lista a partir de las 22:00, sale a las 8:00 del día siguiente y el Reel diario sigue a las 19:00 (Bitan, 20:25).

Solo datos objetivos: cada valoración («dictadura», «agresión», «legítima defensa») lleva el nombre de quien la hace. Las cifras que cambian llevan fecha y hora, y se vuelven a comprobar justo antes de publicar.
