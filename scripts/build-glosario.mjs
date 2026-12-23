// Auditoría global (23-12-2026): una página estática por término del glosario en /glosario/<slug>/
// para que Google pueda indexar cada definición («qué es el efecto directo», «qué es una cuestión prejudicial»).
// Hasta ahora las 167 definiciones estaban en una sola página que se pinta con JavaScript.
//
// - Lee el glosario y los análisis publicados con la misma clave pública que usa la web.
// - Cada ficha lleva la definición, la explicación sencilla, el ejemplo y por qué importa (si existen),
//   los análisis donde aparece el término y otros términos de la misma categoría.
// - Las fichas con poco texto propio y sin análisis relacionados se publican con «noindex, follow»
//   (para no llenar Google de páginas finas) y no entran en el sitemap. Al completar el término
//   desde el panel, la ficha pasa a indexarse sola en la siguiente ejecución.
// - Reutiliza el aspecto de las páginas de análisis (estilos, cabecera y pie de una ya generada).
// - Escribe glosario/<slug>/index.html y glosario/terminos.json (slug → término, lo usa la web).
//
// Uso: node scripts/build-glosario.mjs   (después de build-analisis.mjs, desde la raíz del repositorio)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE = 'https://eldespachodeoverton.es';
const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const URL_ = process.env.SUPABASE_URL || idx.match(/SUPA_URL\s*=\s*'([^']+)'/)[1];
const KEY = process.env.SUPABASE_ANON_KEY || idx.match(/SUPA_KEY\s*=\s*'([^']+)'/)[1];
// Mismos términos ocultos que GLOSSARY_HIDDEN en index.html (duplicados que siguen en la base de datos)
const HIDDEN = new Set(Function('return ' + idx.match(/const GLOSSARY_HIDDEN\s*=\s*new Set\((\[[^\]]*\])\)/)[1])());
const MIN_WORDS = 90; // por debajo, y sin análisis relacionados, la ficha no se indexa

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fold = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// Debe coincidir con glosSlug() de index.html
export const glosSlug = t => fold(t).replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');
const artSlug = t => fold(String(t || '').split(':')[0]).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;

