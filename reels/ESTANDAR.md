# Estándar maestro de producción audiovisual

> **25-12-2026:** guion, voz y montaje se diseñan juntos según **DIRECCION.md** (dirección creativa de Bitan). Donde choque con lo de abajo sobre guion, voz o ritmo, manda DIRECCION.md.

Reels de El Despacho de Overton. Versión 1 (16-12-2026), escrita tras auditar el piloto de Costa contra ENEL.
Se consulta antes de escribir cada guion y se repasa la sección 10 antes de entregar cada vídeo. Desde el 17-12 el método de trabajo (16 fases, puertas y rúbrica de 100) es el de la sección «Manual maestro». Se actualiza tras cada auditoría.

Cada regla lleva su tipo:
- **[R] Regla permanente**: no se rompe nunca.
- **[D] Decisión específica**: vale para un caso o una serie y puede cambiar.
- **[E] Preferencia estética**: gusto de la casa; se puede variar por caso.
- **[X] Mejora experimental**: se prueba y se conserva o se quita según el resultado.


> **ESTILO VISUAL DEFINITIVO (Bitan, 22-12-2026): lee [ESTILO.md](ESTILO.md) antes de cada vídeo.** La referencia permanente es el Reel de Google Spain v2. Manda en todo lo visual sobre cualquier sección de este documento.

## PUBLICACIÓN AUTOMÁTICA (Bitan, 22-12-2026, 16:06, tarjeta «Automático si supera el control»)

**Carruseles PARADOS desde el 28-12-2026** (Bitan, tarjeta «Pararlos»: solo llegaban a 15-17 cuentas). No se hacen, aunque lo diga otra parte de estos documentos.

Los Reels diarios se publican sin pedir el sí para cada uno. Bitan los ve cuando ya están en Instagram. **Sustituye** a toda norma anterior de estos documentos que exija su sí en tarjeta para esos vídeos.

- **Control:** rúbrica ≥85/100 con sus mínimos y sin bloqueos, equilibrio entre las dos posturas (DIRECCION.md §8, cinco puntos), entretenimiento ≥8, visual ≥8 (ESTILO.md §5) y todos los datos comprobados en la fuente. La nota se pone con defectos concretos y no se infla para que pase.
- **Si lo supera:** se publica hacia las 12:00 (Madrid). Luego se manda a Bitan el enlace con las notas.
- **Si no lo supera, o queda duda sobre un dato:** no se publica. Se rehace y, si sigue sin llegar, decide Bitan con una tarjeta.
- **Siguen necesitando su sí:** encargos, pruebas, promocionales y vídeos de personajes. Las PR las fusiona siempre Bitan.
- Antes de publicar se mira si Bitan ha escrito algo que lo pare. Si dice «para», vuelve el sí por vídeo.

## PRIORIDAD ABSOLUTA: skills obligatorias (Bitan, 18-12, norma permanente)

Todos los vídeos para Instagram se hacen con **/instagram-agent:ig-reel**, **/instagram-agent:ig-story** y **/marketing-skills:ab-testing** (ig-reel añadida por Bitan el 18-12 a las 17:40). Se cargan con la herramienta Skill al empezar cada vídeo, se leen enteras y se aplican en todas las fases. **Mandan sobre todo lo demás de este documento**: si algo choca, se aplica la skill y se adapta nuestro método; el resto del sistema (16 fases, rúbrica de 100, auditoría de entretenimiento, repertorio, registro) sigue vigente. Si una skill no se puede cargar, se dice expresamente y no se afirma haberla usado. Solo la ley, la veracidad (no inventar) y las reglas de seguridad de Bitan (sí con tarjeta, nada de caras reales) quedan por encima, y ninguna skill las contradice.

Comprobación antes de cada vídeo: las tres skills cargadas · instrucciones relevantes anotadas en brief.md · aplicadas en el proceso · ningún criterio suyo sustituido por preferencias nuestras.

### ig-reel (forma del Reel)
- **Ganchos:** 3 fórmulas distintas de hooks.json (26 fórmulas), cada una con frase hablada y rótulo en pantalla aparte. Se puntúan con `hookscore.py`; si el mejor saca menos de 50, no hay gancho. El puntuador solo entiende inglés: se puntúa una **traducción fiel** al inglés y se dice así en el brief. Nuestra puntuación /25 se mantiene como segunda opinión (gana hookscore si discrepan).
- **Forma:** 0-2 s gancho (movimiento en el primer fotograma) · 2-7 s lo que está en juego · cuerpo con una idea por beat y cambio de plano en cada beat · últimos 3 s el pago y UNA sola petición · última frase con eco de una palabra del gancho (bucle). 15-45 s.
- **Beats:** `beats.py guion.txt --target <s>` hasta que no queden avisos (gancho >3 s, beat >4 s, tramo sin nada concreto, sin bucle). **Ningún plano de más de 4 s** (sustituye a la tolerancia anterior).
- **Rótulo del gancho:** en pantalla desde el fotograma 1, 6 palabras o menos (campo `gancho_pantalla` del caso). Rótulos de 6 palabras o menos.
- **Zona segura 1080x1920 (25-12-2026):** simétrica: lo importante entre x=140 y x=940 y entre y=285 y y=1440. Sustituye a los «230 px libres a la derecha», que descentraban todo. Control obligatorio antes de publicar: `node render.mjs <id> --centrado` (EXPLICADOR.md §4.4).
- **Voz:** perfil en ~/.claude/instagram/voice.md (escrito a partir de nuestros Reels publicados). Guion pasado por /instagram-agent:ig-human antes de grabar.
- **Números antes que adjetivos; nunca inventar.** Coincide con nuestra regla.
- Registro en ~/.claude/instagram/log.md (fecha, fórmula, primera frase) cuando Bitan dice sí.

