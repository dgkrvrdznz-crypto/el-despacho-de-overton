# Estándar maestro de producción audiovisual

Reels de El Despacho de Overton. Versión 1 (16-12-2026), escrita tras auditar el piloto de Costa contra ENEL.
Se consulta antes de escribir cada guion y se repasa la sección 10 antes de entregar cada vídeo. Se actualiza tras cada auditoría.

Cada regla lleva su tipo:
- **[R] Regla permanente**: no se rompe nunca.
- **[D] Decisión específica**: vale para un caso o una serie y puede cambiar.
- **[E] Preferencia estética**: gusto de la casa; se puede variar por caso.
- **[X] Mejora experimental**: se prueba y se conserva o se quita según el resultado.

## 0. Vídeo de referencia aprobado por Bitan

[R] El 16-12-2026 Bitan aprobó «Costa contra ENEL, versión reconstruida» (44,3 s; project-files videos/costa-contra-enel-reconstruido.mp4) con un «me encanta». Es el modelo para todos los Reels de análisis. Su receta completa está en `casos/2-costa-contra-enel/caso.json` y se copia como plantilla para cada caso nuevo.

Receta:
1. **Guion** de unas 130 palabras en 15 frases, en `voz.frases`, cada una con `vel` y `pausa`: gancho provocador con dato (0-4 s); caso con protagonista, rival y su plan (4-14 s); el rival en primera persona y con ironía, con remate lento («Así que gano yo»); giro con pausa de 0,5-0,7 s antes y después («Pero el caso llega a Luxemburgo... ni hablar»); la regla en una frase sencilla; paradoja final corta («¿Y Costa? La nacionalización siguió»); consecuencia actual precisa; pregunta de debate sobre el fondo.
2. **Voz**: Fenrir (Chirp 3 HD). Gancho y remates a 0,95-1,05; transiciones a 1,10-1,15. Whisper con 0-1 diferencias inofensivas.
3. **Planos** (unos 25, de 0,8 a 3 s), en este orden de funciones: portada con protagonista, objeto y titular → objeto con sello → mapa de contexto → mapa que se acerca al lugar con la fecha → imagen del hecho (torres eléctricas) → personaje con nombre y rol → rótulo «El plan» → objeto roto → juzgado con rótulo grande → duelo con siluetas reales de los países → línea temporal grande → sello del rival → ficha «En resumen» del primer tribunal → mapa con ruta → rótulo del tribunal decisivo → sello del remate → ficha «En resumen» de la sentencia (número y fecha reales) → mapa que se rompe → bloques de la regla → personaje resignado → objeto del principio (bucle) → balanza → hemiciclo con Sí/No y firma pequeña.
4. **Encuadre**: imagen en el 9-63% del alto (capa escalada 1,12 y bajada 90 px), subtítulos de 3 palabras en el 68-80%, palabra activa en amarillo y palabras clave con fondo rojo.
5. **Música**: `pipeline/musica.py` con anclas `musica` {giro, golpe, calma, final}: pizzicato en el caso, trémolo y redoble desde el giro, silencio y golpe orquestal en la palabra clave, piano en la calma, acorde abierto en la pregunta; atenuada 5 dB bajo la voz.
6. **Cierre**: corte a 0,5 s del final de la voz, sin cola de marca. Sonoridad cerca de -17/-16 LUFS.
7. **Pie de foto**: gancho, una línea de contexto, la pregunta, aviso de que las fichas son resúmenes, enlace en el perfil y 4-6 etiquetas.

## 1. Errores que nunca deben repetirse

