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
<link rel="icon" href="/favicon.svg" type="image/svg+xml"/>
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin/>
<style>
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-ext-400-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+1E00-1EFF}
@font-face{font-family:"Instrument Serif";font-style:italic;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-italic.woff2) format("woff2")}
@font-face{font-family:"Geist";font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/geist-latin-wght-normal.woff2) format("woff2")}
@font-face{font-family:"Geist Mono";font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/geist-mono-latin-wght-normal.woff2) format("woff2")}
:root{--id-tinta:#0B1838;--id-gris:#8A8E98;--id-azul:#3D5BC9;--bg:#ECE7DC;--ink:#0D1424;--muted:#5E6470;--blue:#14286B;--night:#0B1838;--gold:#C9A227;--line:rgba(13,20,36,.16);--serif:"Instrument Serif",Georgia,serif;--sans:"Geist",system-ui,sans-serif;--mono:"Geist Mono",ui-monospace,monospace}
@media (prefers-color-scheme:dark){:root{--id-tinta:#EAE7DC;--id-gris:#5D6A88;--id-azul:#8EA2EC;--bg:#0B1838;--ink:#ECE7DC;--muted:#9AA3B8;--blue:#9DB2F0;--line:rgba(236,231,220,.18)}}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--sans);background:var(--bg);color:var(--ink);line-height:1.7;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px}
header{border-bottom:1px solid var(--line);padding:14px clamp(18px,4vw,48px);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.logo{color:var(--ink);text-decoration:none;display:flex;align-items:center;gap:10px;font:400 1.4rem/1 var(--serif);letter-spacing:-.02em}.logo svg{width:30px;height:30px;flex:0 0 auto}.logo em{font-style:italic}
header nav a{color:var(--ink);text-decoration:none;font:500 .6875rem/1 var(--mono);text-transform:uppercase;letter-spacing:.08em;margin-left:18px}
header nav a:hover{text-decoration:underline;text-decoration-color:var(--gold)}
main{max-width:760px;margin:0 auto;padding:clamp(40px,8vh,80px) 18px 80px}
.crumb,.meta,.lbl,.ref,.by{font:500 .6875rem/1.5 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}
.crumb{margin-bottom:22px}.crumb a{text-decoration:none}
.meta{color:var(--gold);margin-bottom:12px}
h1{font:400 clamp(2.2rem,6vw,3.8rem)/1 var(--serif);letter-spacing:-.025em;color:var(--ink);margin-bottom:18px}
.by{margin-bottom:6px}.ref{margin-bottom:28px;padding-bottom:20px;border-bottom:1px solid var(--line)}
.lbl{margin-bottom:10px}
.exec,.imp{border-left:2px solid var(--gold);padding:2px 0 2px 20px;margin-bottom:26px}
.exec p{font:400 1.3rem/1.45 var(--serif);color:var(--ink)}
h2{font:400 clamp(1.5rem,3vw,2rem)/1.15 var(--serif);letter-spacing:-.015em;color:var(--ink);margin:40px 0 12px}
p,li{font-size:1.02rem;margin-bottom:12px}ul{margin:0 0 14px 20px}li::marker{color:var(--gold)}
.ficha{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;font-size:.9rem;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 0;margin:-8px 0 26px}.ficha dt{font:500 .6875rem/1.9 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}.ficha dd{overflow-wrap:anywhere}
.cta{margin-top:48px;padding:26px 0;border-top:1px solid var(--ink);font:400 1.25rem/1.4 var(--serif)}
footer{background:var(--night);color:rgba(236,231,220,.75);font:500 .6875rem/1.6 var(--mono);text-transform:uppercase;letter-spacing:.06em;padding:28px clamp(18px,4vw,48px) 36px}
footer a{color:rgba(236,231,220,.9);text-decoration:none}
/* evolución: azul de la casa en acentos (blanco en oscuro), oro secundario, doble filete de prensa */
:root{--acc:#14286B;--acc2:#2A43A0}@media (prefers-color-scheme:dark){:root{--acc:#FFFFFF;--acc2:#ECE7DC}}
header{border-top:3px solid var(--acc)}.logo em{color:var(--acc2)}header nav a:hover{color:var(--acc)}
.crumb,.lbl{color:var(--acc)}h2{color:var(--acc)}h2::before{content:"§ ";content:"§ "/"";color:var(--gold)}
.ref{border-bottom:0;background:linear-gradient(var(--acc),var(--acc)) bottom 4px left/100% 2px no-repeat,linear-gradient(var(--acc),var(--acc)) bottom/100% 1px no-repeat}
.cta{border-top:2px solid var(--acc)}
</style>
</head>
<body>
<header><a class="logo" href="/"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect x="1.5" y="10" width="2.5" height="12" fill="var(--id-gris)"/><rect x="9.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="14.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="19.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="28" y="10" width="2.5" height="12" fill="var(--id-gris)"/><rect x="6.5" y="7" width="19" height="18" fill="none" stroke="var(--id-azul)" stroke-width="2"/></svg><span>El Despacho <em>de Overton</em></span></a>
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