### ig-story (Stories que acompañan a cada Reel)
- Pensada para Stories, no para Reels. De ella se aplica al Reel: **mano o cara en el primer fotograma** (dibujada: nunca caras reales), una idea por plano, hablar a una sola persona («tú»).
- Con cada Reel se entrega una **secuencia de Stories de 3 a 7 pantallas** (apertura con mano, contenido, petición en la pantalla 4 con un sticker: cuestionario si hay un error común, encuesta o caja de preguntas; cierre). Texto entre y=250 e y=1600. Nunca compartir el Reel en Stories sin comentario: decir por qué merece la pena. Las sube Bitan (la API no publica stickers). Fichero: project-files videos/stories/<fecha>-<tema>.md.
- Las respuestas de la caja de preguntas se guardan como ganchos futuros (fórmula #16 de ig-reel).

### ab-testing (mejora con datos)
- **Una sola variable por vídeo**, con hipótesis escrita: «Porque [observación], creemos que [cambio] causará [resultado] en [público]. Lo sabremos cuando [métrica]». Métrica principal (por defecto, retención media o reproducciones a 3 s), secundarias (compartidos, guardados) y de control (que no empeoren los comentarios negativos ni los dejados de seguir).
- Sin muestras suficientes no hay ganador: con nuestro volumen los resultados son **orientativos** y se etiquetan así. No se mira a mitad ni se cambia el vídeo durante la prueba.
- Registro en reels/EXPERIMENTOS.md (hipótesis, variable, métricas, resultado, decisión, patrón). Prioridad de la cola de hipótesis por ICE.
- Hasta que llegue el permiso de estadísticas de Meta no se puede medir: se registran las hipótesis y se mide al llegar.

## DIRECCIÓN VISUAL OBLIGATORIA (Bitan, 18-12, directiva permanente)
> **Sustituida en parte el 22-12 por [ESTILO.md](ESTILO.md).** Ya no vale la dirección de arte ni la paleta distinta por vídeo, ni `caso.arte`. Siguen vigentes la prohibición de vídeos pobres y la auditoría visual (≥8).

Bitan: los Reels eran «sosos, planos, minimalistas, monótonos». Desde el 18-12 ningún vídeo se da por terminado si es visualmente pobre, aunque guion y técnica estén bien. Convive con la norma de las skills (que sigue mandando en guion, gancho, ritmo y Stories); esta directiva manda en la imagen.

**Antes de montar, cada caso define su dirección de arte en `caso.arte`** (y en brief.md): identidad visual, paleta (escenas por sección + 3-4 acentos + tinta), tipografía principal (Outfit 900 para titulares) y secundaria (Geist Mono para rótulos, Instrument Serif para documentos), recursos, estilo de animación, estilo de subtítulos, momentos de impacto y cómo se diferencia cada sección (color de escena + rótulo de sección numerado).

**Herramientas (src/Arte.tsx, se activan con `caso.arte`):**
- Escenario continuo: degradado rico por sección, focos de color que derivan, banda diagonal, trama de puntos y luz. Los fondos propios de los recursos se vuelven transparentes; `"fondo": "propio"` en un plano conserva el del recurso (p. ej. el mar de `ruta`).
- `titular` por plano: tipografía cinética palabra a palabra, estilos `bloque`, `contorno` o `cinta`, color de acento. No repetir la frase de la voz: palabra clave, cifra o idea.
- `marcas` por plano: círculo, flecha, subrayado o caja dibujados a mano, en coordenadas del recurso (siguen a la cámara).
- `trans` por plano: `zoom`, `empuje`, `barrido` (cortinilla de color), `giro` o `corte`; por defecto alternan.
- `impacto`: sacudida + ondas de color en los golpes del guion.
- Cámara más viva: acercamiento, alejamiento, paneo y picado alternos.
- Subtítulos con personalidad: la palabra salta al sonar, las palabras clave crecen y rotan entre los acentos, banda teñida con la tinta de la paleta.
- Paleta distinta en cada vídeo: no repetir la del anterior.

**Auditoría visual (obligatoria, se anota en el registro):** ¿atrae desde el primer segundo? ¿riqueza gráfica suficiente? ¿la paleta tiene personalidad? ¿hay tramos planos o monótonos (más de 2 s sin un cambio visual)? ¿variedad de composición? ¿subtítulos con personalidad? ¿cada elemento gráfico aporta? ¿parece profesional o solo funcional? ¿momentos memorables? ¿dirección de arte clara? ¿mejoraría mucho con más recursos? Si algo falla, se corrige antes de entregar. Puntuación aparte: «Visual» 1-10, rehacer si <8.

## 0. Vídeo de referencia aprobado por Bitan
> Desde el 22-12 la referencia **visual** es Google Spain v2 ([ESTILO.md](ESTILO.md)). De Costa se conserva solo la estructura del guion.

[R] El 16-12-2026 Bitan aprobó «Costa contra ENEL, versión reconstruida» (44,3 s; project-files videos/costa-contra-enel-reconstruido.mp4) con un «me encanta». Es el modelo para todos los Reels de análisis. Su receta completa está en `casos/2-costa-contra-enel/caso.json` y se copia como plantilla para cada caso nuevo.

Receta:
1. **Guion** de unas 130 palabras en 15 frases, en `voz.frases`, cada una con `vel` y `pausa`: gancho provocador con dato (0-4 s); caso con protagonista, rival y su plan (4-14 s); el rival en primera persona y con ironía, con remate lento («Así que gano yo»); giro con pausa de 0,5-0,7 s antes y después («Pero el caso llega a Luxemburgo... ni hablar»); la regla en una frase sencilla; paradoja final corta («¿Y Costa? La nacionalización siguió»); consecuencia actual precisa; pregunta de debate sobre el fondo.
2. **Voz**: Fenrir (Chirp 3 HD). Gancho y remates a 0,95-1,05; transiciones a 1,10-1,15. Whisper con 0-1 diferencias inofensivas.
3. **Planos** (unos 25, de 0,8 a 3 s), en este orden de funciones: portada con protagonista, objeto y titular → objeto con sello → mapa de contexto → mapa que se acerca al lugar con la fecha → imagen del hecho (torres eléctricas) → personaje con nombre y rol → rótulo «El plan» → objeto roto → juzgado con rótulo grande → duelo con siluetas reales de los países → línea temporal grande → sello del rival → ficha «En resumen» del primer tribunal → mapa con ruta → rótulo del tribunal decisivo → sello del remate → ficha «En resumen» de la sentencia (número y fecha reales) → mapa que se rompe → bloques de la regla → personaje resignado → objeto del principio (bucle) → balanza → hemiciclo con Sí/No y firma pequeña.
4. **Encuadre**: imagen en el 9-63% del alto (capa escalada 1,12 y bajada 90 px), subtítulos de 3 palabras en el 68-80%, palabra activa en amarillo y palabras clave con fondo rojo.
5. **Música**: `pipeline/musica.py` con anclas `musica` {giro, golpe, calma, final}: pizzicato en el caso, trémolo y redoble desde el giro, silencio y golpe orquestal en la palabra clave, piano en la calma, acorde abierto en la pregunta; atenuada 5 dB bajo la voz.
6. **Cierre**: corte a 0,5 s del final de la voz, sin cola de marca. Sonoridad entre -16 y -14 LUFS (actualizado 17-12).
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
- [R] Música 12-15 dB por debajo de la voz y atenuada 5 dB mientras se habla. Total del vídeo entre -16 y -14 LUFS, picos ≤ -1 dBTP.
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

- [R] (17-12, Sánchez) Techo de ~120 palabras para 45 s con Fenrir: con 134 salieron 48 s y hubo que acelerar 1,08, lo que baja la locución.
- [R] (17-12) Las cifras grandes van solas en su frase o tras una pausa («Sobre la mesa, setecientos cincuenta mil millones»): pegadas a un verbo («repartir setecientos…») Chirp las encadena y Whisper oye otra cifra.
- [R] (17-12) Ningún texto de un recurso por debajo de 1150 px de alto (los subtítulos empiezan ~1300): las leyendas bajo gráficos se comprueban en la hoja de fotogramas.
- [R] (17-12) La conversión para Instagram normaliza el audio a -15 LUFS / -1,5 dBTP (loudnorm lineal con los valores medidos del render).
- [D] (17-12) Si la publicación falla con «API access blocked» (subcódigo 5258005), es una restricción de la app en Meta: avisar a Bitan con el enlace a developers.facebook.com/apps y, cuando lo arregle, relanzar modificando el .json.

## 10. Checklist antes de entregar

1. Fechas, nombres y números de la voz y la pantalla coinciden con la ficha.
2. Ningún resumen parece cita literal; cada ficha de sentencia lleva «En resumen», fecha y número.
3. Duración 30-45 s; las cuatro fases caen en su tramo (tramos finos en «Manual maestro › Guion»).
4. Informe de voz: 0-1 diferencias inofensivas; ninguna frase clave por encima de 230 palabras por minuto.
5. Hoja de fotogramas cada 0,5 s revisada: ningún texto cortado por los bordes, ninguno por debajo de 44 px, ningún plano quieto de más de 3 s.
6. Cada texto en pantalla se puede leer entero en el tiempo que dura.
7. Sonoridad entre -16 y -14 LUFS y picos ≤ -1 dBTP (manual maestro); música por debajo de la voz.
8. Último fotograma: pregunta + símbolo y «eldespachodeoverton.es»; marca de agua visible durante el vídeo; sin cola muerta.
9. Pie de foto escrito y revisado.
10. Rúbrica de 100 puntos (sección «Manual maestro»): ≥85 y mínimos cumplidos, ningún bloqueo; auditoría de entretenimiento con todas las reglas ≥8; informe por gravedad con segundo exacto.
11. Plantilla F del manual: brief y ganchos puntuados en el caso, transiciones motivadas, mezcla ≤ -1 dBTP y -16/-14 LUFS, etiqueta de IA si hay recreación realista, MP4 reimportado y revisado.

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
> Desde el 22-12: los ≥4 recursos nuevos se dibujan dentro del estilo de [ESTILO.md](ESTILO.md). Los elementos de serie (sentencia, sede, cierre) sí se repiten.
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

Sánchez marcador (9): gancho tanteo+sello · fecha jugada (rótulo de retransmisión) · cifra reparto, maraton, carpetas · conflicto techo, guante · cargos cromos · pregunta final var. BCE (10): torre, galeria, credencial, barras (votación), flujo (procedimiento), dial (efecto en ti), mandato (plazo). Francovich (11): nominas (gancho), red, plazo (fecha), hilos (afectados), columnas (tribunal), cheque (decisión), semaforo (requisitos). CO₂ (12): surtidor (gancho), escanos (votación), anillo (cifra), matricula, multiplica, valla (aún no es ley). Recursos sin estrenar todavía: ninguno; inventar nuevos para el siguiente. Temas usados: noticiario (2, 4), alerta (3), institucional (0), estadio (6).

Inmigración (16, prueba): gancho y cifra paleta (tablero de salidas de aeropuerto) · ruta por mar (Italia/España) · libro de reglas · escáner de frontera · atril con bandera · centrofuera (círculo de estrellas y casa fuera, escudo de derechos) · carta con contador de firmas · reglamento con sello · avión de retorno.

Sájarov a la CPI (17): galardon (medalla que viaja: entra, golpea el mazo, vuelve al final) · dossedes (Luxemburgo frente a La Haya, se encienden por turnos, tachado) · banquillo (cargos que caen) · denegada (datáfono DENEGADA y acreditaciones con sanciones) · fondovictimas (hucha que se llena hasta 50 000 €, único contador) · paraguas (escudo de estrellas que desvía flechas).

Superliga tres años (18): mito (tarjeta con sello NO) · calendario 21-12 de 2023 a 2026 · escudos12 genéricos · barrera FIFA·UEFA con tarjetas rojas · balonnegocio · criterios (objeto que viaja: verde, rojo, verde) · relevo Bosman→Superliga.

## Manual maestro (Bitan, 17-12): método de producción y auditoría de 100 puntos

Fuente: «Manual Maestro de Vídeos Cortos con IA» (PDF de Bitan, 35 págs., 17-12-2026; copia en project-files videos/referencias/Manual_Maestro_Videos_Cortos_IA.pdf). Se integra en este estándar; donde choca con una regla anterior, manda la resolución de la tabla «Conflictos resueltos». Todo lo anterior de este documento sigue vigente salvo lo que esa tabla cambia.

### Jerarquía (orden para decidir cualquier conflicto)
[R] 1) ley, derechos, seguridad y transparencia; 2) verdad y fuentes; 3) comprensión y legibilidad; 4) promesa y estructura narrativa (aquí entra la retención de Bitan); 5) imagen, voz y sonido; 6) optimización de plataforma y experimentos. Nunca se sacrifica un nivel superior para mejorar uno inferior. Si una métrica mejora a costa de la exactitud, se rechaza el cambio.

