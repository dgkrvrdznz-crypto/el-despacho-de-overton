/* El Despacho de Overton — Service Worker v7
   Siempre red primero: la copia guardada solo se usa si no hay conexión.
   Así una versión vieja guardada en el navegador nunca puede tapar la nueva. */
const CACHE = 'overton-v18'; // v18: página /colabora/ (convocatoria de colaboradores)
const PRECACHE = ['/', '/manifest.json', '/favicon.svg', '/css/identidad.css?v=1'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(PRECACHE)).catch(() => {}).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Solo nuestra web; Supabase, CDN, fuentes, etc. van directos a la red
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok && (req.mode === 'navigate' || PRECACHE.includes(url.pathname) || url.pathname.startsWith('/fonts/'))) {
        const copy = res.clone();
        // BUG-049: cada página se guarda con su propia dirección (antes todas pisaban la copia de «/»)
        caches.open(CACHE).then(c => c.put(req.mode === 'navigate' ? url.origin + url.pathname : req, copy)).catch(() => {});
      }
      return res;
    }).catch(() =>
      caches.match(req.mode === 'navigate' ? url.origin + url.pathname : req)
        .then(r => r || (req.mode === 'navigate' ? caches.match('/') : Response.error()))
    )
  );
});
