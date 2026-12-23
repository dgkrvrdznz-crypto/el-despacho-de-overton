# Universo gráfico de El Despacho de Overton

Biblioteca de piezas de la identidad visual. Todo se genera con `node scripts/identidad.mjs` a partir de `identidad/fuente/piezas.mjs`: para cambiar una pieza se edita la fuente y se vuelve a generar. Los archivos de marca de la raíz (favicon, iconos de la app y og-default.png) salen del símbolo reducido con `node scripts/marca.mjs`.

## Reglas
- Ninguna letra dentro de un dibujo. Siglas, cifras y etiquetas van como texto de la página (el generador falla si encuentra texto).
- Texto de lectura a 17 px como mínimo, metadatos a 13 px; la mono solo en etiquetas cortas y nunca por debajo de 12 px.
- Contraste de 4,5:1 en todo texto. Los colores secundarios nunca se usan para letras.
- Un símbolo por tarjeta o bloque y un solo acento de color por pantalla.
- Símbolos de familia a 32 px como mínimo. Solo el símbolo reducido, los iconos, las insignias y los avatares bajan a 16-24 px.
- Fondos solo en cabeceras de sección. Nada se mueve.

## Cómo se usan
- **Iconos** (sprite, heredan los colores claro/oscuro de la web): `<svg class="id-ico id-ico--20" aria-hidden="true"><use href="/identidad/simbolos.svg#id-tipo-analisis"/></svg>`
- **Símbolos y láminas** (archivo suelto): `<img src="/identidad/svg/derecho/ponderacion.svg" alt="" class="id-simbolo">`. El archivo cambia a oscuro según el sistema; si debe seguir al botón de tema de la web, se inserta en línea.
- **Filete de país**: `<span class="id-filete id-filete--fr" role="img" aria-label="Francia"></span>`
- **Fondos**: clase `id-fondo--trama`, `id-fondo--catastral` o `id-fondo--papel-oficio`.
- **Colores**: `var(--id-lacre)`, `var(--id-sec-sentencias)`… definidos en `css/identidad.css`, con versión de noche bajo `[data-theme=dark]`.

## Paleta
| Color | Variable | Claro | Oscuro |
|---|---|---|---|
| papel | `--id-papel` | #EAE7DC | #0B1838 |
| papel-2 | `--id-papel-2` | #E1DDD0 | #12224A |
| tinta | `--id-tinta` | #0B1838 | #EAE7DC |
| gris | `--id-gris` | #8A8E98 | #5D6A88 |
| azul-inst | `--id-azul-inst` | #15286C | #EAE7DC |
| azul | `--id-azul` | #3D5BC9 | #8EA2EC |
| oro | `--id-oro` | #CAA328 | #CAA328 |
| tinte | `--id-tinte` | #C9D0E6 | #20346A |
| campo | `--id-campo` | #15286C | #3D5BC9 |
| lacre | `--id-lacre` | #A3352E | #D2675C |
| burdeos | `--id-burdeos` | #6E2233 | #B8697A |
| terracota | `--id-terracota` | #B5553A | #D98666 |
| verde | `--id-verde` | #2F5D50 | #6FAE96 |
| pizarra | `--id-pizarra` | #5B6B84 | #9AA8C2 |
| estrasburgo | `--id-estrasburgo` | #A9B4C8 | #3A4C78 |
| ocre | `--id-ocre` | #D9A441 | #E2B458 |
| piedra | `--id-piedra` | #8C877C | #9A9587 |
| silicio | `--id-silicio` | #0E6B6F | #5CBDB6 |

## Marca
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| El marco | `svg/marca/el-marco.svg` · `simbolos.svg#id-el-marco` | 120 × 120 | tinta, azul | 0.9 KB | Símbolo principal. Tamaños de 48 px en adelante. |
| El marco (reducido) | `svg/marca/el-marco-reducido.svg` · `simbolos.svg#id-el-marco-reducido` | 32 × 32 | tinta, gris, azul | 0.9 KB | Favicon, cabecera y cualquier uso por debajo de 48 px. |
| Firma de cierre | `svg/marca/firma-cierre.svg` · `simbolos.svg#id-firma-cierre` | 120 × 120 | tinta, azul | 0.5 KB | Final del último párrafo de cada análisis. Trazo grueso para que se lea al tamaño del texto. |

