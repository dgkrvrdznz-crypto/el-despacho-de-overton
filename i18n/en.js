/* ════════════════════════════════════════════════════════════════
   El Despacho de Overton — versión en inglés (English version)

   Este archivo solo se carga cuando el visitante elige "EN".
   Cómo funciona: la web se sigue escribiendo en español; este archivo
   busca cada texto de la interfaz y lo cambia por su traducción.
   El glosario y los artículos se traducen aparte, en
   i18n/content-en.js. Los mensajes del foro y los comentarios se
   quedan en el idioma en que se escribieron.

   Para añadir o corregir una traducción: edita el diccionario D de
   abajo ("texto en español": "texto en inglés") y sube el número
   ?v= donde se carga este archivo en index.html.
════════════════════════════════════════════════════════════════ */
(function(){
'use strict';

/* ── Diccionario: español exacto → inglés ───────────────────────── */
var D = {
/* Cabecera y menú */
"El Despacho de Overton — Inicio":"El Despacho de Overton — Home",
"Logo El Despacho de Overton":"El Despacho de Overton logo",
"Europa explicada. Sin filtros.":"Europe explained. No filters.",
"Navegación principal":"Main navigation",
"Inicio":"Home",
"Contenido":"Content",
"Debates":"Debates",
"Análisis":"Analysis",
"Glosario":"Glossary",
"Comunidad":"Community",
"Buscar artículos…":"Search articles…",
"Modo oscuro/claro":"Dark/light mode",
"Administración":"Admin",
"Menú":"Menu",
"Abrir menú":"Open menu",
"Contenido principal":"Main content",

/* Portada */
"Emblema de El Despacho de Overton":"El Despacho de Overton emblem",
"🇪🇺 450 millones de personas. Una sola ley. ¿La entiendes?":"🇪🇺 450 million people. One law. Do you understand it?",
"Europa no es aburrida. Te la han explicado mal.":"Europe isn't boring. It's just been badly explained to you.",
"Las leyes europeas te afectan.":"European laws affect you.",
"Aquí las entenderás.":"Here you'll understand them.",
"El TJUE decide sobre tus datos, tu trabajo y tus derechos. Te explicamos cada decisión como si importara, porque importa.":"The EU Court of Justice rules on your data, your job and your rights. We explain every decision as if it mattered, because it does.",
"Empezar a leer →":"Start reading →",
"Unirme al debate":"Join the debate",
"Si has llegado hasta aquí, es porque sabes que algo no cuadra en cómo te explican Europa.":"If you've made it this far, it's because you know something doesn't add up in how Europe is explained to you.",
"Parlamento Europeo · Estrasburgo":"European Parliament · Strasbourg",
"Comisión Europea · Berlaymont":"European Commission · Berlaymont",
"Tribunal de Justicia · Luxemburgo":"Court of Justice · Luxembourg",
"Fotos del encabezado, reducidas, vía Wikimedia Commons:":"Header photos, resized, via Wikimedia Commons:",
"Consejo de la UE · Justus Lipsius, Bruselas":"Council of the EU · Justus Lipsius, Brussels",
"27 Estados Miembros · Unión Europea":"27 Member States · European Union",
"Sentencias analizadas":"Judgments analysed",
"Directivas explicadas":"Directives explained",
"Artículos de opinión":"Opinion articles",
"Áreas del derecho UE":"Areas of EU law",
"Preguntas del debate":"Debate questions",

/* Mapa */
"🗺️ La UE":"🗺️ The EU",
"en el mapa":"on the map",
"27 países. Las mismas reglas. Haz clic para explorar.":"27 countries. The same rules. Click to explore.",
"UNIÓN EUROPEA":"EUROPEAN UNION",
"Haz clic en un país del mapa para ver qué órganos de la UE tiene y cuántas directivas tiene pendientes de transponer.":"Click a country on the map to see which EU bodies it hosts and how many directives it still has to transpose.",
"Estado miembro UE":"EU member state",
"País no miembro":"Non-member country",
"País seleccionado":"Selected country",
"Directivas del mercado único con transposición pendiente":"Single Market directives still to be transposed",
"De un total de":"Out of",
"directivas. Déficit medio de la UE:":"directives. EU average deficit:",
"Datos a":"Data as of",
"Comisión Europea, Single Market Scoreboard":"European Commission, Single Market Scoreboard",
"(transposición, periodo 12/2024–11/2025) · sedes: european-union.europa.eu":"(transposition, period 12/2024–11/2025) · seats: european-union.europa.eu",
"Órganos e instituciones de la UE":"EU bodies and institutions",
"Fuentes:":"Sources:",

/* Listado de artículos */
"Medio Ambiente":"Environment",
"Artículos":"Articles",
"Otros":"Other",
"Aquí no hace falta que seas experto. Hace falta que tengas criterio.":"You don't need to be an expert here. You need good judgement.",
"Todas las categorías":"All categories",
"No se encontraron artículos.":"No articles found.",
"Prueba con otro filtro o búsqueda.":"Try another filter or search.",
"No se pudieron cargar los artículos.":"The articles could not be loaded.",
"⚖️ Sentencia":"⚖️ Judgment",
"📜 Directiva":"📜 Directive",
"📜 Legislación":"📜 Legislation",
"🌿 Medio Ambiente":"🌿 Environment",
"✍️ Opinión":"✍️ Opinion",
"📁 Otro":"📁 Other",
"Programado":"Scheduled",
"Borrador":"Draft",
"¿Cómo te afecta?":"How does it affect you?",
"Leer análisis →":"Read analysis →",
"Leer artículo →":"Read article →",

/* Categorías de artículos */
"Privacidad":"Privacy",
"Economía":"Economy",
"Laboral":"Employment",
"Consumo":"Consumer",
"Digital":"Digital",
"Derechos Fundamentales":"Fundamental Rights",
"Sanidad":"Health",
"Migración":"Migration",
"Otro":"Other",
"Referencia":"Reference",
"Texto oficial":"Official text",
"Publicado":"Published",
"Actualizado":"Updated",
"Cómo citar este análisis":"How to cite this analysis",
"(actualizado el":"(updated",
"ECLI":"ECLI",
"Enlace al texto oficial (EUR-Lex, CURIA, BOE)":"Link to the official text (EUR-Lex, CURIA, BOE)",
"En el glosario:":"In the glossary:",
"Principios y fuentes":"Principles and sources",
"Tutela judicial y cuestión prejudicial":"Judicial protection and preliminary references",
"Mercado interior y competencia":"Internal market and competition",
"Datos y Derecho digital":"Data and digital law",
"Derecho internacional privado europeo":"European private international law",
"Estado de Derecho y derechos fundamentales":"Rule of law and fundamental rights",
"Medio ambiente y clima":"Environment and climate",
"Acción exterior y Derecho internacional":"External action and international law",

/* Ventana del artículo */
"Sentencia TJUE":"CJEU Judgment",
"Directiva UE":"EU Directive",
"Legislación UE":"EU legislation",
"Medio Ambiente UE":"EU Environment",
"Artículo de Opinión":"Opinion Article",
"Documento":"Document",
"🧠 Interesante":"🧠 Interesting",
"⚖️ Importante":"⚖️ Important",
"💬 Discutible":"💬 Debatable",
"Compartir":"Share",
"Resumen ejecutivo":"Executive summary",
"Explicación detallada":"Detailed explanation",
"Impacto en tu día a día":"Impact on your daily life",
"Artículo":"Article",
"Comentarios":"Comments",
"Tu nombre…":"Your name…",
"Deja tu opinión sobre este artículo…":"Share your view on this article…",
"Comentar":"Comment",
"Cargando comentarios…":"Loading comments…",
"Sé el primero en comentar.":"Be the first to comment.",
"Eliminar":"Delete",
"Comentario publicado ✓":"Comment posted ✓",
"Escribe tu nombre":"Enter your name",
"El comentario es demasiado corto":"The comment is too short",
"Error: no hay artículo activo":"Error: no article open",
"¿Eliminar este comentario?":"Delete this comment?",
"Cerrar":"Close",

/* Sobre nosotros */
"Foto":"Photo",
"Sobre el proyecto":"About the project",
"Este blog nació de una pregunta sencilla: ¿por qué algo tan determinante como el derecho europeo resulta tan opaco para la mayoría de ciudadanos?":"This blog was born from a simple question: why is something as decisive as European law so opaque to most citizens?",
"En":"At",
"analizamos sentencias del Tribunal de Justicia de la Unión Europea y directivas comunitarias de forma rigurosa, objetiva y —sobre todo— comprensible. Sin jerga innecesaria, sin sesgos, con ejemplos reales.":"we analyse judgments of the Court of Justice of the European Union and EU directives in a rigorous, objective and, above all, understandable way. No unnecessary jargon, no bias, with real examples.",
"La":"The",
"Ventana de Overton":"Overton Window",
"describe el rango de ideas que una sociedad considera aceptables en un momento dado. Queremos ampliar esa ventana: que cada ciudadano conozca las normas que le afectan directamente.":"describes the range of ideas a society considers acceptable at a given time. We want to widen that window, so that every citizen knows the rules that affect them directly.",
"Derecho UE":"EU law",
"TJUE":"CJEU",
"Directivas europeas":"European directives",
"Divulgación jurídica":"Legal outreach",
"Ciudadanía activa":"Active citizenship",
"Nuestro":"Our",
"equipo":"team",
"El equipo aún no ha sido configurado.":"The team has not been set up yet.",
"Accede al panel de administración para añadir miembros.":"Go to the admin panel to add members.",

/* Glosario */
/* Categorías del glosario */
"Conceptos Clave":"Key Concepts",
"Derecho Corporativo":"Company Law",
"Derecho Digital":"Digital Law",
"Fuentes del Derecho":"Sources of Law",
"Historia":"History",
"Instituciones":"Institutions",
"Libertades":"Freedoms",
"Principios":"Principles",
"Procedimientos":"Procedures",
"RGPD":"GDPR",
"📚 Glosario":"📚 Glossary",
"de Derecho UE":"of EU law",
"Las palabras que los políticos usan para que no les entiendas. Aquí las explicamos para que sí lo hagas.":"The words politicians use so you won't understand them. Here we explain them so you will.",
"Términos clave del Derecho UE. Fuentes: EUR-Lex, TJUE, Comisión Europea.":"Key terms of EU law. Sources: EUR-Lex, CJEU, European Commission.",
"🔍 Buscar término…":"🔍 Search term…",
"Cargando glosario…":"Loading glossary…",
"Todas":"All",
"En palabras simples":"In plain words",
"Ejemplo práctico":"Practical example",
"Por qué importa":"Why it matters",
"Fuente:":"Source:",

/* Foro v2 */
"💬 Foro de debate":"💬 Discussion forum",
"+ Abrir un debate":"+ Start a debate",
"Leer es libre. Para escribir,":"Reading is free. To post,",
"entra con tu email":"sign in with your email",
"Participas como":"Posting as",
"Salir":"Sign out",
"Te falta elegir un alias.":"You still need to pick a username.",
"Elegir alias":"Pick a username",
"Todos":"All",
"Sentencias":"Rulings",
"Directivas":"Directives",
"Medio ambiente":"Environment",
"Opinión":"Opinion",
"Debate del día":"Debate of the day",
"General":"General",
"Ordenar:":"Sort:",
"Con actividad":"Active",
"Nuevos":"New",
"Más votados":"Top",
"Ver más debates":"More debates",
"Cargando…":"Loading…",
"Todavía no hay debates":"No debates yet",
"Todavía no hay debates en este tema":"No debates on this topic yet",
"Abre el primero: una sentencia que te haya sorprendido, una directiva que no entiendas o una pregunta que el derecho no responde bien.":"Start the first one: a ruling that surprised you, a directive you don't understand or a question the law doesn't answer well.",
"No se pudo cargar el foro":"The forum could not be loaded",
"Comprueba tu conexión y vuelve a intentarlo.":"Check your connection and try again.",
"📄 Artículo":"📄 Article",
"respuesta":"reply",
"respuestas":"replies",
"← Todos los debates":"← All debates",
"Este debate no existe o se ha retirado":"This debate doesn't exist or has been removed",
"📄 Leer el artículo:":"📄 Read the article:",
"🔗 Copiar enlace":"🔗 Copy link",
"⚑ Reportar":"⚑ Report",
"Eliminar":"Delete",
"Ocultar":"Hide",
"Mostrar":"Show",
"Oculto":"Hidden",
"Nadie ha respondido todavía. Aporta el primer argumento.":"No replies yet. Make the first argument.",
"Tu argumento. Cita la norma o la sentencia si puedes.":"Your argument. Cite the law or ruling if you can.",
"Responder →":"Reply →",
"Para responder necesitas entrar con tu email. Sin contraseñas: te enviamos un enlace.":"To reply, sign in with your email. No passwords: we send you a link.",
"Entrar para responder":"Sign in to reply",
"Entra para participar":"Sign in to take part",
"Te enviamos un enlace a tu correo y entras con un clic. Sin contraseñas. Tu email no se muestra nunca: en el foro solo aparece tu alias.":"We email you a link and you sign in with one click. No passwords. Your email is never shown: only your username appears in the forum.",
"Tu email":"Your email",
"Quiero recibir también la newsletter (opcional).":"I'd also like the newsletter (optional).",
"Ahora no":"Not now",
"Enviarme el enlace":"Send me the link",
"Revisa tu correo":"Check your inbox",
"Entendido":"Got it",
"Elige tu alias":"Pick your username",
"Es el nombre que verán los demás. Solo se elige una vez.":"It's the name others will see. You only pick it once.",
"Alias":"Username",
"Tu perfil (opcional)":"Your background (optional)",
"Prefiero no decirlo":"Prefer not to say",
"Guardar alias":"Save username",
"Abrir un debate":"Start a debate",
"Pregunta o tesis":"Question or claim",
"Tema":"Topic",
"Tu planteamiento":"Your case",
"Explica el caso y tu postura. Los mejores debates citan la norma o la sentencia.":"Explain the case and your position. The best debates cite the law or the ruling.",
"Ej.: ¿Vulnera el AI Act el derecho a la intimidad en el trabajo?":"E.g. Does the AI Act breach privacy at work?",
"Cancelar":"Cancel",
"Publicar debate →":"Publish debate →",
"💬 Debate sobre este artículo":"💬 Debate on this article",
"Nadie ha abierto todavía el debate sobre este artículo. ¿Qué opinas tú?":"Nobody has opened the debate on this article yet. What do you think?",
"El debate está abierto y aún no tiene respuestas.":"The debate is open and has no replies yet.",
"Debatir esto →":"Debate this →",
"Ir al debate →":"Go to the debate →",
"💬 Argumenta tu voto en el foro":"💬 Argue your vote in the forum",
"Moderación del foro":"Forum moderation",
"Introduce un email válido.":"Enter a valid email.",
"Para participar tienes que aceptar los términos y la política de privacidad.":"To take part you need to accept the terms and the privacy policy.",
"Ese alias ya está cogido. Prueba otro.":"That username is taken. Try another one.",
"El título necesita al menos 8 caracteres.":"The title needs at least 8 characters.",
"Explica tu planteamiento en unas líneas.":"Explain your case in a few lines.",
"Vas muy rápido. Espera un poco antes de publicar de nuevo.":"You're going too fast. Wait a little before posting again.",
"No se pudo guardar. Inténtalo de nuevo.":"Couldn't save. Please try again.",
"Respuesta publicada ✓":"Reply posted ✓",
"Debate publicado ✓":"Debate published ✓",
"Enlace copiado ✓":"Link copied ✓",
"Gracias. Lo revisaremos.":"Thanks. We'll review it.",
"Has salido del foro":"You've signed out of the forum",
"¿Enviar este mensaje a moderación? Lo revisaremos lo antes posible.":"Send this message to moderation? We'll review it as soon as possible.",
"¿Eliminar este debate y todas sus respuestas?":"Delete this debate and all its replies?",
"¿Eliminar esta respuesta?":"Delete this reply?",
"Escribe tu respuesta":"Write your reply",
/* Comunidad / foro */
"— Foro de debate sobre derecho europeo":"— Discussion forum on European law",
"Únete al debate. Tu análisis puede cambiar cómo otros entienden Europa.":"Join the debate. Your analysis can change how others understand Europe.",
"No hace falta ser abogado. Hace falta pensar.":"You don't need to be a lawyer. You need to think.",
"Aquí no vienes a memorizar. Vienes a entender y a opinar.":"You don't come here to memorise. You come to understand and to have your say.",
"🗳️ Debate del día":"🗳️ Debate of the day",
"🗳️ Debate de la semana":"🗳️ Debate of the week",
"Cargando debate…":"Loading debate…",
"✓ Sí":"✓ Yes",
"✗ No":"✗ No",
"Votaste: Sí ✓":"You voted: Yes ✓",
"Encuesta no representativa: cualquiera puede votar, una vez por navegador.":"Non-representative poll: anyone can vote, once per browser.",
"Votaste: No ✓":"You voted: No ✓",
"Ya has votado en este debate":"You have already voted in this debate",
"¡Voto registrado! 🗳️":"Vote recorded! 🗳️",
"Error al registrar voto":"Could not record your vote",
"💬 Foro de la comunidad":"💬 Community forum",
"miembros ya activos":"members already active",
"Fundador ⭐":"Founder ⭐",
"⭐ Fundador":"⭐ Founder",
"Tu nombre o apodo…":"Your name or nickname…",
"¿Qué piensas? Aquí no hay respuestas incorrectas, solo argumentos. Escribe el tuyo.":"What do you think? There are no wrong answers here, only arguments. Write yours.",
"🔒 Sin registro ·":"🔒 No sign-up ·",
"únete como miembro ⭐":"join as a member ⭐",
"cambiar alias":"change alias",
"Publicar →":"Post →",
"🕐 Reciente":"🕐 Recent",
"🔥 Top":"🔥 Top",
"🗑 Limpiar foro":"🗑 Clear forum",
"Cargando…":"Loading…",
"Ver más mensajes":"Show more messages",
"Este canal está esperando tu primera opinión":"This channel is waiting for your first opinion",
"Escribe algo arriba — sin registro, solo tu nombre":"Write something above — no sign-up, just your name",
"No se pudo conectar con el servidor":"Could not connect to the server",
"Comprueba tu conexión y":"Check your connection and",
"vuelve a intentarlo":"try again",
"Enviando…":"Sending…",
"Error al guardar":"Could not save",
"Anónimo":"Anonymous",
"💬 Responder":"💬 Reply",
"Responder →":"Reply →",
"🔥 Mensaje más votado":"🔥 Most upvoted message",
"🔥 Sé el primero en destacar":"🔥 Be the first to stand out",
"Publica y recibe upvotes para aparecer aquí":"Post and get upvotes to appear here",
"🏆 Top participantes":"🏆 Top contributors",
"ahora":"now",
"💬 Nuevo mensaje en el foro":"💬 New message in the forum",
"Escribe tu nombre o apodo":"Enter your name or nickname",
"El mensaje es demasiado corto (mín. 3 caracteres)":"The message is too short (min. 3 characters)",
"Error al guardar en servidor":"Could not save on the server",
"¡Publicado! ✓":"Posted! ✓",
"La respuesta es demasiado corta":"The reply is too short",
"Respuesta publicada":"Reply posted",
"Error al quitar voto":"Could not remove your vote",
"Error al votar":"Could not vote",
"¿Eliminar este mensaje?":"Delete this message?",
"Error al eliminar en servidor":"Could not delete on the server",
"Mensaje eliminado":"Message deleted",
"Error cargando más mensajes":"Could not load more messages",
"Recibe los análisis en tu correo":"Get our analysis in your inbox",
"Sin spam · Solo derecho europeo":"No spam · Only European law",
"tu@email.com":"you@email.com",
"Suscribirme":"Subscribe",
"✍️ Colabora con nosotros":"✍️ Work with us",
"¿Quieres publicar con nosotros?":"Want to publish with us?",
"Si eres jurista, académico o simplemente apasionado del derecho europeo, escríbenos. Publicamos análisis rigurosos y accesibles.":"If you are a lawyer, an academic or simply passionate about European law, write to us. We publish rigorous and accessible analysis.",
"Enviar propuesta":"Send a proposal",

/* Alias de comunidad */
"Elige tu alias de comunidad":"Choose your community alias",
"Una vez guardado, queda en este dispositivo. Solo necesitas hacerlo una vez.":"Once saved, it stays on this device. You only need to do this once.",
"Tu alias (ej: JuristaNovato)":"Your alias (e.g. RookieLawyer)",
"Email para notificaciones":"Email for notifications",
"¿Cuál es tu perfil? (opcional)":"What's your background? (optional)",
"Estudiante de Derecho":"Law student",
"Abogado/a":"Lawyer",
"Académico / Investigador":"Academic / Researcher",
"Ciudadano interesado":"Interested citizen",
"🎁 Los primeros":"🎁 The first",
"miembros reciben la insignia":"members get the",
"— visible en todos tus mensajes.":"badge — shown on all your messages.",
"Quedan":"Only",
"plazas disponibles.":"spots left.",
"Ahora no":"Not now",
"Unirme y publicar →":"Join and post →",
"Elige un alias para la comunidad":"Choose a community alias",
"Introduce un email válido":"Enter a valid email",
"¡Bienvenido/a, Miembro Fundador! ⭐ Ya puedes publicar.":"Welcome, Founding Member! ⭐ You can post now.",
"¡Alias guardado! Escribe tu primer mensaje 🎉":"Alias saved! Write your first message 🎉",
"Alias borrado. Elige uno nuevo al publicar.":"Alias cleared. Choose a new one when you post.",

/* Quiero publicar / newsletter */
"¿Quieres":"Want to",
"publicar":"publish",
"con nosotros?":"with us?",
"Si tienes algo que decir sobre derecho europeo, este es tu espacio. Estudiantes, juristas, investigadores — cualquier voz rigurosa es bienvenida.":"If you have something to say about European law, this is your space. Students, lawyers, researchers — every rigorous voice is welcome.",
"Quiero publicar →":"I want to publish →",
"Email no válido":"Invalid email",
"¡Recibido! Te contactaremos pronto 🎉":"Received! We'll be in touch soon 🎉",
"Error inesperado. Inténtalo de nuevo.":"Unexpected error. Please try again.",
"📬 Newsletter gratuita":"📬 Free newsletter",
"El análisis que":"The analysis that",
"importa":"matters",
"en tu bandeja de entrada":"in your inbox",
"Cada semana, las sentencias y directivas más relevantes de la UE explicadas en menos de 5 minutos. Sin ruido, sin tecnicismos innecesarios.":"Every week, the most relevant EU judgments and directives explained in under 5 minutes. No noise, no unnecessary jargon.",
"Análisis de las últimas sentencias del TJUE":"Analysis of the latest CJEU judgments",
"Directivas que afectan a tu vida cotidiana":"Directives that affect your everyday life",
"Sin spam. Baja cuando quieras.":"No spam. Unsubscribe any time.",
"Suscribirme gratis":"Subscribe for free",
"Sin spam · Baja en un clic · Gratis para siempre":"No spam · One-click unsubscribe · Free forever",
"Ya estás suscrito 👍":"You're already subscribed 👍",
"Este email ya está suscrito 👍":"This email is already subscribed 👍",
"Error al suscribir. Inténtalo de nuevo.":"Could not subscribe. Please try again.",
"¡Suscripción confirmada! Nos vemos en tu bandeja 🎉":"Subscription confirmed! See you in your inbox 🎉",

/* Pregunta del día */
"Pregunta del día":"Question of the day",
"Siguiente pregunta en":"Next question in",
"Cargando pregunta…":"Loading question…",
"↺ Cambiar voto":"↺ Change vote",
"⚖ Análisis jurídico":"⚖ Legal analysis",
"Preguntas anteriores":"Previous questions",
"Cargando historial…":"Loading history…",
"No hay preguntas anteriores disponibles aún.":"No previous questions available yet.",
"✓ Estás con la mayoría":"✓ You're with the majority",
"✓ Tu opción va en cabeza por ahora":"✓ Your option is leading for now",
"← Tu opción no va en cabeza por ahora":"← Your option isn't leading for now",
"✓ Tu opción está empatada en cabeza":"✓ Your option is tied for the lead",
"Con":"With",
"todavía no hay una tendencia clara. Por ahora, la opción más votada es":"there is no clear trend yet. For now, the most voted option is",
"todavía no hay una tendencia clara. De momento hay empate; una de las opciones más votadas es":"there is no clear trend yet. For now it's a tie; one of the most voted options is",
"Hay un empate: varias opciones reúnen el":"It's a tie: several options each have",
"de los votos. Una de ellas es":"of the votes. One of them is",
"La opción más votada es":"The most voted option is",
", con el":", with",
"de los votos, sin llegar a la mitad.":"of the votes, short of half.",
"← Estás en minoría":"← You're in the minority",
"Una":"A",
"Con una":"With a",
", los participantes":", participants",
"de los participantes":"of participants",
"En un resultado muy ajustado, el":"In a very close result,",
"se inclina por la opción":"lean towards the option",
"de los participantes se inclina por la opción":"of participants lean towards the option",
", los participantes se inclina por la opción":", participants lean towards the option",

/* Pie de página */
"📬 Una vez a la semana. Sin rollo.":"📬 Once a week. No waffle.",
"Esto no es otro newsletter. Es el resumen que nadie más hace.":"This isn't just another newsletter. It's the summary nobody else writes.",
"Esto no es otro blog jurídico. Aquí vienes a entender lo que te afecta de verdad.":"This isn't just another law blog. You come here to understand what really affects you.",
"☕ Apóyanos":"☕ Support us",
"Términos":"Terms",
"Lectores":"Readers",
"Secciones":"Sections",
"Sentencias TJUE":"CJEU judgments",
"Directivas UE":"EU directives",
"Opinión":"Opinion",
"§ Glosario jurídico":"§ Legal glossary",
"› Comunidad":"› Community",
"Proyecto":"Project",
"Sobre nosotros":"About us",
"Newsletter":"Newsletter",
"¿Quieres publicar?":"Want to publish?",
"Colaboradores":"Partners",
"Sé el primero":"Be the first",
"© 2026 El Despacho de Overton. Contenido divulgativo, no asesoramiento jurídico.":"© 2026 El Despacho de Overton. Educational content, not legal advice.",
"Privacidad":"Privacy",
"Aviso legal":"Legal notice",
"Cookies":"Cookies",
"Configurar cookies":"Cookie settings",
"Baja de la newsletter":"Unsubscribe",
"Información legal":"Legal information",

/* Formularios: información y consentimiento (RGPD/LSSI) */
"Tengo 14 años o más, he leído la":"I am 14 or older, I have read the",
"y quiero recibir la newsletter.":"and I want to receive the newsletter.",
"Responsable: Esteban Sánchez García · Finalidad: enviarte la newsletter · Base: tu consentimiento · Destinatario: Supabase (encargado del tratamiento) · Baja cuando quieras · Derechos y más información en la":"Controller: Esteban Sánchez García · Purpose: sending you the newsletter · Basis: your consent · Recipient: Supabase (data processor) · Unsubscribe any time · Your rights and more information in the",
"y acepto que me escribáis sobre mi propuesta.":"and I agree to be contacted by email about my proposal.",
"Responsable: Esteban Sánchez García · Finalidad: contactarte sobre tu propuesta · Base: tu consentimiento · Destinatario: Supabase (encargado del tratamiento) · Derechos y más información en la":"Controller: Esteban Sánchez García · Purpose: contacting you about your proposal · Basis: your consent · Recipient: Supabase (data processor) · Your rights and more information in the",
"Email (solo si quieres la newsletter)":"Email (only if you want the newsletter)",
"Tengo 14 años o más y acepto los":"I am 14 or older and I accept the",
"términos y condiciones":"terms of use",
"y la":"and the",
"Quiero recibir también la newsletter en mi correo (opcional).":"I also want to receive the newsletter by email (optional).",
"Tu alias y tu perfil se guardan solo en este dispositivo. Tu correo solo se añade a nuestra lista si marcas la casilla de la newsletter, y puedes darte de baja cuando quieras.":"Your alias and profile are stored only on this device. Your email is only added to our list if you tick the newsletter box, and you can unsubscribe at any time.",
"Marca la casilla de consentimiento para suscribirte":"Tick the consent box to subscribe",
"Marca la casilla de consentimiento para enviar tu solicitud":"Tick the consent box to send your request",
"Acepta los términos y la política de privacidad para participar":"Accept the terms and the privacy policy to take part",
"Introduce un email válido para recibir la newsletter":"Enter a valid email to receive the newsletter",

/* Cookies */
"Antes de entrar, una decisión que es tuya":"Before you come in, a decision that's yours",
"Usamos cookies propias para que el sitio funcione y, si nos lo permites, cookies analíticas para entender cómo se lee derecho europeo aquí. Nunca cookies de marketing engañoso. Puedes cambiar de idea en cualquier momento desde el pie de página. Más información en nuestra":"We use our own cookies to make the site work and, if you allow us, analytics cookies to understand how European law is read here. Never deceptive marketing cookies. You can change your mind at any time from the footer. More information in our",
"política de cookies":"cookie policy",
"y":"and",
"política de privacidad":"privacy policy",
"Rechazar todas":"Reject all",
"Configurar":"Settings",
"Aceptar todas":"Accept all",
"Configura tus cookies":"Set your cookies",
"Activa solo las categorías que quieras permitir. Las técnicas no pueden desactivarse porque son imprescindibles para que el sitio funcione.":"Turn on only the categories you want to allow. Technical cookies can't be turned off because the site needs them to work.",
"Técnicas (necesarias)":"Technical (necessary)",
"Siempre activas":"Always on",
"Permiten la sesión iniciada, prevención de fraude y memoria del propio consentimiento. Sin ellas el sitio no funciona. Base jurídica: interés legítimo.":"They keep you signed in, prevent fraud and remember your consent. Without them the site doesn't work. Legal basis: legitimate interest.",
"Preferencias":"Preferences",
"Reservada para funciones opcionales que necesiten tu permiso. Hoy no se usa ninguna.":"Reserved for optional features that need your permission. None are used today.",
"Analíticas":"Analytics",
"Medición agregada de visitas y comportamiento para entender qué contenido funciona. Datos pseudonimizados. Solo se cargan tras tu consentimiento.":"Aggregated measurement of visits and behaviour to understand which content works. Pseudonymised data. Only loaded after your consent.",
"Marketing y redes sociales":"Marketing and social media",
"Permiten incrustar tweets, vídeos y medir efectividad. Implican transferencia internacional de datos. Solo se cargan tras tu consentimiento explícito.":"They allow embedding tweets and videos and measuring effectiveness. They involve international data transfers. Only loaded after your explicit consent.",
"Guardar selección":"Save selection",
"Página no encontrada.":"Page not found.",
"No se pudo cargar el contenido legal.":"The legal content could not be loaded.",
"Ábrelo directamente":"Open it directly",

/* Acceso de administración (solo la ventana de entrada) */
"Acceso al panel de administración":"Admin panel sign-in",
"Contraseña":"Password",
"Introduce tu contraseña…":"Enter your password…",
"Contraseña incorrecta. Inténtalo de nuevo.":"Wrong password. Please try again.",
"Introduce tu email y contraseña.":"Enter your email and password.",
"Email o contraseña incorrectos.":"Wrong email or password.",
"Cancelar":"Cancel",
"Entrar":"Sign in",

/* Errores generales */
"Error de conexión":"Connection error",
"No se pudo cargar un recurso necesario.":"A required resource could not be loaded.",
"Comprueba tu conexión a internet y recarga la página.":"Check your internet connection and reload the page.",
"↺ Recargar":"↺ Reload",
"⏳ Subiendo imagen…":"⏳ Uploading image…",

/* PR 1 de la auditoría: textos nuevos */
"Sentencias y normas de la UE explicadas con sus fuentes":"EU judgments and laws explained with their sources",
"Glosario de Derecho de la UE para consultar":"An EU law glossary you can look things up in",
"Debate de la semana abierto a todos":"Weekly debate open to everyone",
"Directivas y reglamentos":"Directives and regulations",
"Directivas y reglamentos de la UE — El Despacho de Overton":"EU directives and regulations — El Despacho de Overton",
"Recibe cada nuevo":"Get every new",
"análisis":"analysis",
"Un correo cuando publique un análisis nuevo, como máximo dos al mes. Te das de baja cuando quieras.":"One email whenever I publish a new analysis, two a month at most. Unsubscribe whenever you like.",
"Un aviso por cada análisis, con su resumen":"A heads-up for each analysis, with its summary",
"Como máximo dos correos al mes":"Two emails a month at most",
"Sin publicidad. Baja cuando quieras.":"No ads. Unsubscribe whenever you like.",
"Gratis · Sin publicidad · Baja cuando quieras":"Free · No ads · Unsubscribe any time",
"Suscripción guardada. Te escribiré cuando publique el próximo análisis.":"You're subscribed. I'll write when the next analysis is out.",
"Cargando análisis…":"Loading analyses…",
"Todavía no hay análisis en esta sección.":"There are no analyses in this section yet.",
"Todavía no hay análisis publicados.":"No analyses have been published yet.",
"Ver los últimos análisis":"See the latest analyses",
"Esa página no existe o ha cambiado de dirección.":"That page doesn't exist or has moved.",
"Puedes empezar por los":"You can start with the",
"últimos análisis":"latest analyses",
"o por el":"or the",
"glosario":"glossary",
"Cerrar aviso":"Close notice",
"Cerrar menú":"Close menu",
"Modo oscuro":"Dark mode",
"Modo claro":"Light mode",
"Acceso editorial":"Editor sign-in",
"Buscar artículos":"Search articles",
"Borrar búsqueda":"Clear search",
"El foro está en modo lectura mientras terminamos de configurar el acceso por email.":"The forum is read-only while we finish setting up email sign-in.",
"Leer es libre. La participación por escrito se abrirá pronto.":"Reading is open to all. Posting will open soon.",
"Mientras tanto, puedes escribirnos a":"In the meantime, you can write to us at",
"Si quieres comentar este análisis, escríbenos a":"If you'd like to comment on this analysis, write to us at",

/* Frases que rotan en portada y pie */
"El Derecho Europeo como espacio de debate":"European law as a space for debate",
"Interpretar Europa es construirla":"To interpret Europe is to build it",
"La integración europea empieza en las ideas":"European integration starts with ideas",
"El Derecho vive en su interpretación":"Law lives in its interpretation",
"La Unión Europea también se piensa":"The European Union is also something you think about",
"Del aula al pensamiento jurídico":"From the classroom to legal thinking",
"Reflexión crítica sobre el Derecho de la Unión":"Critical reflection on EU law",
"Jóvenes juristas, nuevas perspectivas":"Young lawyers, new perspectives",
"Construyendo Europa desde el análisis":"Building Europe through analysis",
"El Derecho como conversación":"Law as a conversation",
"Publica tu idea":"Publish your idea",
"Escribe. Debate. Impacta.":"Write. Debate. Make an impact.",
"Haz que tu opinión cuente":"Make your opinion count",
"Únete al debate europeo":"Join the European debate",
"Da el paso: publica":"Take the step: publish",
"Convierte tu argumento en influencia":"Turn your argument into influence",
"Tu artículo empieza aquí":"Your article starts here",
"Europa necesita tu voz":"Europe needs your voice",
"No solo estudies Derecho, créalo":"Don't just study law, shape it",
"Sube tu punto de vista":"Share your point of view",

/* Títulos de la pestaña del navegador */
"El Despacho de Overton — Derecho Europeo, Sentencias TJUE y Debates":"El Despacho de Overton — European Law, CJEU Judgments and Debates",
"El Despacho de Overton — Las leyes europeas te afectan. Aquí las entenderás.":"El Despacho de Overton — European laws affect you. Here you'll understand them.",
"Sentencias del TJUE — El Despacho de Overton":"CJEU Judgments — El Despacho de Overton",
"Directivas de la Unión Europea — El Despacho de Overton":"European Union Directives — El Despacho de Overton",
"Derecho Europeo de Medio Ambiente — El Despacho de Overton":"EU Environmental Law — El Despacho de Overton",
"Opinión sobre Derecho Europeo — El Despacho de Overton":"Opinion on European Law — El Despacho de Overton",
"Glosario de Derecho Europeo — El Despacho de Overton":"European Law Glossary — El Despacho de Overton",
"Comunidad — Debate sobre Derecho Europeo | El Despacho de Overton":"Community — European Law Debate | El Despacho de Overton",
"Sobre El Despacho de Overton — Equipo y misión":"About El Despacho de Overton — Team and mission",
"Documentos y Análisis de Derecho Europeo — El Despacho de Overton":"European Law Documents and Analysis — El Despacho de Overton",
"Pregunta del Día — Debate Jurídico Europeo | El Despacho de Overton":"Question of the Day — European Legal Debate | El Despacho de Overton",

/* Debates de la semana (preguntas fijas) */
"¿Debe la Unión Europea tener su propio ejército permanente?":"Should the European Union have its own standing army?",
"¿Debería la UE prohibir TikTok para menores de 16 años?":"Should the EU ban TikTok for under-16s?",
"¿Debería existir un salario mínimo europeo igual en todos los estados miembros?":"Should there be a single European minimum wage across all member states?",
"¿Está haciendo suficiente la UE para combatir el cambio climático?":"Is the EU doing enough to fight climate change?",
"¿Debería la UE sancionar a países que no respetan el Estado de Derecho?":"Should the EU sanction countries that don't respect the rule of law?",
"¿Crees que Europa debería tener fronteras más abiertas para la inmigración?":"Do you think Europe should have more open borders for immigration?",
"¿Debería la UE tener el poder de recaudar impuestos directamente?":"Should the EU have the power to collect taxes directly?",
"¿Debe prohibirse la IA en las decisiones judiciales europeas?":"Should AI be banned from European court decisions?",
"¿Debería el euro ser obligatorio para todos los países de la UE?":"Should the euro be mandatory for all EU countries?",
"¿Debería la UE regular el precio de la vivienda en las grandes ciudades?":"Should the EU regulate housing prices in big cities?",
"¿Crees que el Parlamento Europeo tiene demasiado poco poder?":"Do you think the European Parliament has too little power?",
"¿Debería la UE reconocer el matrimonio igualitario en todos sus estados miembros?":"Should the EU recognise same-sex marriage in all its member states?",
"¿Debe la UE prohibir la exportación de armas a zonas en conflicto?":"Should the EU ban arms exports to conflict zones?",
"¿Crees que las redes sociales están suficientemente reguladas en Europa?":"Do you think social media is regulated enough in Europe?",
"¿Debería la UE crear una renta básica universal para sus ciudadanos?":"Should the EU create a universal basic income for its citizens?",
"¿Crees que el Brexit fue un error para el Reino Unido?":"Do you think Brexit was a mistake for the United Kingdom?",
"¿Debe la UE intervenir más en las crisis de salud pública de sus estados miembros?":"Should the EU intervene more in its member states' public health crises?",
"¿Debería la energía nuclear considerarse 'verde' en la política europea?":"Should nuclear energy be considered 'green' in European policy?",
"¿Debería la UE tener un presidente elegido directamente por los ciudadanos?":"Should the EU have a president directly elected by its citizens?",
"¿Tienen Google y Meta demasiado poder en Europa?":"Do Google and Meta have too much power in Europe?",
"¿Debería prohibirse el uso de pesticidas en la agricultura europea?":"Should pesticides be banned in European agriculture?",
"¿Protege suficientemente la UE los datos personales de sus ciudadanos?":"Does the EU protect its citizens' personal data well enough?",
"¿Debería la UE ofrecer formación universitaria gratuita a todos sus ciudadanos?":"Should the EU offer free university education to all its citizens?",
"¿Es demasiado restrictiva la política de asilo en Europa?":"Is Europe's asylum policy too restrictive?",
"¿Debe la UE regular el uso de criptomonedas y activos digitales?":"Should the EU regulate cryptocurrencies and digital assets?",
"¿Debería la UE tener competencias para actuar contra la corrupción interna?":"Should the EU have powers to act against internal corruption?",
"¿Está suficientemente protegida la libertad de prensa en la Unión Europea?":"Is press freedom sufficiently protected in the European Union?",
"¿Debe la UE abandonar los combustibles fósiles antes de 2035?":"Should the EU phase out fossil fuels before 2035?",
"¿Debería Europa tener una política exterior más unida e independiente de EE.UU.?":"Should Europe have a more united foreign policy, independent of the US?",
"¿Debería la UE regular los algoritmos de recomendación de YouTube e Instagram?":"Should the EU regulate YouTube's and Instagram's recommendation algorithms?",
"¿Crees que la UE tarda demasiado en tomar decisiones importantes?":"Do you think the EU takes too long to make important decisions?",
"¿Debería reducirse la semana laboral a 4 días en toda la UE?":"Should the working week be cut to 4 days across the EU?",
"¿Prioriza la UE la economía por encima de los derechos fundamentales?":"Does the EU put the economy ahead of fundamental rights?",
"¿Debería la UE imponer cuotas de representación femenina en grandes empresas?":"Should the EU impose quotas for women on the boards of large companies?",
"¿Tiene el TJUE suficiente autoridad para hacer cumplir sus sentencias?":"Does the CJEU have enough authority to enforce its judgments?",
"¿Debería la UE crear su propia plataforma de redes sociales sin ánimo de lucro?":"Should the EU create its own non-profit social media platform?",
"¿Entienden los ciudadanos europeos cómo funciona realmente la UE?":"Do European citizens understand how the EU really works?",
"¿Debe la UE establecer límites máximos a los salarios de directivos?":"Should the EU cap executive pay?",
"¿Debería la UE adherirse de forma más vinculante al Convenio Europeo de DDHH?":"Should the EU be more firmly bound by the European Convention on Human Rights?",
"¿Debería prohibirse los vuelos cortos cuando exista alternativa en tren?":"Should short flights be banned where a train alternative exists?",
"¿Respeta el pacto migratorio europeo los derechos humanos?":"Does the European migration pact respect human rights?",
"¿Debería la UE tener una constitución que sustituya a los tratados actuales?":"Should the EU have a constitution to replace the current treaties?",
"¿Actúa la UE con suficiente rapidez ante las crisis internacionales?":"Does the EU act quickly enough in international crises?",
"¿Debería prohibirse la publicidad dirigida a menores en plataformas digitales?":"Should advertising aimed at minors be banned on digital platforms?",
"¿Debe la UE garantizar el acceso a internet como derecho fundamental?":"Should the EU guarantee internet access as a fundamental right?",
"¿Debería la UE crear un tribunal específico para delitos medioambientales?":"Should the EU create a dedicated court for environmental crimes?",
"¿Tiene el lobby corporativo demasiada influencia en la legislación europea?":"Does corporate lobbying have too much influence on European legislation?",
"¿Debería la UE negociar en exclusiva todos los tratados comerciales internacionales?":"Should the EU have exclusive power to negotiate all international trade agreements?",
"¿Es efectiva la política de competencia de la UE frente a los monopolios digitales?":"Is EU competition policy effective against digital monopolies?",
"¿Debería la UE exigir etiquetado obligatorio de huella de carbono en todos los productos?":"Should the EU require carbon footprint labelling on all products?",
"¿Debería la UE prohibir los acuerdos de no competencia para trabajadores con salarios bajos?":"Should the EU ban non-compete agreements for low-wage workers?",
"¿Tiene sentido que la UE subvencione a empresas que deslocalizan empleos fuera de Europa?":"Does it make sense for the EU to subsidise companies that move jobs outside Europe?",
"¿Debería la IA estar obligada a revelar que es una IA en cada interacción con humanos?":"Should AI be required to disclose that it is an AI in every interaction with humans?",
"¿Crees que el RGPD ha mejorado realmente la privacidad de los ciudadanos europeos?":"Do you think the GDPR has really improved European citizens' privacy?",
"¿Debería la UE imponer aranceles más altos a productos fabricados con mano de obra explotada?":"Should the EU impose higher tariffs on goods made with exploited labour?",
"¿Tiene la Comisión Europea demasiado poder sobre los estados miembros?":"Does the European Commission have too much power over member states?",
"¿Debería el español tener el mismo estatus que el inglés y el francés en las instituciones de la UE?":"Should Spanish have the same status as English and French in the EU institutions?",
"¿Crees que la UE debería tener competencia exclusiva en materia de defensa?":"Do you think the EU should have exclusive competence over defence?",
"¿Debería la UE regular los precios de los medicamentos para garantizar el acceso universal?":"Should the EU regulate medicine prices to guarantee universal access?",
"¿Está la UE haciendo suficiente para proteger a los periodistas de la represión gubernamental?":"Is the EU doing enough to protect journalists from government repression?",
"¿Debería haber una lista negra europea de paraísos fiscales vinculante para los estados miembros?":"Should there be a European tax haven blacklist that is binding on member states?",
"¿Crees que el voto electrónico debería ser legal en las elecciones europeas?":"Do you think electronic voting should be allowed in European elections?",
"¿Debería la UE obligar a las plataformas digitales a pagar a los medios por usar sus contenidos?":"Should the EU make digital platforms pay news media for using their content?",
"¿Tiene la UE suficiente autonomía industrial para no depender de China ni de EE.UU.?":"Does the EU have enough industrial autonomy not to depend on China or the US?"
};

/* ── Mapa de la UE: países, capitales y organismos ─────────────── */
var COUNTRIES = {
"🇧🇪":["Bélgica","Belgium"],"🇫🇷":["Francia","France"],"🇱🇺":["Luxemburgo","Luxembourg"],
"🇩🇪":["Alemania","Germany"],"🇳🇱":["Países Bajos","Netherlands"],"🇵🇱":["Polonia","Poland"],
"🇫🇮":["Finlandia","Finland"],"🇩🇰":["Dinamarca","Denmark"],"🇭🇺":["Hungría","Hungary"],
"🇮🇹":["Italia","Italy"],"🇪🇸":["España","Spain"],"🇵🇹":["Portugal","Portugal"],
"🇬🇷":["Grecia","Greece"],"🇦🇹":["Austria","Austria"],"🇸🇰":["Eslovaquia","Slovakia"],
"🇸🇮":["Eslovenia","Slovenia"],"🇱🇻":["Letonia","Latvia"],"🇱🇹":["Lituania","Lithuania"],
"🇮🇪":["Irlanda","Ireland"],"🇪🇪":["Estonia","Estonia"],"🇨🇿":["República Checa","Czech Republic"],
"🇸🇪":["Suecia","Sweden"],"🇭🇷":["Croacia","Croatia"],"🇧🇬":["Bulgaria","Bulgaria"],
"🇷🇴":["Rumanía","Romania"],"🇨🇾":["Chipre","Cyprus"],"🇲🇹":["Malta","Malta"]
};
Object.keys(COUNTRIES).forEach(function(f){
  var c=COUNTRIES[f]; D[c[0]]=c[1]; D[f+' '+c[0]]=f+' '+c[1];
});
var MAP = {
"📍 Bruselas":"📍 Brussels","📍 París / Estrasburgo":"📍 Paris / Strasbourg","📍 Luxemburgo":"📍 Luxembourg",
"📍 Berlín":"📍 Berlin","📍 La Haya / Ámsterdam":"📍 The Hague / Amsterdam","📍 Varsovia":"📍 Warsaw",
"📍 Copenhague":"📍 Copenhagen","📍 Roma":"📍 Rome","📍 Lisboa":"📍 Lisbon","📍 Atenas":"📍 Athens",
"📍 Viena":"📍 Vienna","📍 Liubliana":"📍 Ljubljana","📍 Vilna":"📍 Vilnius","📍 Dublín":"📍 Dublin",
"📍 Tallin":"📍 Tallinn","📍 Praga":"📍 Prague","📍 Estocolmo":"📍 Stockholm","📍 Sofía":"📍 Sofia",
"📍 Bucarest":"📍 Bucharest","📍 La Valeta":"📍 Valletta",
"Comisión Europea":"European Commission",
"Ejecutivo de la UE (propone legislación)":"The EU's executive (proposes legislation)",
"Consejo de la Unión Europea":"Council of the European Union",
"Legislativo — representa a los gobiernos nacionales":"Legislature — represents national governments",
"Consejo Europeo":"European Council",
"Define las prioridades políticas de la UE":"Sets the EU's political priorities",
"Banco de Inversión Europeo (BEI)":"European Investment Bank (EIB)",
"(sede principal en Luxemburgo, oficina de enlace en Bruselas)":"(headquarters in Luxembourg, liaison office in Brussels)",
"Agencia Europea de Defensa (EDA)":"European Defence Agency (EDA)",
"Apoya el desarrollo de capacidades de defensa":"Supports the development of defence capabilities",
"Junta Única de Resolución (SRB)":"Single Resolution Board (SRB)",
"Supervisa la resolución bancaria en la eurozona":"Oversees bank resolution in the euro area",
"Parlamento Europeo (Pleno)":"European Parliament (Plenary)",
"Sede oficial de las sesiones plenarias — Estrasburgo":"Official seat of plenary sessions — Strasbourg",
"Autoridad Bancaria Europea (EBA)":"European Banking Authority (EBA)",
"(trasladada a París desde Londres en 2019)":"(moved to Paris from London in 2019)",
"ESMA — Autoridad Europea de Valores y Mercados":"ESMA — European Securities and Markets Authority",
"Regula los mercados financieros de la UE — París":"Regulates EU financial markets — Paris",
"Agencia Ferroviaria de la UE (ERA)":"EU Agency for Railways (ERA)",
"Seguridad y interoperabilidad ferroviaria — Valenciennes":"Rail safety and interoperability — Valenciennes",
"Tribunal de Justicia de la UE (TJUE)":"Court of Justice of the EU (CJEU)",
"Máximo órgano judicial de la UE":"The EU's highest judicial body",
"Tribunal de Cuentas Europeo":"European Court of Auditors",
"Auditoría independiente del presupuesto de la UE":"Independent audit of the EU budget",
"Banco Europeo de Inversiones (BEI)":"European Investment Bank (EIB)",
"Financiación de proyectos de desarrollo en la UE":"Funds development projects in the EU",
"Oficina Estadística de la Unión Europea":"Statistical Office of the European Union",
"Fondo Europeo de Inversiones (FEI)":"European Investment Fund (EIF)",
"Financia pymes y start-ups en Europa":"Funds SMEs and start-ups in Europe",
"Banco Central Europeo (BCE)":"European Central Bank (ECB)",
"Política monetaria del euro — Fráncfort":"Monetary policy for the euro — Frankfurt",
"EIOPA — Autoridad Europea de Seguros y Pensiones":"EIOPA — European Insurance and Occupational Pensions Authority",
"Supervisión de seguros — Fráncfort":"Insurance supervision — Frankfurt",
"ESRB — Junta Europea de Riesgo Sistémico":"ESRB — European Systemic Risk Board",
"Supervisión macroprudencial — Fráncfort":"Macroprudential oversight — Frankfurt",
"EASA — Agencia de Seguridad Aérea":"EASA — Aviation Safety Agency",
"Seguridad de la aviación civil — Colonia":"Civil aviation safety — Cologne",
"Agencia Europea del Medicamento (EMA)":"European Medicines Agency (EMA)",
"Autorización y supervisión de medicamentos — Ámsterdam":"Authorises and monitors medicines — Amsterdam",
"Cooperación policial europea — La Haya":"European police cooperation — The Hague",
"Cooperación judicial penal — La Haya":"Criminal justice cooperation — The Hague",
"Frontex — Agencia Europea de Fronteras y Costas":"Frontex — European Border and Coast Guard Agency",
"Gestión integrada de fronteras exteriores — Varsovia":"Integrated management of external borders — Warsaw",
"GSA/EUSPA — Agencia de la UE para el Programa Espacial":"GSA/EUSPA — EU Agency for the Space Programme",
"Gestiona los programas Galileo y Copernicus — Praga (sede principal en CZ)":"Runs the Galileo and Copernicus programmes — Prague (headquarters in CZ)",
"ECHA — Agencia Europea de Sustancias Químicas":"ECHA — European Chemicals Agency",
"Gestiona el registro y evaluación de sustancias químicas — Helsinki":"Manages the registration and evaluation of chemicals — Helsinki",
"AEMA — Agencia Europea de Medio Ambiente":"EEA — European Environment Agency",
"Información medioambiental para políticas europeas — Copenhague":"Environmental information for European policy — Copenhagen",
"CEPOL — Agencia de la UE para la Formación Policial":"CEPOL — EU Agency for Law Enforcement Training",
"Formación de agentes de policía — Budapest":"Training for police officers — Budapest",
"EIT — Instituto Europeo de Innovación y Tecnología":"EIT — European Institute of Innovation and Technology",
"Impulsa la innovación y el emprendimiento — Budapest":"Drives innovation and entrepreneurship — Budapest",
"EFSA — Autoridad Europea de Seguridad Alimentaria":"EFSA — European Food Safety Authority",
"Evaluación de riesgos alimentarios — Parma":"Food risk assessment — Parma",
"ETF — Fundación Europea de Formación":"ETF — European Training Foundation",
"Apoya la reforma de la formación profesional — Turín":"Supports vocational training reform — Turin",
"EUIPO — Oficina de Propiedad Intelectual de la UE":"EUIPO — EU Intellectual Property Office",
"Registra marcas y diseños comunitarios — Alicante":"Registers EU trade marks and designs — Alicante",
"EU-OSHA — Agencia Europea para la Seguridad en el Trabajo":"EU-OSHA — European Agency for Safety and Health at Work",
"Promueve entornos laborales sanos — Bilbao":"Promotes healthy workplaces — Bilbao",
"EFCA — Agencia Europea de Control de Pesca":"EFCA — European Fisheries Control Agency",
"Coordina el control de la pesca — Vigo":"Coordinates fisheries control — Vigo",
"EMSA — Agencia Europea de Seguridad Marítima":"EMSA — European Maritime Safety Agency",
"Seguridad marítima y prevención de contaminación — Lisboa":"Maritime safety and pollution prevention — Lisbon",
"ENISA — Agencia de Ciberseguridad de la UE":"ENISA — EU Agency for Cybersecurity",
"Seguridad de redes y sistemas de información — Atenas/Heraklion":"Network and information system security — Athens/Heraklion",
"Cedefop — Centro Europeo para el Desarrollo de la Formación Profesional":"Cedefop — European Centre for the Development of Vocational Training",
"Investigación en formación profesional — Salónica":"Research on vocational training — Thessaloniki",
"FRA — Agencia de los Derechos Fundamentales":"FRA — Fundamental Rights Agency",
"Asesora sobre derechos fundamentales en la UE — Viena":"Advises on fundamental rights in the EU — Vienna",
"ELA — Autoridad Laboral Europea":"ELA — European Labour Authority",
"Garantiza la movilidad laboral justa — Bratislava":"Ensures fair labour mobility — Bratislava",
"ACER — Agencia para la Cooperación de los Reguladores de la Energía":"ACER — Agency for the Cooperation of Energy Regulators",
"Coordina los reguladores nacionales de energía — Liubliana":"Coordinates national energy regulators — Ljubljana",
"BEREC — Organismo de Reguladores Europeos de Comunicaciones Electrónicas":"BEREC — Body of European Regulators for Electronic Communications",
"Coordina la regulación de telecomunicaciones — Riga":"Coordinates telecoms regulation — Riga",
"EIGE — Instituto Europeo de la Igualdad de Género":"EIGE — European Institute for Gender Equality",
"Investigación y datos sobre igualdad de género — Vilna":"Research and data on gender equality — Vilnius",
"Eurofound — Fundación Europea para la Mejora de las Condiciones de Vida y Trabajo":"Eurofound — European Foundation for the Improvement of Living and Working Conditions",
"Investigación sobre condiciones laborales — Dublín":"Research on working conditions — Dublin",
"eu-LISA — Agencia para la Gestión Operativa de Sistemas TI":"eu-LISA — Agency for the Operational Management of IT Systems",
"Gestiona sistemas IT de Schengen, Visados y Asilo — Tallin/Estrasburgo":"Runs the Schengen, visa and asylum IT systems — Tallinn/Strasbourg",
"EUSPA — Agencia de la UE para el Programa Espacial":"EUSPA — EU Agency for the Space Programme",
"Gestiona Galileo, Copernicus, EGNOS — Praga":"Runs Galileo, Copernicus, EGNOS — Prague",
"ECDC — Centro Europeo para la Prevención y el Control de las Enfermedades":"ECDC — European Centre for Disease Prevention and Control",
"Vigilancia epidemiológica — Solna (Estocolmo)":"Epidemiological surveillance — Solna (Stockholm)",
"Sin sede de agencia UE":"No EU agency seat",
"Croacia es el miembro más reciente (2013). Participa activamente en todas las instituciones.":"Croatia is the newest member (2013). It takes an active part in all the institutions.",
"Bulgaria participa en todas las instituciones europeas sin albergar una agencia descentralizada propia.":"Bulgaria takes part in all the European institutions without hosting a decentralised agency of its own.",
"Rumanía participa en todas las instituciones europeas. Aspira a albergar una agencia de la UE.":"Romania takes part in all the European institutions. It hopes to host an EU agency.",
"Chipre participa en todas las instituciones. Es miembro de la eurozona desde 2008.":"Cyprus takes part in all the institutions. It has been in the euro area since 2008.",
"Malta es el Estado miembro más pequeño de la UE. Participa activamente en todas las instituciones.":"Malta is the EU's smallest member state. It takes an active part in all the institutions."
};
for (var mk in MAP) D[mk]=MAP[mk];

/* ── Traducciones que dependen de dónde está el texto ──────────── */
/* Título del listado: "Sentencias <em>del TJUE</em>" → "CJEU <em>judgments</em>" */
var CTX = [
  ['#secTitle', {
    "Últimas":"Latest", "publicaciones":"posts",
    "Sentencias":"CJEU", "del TJUE":"judgments",
    "Directivas":"EU", "de la UE":"directives", "y reglamentos":"legislation",
    "Medio Ambiente":"Environment", "· Normativa UE":"· EU rules",
    "Artículos":"Opinion", "de opinión":"pieces",
    "Otros":"Other", "documentos":"documents"
  }]
];

/* ── Textos con números u otras partes variables ───────────────── */
var MES = {ene:'Jan',feb:'Feb',mar:'Mar',abr:'Apr',may:'May',jun:'Jun',jul:'Jul',ago:'Aug',sep:'Sep',sept:'Sep',oct:'Oct',nov:'Nov',dic:'Dec'};
var P = [
  [/^(\d+) mensajes?$/, function(m,n){ return n+(n==='1'?' message':' messages'); }],
  [/^(\d+) de (\d+) términos$/, '$1 of $2 terms'],
  [/^Votos recogidos: (\d+) de (\d+)\. Los porcentajes se muestran a partir de (\d+) votos\.$/, 'Votes so far: $1 of $2. Percentages are shown from $3 votes on.'],
  [/^(\d+)% Sí(?: \((\d+)\))?$/, function(m,p,n){ return p+'% Yes'+(n!=null?' ('+n+')':''); }],
  [/^(\d+)% No(?: \((\d+)\))?$/, function(m,p,n){ return p+'% No'+(n!=null?' ('+n+')':''); }],
  [/^(\d+) votos? totales$/, function(m,n){ return n+(n==='1'?' vote':' votes')+' in total'; }],
  [/^(\d+) votos?$/, function(m,n){ return n+(n==='1'?' vote':' votes'); }],
  [/^▲ (\d+) votos$/, '▲ $1 votes'],
  [/^💬 Responder \((\d+)\)$/, '💬 Reply ($1)'],
  [/^Espera (\d+)s antes de publicar de nuevo 🕐$/, 'Wait $1s before posting again 🕐'],
  [/^Máx\. (\d+) caracteres$/, 'Max. $1 characters'],
  [/^Responde a (.+)…$/, 'Reply to $1…'],
  [/^📚 Jurisprudencia: (.+)$/, '📚 Case law: $1'],
  [/^mayoría (abrumadora|amplia|clara|ajustada) \((\d+)%\)$/, function(m,k,p){ return ({abrumadora:'overwhelming',amplia:'large',clara:'clear',ajustada:'narrow'})[k]+' majority ('+p+'%)'; }],
  [/^(.+) · Tu voto: (.+)$/, '$1 · Your vote: $2'],
  [/^No se encontraron términos para "$/, 'No terms found for "'],
  [/^No hay términos en la categoría$/, 'There are no terms in the category'],
  [/^(\d{1,2}) (ene|feb|mar|abr|may|jun|jul|ago|sept?|oct|nov|dic)\.?( \d{4})?( · .*)?$/i, function(m,d,mo,y,rest){ return d+' '+MES[mo.toLowerCase()]+(y||'')+(rest||''); }]
];

/* ── Bloques con partes en distinto orden (data-i18n en index.html) ─ */
var HTML = {
  founderLeft: 'Only {0} <strong>Founder ⭐</strong> spots left'
};

/* Partes de la página que NO se traducen: panel de administración y
   contenido escrito por personas (artículos, mensajes, glosario…). */
var SKIP = 'script,style,noscript,[data-no-i18n],#view-admin,#legalAvisoContent,'+
  '#mTitle,#mExec,#mDetail,#mImps,#mRef,.art-com-body,.art-com-name,'+
  '.c-title,.c-sum,.fp-body,.fp-reply-body,.fp-name,.fp-reply-name,'+
  '.fw-top-post-body,.fw-lb-name,.glos-term,.glos-def,.glos-block-txt';

/* ── Motor de traducción ───────────────────────────────────────── */
function norm(s){ return s.replace(/\s+/g,' ').trim(); }
function tr(s,el){
  if(s==null) return null;
  var k=norm(String(s)); if(!k) return null;
  if(el && el.closest){
    for(var c=0;c<CTX.length;c++){
      if(el.closest(CTX[c][0]) && Object.prototype.hasOwnProperty.call(CTX[c][1],k)) return CTX[c][1][k];
    }
  }
  if(Object.prototype.hasOwnProperty.call(D,k)) return D[k];
  for(var i=0;i<P.length;i++){
    var m=k.match(P[i][0]);
    if(m) return typeof P[i][1]==='function' ? P[i][1].apply(null,m) : k.replace(P[i][0],P[i][1]);
  }
  return null;
}
function skipped(el){ return !el || (el.closest && el.closest(SKIP)); }
function trText(n){
  if(n.parentElement && n.parentElement.tagName==='TEXTAREA') return;
  var s=n.nodeValue, t=tr(s,n.parentElement);
  if(t==null || t===norm(s)) return;
  var lead=s.match(/^\s*/)[0], trail=s.match(/\s*$/)[0];
  n.nodeValue=lead+t+trail;
}
var ATTRS=['placeholder','title','aria-label','alt'];
function trEl(el){
  for(var i=0;i<ATTRS.length;i++){
    var v=el.getAttribute && el.getAttribute(ATTRS[i]);
    if(v){ var t=tr(v); if(t!=null && t!==v) el.setAttribute(ATTRS[i],t); }
  }
  var key=el.getAttribute && el.getAttribute('data-i18n');
  if(key && HTML[key] && !el.__i18n && document.readyState!=='loading'){
    el.__i18n=1;
    var kids=[].slice.call(el.children);
    el.innerHTML=HTML[key].replace(/\{(\d+)\}/g,'<i data-slot="$1"></i>');
    [].slice.call(el.querySelectorAll('[data-slot]')).forEach(function(s){
      var k=kids[+s.getAttribute('data-slot')]; if(k) s.replaceWith(k); else s.remove();
    });
  }
}
function walk(root){
  if(root.nodeType===3){ if(!skipped(root.parentElement)) trText(root); return; }
  if(root.nodeType!==1 || skipped(root)) return;
  trEl(root);
  var w=document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT, {
    acceptNode:function(n){
      if(n.nodeType===1) return n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  var n, texts=[], els=[];
  while((n=w.nextNode())){ if(n.nodeType===3) texts.push(n); else els.push(n); }
  els.forEach(trEl); texts.forEach(trText);
}

/* Traduce lo que ya existe y todo lo que se vaya añadiendo después */
var obs=new MutationObserver(function(list){
  for(var i=0;i<list.length;i++){
    var r=list[i];
    if(r.type==='childList'){ for(var j=0;j<r.addedNodes.length;j++) walk(r.addedNodes[j]); }
    else if(r.type==='characterData'){ if(!skipped(r.target.parentElement)) trText(r.target); }
    else if(r.type==='attributes'){ if(!skipped(r.target)) trEl(r.target); }
  }
});
obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
walk(document.documentElement);
/* Repaso final cuando la página ha terminado de cargarse */
document.addEventListener('DOMContentLoaded',function(){ walk(document.documentElement); });

/* Avisos del navegador (confirmar borrado, etc.) */
var _confirm=window.confirm, _alert=window.alert;
window.confirm=function(m){ return _confirm.call(window, tr(m)||m); };
window.alert=function(m){ return _alert.call(window, tr(m)||m); };

window.OVERTON_T=function(s){ var t=tr(s); return t==null?s:t; };
})();