### Orden obligatorio de trabajo (16 fases con «puerta»)
[R] No se salta del tema al render. Cada fase deja algo revisable en `casos/<id>/` y no se pasa a la siguiente con un error crítico abierto:
1. **Brief** (`brief.md`, plantilla A): pregunta central, audiencia y lo que ya sabe, idea que debe recordarse («al terminar, la persona podrá explicar que…»), promesa, evidencia, matiz que no se puede perder, ángulo, tono visual, riesgos (exactitud, derechos, IA) y métrica que queremos mejorar. **Una sola idea**; si salen tres conclusiones, el vídeo es demasiado amplio.
2. **Investigación**: matriz de afirmaciones en `ficha.afirmaciones` (afirmación → fuente exacta con artículo/apartado → estado confirmada/parcial/no verificada → mantener/matizar/quitar). Fuentes primarias; la prensa solo como contexto. Interpretación propia se presenta como análisis, no como hecho.
3. **Ángulo**: contradicción, caso breve, misterio, comparación, cronología, tres pasos o zoom (elegir a conciencia).
4. **Ganchos**: 5-8 de familias distintas (contradicción, consecuencia, pregunta concreta, caso en frío/«imagina que…», prueba visual, mito/realidad, cuenta atrás, micro-misterio, comparación, acción visual). Puntuar cada uno de 1 a 5 en especificidad, tensión, interés para quien mira, prueba visual y pago (plantilla B, /25). Guardar en `ganchos` del caso.json con su nota.
5. **Guion** para el oído: una oración = una acción mental, verbos en vez de sustantivos, siglas después del nombre completo, números escritos como se dicen.
6. **Revisión**: prueba de economía: «si quito esta frase, ¿se rompe la comprensión o la promesa?». Si no, fuera. Si el asunto no cabe honestamente en 45 s, se cambia el ángulo o se parte en dos vídeos.
7. **Dirección**: micro-biblia visual de 8-12 líneas en `brief.md` (paleta, materiales, luz, encuadre, realismo, textura, tipografía, movimiento, continuidad, prohibido) y 2-4 familias de transición para ese vídeo.
8. **Storyboard** temporizado: cada plano con locución y palabra de énfasis, propósito (captar/situar/explicar/probar/emocionar/cerrar), visual, movimiento, grafismo, sonido y transición (en `planos` del caso.json).
9. **Recursos**: registro de origen y licencia de cada imagen o clip (plantilla D) en `recursos.md`; prompts y modelo si es IA.
10. **Voz**: generar, transcribir con Whisper y comparar con el guion; corregir y regenerar solo lo necesario.
11. **Motion**: widgets que expliquen relaciones reales.
12. **Sonido**: música y efectos con derechos comprobados.
13. **Montaje**: primero voz y estructura sin música; luego pruebas e imágenes; luego widgets; luego transiciones y música; luego subtítulos.
14. **Auditoría (QA)**: rúbrica de 100, bloqueos críticos, checklist y auditoría de entretenimiento.
15. **Exportación** limpia para Instagram (y versión TikTok si algún día se publica allí).
16. **Analítica**: ficha de rendimiento (plantilla del manual) en cuanto haya estadísticas.