## Derecho y justicia
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Ponderación | `svg/derecho/ponderacion.svg` · `simbolos.svg#id-ponderacion` | 120 × 120 | tinta, azul | 0.6 KB | Conflictos de derechos, sentencias constitucionales. Opinión y debates. |
| Pirámide normativa | `svg/derecho/piramide-normativa.svg` · `simbolos.svg#id-piramide-normativa` | 120 × 120 | tinta, oro | 0.7 KB | Jerarquía normativa, primacía del derecho de la UE. |
| Esfera protegida | `svg/derecho/esfera-protegida.svg` · `simbolos.svg#id-esfera-protegida` | 120 × 120 | tinta, lacre | 0.7 KB | Derechos fundamentales. |
| Diálogo prejudicial | `svg/derecho/dialogo-prejudicial.svg` · `simbolos.svg#id-dialogo-prejudicial` | 120 × 120 | tinta, gris, oro | 1.0 KB | Cuestiones prejudiciales, Derecho europeo. |
| Instancias | `svg/derecho/instancias.svg` · `simbolos.svg#id-instancias` | 120 × 120 | tinta, oro | 0.6 KB | Recorrido de un caso, recursos. |
| Sala de vistas | `svg/derecho/sala-de-vistas.svg` · `simbolos.svg#id-sala-de-vistas` | 120 × 120 | tinta, azul, gris | 0.8 KB | Símbolo de la sección Sentencias: planta de una sala, con el estrado del tribunal arriba y las dos partes abajo. |
| Diario oficial | `svg/derecho/diario-oficial.svg` · `simbolos.svg#id-diario-oficial` | 120 × 120 | tinta, lacre | 1.1 KB | Símbolo de la sección Directivas; publicación en BOE o DOUE. |

## Instituciones y política
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Hemiciclo | `svg/instituciones/hemiciclo.svg` · `laminas.svg#id-hemiciclo` | 200 × 110 | tinta, burdeos, terracota, verde, azul, pizarra, ocre, gris | 9.4 KB | Votaciones del Parlamento. Composición de ejemplo: para datos reales se genera con los escaños de cada grupo. |
| Voto | `svg/instituciones/voto.svg` · `simbolos.svg#id-voto` | 120 × 120 | tinta, azul | 0.9 KB | Símbolo de Pregunta del día; elecciones y referendos. |
| Tres poderes | `svg/instituciones/tres-poderes.svg` · `simbolos.svg#id-tres-poderes` | 120 × 120 | tinta, oro | 0.7 KB | Separación de poderes, Estado de derecho. |
| Doble mayoría | `svg/instituciones/doble-mayoria.svg` · `laminas.svg#id-doble-mayoria` | 220 × 64 | tinta, oro, azul | 2.7 KB | Votaciones del Consejo. Las etiquetas «Estados 55 %» y «Población 65 %» van como texto de la página. |
| Unanimidad | `svg/instituciones/unanimidad.svg` · `laminas.svg#id-unanimidad` | 120 × 120 | tinta, lacre | 2.5 KB | Veto, política exterior, fiscalidad. |

## Europa e internacional
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Cartograma de la Unión | `svg/europa/cartograma.svg` · `laminas.svg#id-cartograma` | 240 × 210 | tinta, tinte, azul | 2.6 KB | Bloque Derecho europeo. Las siglas de país se superponen como texto HTML (ver CARTOGRAMA en la fuente). El país destacado se cambia con la clase o en el generador. |
| Red institucional | `svg/europa/red-institucional.svg` · `simbolos.svg#id-red-institucional` | 200 × 130 | tinta, papel | 1.2 KB | Cómo se hace una norma europea. Nodos: Parlamento, Comisión (centro), Consejo, TJUE, BCE; los nombres como texto HTML. |
| Tratado | `svg/europa/tratado.svg` · `simbolos.svg#id-tratado` | 120 × 120 | tinta, papel, lacre | 1.2 KB | Símbolo de Medio ambiente (acuerdos); tratados internacionales. |

## Conocimiento y cultura
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Texto glosado | `svg/cultura/texto-glosado.svg` · `simbolos.svg#id-texto-glosado` | 120 × 120 | tinta, lacre | 1.2 KB | Símbolo del Glosario: un texto en el centro con sus glosas en los márgenes. |
| Biblioteca | `svg/cultura/biblioteca.svg` · `simbolos.svg#id-biblioteca` | 120 × 120 | tinta, oro, burdeos | 1.3 KB | Símbolo de Otros; lecturas y bibliografía. |
| Hemeroteca | `svg/cultura/hemeroteca.svg` · `simbolos.svg#id-hemeroteca` | 120 × 120 | tinta, tinte | 2.3 KB | Lámina neutra de Noticias cuando no se reconoce el tema. |