async function get(q) {
  const r = await fetch(`${URL_}/rest/v1/${q}`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
  if (!r.ok) throw new Error(`Supabase ${r.status}: ${await r.text()}`);
  return r.json();
}
const terms = (await get('glossary?select=*&order=term')).filter(g => !HIDDEN.has(Number(g.id)) && g.term && g.definition);
const now = Date.now();
const arts = (await get('articles?select=id,title,summary,exec,detail,opinion_content,status,publish_at&status=eq.published&order=id'))
  .filter(a => !a.publish_at || new Date(a.publish_at).getTime() <= now);

// Aspecto común: se toma de una página de análisis ya generada por build-analisis.mjs
const plantilla = fs.readdirSync(path.join(ROOT, 'analisis')).map(d => path.join(ROOT, 'analisis', d, 'index.html')).find(f => fs.existsSync(f));
if (!plantilla) throw new Error('No hay páginas de análisis: ejecuta antes node scripts/build-analisis.mjs');
const tpl = fs.readFileSync(plantilla, 'utf8');
const style = tpl.match(/<style>[\s\S]*?<\/style>/)[0];
const header = tpl.match(/<header>[\s\S]*?<\/header>/)[0];
const footer = tpl.match(/<footer>[\s\S]*?<\/footer>/)[0];
const fontPreload = '<link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin/>';

// Slugs únicos (si dos términos coinciden, el segundo lleva el id)
const used = new Set();
for (const g of terms) {
  let s = glosSlug(g.term) || `termino-${g.id}`;
  if (used.has(s)) s = `${s}-${g.id}`;
  used.add(s); g.slug = s;
}

// Análisis en los que aparece el término (nombre completo, o la sigla entre paréntesis: «(RGPD)»)
function mentions(g) {
  const keys = [g.term.replace(/\s*\([^)]*\)\s*/g, ' ').trim()];
  const sigla = g.term.match(/\(([^)]{2,12})\)/); if (sigla) keys.push(sigla[1]);
  const res = keys.filter(k => k.length >= 4 || /^[A-Z0-9]{2,}$/.test(k)).map(k => {
    const f = fold(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z0-9])${f}([^a-z0-9]|$)`);
  });
  return arts.filter(a => { const txt = fold([a.title, a.summary, a.exec, a.detail, a.opinion_content].join(' ')); return res.some(r => r.test(txt)); }).slice(0, 6);
}

function page(g) {
  const url = `${SITE}/glosario/${g.slug}/`;
  const rel = mentions(g);
  const same = terms.filter(t => t !== g && t.category && t.category === g.category).slice(0, 8);
  const own = [g.definition, g.simple_explanation, g.practical_example, g.why_it_matters].join(' ');
  const indexable = words(own) >= MIN_WORDS || rel.length > 0;
  g.indexable = indexable;
  const title = `${g.term}: qué es y por qué importa — Glosario de Derecho europeo | El Despacho de Overton`;
  const desc = String(g.definition).replace(/\s+/g, ' ').trim().slice(0, 300);
  const ld = { '@context': 'https://schema.org', '@type': 'DefinedTerm', name: g.term, description: desc, url, inLanguage: 'es',
    inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'Glosario de Derecho Europeo', url: `${SITE}/glosario/` } };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Glosario', item: `${SITE}/glosario/` },
    { '@type': 'ListItem', position: 3, name: g.term, item: url }] };
  const bloque = (lbl, txt) => txt ? `<div class="exec"><div class="lbl">${lbl}</div><p>${esc(txt)}</p></div>` : '';
  const fuente = g.source ? `<p class="ref">Fuente: ${/^https?:\/\//.test(g.source) ? `<a href="${esc(g.source)}" rel="noopener">${esc(g.source.replace(/^https?:\/\//, ''))}</a>` : esc(g.source)}</p>` : '';
  return `<!DOCTYPE html>
<!-- Generado por scripts/build-glosario.mjs. No editar a mano: el término se edita desde el panel. -->
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"/>
${indexable ? '' : '<meta name="robots" content="noindex, follow"/>\n'}<link rel="canonical" href="${url}"/>
<meta property="og:type" content="article"/>
<meta property="og:title" content="${esc(title)}"/>
<meta property="og:description" content="${esc(desc)}"/>
<meta property="og:url" content="${url}"/>
<meta property="og:image" content="${SITE}/og-default.png"/>
<meta property="og:locale" content="es_ES"/>
<meta name="twitter:card" content="summary_large_image"/>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"/>
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script type="application/ld+json">${JSON.stringify(crumbs).replace(/</g, '\\u003c')}</script>
${fontPreload}
${style}
</head>
<body>
${header}
<main data-sec="glosario">
<p class="crumb"><a href="/">Inicio</a> / <a href="/glosario/">Glosario</a>${g.category ? ` / ${esc(g.category)}` : ''}</p>
<p class="meta">Glosario de Derecho europeo</p>
<h1>${esc(g.term)}</h1>
${fuente}
${bloque('Definición', g.definition)}
${bloque('Dicho de forma sencilla', g.simple_explanation)}
${bloque('Un ejemplo', g.practical_example)}
${bloque('Por qué importa', g.why_it_matters)}
${rel.length ? `<h2>Dónde aparece</h2><ul>${rel.map(a => `<li><a href="/analisis/${a.id}${artSlug(a.title) ? '-' + artSlug(a.title) : ''}/">${esc(a.title)}</a></li>`).join('')}</ul>` : ''}
${same.length ? `<h2>Otros términos${g.category ? ` de ${esc(g.category)}` : ''}</h2><ul>${same.map(t => `<li><a href="/glosario/${t.slug}/">${esc(t.term)}</a></li>`).join('')}</ul>` : ''}
<div class="cta">Hay ${terms.length - 1} términos más en el <a href="/glosario/">glosario completo</a>. ¿Te falta alguno? <a href="/foro/">Pídelo en el foro</a>.</div>
</main>
${footer}
<script src="/js/vistas.js" defer></script>
</body>
</html>
`;
}

// Las fichas viven dentro de /glosario/, junto a su index.html (copia de la portada, no se toca).
const base = path.join(ROOT, 'glosario');
fs.mkdirSync(base, { recursive: true });
const keep = new Set(terms.map(g => g.slug));
for (const d of fs.readdirSync(base)) {
  const p = path.join(base, d);
  if (fs.statSync(p).isDirectory() && !keep.has(d) && fs.existsSync(path.join(p, 'index.html'))
      && fs.readFileSync(path.join(p, 'index.html'), 'utf8').includes('build-glosario.mjs')) fs.rmSync(p, { recursive: true });
}
for (const g of terms) {
  const d = path.join(base, g.slug); fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'index.html'), page(g));
}
fs.writeFileSync(path.join(base, 'terminos.json'), JSON.stringify(Object.fromEntries(terms.map(g => [g.id, g.slug]))) + '\n');

// Sitemap: añade solo las fichas indexables (build-analisis.mjs rehace el resto del archivo antes)
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8').replace(/  <url>\n    <loc>[^<]*\/glosario\/[^<]+\/<\/loc>\n  <\/url>\n/g, '');
const add = terms.filter(g => g.indexable).map(g => `  <url>\n    <loc>${SITE}/glosario/${g.slug}/</loc>\n  </url>\n`).join('');
sm = sm.replace('</urlset>', add + '</urlset>');
fs.writeFileSync(smPath, sm);
console.log(`Glosario: ${terms.length} fichas, ${terms.filter(g => g.indexable).length} indexables`);
