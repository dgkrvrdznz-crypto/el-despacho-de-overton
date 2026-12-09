// BUG-008 (B): genera una página estática por análisis publicado en /analisis/<id>-<slug>/
// para que Google la indexe y para que WhatsApp, X y LinkedIn muestren título, resumen e imagen.
// Lee la base de datos con la misma clave pública que usa la web (solo análisis publicados).
// Uso: node scripts/build-analisis.mjs            (desde la raíz del repositorio)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE = 'https://eldespachodeoverton.es';
const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const URL_ = process.env.SUPABASE_URL || idx.match(/SUPA_URL\s*=\s*'([^']+)'/)[1];
const KEY = process.env.SUPABASE_ANON_KEY || idx.match(/SUPA_KEY\s*=\s*'([^']+)'/)[1];

// Debe coincidir con artSlug() de index.html
export function artSlug(t) {
  return String(t || '').split(':')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
}
const artDir = a => { const s = artSlug(a.title); return `${a.id}${s ? '-' + s : ''}`; };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fechaEs = iso => new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
const TYPE = { sentencia: 'Sentencia del TJUE', directiva: 'Legislación UE', medioambiente: 'Medio ambiente UE', opinion: 'Opinión', otro: 'Documento' };

// El cuerpo lo escribe el editor desde el panel (puede llevar enlaces <a>); se respeta igual que en la web.
function body(text) {
  const out = []; let list = null;
  const flush = () => { if (list) { out.push('<ul>' + list.join('') + '</ul>'); list = null; } };
  for (const raw of String(text || '').split('\n')) {
    const l = raw.trim();
    if (!l) { flush(); continue; }
    if (/^[-•]\s+/.test(l)) { (list ||= []).push('<li>' + l.replace(/^[-•]\s+/, '') + '</li>'); continue; }
    flush();
    const letters = l.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '');
    if (letters.length >= 4 && letters === letters.toUpperCase() && l.length < 80) {
      out.push('<h2>' + l + '</h2>'); // epígrafe en mayúsculas, como lo escribe el editor
    } else out.push('<p>' + l + '</p>');
  }
  flush();
  return out.join('\n');
}

const AUTHOR = 'Esteban Sánchez García'; // BUG-003: firma de los análisis (igual que SITE_AUTHOR en index.html)