## Instrumentos editoriales
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Indicador Overton | `svg/instrumentos/indicador-overton.svg` · `simbolos.svg#id-indicador-overton` | 360 × 40 | tinta, gris, azul, oro | 1.0 KB | Escala de seis grados (Impensable, Radical, Aceptable, Sensata, Popular, Política). Marco y punto se colocan por CSS en la fase 2. |
| Estado del procedimiento | `svg/instrumentos/procedimiento.svg` · `simbolos.svg#id-procedimiento` | 360 × 44 | tinta, gris, azul | 1.1 KB | Propuesta, 1.ª lectura, Trílogo, Adopción, DOUE, En vigor; etiquetas en HTML. |
| Fuente primaria | `svg/instrumentos/fuente-primaria.svg` · `simbolos.svg#id-fuente-primaria` | 40 × 40 | tinta | 0.5 KB | Dato tomado de la fuente original (sentencia, norma, nota oficial). |
| Fuente secundaria | `svg/instrumentos/fuente-secundaria.svg` · `simbolos.svg#id-fuente-secundaria` | 40 × 40 | tinta | 0.4 KB | Dato tomado de prensa o de otro análisis. |
| Por verificar | `svg/instrumentos/por-verificar.svg` · `simbolos.svg#id-por-verificar` | 40 × 40 | tinta, lacre | 0.5 KB | Dato pendiente de comprobación. |

## Editorial
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Tipo de pieza: Análisis | `svg/editorial/tipo-analisis.svg` · `simbolos.svg#id-tipo-analisis` | 24 × 24 | tinta | 0.4 KB | Meta de tarjetas y artículos, menús, buscador. Mínimo 16 px. |
| Tipo de pieza: Noticia | `svg/editorial/tipo-noticia.svg` · `simbolos.svg#id-tipo-noticia` | 24 × 24 | tinta | 0.5 KB | Meta de tarjetas y artículos, menús, buscador. Mínimo 16 px. |
| Tipo de pieza: Entrevista | `svg/editorial/tipo-entrevista.svg` · `simbolos.svg#id-tipo-entrevista` | 24 × 24 | tinta | 0.5 KB | Meta de tarjetas y artículos, menús, buscador. Mínimo 16 px. |
| Tipo de pieza: Debate | `svg/editorial/tipo-debate.svg` · `simbolos.svg#id-tipo-debate` | 24 × 24 | tinta | 0.4 KB | Meta de tarjetas y artículos, menús, buscador. Mínimo 16 px. |
| Tipo de pieza: Glosario | `svg/editorial/tipo-glosario.svg` · `simbolos.svg#id-tipo-glosario` | 24 × 24 | tinta | 0.5 KB | Meta de tarjetas y artículos, menús, buscador. Mínimo 16 px. |
| Tipo de pieza: Opinión | `svg/editorial/tipo-opinion.svg` · `simbolos.svg#id-tipo-opinion` | 24 × 24 | tinta | 0.5 KB | Meta de tarjetas y artículos, menús, buscador. Mínimo 16 px. |
| Tipo de pieza: IA y Trabajo | `svg/editorial/tipo-ia.svg` · `simbolos.svg#id-tipo-ia` | 24 × 24 | tinta | 0.8 KB | Meta de tarjetas y artículos, menús, buscador. Mínimo 16 px. |