### Puertas (no se avanza si…)
- G1 Verdad: hay una afirmación central sin fuente, una fecha sin comprobar o una excepción omitida.
- G2 Guion: el gancho no se paga, hay más de una idea central o no cabe con una voz natural.
- G3 Storyboard: hay frases sin función visual o imágenes genéricas.
- G4 Recursos: artefactos de IA, texto generado deformado o personajes inconsistentes.
- G5 Audio: pronunciación, mezcla, entonación o sincronía fallan.
- G6 Montaje: no se entiende sin efectos, está sobrecargado o tiene pausas accidentales.
- G7 Publicación: etiquetado, derechos, formato, zona segura o checklist sin verificar.

### Guion
- [R] Tramos de partida para 45 s: 0-1 s gancho verbal y visual; 1-5 s qué está en juego y qué se va a descubrir; 5-30 s dos o tres «beats» que cambian la comprensión; 30-40 s giro o revelación que paga el gancho; 40-45 s conclusión recordable y bucle.
- [R] **Prueba de pago**: el final responde a la pregunta que abrió el gancho, sin necesidad de leer el pie.
- [R] Lista negra de aperturas: «Hola, hoy vamos a hablar de…», «Quédate hasta el final», «¿Sabías que…?» sin dato concreto, presentación de marca, contexto histórico antes de la pregunta, «esto te va a volar la cabeza» sin revelación real.
- [R] Nada de comillas para una cita aproximada: paráfrasis identificada.

### Imagen y widgets
- [R] Correspondencia voz-imagen: la imagen representa la frase, muestra la prueba o es una metáfora inequívoca. «Relacionada con el tema» no basta.
- [R] Alternar prueba, contexto, abstracción y consecuencia, y cambiar de escala (general → detalle → relación → impacto).
- [R] La escena se entiende en imagen fija; el movimiento se añade después. Si solo se entiende porque todo se mueve, está sobrecargada.
- [R] Un solo foco dominante por escena, como máximo dos niveles de texto además de los subtítulos, 3-5 colores con significado fijo.
- [R] Widgets nuevos se diseñan así: relación que hay que aprender (comparación, jerarquía, secuencia, causa, geografía, condición, evolución) → metáfora que no necesite explicación → datos comprobados y orden de aparición → composición quieta legible en móvil → animación por etapas con la voz → ¿se recuerda mejor que con una imagen simple? Si no, se simplifica. Innovar no es complicar.
- [E] Catálogo del manual para inventar recursos nuevos: cronología que se completa, mapa por capas, árbol de decisión, comparador A/B, cadena causa-efecto, pila normativa, dossier vivo, reloj de procedimiento, tablero de actores, marcador, balanza de factores, zoom conceptual, semáforo de condiciones, antes/después, mapa de evidencia, cascada de decisiones, interfaz del propio relato, capa de transparencia («recreación», «dato»).
- [R] Nunca se pide texto a la IA generativa (titulares, cifras, nombres, fechas, mapas con fronteras): se compone en Remotion.

### Transiciones
- [R] El corte directo es la opción por defecto. Una transición visible tiene que estar motivada por movimiento, forma, espacio, tiempo, sonido o significado (match cut, match on action, barrido, objeto que tapa, transformación gráfica, puente sonoro, acercamiento a un detalle, pantalla partida, palabra que se revela, viaje por el mapa, paso de página).
- [R] Se eligen 2-4 familias por vídeo, no se repite el mismo efecto dos veces seguidas y los efectos más expresivos se guardan para el giro y los cambios de fase. El montaje se revisa también sin música.

### Voz y sonido
- [R] Ficha de voz por vídeo (plantilla E) en `brief.md`: intención, ritmo, palabras con énfasis, pausas, nombres difíciles, problemas detectados.
- [R] Errores que obligan a regenerar: palabra clave mal pronunciada, entonación que cambia el sentido de una negación o pregunta, voz que lee una lista en vez de contar, pausas que separan sujeto y verbo, nombres inconsistentes, chasquidos o cortes, voz enterrada por la música.
- [R] `pronunciacion.json` es el diccionario fonético del proyecto; los subtítulos siempre llevan la ortografía correcta aunque la voz use un apaño.
- [R] Mezcla: picos ≤ -1 dBTP, sonoridad integrada entre -16 y -14 LUFS (medir con `ffmpeg -af loudnorm=print_format=summary` o `ebur128`), música claramente por debajo, comprobada a volumen bajo. El silencio es una decisión, nunca un hueco.
- [R] Escucha humana: Whisper es un control auxiliar. La escucha completa de Bitan antes de pulsar «sí» en la tarjeta es la revisión humana obligatoria; por eso la tarjeta siempre lleva el vídeo final, nunca un borrador.

### Exportación y control técnico
- [R] 1080×1920, 9:16, H.264 + AAC 48 kHz, 30 fps sin conversiones, yuv420p, faststart (ya en el flujo). Tras exportar se reimporta el MP4 y se comprueban duración, fps, audio, sincronía y que no hay fotogramas negros ni congelados.
- [R] Probar 3-5 s de render antes del render completo cuando se estrena un recurso o una composición.
- [R] Ninguna versión parcial se presenta como final: borrador, prueba y final se nombran así.

### IA, derechos y transparencia
- [R] Todo vídeo con recreaciones realistas generadas por IA (vídeos de personajes con Veo) lleva la etiqueta visible «Recreación con IA · personajes ficticios» en pantalla y en el pie. Instagram (02-12-2026) puede quitar de recomendaciones el contenido realista de IA sin etiquetar; si la API no permite marcar la etiqueta de IA, se avisa a Bitan para que la active a mano en la app al publicar. Base legal: art. 50 del Reglamento (UE) 2024/1689, aplicable desde el 02-08-2026; comprobar su alcance antes de cada vídeo de personajes.
- [R] Ninguna persona real dice o hace en pantalla algo que no hizo; ningún rostro real en un contexto ficticio; nada de documentos, capturas o titulares inventados que parezcan reales.
- [R] Manifiesto de producción por vídeo en `recursos.md`: herramientas y modelos, fecha, origen y licencia de cada recurso, voz sintética usada y decisión de etiquetado.

### Rúbrica de 100 puntos (sustituye a los 15 apartados de 1 a 10)
| Categoría | Máx. | Mínimo |
|---|---|---|
| Gancho y promesa | 15 | 9 |
| Guion y narrativa | 15 | 10 |
| Claridad y rigor | 12 | 9 |
| Dirección visual | 12 | 8 |
| Originalidad | 8 | |
| Montaje y transiciones | 10 | |
| Widgets / animación | 8 | |
| Locución | 7 | 5 |
| Sonido | 5 | |
| Técnica y accesibilidad | 8 | 6 |

