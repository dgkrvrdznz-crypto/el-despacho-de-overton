# 31 · El discurso del Rey (encargo de Bitan, 26-12-2026)

Encargo: vídeo muy polémico, que empiece con «el Rey solo trabaja un día al año», con la biblioteca visual nueva. No se publica sin su sí.
Skills cargadas: ig-reel, ig-story, ab-testing.

**Concepto.** Tres contradicciones comprobables (hablar de vivienda desde el Palacio Real, culpar a «la sociedad», lo que no nombró) y un giro: el gancho es mentira, y lo desmiente el propio vídeo. El remate vuelve al gancho.
**Límites.** El gancho es una hipérbole: asterisco «*exageración» desde el primer fotograma, desmentido en voz y cifra real (3.984 actividades). La crítica va contra el mensaje, no contra la persona. PP y PSOE reciben el mismo trato. Escenas del Rey con «Recreación ilustrada».
**Oportunidades.** Absurdo: 3.418 estancias donde no vive. Ironía: «todos», o sea, «nadie». Gravedad: corrupción y violencia machista. Sorpresa: «he mentido».

| Frase | Tono | Imagen |
|---|---|---|
| El Rey trabaja un día al año | ironía | calendario entero, un círculo rojo en el 24-12 |
| ocho minutos y cuarenta y ocho segundos | sarcasmo | cronómetro que se para en 8:48 bajo la tele |
| Cobra 290.000 € | sarcasmo | cifra que sube, billetes que caen |
| crisis de la vivienda… | incredulidad, silencio 0,5 | el techo se aleja de dos jóvenes |
| palacio de tres mil habitaciones | incredulidad | fachada iluminada, contador a 3.418 |
| ni siquiera vive | incredulidad | las ventanas se apagan, aparece La Zarzuela |
| la sociedad, todos, nadie | ironía, silencio 0,45 | «Se busca»: doce caras, doce círculos, cartel vacío |
| ¿Corrupción? ¿Violencia machista? | gravedad | buscador del discurso: 0 y 0, sin chistes |
| democracia del 78… nadie votó (idea de Bitan, 26-12 14:13) | incredulidad, silencio 0,5 | el Rey en el atril y una urna con 0 votos; matiz del referéndum de 1978 |
| milagro de Navidad | sarcasmo | PP y PSOE aplauden con gorro, estrella |
| he mentido | sorpresa | sello MENTIRA sobre el gancho |
| este lunes también trabaja | sorpresa | consultas en palacio, partido a partido |
| la Constitución | contundencia | artículo 99.1 subrayado |
| monárquico y republicano | complicidad | los dos y un móvil en medio |
| un día al año | ironía, silencio 0,4 | el mismo calendario, los dos discutiendo |

**Ganchos** (hookscore, traducción fiel): «Nobody tells you what the King left out» 83; «The King works one day a year» 42,2; «housing crisis from a palace» 40,6. Se usa el de 42,2 porque lo dictó Bitan; el de 83 queda como alternativa.
**A/B (EXPERIMENTOS).** Porque los ganchos informativos retienen poco, creemos que una provocación desmentida a mitad subirá la retención media en público no seguidor. Métrica: retención media; secundaria: compartidos; control: comentarios negativos y dejados de seguir. Orientativo.
**Recursos nuevos:** 13 escenas en `RefRey.tsx`; biblioteca: Felipe VI, 14 figuras, CONSULTAS_REY, CORCHO_INVESTIGACION, NIEVE_CIUDAD, sede ZARZUELA, banderas.

## Auditoría (26-12-2026)
Ronda 1 (fotogramas): «Recreación ilustrada» bajo la marca de agua, círculo del 24-12 descentrado, subtítulos de dos líneas pisando la tele y la Constitución, La Zarzuela tapada por su rótulo, edificio asimétrico en el plano del techo. Corregido; centrado sin fallos.
Ronda 2 (voz nueva con la frase de Bitan): subtítulo «70 y 8…» (arreglado en `subtitulos.py`) y «Te lo manda» por «Se lo manda»: esa frase sale de la primera toma.
Medido: 46,3 s, -15,9 LUFS, pico -2,4 dBTP, sin negros ni congelados, 15 cortes de 2,9 s de media, 10 bloques de tono sin avisos. Un plano de 5,1 s (13,5 s, «Se busca») con cuatro cambios dentro.
Nota: 88/100 (gancho 12, guion 14, rigor 11, visual 11, originalidad 8, montaje 8, widgets 7, locución 6, sonido 4, técnica 7). Entretenimiento 9, visual 9. Flojo: el gancho da 42 en hookscore y depende de que se entienda la exageración. La voz no la ha escuchado nadie: solo está medida y transcrita.
Caduca: «Este lunes» deja de valer el 28-12.