## Láminas de Noticias
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Comercio y aranceles | `svg/noticias/comercio.svg` · `laminas.svg#id-comercio` | 320 × 180 | tinta, papel-2, terracota, papel, pizarra, ocre, azul, lacre | 5.3 KB | Política comercial, aranceles. |
| Energía y clima | `svg/noticias/energia.svg` · `laminas.svg#id-energia` | 320 × 180 | tinta, papel-2, ocre, campo, papel | 1.9 KB | Transición energética, clima, Pacto Verde. |
| Migración y fronteras | `svg/noticias/migracion.svg` · `laminas.svg#id-migracion` | 320 × 180 | tinta, papel-2, tinte, azul | 7.5 KB | Asilo, migración, fronteras exteriores. |
| Sentencia | `svg/noticias/sentencia.svg` · `laminas.svg#id-sentencia` | 320 × 180 | tinta, campo, papel, oro | 0.7 KB | Sentencias del TJUE, del TEDH y del Constitucional. |
| Elecciones | `svg/noticias/elecciones.svg` · `laminas.svg#id-elecciones` | 320 × 180 | tinta, papel, burdeos, terracota, verde, azul, pizarra, ocre | 16.2 KB | Elecciones europeas y nacionales, votaciones. |
| Diplomacia | `svg/noticias/diplomacia.svg` · `laminas.svg#id-diplomacia` | 320 × 180 | tinta, papel-2, verde, oro, papel | 2.0 KB | Cumbres, OTAN, ONU, Consejo Europeo. |
| Economía y tipos | `svg/noticias/economia.svg` · `laminas.svg#id-economia` | 320 × 180 | tinta, papel, gris, azul, oro | 2.8 KB | BCE, tipos de interés, inflación, presupuestos. |
| Datos y privacidad | `svg/noticias/datos.svg` · `laminas.svg#id-datos` | 320 × 180 | tinta, papel-2, tinte, azul | 18.2 KB | RGPD, inteligencia artificial, regulación digital. |

## Foro
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Insignia: Oyente | `svg/foro/insignia-oyente.svg` · `simbolos.svg#id-insignia-oyente` | 24 × 24 | tinta, gris | 0.5 KB | Junto al nombre en el foro. Tamaño 16 a 24 px. |
| Insignia: Interviniente | `svg/foro/insignia-interviniente.svg` · `simbolos.svg#id-insignia-interviniente` | 24 × 24 | tinta, gris | 0.5 KB | Junto al nombre en el foro. Tamaño 16 a 24 px. |
| Insignia: Ponente | `svg/foro/insignia-ponente.svg` · `simbolos.svg#id-insignia-ponente` | 24 × 24 | tinta, gris | 0.7 KB | Junto al nombre en el foro. Tamaño 16 a 24 px. |
| Insignia: Relator | `svg/foro/insignia-relator.svg` · `simbolos.svg#id-insignia-relator` | 24 × 24 | tinta, gris, azul | 0.8 KB | Junto al nombre en el foro. Tamaño 16 a 24 px. |
| Insignia: Firma invitada | `svg/foro/insignia-firma-invitada.svg` · `simbolos.svg#id-insignia-firma-invitada` | 24 × 24 | tinta, gris, azul, oro | 0.9 KB | Junto al nombre en el foro. Tamaño 16 a 24 px. |
| Insignia: Presidencia de sala | `svg/foro/insignia-presidencia.svg` · `simbolos.svg#id-insignia-presidencia` | 24 × 24 | tinta, papel, oro | 0.8 KB | Moderación. Tamaño 16 a 24 px. |
| Distintivo: Primera intervención | `svg/foro/distintivo-primera.svg` · `simbolos.svg#id-distintivo-primera` | 40 × 40 | tinta, oro | 0.5 KB | Perfil del miembro. |
| Distintivo: Fuente aportada | `svg/foro/distintivo-fuente.svg` · `simbolos.svg#id-distintivo-fuente` | 40 × 40 | tinta | 0.6 KB | Perfil del miembro. |
| Distintivo: Cambié de opinión | `svg/foro/distintivo-cambie-de-opinion.svg` · `simbolos.svg#id-distintivo-cambie-de-opinion` | 40 × 40 | tinta, gris, azul | 0.7 KB | Perfil del miembro. |
| Argumento: Conforme | `svg/foro/argumento-conforme.svg` · `simbolos.svg#id-argumento-conforme` | 24 × 24 | tinta | 0.3 KB | Al responder en el foro, siempre con su nombre escrito al lado. |
| Argumento: Disiente | `svg/foro/argumento-disiente.svg` · `simbolos.svg#id-argumento-disiente` | 24 × 24 | tinta | 0.4 KB | Al responder en el foro, siempre con su nombre escrito al lado. |
| Argumento: Matiza | `svg/foro/argumento-matiza.svg` · `simbolos.svg#id-argumento-matiza` | 24 × 24 | tinta | 0.4 KB | Al responder en el foro, siempre con su nombre escrito al lado. |
| Argumento: Pregunta | `svg/foro/argumento-pregunta.svg` · `simbolos.svg#id-argumento-pregunta` | 24 × 24 | tinta | 0.5 KB | Al responder en el foro, siempre con su nombre escrito al lado. |
| Argumento: Aporta fuente | `svg/foro/argumento-fuente.svg` · `simbolos.svg#id-argumento-fuente` | 24 × 24 | tinta | 0.5 KB | Al responder en el foro, siempre con su nombre escrito al lado. |
| Argumento: Aporta dato | `svg/foro/argumento-dato.svg` · `simbolos.svg#id-argumento-dato` | 24 × 24 | tinta | 0.6 KB | Al responder en el foro, siempre con su nombre escrito al lado. |
| Acción: Responder | `svg/foro/accion-responder.svg` · `simbolos.svg#id-accion-responder` | 24 × 24 | tinta | 0.4 KB | Barra de acciones de cada mensaje, con su nombre escrito al lado. |
| Acción: Citar | `svg/foro/accion-citar.svg` · `simbolos.svg#id-accion-citar` | 24 × 24 | tinta | 0.3 KB | Barra de acciones de cada mensaje, con su nombre escrito al lado. |
| Acción: Guardar | `svg/foro/accion-guardar.svg` · `simbolos.svg#id-accion-guardar` | 24 × 24 | tinta | 0.3 KB | Barra de acciones de cada mensaje, con su nombre escrito al lado. |
| Acción: Denunciar | `svg/foro/accion-denunciar.svg` · `simbolos.svg#id-accion-denunciar` | 24 × 24 | tinta | 0.4 KB | Barra de acciones de cada mensaje, con su nombre escrito al lado. |