| Error | Ejemplo real (piloto de Costa, primera versión) | Regla |
| --- | --- | --- |
| Fecha incoherente con el relato | «Milán, 1964» y acto seguido «Italia acaba de nacionalizar» (la ley es de diciembre de 1962). | [R] Toda fecha en voz o pantalla se comprueba contra la ficha del caso. |
| Resumen con aspecto de cita literal | Fichas de tribunales con texto resumido sin avisar; periódico inventado «LA CRÓNICA». | [R] Ningún texto en pantalla se presenta como cita si no es literal y comprobado. Los resúmenes llevan la etiqueta «En resumen». Nada de periódicos, logos ni documentos inventados que parezcan reales. |
| Afirmación más fuerte que la sentencia | «Ninguna ley española puede quitarte tus derechos europeos». | [R] El cierre dice lo que dijo el tribunal, no lo que suena mejor. Las consecuencias posteriores se atribuyen a su sentencia (p. ej. Simmenthal). |
| Emoción inventada | «Está furioso». | [R] No se atribuyen sentimientos ni frases a personas reales sin fuente. |
| Idea clave en pantalla menos tiempo del que se tarda en leer | Cita del Tribunal 0,6 s; la hoja salía en blanco. | [R] Un texto en pantalla dura al menos 0,4 s por palabra y como mínimo 2,5 s, y está escrito del todo antes de la mitad del plano. |
| Media pantalla vacía | El dibujo ocupaba el 55% superior; debajo, negro. | [R] La imagen ocupa del 9% al 63% del alto; los subtítulos, del 68% al 80%. |
| Texto ilegible en móvil | Etiquetas de 26-36 px («Tratado CEE», «Juez de paz de Milán»). | [R] Mínimo 44 px de alto de letra sobre 1920 para cualquier texto que deba leerse. |
| Plano quieto y largo | Mapa de España quieto 4,3 s en el cierre. | [R] Ningún plano pasa de 3 s sin un cambio visible (movimiento, segundo elemento o corte). |
| Remates dichos a toda velocidad | «Así que gano yo» a 293 palabras por minuto. | [R] Remates, datos y giros van más lentos que el resto (velocidad por frase en `voz.frases`). |
| Pausa larga en el sitio equivocado | 0,9 s de silencio tras «Milán, 1964», con la imagen quieta. | [R] Las pausas largas (0,5-0,7 s) solo antes o después del giro. |
| Iconos de otro sistema jurídico | Mazo de juez (EE. UU.) para el Tribunal de Justicia. | [R] Iconografía europea: sellos, togas, edificios, documentos; nunca mazo. |
| Pronunciación rota por un apaño de diccionario | «mi ley» → «Milay»; el parche «mi léy» lo empeoró. | [R] Si Whisper marca un fallo, se reescribe la frase antes de tocar el diccionario. |
| Fin muerto | 1,4 s de firma casi en silencio. | [R] Corte a 0,5 s del final de la voz; firma pequeña dentro del último plano. |

## 2. Guion ideal

- [R] 30-45 s y cuatro fases: gancho 0-5 s, caso 5-15, explicación 15-35, cierre 35-45 (reglas de Bitan).
- [R] El gancho nunca empieza por «Hola» ni presenta el tema; es una provocación, una broma o un dato que sorprende.
- [R] Cada frase se justifica: o hace avanzar el conflicto o explica la regla. Si no, fuera.
- [R] Rigor: todo dato sale de la ficha del caso (`ficha` en caso.json) con su fuente. Las simplificaciones se apuntan en `ficha.simplificaciones`.
- [R] Unas 120-135 palabras para 40-45 s a la velocidad de Fenrir.
- [E] Ironía en boca del rival («la ley es mía, y es más nueva que el Tratado. Así que gano yo»).
- [E] Un giro con «Pero...» hacia el segundo 20 y una paradoja al final (Costa perdió lo suyo y ganó la regla para todos).
- [R] La pregunta final divide opiniones sobre el fondo jurídico, no sobre una anécdota. Ejemplo: «¿Debería un Parlamento poder saltarse lo pactado en Europa?» en vez de «¿Tú habrías pagado?».

## 3. Naturalidad de voz