- 85-100 con todos los mínimos: se puede proponer a Bitan. Objetivo 90+.
- 70-84 o un mínimo incumplido: se corrige y se vuelve a puntuar.
- Menos de 70: se reescribe o reconstruye, sin parches.
- Cada punto va ligado a algo visible o audible con su segundo exacto. No se infla la nota para publicar.
- **Bloqueo automático** con cualquier nota: error factual central, cifra o fuente inventada, cita manipulada; material sin derechos; deepfake o falta de etiqueta; pronunciación que cambia un nombre, una negación o una cifra; voz ininteligible o desincronizada; texto o mapa ilegible o incorrecto; artefactos de IA que dañan la credibilidad; revelación prometida y no entregada; subtítulos que tapan lo que hay que ver; exportación rota o fotogramas negros.
- [R] **Auditoría de entretenimiento** (sección «Retención y viralidad»): se sigue puntuando aparte, cada regla de 1 a 10; cualquier regla por debajo de 8 obliga a rehacer el guion antes de producir, aunque la rúbrica dé 85.

### Aprendizaje con datos
- [R] Las métricas dicen qué pasó, no por qué. Una sola variable por experimento (no cambiar gancho, voz, música y duración a la vez), comparar vídeos parecidos, ventanas de 24 h, 7 y 28 días, mirar la mediana de varios vídeos y apuntar qué NO se puede concluir.
- [R] Métricas que se miran en Instagram: tiempo medio de visualización, retención, compartidos (envíos), guardados, comentarios y seguidores atribuibles; nunca solo likes o visualizaciones.
- [D] Mapa de señales: caída muy temprana → gancho; caída tras el gancho → acortar contexto; caída en un concepto → partirlo y añadir diagrama; buen tiempo y pocos envíos → frase recordable o dato útil; muchos guardados → carrusel o serie; comentarios de confusión → aclarar el matiz.
- [R] Regla anticlon: de las referencias se extraen principios, nunca frases, estructura distintiva, recursos de identidad ni secuencias exactas de otro creador.

### Conflictos resueltos (17-12)
| Choque | Antes | Manual | Decisión (lo que da mejor vídeo) |
|---|---|---|---|
| Ritmo de corte | Corte o cambio fuerte cada ≤2 s (creador de retención) | Sin duración fija; cortar cuando cambia la idea | Se mantiene un cambio visible cada ≤2 s, pero **cada cambio tiene que estar motivado** (dato nuevo, cambio de escala, prueba, giro). Vale como cambio un widget que avanza una etapa, no solo un corte. Pruebas y giros pueden durar hasta 3 s si hay que leerlos. |
| Duración | 30-45 s (regla de Bitan) | 30-60 s | Se queda 30-45 s. Si no cabe honestamente, se parte en dos vídeos. |
| Gancho | 1 s, ejemplo de la vida real | 0-2 s, 5-8 ganchos de familias distintas puntuados | Se generan 5-8 ganchos y se puntúan; el ejemplo de la vida real («imagina que…») es siempre uno de los candidatos y gana en caso de empate. El gancho tiene que estar en pantalla y en voz en el primer segundo. |
| Palabras | 120-135 para 40-45 s con Fenrir a 1,15 | 90-115 para 45 s | La duración se mide con la voz real (regla común). Con Fenrir rápido el techo es ~120 palabras para 45 s, y más lento en nombres, remates y giro. |
| Llamada a enviar | «Mándaselo a…» siempre | CTA solo si no interrumpe la recompensa | Siempre hay un motivo para enviarlo, pero la llamada va en una línea, después del pago, o en el pie si en la voz estorbaría al bucle. |
| Puntuación | 15 apartados de 1 a 10, rehacer <8 | Rúbrica de 100 con mínimos y bloqueos | Rúbrica de 100 para decidir si se propone; la auditoría de entretenimiento (<8 rehace) se mantiene aparte; el informe por gravedad con segundo exacto se mantiene. |
| Golpes y efectos | Golpe visual solo en giros y remates | Efectos solo con función | Compatibles: se mantiene. |
| Repertorio | Estrenar ≥4 recursos por vídeo | Innovar no es complicar | Se estrenan ≥4, pero cada uno tiene que pasar la prueba «¿se recuerda mejor que con una imagen simple?». |
| Revisión humana | Tarjeta de aprobación de Bitan | Escucha humana obligatoria | La escucha de Bitan con el vídeo final en la tarjeta cumple ese papel. |
| Estructura de carpetas | `casos/<id>/` | `/VIDEO_001/00_brief…09_analytics` | Se queda `casos/<id>/` con `caso.json`, `brief.md` y `recursos.md` (equivalentes, sin romper el flujo automático). |

## Registro de auditorías