## Geometría abstracta
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| Asimetría | `svg/abstracta/asimetria.svg` · `simbolos.svg#id-asimetria` | 120 × 120 | tinta, oro | 0.7 KB | Imagen para compartir: poder, grandes potencias. |
| Fricción | `svg/abstracta/friccion.svg` · `simbolos.svg#id-friccion` | 120 × 120 | tinta, lacre | 0.5 KB | Imagen para compartir: conflictos, bloqueos. |
| Intersección | `svg/abstracta/interseccion.svg` · `simbolos.svg#id-interseccion` | 120 × 120 | tinta, estrasburgo, ocre, terracota | 0.8 KB | Imagen para compartir: acuerdos, coaliciones. |
| Reforma | `svg/abstracta/reforma.svg` · `simbolos.svg#id-reforma` | 120 × 120 | tinta, azul | 0.7 KB | Imagen para compartir: reformas, cambios legislativos. |

## Trabajo y tecnología
| Pieza | Archivo | Medidas | Colores | Peso | Uso |
|---|---|---|---|---|---|
| IA y trabajo | `svg/trabajo/ia-y-trabajo.svg` · `simbolos.svg#id-ia-y-trabajo` | 120 × 120 | tinta, gris, azul, silicio | 1.9 KB | Símbolo de la sección IA y Trabajo: la matriz del algoritmo a la izquierda y, dentro del marco de la ley, la persona que trabaja. |
| Calendario de aplicación | `svg/trabajo/calendario-aplicacion.svg` · `simbolos.svg#id-calendario-aplicacion` | 360 × 44 | tinta, gris, silicio | 0.9 KB | Hitos del Reglamento de IA; las fechas y los nombres van como texto HTML. |

## Banderas
En `svg/europa/banderas/`, con proporciones y colores oficiales: Unión Europea, España (sin escudo, uso civil), Francia, Alemania, Italia, Países Bajos, Bélgica, Irlanda, Austria, Polonia, Suecia, Dinamarca, Finlandia, Grecia, Luxemburgo, Estonia, Letonia, Lituania, Hungría, Bulgaria, Rumanía, Chequia. Las banderas con escudo (Portugal, Croacia, Eslovaquia, Eslovenia, Chipre, Malta y la oficial de España) se añadirán desde el vector oficial de cada país.

## Fondos
- **Trama de grabado** (`fondos/trama-claro.svg`, `-oscuro.svg`): Recuadros destacados. Nunca detrás de texto largo.
- **Retícula catastral** (`fondos/catastral-claro.svg`, `-oscuro.svg`): Cabecera de la sección Sentencias.
- **Matriz** (`fondos/matriz-claro.svg`, `-oscuro.svg`): Cabecera de IA y Trabajo.
- **Papel de oficio** (`fondos/papel-oficio-claro.svg`, `-oscuro.svg`): Cabecera de Directivas y Glosario.