- [D] Voz oficial: Google Chirp 3 HD Fenrir (elegida por Bitan). Solo tramo gratuito; Gemini-TTS solo con su permiso.
- [R] Dirección por frase en `voz.frases`: `vel` 0,95-1,05 en gancho, remates y giro; 1,10-1,15 en transiciones. `pausa` 0,15-0,35 normal; 0,45-0,7 antes y después del giro.
- [R] Objetivo de media: 170-190 palabras por minuto; ninguna frase clave por encima de 230.
- [R] Whisper debe reconocer el guion con 0-1 diferencias inofensivas (uniones como «saltárselo»).
- [X] Las preguntas cortas («¿Y Costa?») se escriben para entenderse como pregunta aunque la voz no suba el tono, porque Chirp 3 HD no deja controlar la entonación.

## 4. Dirección visual

- [R] Composición vertical: imagen 9-63% del alto, subtítulos 68-80%, nada importante en el 20% inferior (interfaz de Instagram) ni en los laterales extremos.
- [R] El primer fotograma sirve de portada: protagonista u objeto central + titular grande («La factura que cambió Europa»).
- [R] Variedad: no repetir el mismo recurso más de dos veces; el mismo personaje, como máximo dos apariciones con gestos distintos.
- [R] Lo que se ve ilustra lo que se oye en ese momento (Italia se representa con Italia, no con un edificio).
- [R] Sin caras reales ni logos ajenos; personajes como siluetas ilustradas.
- [R] Marca de agua (regla de Bitan, 16-12): símbolo «El marco» pequeño arriba a la derecha durante todo el vídeo y, en los 3 últimos segundos, el símbolo con «eldespachodeoverton.es». Lo pone `MarcaDeAgua` en `src/Reel.tsx` en todos los vídeos.
- [E] Estética «noticiario» para casos de los años 60: sepia, grano, papel. Cada caso nuevo elige su estética en `estilos/temas.ts`.

## 5. Montaje

- [R] Cortes en la primera sílaba de la palabra ancla (`en` del plano).
- [R] Planos de 0,8 a 3 s; más largos solo con movimiento interno continuo.
- [R] Golpe visual (destello, temblor) solo en giros y remates, no en todos los cortes.
- [E] Motivo que vuelve: la factura aparece al principio y en el cierre para dar forma de bucle.

## 6. Música y sonido

- [D] Música generada con `pipeline/musica.py` (FluidSynth + FluidR3_GM, licencia MIT), sincronizada con anclas `caso.musica`: subida desde el giro, silencio y golpe en la palabra clave, piano en la calma, acorde abierto en la pregunta.
- [R] Música 12-15 dB por debajo de la voz y atenuada 5 dB mientras se habla. Total del vídeo cerca de -16 LUFS.
- [R] Efectos solo donde hay acción visible (sello, golpe, papel). Volumen 0,4.
- [X] Sustituir los efectos sintéticos por grabaciones libres cuando Wikimedia Commons deje de limitar las peticiones.

## 7. Retención

- [R] Algo cambia en pantalla al menos cada 3 s.
- [R] Un bucle abierto antes del final («¿Y Costa?») que se cierra en menos de 5 s.
- [R] El último plano enlaza con el primero para que la repetición parezca continua.
- [R] Las caídas de atención que se señalen son inferencias del montaje, nunca datos de audiencia, hasta tener estadísticas reales de Instagram.

## 8. Calidad narrativa

- [R] Un protagonista, un rival y un conflicto claros en los primeros 15 s.
- [R] La regla jurídica se dice en una frase que entienda alguien sin formación jurídica («si chocan, gana el Derecho europeo»).
- [R] La consecuencia actual se cuenta con precisión y, si viene de otra sentencia, sin atribuírsela a esta.

## 9. Difusión