| Fecha | Vídeo | Resultado |
| --- | --- | --- |
| 16-12-2026 | Costa contra ENEL, primera versión con Fenrir (41,7 s) | 4 defectos críticos, 7 importantes, 6 moderados y 4 menores. Rehecho. |
| 16-12-2026 | Costa contra ENEL, versión reconstruida (44,3 s) | Aprobado por Bitan («me encanta»). Vídeo de referencia. Publicado en Instagram el 16-12. |
| 17-12-2026 | Noticia: nuevas normas de pagos contra el fraude (41,9 s) | Ronda 1: textos del móvil pequeños, sellos en blanco sobre tema oscuro, hemiciclo quieto 4 s. Corregido (móvil más grande, sello oscuro, ficha «En resumen» de la nota). Notas: guion 8, voz 7, visual 8, montaje 8, música 6, claridad 9. |
| 16-12-2026 | Reel promocional del medio (43,6 s, `casos/0-promo`) | Tema «institucional» con los colores de la web y capturas reales. Auditoría: textos que se salían (dominio en subtítulos, lema, rótulos) corregidos; cierre con la marca en vez de captura para que la web no se solape. Pendiente de visto bueno. |
| 17-12 | Van Gend en Loos (extra) | 19 recursos nuevos; voz 49 s → atempo 1,08 (45,4 s); fallos de encuadre (atriles oscuros, título bajo marca, abogado bajo) corregidos | flujo de voz ahora genera todos los casos cambiados en un push |
| 17-12 | Bosman (extra) | tema estadio; voz 51,5 s → atempo 1,10 (46,8 s); marcador desbordado, campo bajo marca, tarjeta con texto cortado, balón sobre la web corregidos | 47 s, 2 s sobre el máximo |
| 17-12 | Sánchez: marcador de cumbres (45,3 s, `casos/9`) | Primer vídeo con el Manual maestro. Rúbrica 85/100 (gancho 13, guion 12, rigor 11, visual 10, originalidad 7, montaje 9, widgets 7, locución 5, sonido 4, técnica 7); entretenimiento: todas ≥8. Corregido: cifra encadenada por la voz («repartirse de 150.000») reescrita, sello cortado, leyendas sobre subtítulos, cromo quieto 4 s partido en dos, sonoridad -17,2 → -15,2 LUFS / -1,5 dBTP. Pendiente: Chirp acelerado 1,08 (locución 5/7). |
| 17-12 | BCE: Hernández de Cos (42,1 s, `casos/10`, para el 18-12) | Rúbrica 87/100 (gancho 13, guion 13, rigor 11, visual 10, originalidad 7, montaje 9, widgets 7, locución 6, sonido 4, técnica 7); entretenimiento ≥8. Corregido: gancho «Tu…» que la voz se comía (ahora «La cuota de tu hipoteca…»), esquema Parlamento/Consejo quieto 5 s partido con el sello «Sí · 17-12», nombre largo cortado en la galería. |
| 17-12 | Francovich (41,4 s, `casos/11`, para el 19-12) + carrusel 7 diapositivas | Rúbrica 86/100 (gancho 14, guion 12, rigor 11, visual 10, originalidad 7, montaje 8, widgets 7, locución 6, sonido 4, técnica 7); entretenimiento ≥8. Corregido: FOGASA deletreado por la voz (diccionario «Fogása»), afirmación falsa evitada antes de grabar (el FOGASA es de 1976, no nace de la sentencia), tachón que tapaba el año, rótulo del Tribunal que bajaba a los subtítulos. |
| 17-12 | CO₂ de los coches (39,5 s, `casos/12`, para el 20-12) | Rúbrica 86/100 (gancho 13, guion 12, rigor 11, visual 10, originalidad 7, montaje 8, widgets 8, locución 6, sonido 4, técnica 7); entretenimiento ≥8. Corregido: leyendas que se salían por la derecha. La frase sobre coches de combustión se atribuye al ponente. |
| 18-12 | Auditoría creativa extrema de los vídeos 10, 11 y 12 (doc «Auditoría creativa extrema…») | Las notas 86-87 estaban infladas: 13 planos de más de 4 s, voz y gráfico diciendo lo mismo, sin personas ni clímax. Reglas nuevas: escenas y no iconos, fondo claro por defecto (oscuro solo para el giro), un solo contador por vídeo, texto de pantalla que no repite la voz, objeto que viaja y cierra el bucle, nada de hemiciclo/barras/esquemas de procedimiento salvo que sean la noticia. |
| 18-12 | BCE «La silla vacía» (40,5 s, `casos/13`, sustituye a `casos/10`) | Cuenta atrás de sillas con revelación a los 10 s y recibo de hipoteca como objeto personal. Rúbrica 88/100 (gancho 14, guion 13, rigor 12, visual 11, originalidad 8, montaje 9, widgets 7, locución 6, sonido 4, técnica 8); entretenimiento: gancho 8, en juego 9, preguntas 8, metáfora 9, corte 8, bucle 8, envío 8. Ronda 1: recibo del gancho de 0,5 s (alargado a 1,5), cuota quieta 5 s (partida con plano de detalle), sobre que salía de cuadro antes de verse, nombre tapado por el respaldo, sello sobre los subtítulos. Ronda 2: pico real -0,4 dBTP tras loudnorm (añadido limitador: -2,0 dBTP, -15,2 LUFS). |
| 18-12 | Francovich «El país que no pagó» (45,2 s, `casos/14`, sustituye a `casos/11`) | Juicio con pruebas numeradas: nave fría → sala cálida, lacre del Tribunal como clímax, factura al Estado. Rúbrica 88/100 (gancho 14, guion 13, rigor 12, visual 11, originalidad 8, montaje 9, widgets 7, locución 6, sonido 4, técnica 8); entretenimiento ≥8. Ronda 1: voz de 49,3 s por los años escritos (guion recortado a 44,7), portada de la carpeta invisible, casillas marcadas antes de que las dijera la voz (sincronizadas con palabras.json), sello cortado, rótulo de los juzgados cortado. Ronda 2: carpeta de 4,2 s y factura de 5 s partidas; web final ilegible sobre papel claro (fondo oscuro detrás de la web en MarcaDeAgua, vale para todos). |
| 18-12 | CO₂ «Tu coche, en 2036» (43,3 s, `casos/15`, sustituye a `casos/12`) | Antes/después en concesionario blanco con giro a oscuro («aún no es ley»); objeto que viaja = la llave. Rúbrica 87/100 (gancho 14, guion 13, rigor 12, visual 10, originalidad 8, montaje 8, widgets 7, locución 6, sonido 4, técnica 8); entretenimiento ≥8. Ronda 1: tubo de escape quieto 4 s (partido con la barra del 100 %). Queda flojo: negociación de 4,2 s y cierre con la llave en dos planos parecidos. |
| 18-12 | Prueba inmigración «Datos y lo que piden» (45,3 s, `casos/16`) | Rúbrica 85/100 (gancho 13, guion 13, rigor 11, visual 9, originalidad 7, montaje 8, widgets 7, locución 6, sonido 4, técnica 7); entretenimiento: «qué te juegas tú» 7, el resto ≥8. Ronda 2: «controlar a todos en la frontera» era impreciso (el control previo del Pacto es para quien llega de forma irregular): corregido y relocutado, voz 47,5 s → atempo 1,06. Primer Reel hecho entero con la norma de skills. Gancho #3 «Nadie te cuenta» (80 en traducción fiel), rótulo de gancho, zona segura, ningún plano >4 s (beats medidos con palabras.json). ig-human 56 REVIEW (detector solo en inglés: VOICE 30 fijo en español). Ronda 1: rótulo tapaba el tablero (bajado a 880), flecha de ruta pisaba los porcentajes, contador de firmas montado sobre la cabecera de la carta. Voz 48,8 s → atempo 1,10. |
| 18-12 | Repaso con skills de Francovich (14) y CO₂ (15) | CO₂: guion reescrito tras ig-human (variación de frases 0,30 → 0,51), voz 37,7 s; rótulo del gancho partía «100 %» (espacio duro y letra 60 si pasa de 18 caracteres); etiqueta de la barra pisada por la barra (bajada a 360). Francovich: lista de requisitos 4,3 s partida con zoom; texto de la demanda y lista fuera de los 230 px de la derecha. |
| 18-12 | Inmigración con España y nueva dirección visual (45,3 s, `casos/16`) | Primer vídeo con `caso.arte`: escenas turquesa (datos), ámbar (reglas) y coral (España); acentos amarillo, rosa, turquesa y azul; titulares «REGLAS MÁS DURAS», «¿QUÉ PIDEN?», «19 FIRMAS», «MÁNDASELO»; marcas a mano sobre cifras y propuestas; barridos e impactos en los giros. Auditoría visual 8/10: ronda 1 subrayados tachaban texto (marcas pasadas a coordenadas del recurso), rótulo de sección pisaba etiquetas (bajado junto a la marca de agua), círculo de la UE invisible sobre ámbar (azul sólido). Queda flojo: la mitad inferior es solo degradado (zona del pie de Instagram) y los recursos siguen siendo planos vectoriales. |
| 18-12 | Francovich (14) y CO₂ (15) con la directiva visual | Francovich: escenas lavanda (impago), oro (norma) y terracota (juicio); titulares «ANDREA FRANCOVICH», «OBLIGATORIO», «1983», «NO LO HIZO», «VEREDICTO», «INDEMNIZAR», «PAGA EL ESTADO». CO₂: cielo (lo que cambia), ámbar (el 5 %) y fucsia (la trampa), con la obra «AÚN NO ES LEY» en su negro propio para el giro; titulares «100 → 95», «COMBUSTIÓN», «27 GOBIERNOS», «MÁNDASELO». Auditoría visual 8/10 ambos. Fallos corregidos: acentos rojo y morado poco legibles sobre la banda oscura de subtítulos (aclarados: regla, los acentos de subtítulo deben tener contraste ≥4,5 con la tinta); «MÁNDASELO» tapaba la nómina en Francovich (quitado). |
| 20-12 | Sájarov a la CPI (37,4 s, `casos/17`) | Arte índigo (premio), menta (dos tribunales) y bermellón (por qué ahora); 6 recursos nuevos; gancho micro-misterio (hookscore 67 en traducción fiel; se descartó «Nadie te cuenta», 73, por repetir fórmula). ig-human: variación de frases 0,33 → 0,67 tras reescribir (62,8 REVIEW, VOICE fijo en 30 en español). Rúbrica 87/100 (gancho 13, guion 13, rigor 12, visual 11, originalidad 8, montaje 8, widgets 8, locución 6, sonido 4, técnica 8); entretenimiento ≥8 salvo «qué te juegas tú» 7. Auditoría visual 8/10. Ronda 1: todo el contenido bajo la banda de subtítulos (subido ~160 px), titular «¿A UN TRIBUNAL?» cortado sobre la medalla (quitado), «¿POR QUÉ AHORA?» en contorno ilegible sobre la medalla (pasado a bloque), hucha de 4,0 s partida. Ronda 2: «EE. UU.» tapado por la banda y sello «SANCIONADO» sobre los cargos y en masculino junto a «JUEZA» (ahora «CON SANCIONES» bajo el cargo). |
| 21-12 | Superliga, tres años (41,3 s, `casos/18`) + carrusel `10-superliga` | Arte lima (aniversario), violeta (veto), naranja (lo que dijo); 7 recursos nuevos. Gancho mito/realidad 61,2 en hookscore (traducción fiel). ig-human 55,7 REVIEW (variación 0,58; VOICE fijo en 30 en español). Rúbrica 87/100 (gancho 13, guion 13, rigor 12, visual 11, originalidad 8, montaje 8, widgets 8, locución 6, sonido 4, técnica 8); entretenimiento ≥8 salvo «qué te juegas tú» 7. Visual 8/10. Ronda 1: titulares a 1120 caían en la banda de subtítulos (regla: titulares a 300 o por encima de 1050), rótulo del juzgado partido en dos líneas sobre subtítulos, primera fila de escudos tapada. Ronda 2: «¿PUEDE VETAR?» en contorno encima de la cita (cita oculta en ese plano y titular en bloque). Carrusel: decía «dos años» (son tres): corregido. Queda flojo: leyenda del relevo roza la banda. |
| 22-12-2026 | Google Spain v2 (`21`, 41,3 s) | Aprobado por Bitan como estándar visual definitivo. La v1 quedó vacía alrededor. Reglas nuevas: tres profundidades, entorno del caso detrás del objeto y fotograma 0 ya poblado. |
| 23-12-2026 | Schrems II (`23`, 41,1 s) + carrusel `9-schrems-ii` | Primer Reel con publicación automática. 8 escenas nuevas (`RefSchrems.tsx`). Gancho 53 en hookscore con la frase final traducida (justo por encima del mínimo; otra variante daba 78,7). Rúbrica 87/100, entretenimiento 8, visual 8,5. Ronda 1: servidores y panel encima de los subtítulos, mitad inferior vacía en puente y motivos, «¡se pasa!» antes de tiempo, «tercer» convertido en «3» (corregido en `subtitulos.py`). Ronda 2: el acuerdo tapaba la banda de subtítulos al entrar y Schrems no aparecía en su propia frase. Queda flojo: el plano del cable dura 5 s y el mismo personaje empuja dos veces. Dato con fuente secundaria: el recurso C-703/25 P sigue pendiente. |
| 24-12-2026 | Cambio de hora, Fracasos de la UE 1 (`24`, 43,7 s) | ENCARGO: espera el sí de Bitan. 6 escenas nuevas (`RefReloj.tsx`). Gancho 59,8 en hookscore (frase final traducida). Rúbrica 88/100, entretenimiento 8,5, visual 8,5. Ronda 1: «4,6 millones» salía como «4,6000000» (corregido en `subtitulos.py`), Alemania se veía antes de nombrarla, sombrilla y muñeco encima de los equipos, base del hemiciclo vacía. Ronda 2: sin defectos graves. Queda flojo: la ficha «26·03·2019» aparece ya con la hoja de 2018. |
| 23-12-2026 | El posible final de la UE (`25`, 46,2 s) | ENCARGO: espera el sí de Bitan. 7 escenas nuevas (`RefFinal.tsx`). Gancho 100 en hookscore (frase final traducida; la herramienta premia mucho la fórmula «Nadie te cuenta»). Rúbrica 87/100, entretenimiento 8,5, visual 8,5. Ronda 1: mano y sello tapados, edificio sobre los subtítulos, marca de agua sobre caras y números, mazo escondido. Ronda 2: «BLOQUEADO» sugería un veto concreto al presupuesto; pasa a «SIN ACUERDO», que es lo comprobado. Queda flojo: 9 s seguidos con los engranajes de Polonia y 1,2 s por encima de los 45. Regla: un sello en pantalla no puede afirmar más que la fuente. |
| 25-12-2026 | La Constitución europea, Fracasos de la UE 2 (`26`, 46,2 s) | ENCARGO: espera el sí de Bitan. 8 escenas nuevas (`RefConstitucion.tsx`). Gancho 79,4 en hookscore (frase final traducida). detect.py 64,6 REVIEW sobre la traducción (flojo en variación de frases y VOICE; solo entiende inglés). Rúbrica 87/100, entretenimiento 8,5, visual 8,5. Ronda 1: etiquetas del libro desbordadas, bolas que cruzaban los subtítulos, «Sin referéndum» y la nota de garantías bajo la marca de agua, 1,2 s de libro vacío. Ronda 2: la bola francesa tapaba «Constitución» 3 s y la papeleta marcaba «Sí» antes de que la voz lo dijera. Queda flojo: el bloque de vecinos dura 5 s con un solo cambio y pasa 1,2 s de los 45. Regla: un dato que la voz da al final de la frase se ancla a la última palabra, no a la primera. |
| 24-12-2026 (19:00) | El chorizo en la ley agrícola de EE. UU. (`27`, 46,3 s, noticia) | Publicación automática en la franja de las 19:00. 8 escenas nuevas (`RefChorizo.tsx`). Gancho 84,2 en hookscore (frase final traducida); el primero («Trump ha firmado una ley que habla de tu chorizo») dio 37,8 y se descartó. detect.py 70,8 REVIEW sobre la traducción final (flojo en variación de frases). Rúbrica 87/100, entretenimiento 8,5, visual 8,5. Ronda 1: brazo y barrera encima de los subtítulos, «+50» tapaba la etiqueta del chorizo, «de Cantimpalos» partido, notas bajo la marca de agua, y «brie» en un contenedor sin estar en ninguna lista leída (sustituidos los nombres por los que citan las fuentes). Ronda 2: salía a 48,4 s; se recortan pausas y se acelera 1,03 la voz ya grabada; interrogación y mazo para dos planos quietos. Queda flojo: 1,3 s por encima de los 45 y 4 s seguidos en el barco. El texto final de la sección 3202 no se pudo abrir entero: los nombres salen del SAFETY Act y de medios que la citan. Regla: los nombres de relleno de una lista también se comprueban. |
| 26-12-2026 | El reparto de refugiados, Fracasos de la UE 3 (`28`, 45,5 s) | ENCARGO: espera el sí de Bitan. 9 escenas nuevas (`RefReparto.tsx`). Gancho 93,8 en hookscore (frase final traducida). detect.py 53,2 REVIEW sobre la traducción de un borrador anterior (flojo en variación de frases: muchas frases cortas a propósito). Rúbrica 88/100, entretenimiento 8,5, visual 8,5. Ronda 1: la bandera española visible antes del giro, máquina de multas y nombres bajo la marca de agua, sello «Condena» sobre el título, hueco bajo la votación. Ronda 2: los contadores giraban con cifras al azar junto a «Hungría» y «Polonia», que en una captura parecerían datos; ahora giran con interrogaciones. Queda flojo: la voz redondea (19.000 y 1.300) y la cifra exacta solo está en pantalla y pie; el plano de los contadores dura 6 s. Regla: nunca un número inventado en pantalla, ni de paso, junto a un nombre real. |
| 27-12-2026 (19:00) | La remigración, primer Reel diario de política española (`32`, 44,0 s) | Bitan lo ve antes; sale a las 19:00 si no contesta. 10 escenas nuevas (`RefRemigracion.tsx`). Gancho 75 en hookscore (traducción fiel con atribución; la cita sola, 48,6). Rúbrica 87/100, entretenimiento 8,5, visual 8,5. Ronda 1: la postura de Vox pesaba poco y se rebatía al momento; se añaden Abascal, los votos y un final neutral. Ronda 2: contadores que enseñaban cifras falsas a medio subir (0,00 M; 1,37 M de votos) y cartel del bar que no decía «extranjero» al oírse. Queda flojo: la tarjeta del enlace final no va del tema. LECCIÓN: un contador con dato real no pasa por cifras intermedias. |
| 28-12-2026 | La Estrategia de Lisboa, Fracasos de la UE 5 (`33`, 38,5 s) | ENCARGO: espera el sí de Bitan. 8 escenas nuevas (`RefLisboa.tsx`). Gancho 52,2 en hookscore (traducción fiel; justo por encima del mínimo). detect.py 67,4 REVIEW sobre un borrador. Rúbrica 87/100, entretenimiento 8,5, visual 9. Ronda 1: cita tapada por una placa, porcentajes partidos en dos líneas, pies de los personajes sobre la marca de agua, «3 por 100…» en subtítulos (corregido en subtitulos.py). Ronda 2: salto que tapaba el texto, «18 millones» demasiado ancho. Queda: «gravedad» mide casi como la voz neutra. |
| 28-12-2026 (19:00) | La sedición, política española (`34`, 39,6 s) | Versión de reserva con gancho de Claude; si Bitan escribe el suyo, se rehace. 10 escenas nuevas (`RefSedicion.tsx`). Gancho 81,4 en hookscore (traducción fiel). detect.py 66,2 REVIEW (frases de largo parecido). Rúbrica 87/100, entretenimiento 8,5, visual 8,5. Ronda 1: «9 condenados» demasiado ancho, huecos sobre los retratos, fuente ilegible sobre los periódicos, sello «Condenado» sin fecha (ahora «en 2019»). Ronda 2: centrado sin fallos, sin congelados, -15,2 LUFS, -2,4 dBFS, música presente en todas las pausas. Fondos nuevos el 27-12 (once, elegidos por contexto) y velo de subtítulos neutro: el azul marino se veía como una franja. 28-12, equilibrio (Bitan: las dos posturas sin defender una más que la otra): estaba inclinado hacia la crítica (18,4 s con gancho y promesas, contra 11,1 s); la frase de Vox pasa al pie y Sánchez responde a la promesa del PP: 12,4 s contra 12,8 s, sin contar el gancho. Corregida la tarjeta de Alemania, que asomaba antes de su frase. |
| 28-12-2026 | La Estrategia de Lisboa, v2 con el gancho de Bitan (`33`) | «Europa nos ha mentido a todos», matizado en la frase siguiente con «Mentir es mucho decir» y el sello «Exageración». Escena nueva: detector de mentiras (abre en «mentira» y cierra en medio). Gancho 44,4 en hookscore, por debajo del mínimo de 50 de la skill (le falta un dato concreto); se mantiene porque lo eligió Bitan. Ronda 1: manos sueltas en el público, hueco inferior en el primer fotograma y rótulos transparentes sobre la escala; corregido. Ronda 2: 39,7 s, -15,1 LUFS, -2,4 dBFS, sin congelados, música en todas las pausas; el único aviso de centrado es el tranvía recortado por su marco. Rúbrica 87/100, entretenimiento 8,5, visual 9. ENCARGO: espera el sí de Bitan. |
| 29-12-2026 | La Ley de IA (`35`, 38,7 s) | Publicación automática. Gancho de Bitan sin retocar; 30 en hookscore (traducción fiel, solo informativo). detect.py 61,2 REVIEW (frases de largo parecido). 9 escenas nuevas (`RefLeyIA.tsx`), 9 fondos distintos. Rúbrica 87/100, entretenimiento 8,5, visual 9. Equilibrio: 7,1 s contra 8,7 s, dos argumentos cada lado. Ronda 1: cifra de la multa más ancha que su papel, sellos que tapaban «Ley de IA» y el día del calendario, estación de metro detrás de una nevera. Ronda 2: tres segundos con el marcador vacío (ahora, carrera con el robot de Europa atado) y sello «Prohibido» que se salía al entrar. Centrado: un aviso en un fotograma, la hoja que vuela del calendario. -15,7 LUFS, -2,4 dBFS, sin congelados, música en todas las pausas. Queda: la transcripción automática confunde «quién multa»; el subtítulo lo aclara. |
| 30-12-2026 | La prioridad nacional (`40`, 38 s) | Primer Reel de España con el mapa; espera el sí de Bitan. Gancho de Claude, 80 en hookscore (traducción fiel). Rúbrica 87/100, entretenimiento 8,5, visual 8,5. Equilibrio 90 %. Ronda 1: ciudadano sin cara en el gancho (ahora un carné sin datos), sellos sobre caras y pies de foto, titular tapado por la foto, 45 fotogramas rotos por el navegador. Ronda 2: 0 rotos, -15,6 LUFS, sin silencios. Defectos que quedan: la voz dice «tope» algo cerrado y la fecha vuelve de diciembre a noviembre al dar la palabra al Gobierno. **Regla nueva:** los vídeos con mapa se generan con una sola pestaña y se comprueban con `pipeline/rotos.py`. |
| 30-12-2026 | «How Europe Survives» (`42`, 37,8 s) | ENCARGO: espera el sí de Bitan. Primer tema sin lugar claro en el formato con mapa: el hilo es un corazón que late. Gancho de Bitan sin retocar, 59 en hookscore (traducción fiel). Rúbrica 88/100, entretenimiento 8,5, visual 9. Equilibrio 83 %. Ronda 1: el corazón tapaba el crédito de la foto, el sello «Sigue» tapaba el lugar, 8 s seguidos con la misma comparación (ahora entra una foto antes). Ronda 2: pie de la foto de Budapest pegado al autor. Defecto que queda: no hay foto libre de los autores y sale solo el libro. |
