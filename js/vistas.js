// Analítica propia sin cookies (auditoría global, 23-12-2026; activada con el sí de Bitan).
// Una fila por página vista en la tabla page_views: ruta, origen y tipo de pantalla.
// No guarda cookies, ni IP, ni ningún identificador de la persona. Solo los administradores pueden leerla.
(function () {
  try {
    if (navigator.webdriver || /^(localhost|127\.)/.test(location.hostname)) return;
    var p = new URLSearchParams(location.search), ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) {}
    if (ref === location.hostname.replace(/^www\./, '')) ref = 'interno';
    var origen = (p.get('utm_source') || ref || 'directo').slice(0, 80);
    var ruta = (location.pathname + (p.get('_art') ? '?_art=' + p.get('_art') : '')).slice(0, 200);
    fetch('https://dlqnrlenosemcsfyhltc.supabase.co/rest/v1/page_views', {
      method: 'POST', keepalive: true,
      headers: { apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRscW5ybGVub3NlbWNzZnlobHRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4MTY2NjMsImV4cCI6MjA5MDM5MjY2M30.5cUzJCjokZb6vqxuP2A_CGIFnIwNGf318ffera3Qv1g', Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRscW5ybGVub3NlbWNzZnlobHRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4MTY2NjMsImV4cCI6MjA5MDM5MjY2M30.5cUzJCjokZb6vqxuP2A_CGIFnIwNGf318ffera3Qv1g', 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ ruta: ruta, origen: origen, pantalla: innerWidth < 768 ? 'movil' : 'escritorio' })
    }).catch(function () {});
  } catch (e) {}
})();