- [R] Pie de foto con: frase gancho, una línea de contexto, la pregunta de debate, aviso de que las fichas son resúmenes, enlace a la web en el perfil y 4-6 etiquetas.
- [R] No se predicen visualizaciones ni alcance. Tras publicar, se apuntan los datos reales (retención media, repeticiones, comentarios) en este estándar.
- [D] Nada se publica en Instagram sin el visto bueno explícito de Bitan hasta que él diga lo contrario.

- [D] Vídeos promocionales del propio medio: tema `institucional`, capturas reales de la web (recurso `web`) y presentación con el símbolo (recurso `marca`). Solo se anuncian planes de futuro que Bitan haya dicho.
- [R] Las palabras largas (dominios) se muestran más pequeñas en los subtítulos para que no se salgan.

- [D] Noticias («La UE en 30 segundos»): tema según el asunto (p. ej. `alerta` para fraude y consumo), ficha con la nota oficial (URL y fecha del pleno), «En resumen» en toda ficha de documento, y pie con la fuente y la frase «contado con nuestras palabras». Nunca decir que una norma ya se aplica si solo se ha aprobado: indicar el plazo.
- [R] En temas oscuros, los sellos van sobre fondo oscuro (no papel claro): el blanco repentino rompe la estética (fallo visto en el Reel de pagos, 17-12).
- [R] Textos dentro de pantallas simuladas (móvil) ≥ 44 px; el móvil ocupa al menos 700 px de ancho.
- [R] Antes de montar la hoja de fotogramas, borrar los fotogramas viejos de `salida/` (se coló uno de otro vídeo).

## 10. Checklist antes de entregar

1. Fechas, nombres y números de la voz y la pantalla coinciden con la ficha.
2. Ningún resumen parece cita literal; cada ficha de sentencia lleva «En resumen», fecha y número.
3. Duración 30-45 s; las cuatro fases caen en su tramo.
4. Informe de voz: 0-1 diferencias inofensivas; ninguna frase clave por encima de 230 palabras por minuto.
5. Hoja de fotogramas cada 0,5 s revisada: ningún texto cortado por los bordes, ninguno por debajo de 44 px, ningún plano quieto de más de 3 s.
6. Cada texto en pantalla se puede leer entero en el tiempo que dura.
7. Sonoridad entre -17 y -15 LUFS; música por debajo de la voz.
8. Último fotograma: pregunta + símbolo y «eldespachodeoverton.es»; marca de agua visible durante el vídeo; sin cola muerta.
9. Pie de foto escrito y revisado.
10. Auditoría con puntuaciones de 1 a 10 en los 15 apartados; todo lo que quede por debajo de 8 se rehace si es viable, y lo que no, se explica.

## Retención y viralidad (Bitan, 17-12: «buena información, pero aburridos»)
Referencia: vídeo de un creador que Bitan pasó el 17-12 (52 s, animación a pantalla completa, un corte cada ~2 s, una metáfora visual por frase). Se puntúa APARTE del resto y manda sobre él: si un apartado sale <8, se rehace el guion antes de producir.
1. [R] **Gancho de 1 s**: la imagen más fuerte y de qué va, con un ejemplo de la vida real o un hipotético con alguien conocido («Imagina que Cristiano no hubiera podido fichar por el Madrid…»). Tiene que ser jurídicamente exacto. Ni fechas, ni nombres de asunto, ni «En 1960» en los primeros 5 s.
2. [R] **Qué está en juego para quien mira** antes del segundo 5: dinero, trabajo, móvil, viajes, fútbol...
3. [R] **Cadena de preguntas**: cada frase responde a la anterior y abre otra. En caso.json, cada frase lleva «abre» (la pregunta que deja en el aire). Si una frase no abre nada, se corta o se fusiona.
4. [R] **Una metáfora visual por frase**, en movimiento todo el rato: corte o cambio fuerte cada ≤2 s, y ninguna tarjeta de texto quieta más de 2 s. Las citas de la sentencia van como mucho una vez y en corto.
5. [R] **Final que enlaza con el principio** para que el vídeo vuelva a empezar sin notarse (la última frase completa la primera).
6. [R] **Motivo para enviarlo**: sorpresa, indignación o miedo, y una llamada a mandárselo a alguien concreto («mándaselo a tu amigo que…»). Según el propio vídeo de referencia, que lo envíen es lo que más lo lleva a desconocidos.
7. [D] Prueba del pulgar: mirando solo los fotogramas del 0 y 1 s, ¿pararía yo de deslizar? Si no, se rehace el gancho.
8. [E] Datos reales: en cuanto haya permiso de estadísticas, mirar la retención a 3 s y los envíos de cada Reel, y ajustar esta sección con ellos.