function page(a) {
  const dir = artDir(a), url = `${SITE}/analisis/${dir}/`;
  const title = `${a.title} — El Despacho de Overton`;
  const desc = String(a.summary || a.exec || '').replace(/\s+/g, ' ').trim().slice(0, 300);
  const iso = (a.created_at || '').slice(0, 10);
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: desc, url,
    image: `${SITE}/og-default.png`, datePublished: iso || undefined, dateModified: a.updated_at ? a.updated_at.slice(0, 10) : undefined, inLanguage: 'es',
    author: { '@type': 'Person', name: AUTHOR, url: SITE + '/about/' },
    publisher: { '@type': 'Organization', name: 'El Despacho de Overton', url: SITE + '/' },
    mainEntityOfPage: url };
  const impacts = Array.isArray(a.impacts) ? a.impacts : [];
  const main = a.type === 'opinion'
    ? body(a.opinion_content)
    : `${a.exec ? `<div class="exec"><div class="lbl">En pocas palabras</div><p>${esc(a.exec)}</p></div>` : ''}
${impacts.length ? `<div class="imp"><div class="lbl">Cómo te afecta</div><ul>${impacts.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>` : ''}
${body(a.detail)}`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"/>
<link rel="canonical" href="${url}"/>
<meta property="og:type" content="article"/>
<meta property="og:title" content="${esc(title)}"/>
<meta property="og:description" content="${esc(desc)}"/>
<meta property="og:url" content="${url}"/>
<meta property="og:image" content="${SITE}/og-default.png"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:locale" content="es_ES"/>
<meta name="twitter:card" content="summary_large_image"/>
<link rel="icon" href="/logo.png"/>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>
:root{--bg:#F0F5FB;--card:#fff;--ink:#0A1828;--muted:#4A6280;--navy:#0A2244;--blue:#1A4F8C;--gold:#C9A227;--line:#C8D5EC}
@media (prefers-color-scheme:dark){:root{--bg:#0b1522;--card:#111f31;--ink:#e6edf6;--muted:#9fb3cc;--navy:#e6edf6;--blue:#7ab8e8;--line:#22364f}}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Segoe UI',system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.75}
header{background:#0A2244;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.logo{color:#fff;text-decoration:none;font-weight:700;display:flex;align-items:center;gap:10px}.logo img{height:32px;border-radius:5px}.logo em{color:#C9A227;font-style:normal}
header nav a{color:rgba(255,255,255,.8);text-decoration:none;font-size:.85rem;margin-left:14px}
main{max-width:760px;margin:0 auto;padding:40px 16px 72px}
.crumb{font-size:.78rem;color:var(--muted);margin-bottom:18px}.crumb a{color:var(--blue);text-decoration:none}
.meta{font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);margin-bottom:10px}
h1{font-family:Georgia,serif;font-size:clamp(1.6rem,4.5vw,2.3rem);line-height:1.2;color:var(--navy);margin-bottom:10px}
.ref{font-size:.85rem;color:var(--muted);font-style:italic;margin-bottom:26px}
.lbl{font-size:.68rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin-bottom:8px}
.exec,.imp{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px 20px;margin-bottom:18px}
h2{font-size:.86rem;letter-spacing:.06em;color:var(--blue);margin:32px 0 10px;padding-bottom:6px;border-bottom:2px solid var(--gold)}
p,li{font-size:.98rem;margin-bottom:12px}ul{margin:0 0 14px 20px}
a{color:var(--blue)}
.ficha{display:grid;grid-template-columns:max-content 1fr;gap:4px 14px;font-size:.85rem;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 16px;margin:-10px 0 22px}.ficha dt{color:var(--muted);font-weight:600}.ficha dd{overflow-wrap:anywhere}
.by{font-size:.9rem;margin:-6px 0 14px;color:var(--muted)}
.cta{margin-top:40px;padding:20px;border:1px solid var(--line);border-radius:12px;background:var(--card);font-size:.92rem}
.cta a{font-weight:700}
footer{text-align:center;font-size:.78rem;color:var(--muted);padding:24px 16px 40px}
</style>
</head>
<body>
<header><a class="logo" href="/"><img src="/logo.png" alt=""/><span>El Despacho de <em>Overton</em></span></a>
<nav><a href="/">Análisis</a><a href="/glosario/">Glosario</a><a href="/pregunta/">Debates</a></nav></header>
<main>
<div class="crumb"><a href="/">Inicio</a> › Análisis</div>
<div class="meta">${esc(TYPE[a.type] || 'Análisis')}${a.cat ? ' · ' + esc(a.cat) : ''}</div>
<h1>${esc(a.title)}</h1>
<p class="by">Por <a href="/about/">${esc(AUTHOR)}</a></p>
<p class="ref">${esc(a.ref || '')}${a.date ? ' · Publicado el ' + esc(a.date) : ''}${a.updated_at ? ' · Actualizado el ' + esc(fechaEs(a.updated_at)) : ''}</p>
${(a.ecli || /^https:\/\//.test(a.source_url || '')) ? `<dl class="ficha">${a.ecli ? `<dt>ECLI</dt><dd>${esc(a.ecli)}</dd>` : ''}${/^https:\/\//.test(a.source_url || '') ? `<dt>Texto oficial</dt><dd><a href="${esc(a.source_url)}" rel="noopener">${esc(new URL(a.source_url).hostname.replace(/^www\./, ''))} ↗</a></dd>` : ''}</dl>` : ''}
${main}
<div class="cta">¿Quieres comentar este análisis o votar en el debate? <a href="/?_art=${a.id}">Ábrelo en la web</a> o <a href="/">mira los demás análisis</a>.</div>
</main>
<footer>El Despacho de Overton · <a href="/aviso-legal.html">Aviso legal</a> · <a href="/politica-privacidad.html">Privacidad</a></footer>
</body>
</html>
`;
}

let rows;
if (process.env.ARTICLES_JSON) rows = JSON.parse(fs.readFileSync(process.env.ARTICLES_JSON, 'utf8')); // pruebas sin red
else {
const res = await fetch(`${URL_}/rest/v1/articles?select=*&status=eq.published&order=id`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
if (!res.ok) { console.error('No se pudieron leer los análisis:', res.status, await res.text()); process.exit(1); }
rows = await res.json();
}
const now = Date.now();
const arts = rows.filter(a => (a.status || 'published') === 'published').filter(a => !a.publish_at || new Date(a.publish_at).getTime() <= now);

const base = path.join(ROOT, 'analisis');
fs.mkdirSync(base, { recursive: true });
const keep = new Set(arts.map(artDir));
for (const d of fs.readdirSync(base)) if (!keep.has(d) && fs.statSync(path.join(base, d)).isDirectory()) fs.rmSync(path.join(base, d), { recursive: true });
for (const a of arts) {
  const d = path.join(base, artDir(a)); fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'index.html'), page(a));
}

// BUG-041: el sitemap se rehace entero en cada ejecución, con fechas reales.
// Las secciones solo entran si tienen análisis publicados; las fechas salen de los propios análisis.
// Las páginas sin fecha fiable (glosario, comunidad…) van sin <lastmod>, que es opcional.
const day = a => (a.updated_at || a.created_at || '').slice(0, 10);
const maxDay = list => list.map(day).filter(Boolean).sort().pop();
const SECTIONS = { sentencias: 'sentencia', directivas: 'directiva', medioambiente: 'medioambiente', opinion: 'opinion', otros: 'otro' };
const LEGAL = [['aviso-legal.html', 'legal-notice.html'], ['politica-privacidad.html', 'privacy-policy.html'],
  ['politica-cookies.html', 'cookie-policy.html'], ['terminos-condiciones.html', 'terms-of-use.html']];
const url = (loc, lastmod, extra = '') =>
  `  <url>\n    <loc>${SITE}${loc}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}${extra}  </url>\n`;
let sm = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<!-- Generado por scripts/build-analisis.mjs. No editar a mano. -->\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
sm += url('/', maxDay(arts));
for (const [v, type] of Object.entries(SECTIONS)) {
  const list = arts.filter(a => a.type === type);
  if (list.length) sm += url(`/${v}/`, maxDay(list));
}
for (const v of ['pregunta', 'glosario', 'comunidad', 'about']) sm += url(`/${v}/`);
for (const a of arts) sm += url(`/analisis/${artDir(a)}/`, day(a));
for (const [es, en] of LEGAL) {
  const alt = `    <xhtml:link rel="alternate" hreflang="es" href="${SITE}/${es}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/${en}"/>\n`;
  sm += url(`/${es}`, '', alt) + url(`/${en}`, '', alt);
}
sm += '</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
console.log(`Páginas de análisis: ${arts.length} (${[...keep].join(', ')})`);
