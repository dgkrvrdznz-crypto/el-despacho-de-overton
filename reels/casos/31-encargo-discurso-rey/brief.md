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
| la sociedad, todos, nadie | ironía, silencio 0,45 | «Se busca»: doce caras, doce círculos, cartel vacío |
| ¿Corrupción? ¿Violencia machista? | gravedad | buscador del discurso: 0 y 0, sin chistes |
| democracia del 78… nadie votó (idea de Bitan, 26-12 14:13) | incredulidad, silencio 0,5 | el Rey en el atril y una urna con 0 votos; matiz del referéndum de 1978 |
| milagro de Navidad | sarcasmo | PP y PSOE aplauden con gorro, estrella |
| he mentido | sorpresa | sello MENTIRA sobre el gancho |
| seis de las diez mejores democracias… son monarquías | sorpresa, silencio 0,45 | Democracy Index 2025: seis filas se encienden con corona |
| quien no pide votos, no debe favores | contundencia (atribuido a sus defensores) | el Rey de árbitro entre dos equipos; se tachan «Votos» y «Favores» |
| por eso no señaló a nadie | contundencia | art. 56: «arbitra y modera» |
| este lunes arbitra | neutro | consultas en palacio, partido a partido |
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

## Versión 2 (26-12, tarde): la defensa de la monarquía
Bitan pidió añadir el otro lado para que no fuera descarado. El giro «he mentido» abre ahora un bloque de defensa de unos 13 s. Fuentes: Democracy Index 2025 (EIU, 7-04-2026: Noruega, Nueva Zelanda, Dinamarca, Suecia, Luxemburgo y Canadá entre las diez primeras; España, 22.ª) y el argumento de neutralidad de A. Huertas (El Español, 24-08-2026). El ranking muestra coincidencia, no causa: lo dice el pie. Salen «ni siquiera vive» y el plano del artículo 99 para no pasar de 50 s.
Medido (v2): 49,7 s, -15,6 LUFS, pico -2,2 dBTP, sin negros ni congelados, 16 cortes de 2,9 s de media, centrado sin fallos, 0 avisos de expresión. Nota: 88/100 (misma rúbrica; gana equilibrio y rigor, pierde algo de ritmo por durar 3 s más).

Sonido corregido (26-12, 19:30, aviso de Bitan sobre otro Reel): la música caía hasta unos 25 dB en las pausas; ahora se mantiene (DIRECCION.md §7). Imagen y voz idénticas a las aprobadas. -15,8 LUFS, pico -2,2 dBTP. `render.mjs <id> --sonido` saca solo la mezcla.