## Repertorio (regla de Bitan, 17-12)
[R] Cada vídeo estrena al menos 4 recursos nuevos y NO repite de un vídeo a otro el mismo recurso para el mismo tipo de idea (fecha, cifra, móvil, tribunal, pregunta final...). Antes de elegir planos, mirar esta tabla. Se repiten demasiado: rótulo con radar para fechas, móvil, sello, balanza, hemiciclo Sí/No.

| Idea | Costa (2) | Pagos (3) | Van Gend (4) | Bosman (6) |
|---|---|---|---|---|
| Gancho / cifra | factura | movil llamada | contador | camiseta |
| Fecha / lugar | rotulo | rotulo | mapa ruta | camiseta 1990 |
| Conflicto | duelo | movil falso | aduana, atriles, tachado | sueldo, traspaso, sobre, escudos |
| Cita oficial | documento | documento | documento ×2 | (ninguna) |
| Sentencia / decisión | mazo, sello | pregunta hemiciclo | puerta, candado | tarjeta roja |
| Efecto hoy | mapa espana | lista | invoca, tachado | campo, cupo, marcador |
| Pregunta final | pregunta Sí/No | pregunta | encuesta | porterias |

Recursos sin estrenar todavía: ninguno; inventar nuevos para el siguiente. Temas usados: noticiario (2, 4), alerta (3), institucional (0), estadio (6).

## Registro de auditorías

| Fecha | Vídeo | Resultado |
| --- | --- | --- |
| 16-12-2026 | Costa contra ENEL, primera versión con Fenrir (41,7 s) | 4 defectos críticos, 7 importantes, 6 moderados y 4 menores. Rehecho. |
| 16-12-2026 | Costa contra ENEL, versión reconstruida (44,3 s) | Aprobado por Bitan («me encanta»). Vídeo de referencia. Publicado en Instagram el 16-12. |
| 17-12-2026 | Noticia: nuevas normas de pagos contra el fraude (41,9 s) | Ronda 1: textos del móvil pequeños, sellos en blanco sobre tema oscuro, hemiciclo quieto 4 s. Corregido (móvil más grande, sello oscuro, ficha «En resumen» de la nota). Notas: guion 8, voz 7, visual 8, montaje 8, música 6, claridad 9. |
| 16-12-2026 | Reel promocional del medio (43,6 s, `casos/0-promo`) | Tema «institucional» con los colores de la web y capturas reales. Auditoría: textos que se salían (dominio en subtítulos, lema, rótulos) corregidos; cierre con la marca en vez de captura para que la web no se solape. Pendiente de visto bueno. |
| 17-12 | Van Gend en Loos (extra) | 19 recursos nuevos; voz 49 s → atempo 1,08 (45,4 s); fallos de encuadre (atriles oscuros, título bajo marca, abogado bajo) corregidos | flujo de voz ahora genera todos los casos cambiados en un push |
| 17-12 | Bosman (extra) | tema estadio; voz 51,5 s → atempo 1,10 (46,8 s); marcador desbordado, campo bajo marca, tarjeta con texto cortado, balón sobre la web corregidos | 47 s, 2 s sobre el máximo |
