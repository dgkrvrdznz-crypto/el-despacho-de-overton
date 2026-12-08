// BUG-015 y BUG-037: cada sección (/glosario/, /comunidad/, /sentencias/…) es una copia de index.html
// con su propio título, descripción y URL canónica. Así quien entra directamente ve la sección
// sin pasar por una página distinta ni por una redirección, y Google indexa lo mismo que ve el lector.
// Antes eran páginas largas con otro diseño que redirigían al instante a la portada; su texto
// está guardado en archivo/secciones-2026-04/ para reutilizarlo en la fase de contenido.
// Uso: node scripts/build-secciones.mjs   (desde la raíz del repositorio; no necesita red)
// No edites a mano <sección>/index.html: se rehacen a partir de index.html.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE = 'https://eldespachodeoverton.es';
const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

const views = Function('return ' + idx.match(/const VALID_VIEWS\s*=\s*(\[[^\]]*\])/)[1])();
const meta = Function('return ' + idx.match(/const SEO_META\s*=\s*(\{[\s\S]*?\n\});/)[1])();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function swap(html, re, value, label) {
  if (!re.test(html)) throw new Error(`No encuentro ${label} en index.html`);
  return html.replace(re, value);
}

function sectionPage(v) {
  const m = meta[v];
  if (!m) throw new Error(`Falta SEO_META.${v} en index.html`);
  const url = `${SITE}/${v}/`;
  let h = idx;
  h = swap(h, /<!DOCTYPE html>/i, `<!DOCTYPE html>\n<!-- Generado por scripts/build-secciones.mjs a partir de index.html. No editar a mano. -->`, 'doctype');
  h = swap(h, /<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`, 'title');
  h = swap(h, /<meta name="description" content="[^"]*"\/>/, `<meta name="description" content="${esc(m.desc)}"/>`, 'description');
  h = swap(h, /<link rel="canonical" href="[^"]*"\/>/, `<link rel="canonical" href="${url}"/>`, 'canonical');
  h = swap(h, /(<meta property="og:title" id="ogTitle" content=")[^"]*"/, `$1${esc(m.title)}"`, 'og:title');
  h = swap(h, /(<meta property="og:description" id="ogDesc" content=")[^"]*"/, `$1${esc(m.desc)}"`, 'og:description');
  h = swap(h, /(<meta property="og:url" id="ogUrl" content=")[^"]*"/, `$1${url}"`, 'og:url');
  h = swap(h, /(<meta name="twitter:title" id="twTitle" content=")[^"]*"/, `$1${esc(m.title)}"`, 'twitter:title');
  h = swap(h, /(<meta name="twitter:description" id="twDesc" content=")[^"]*"/, `$1${esc(m.desc)}"`, 'twitter:description');
  return h;
}

// /debate-del-dia/ era la antigua Pregunta del día: ahora lleva a /pregunta/ y no se indexa.
const legacyRedirect = (to) => `<!DOCTYPE html>
<!-- Generado por scripts/build-secciones.mjs. Dirección antigua: lleva a ${to} -->
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="robots" content="noindex, follow"/>
<link rel="canonical" href="${SITE}${to}"/>
<meta http-equiv="refresh" content="0; url=${to}"/>
<title>El Despacho de Overton</title>
<script>location.replace(${JSON.stringify(to)}+location.search+location.hash);</script>
</head>
<body><p><a href="${to}">Ir a la Pregunta del día</a></p></body>
</html>
`;

for (const v of views) {
  const d = path.join(ROOT, v);
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'index.html'), sectionPage(v));
}
fs.mkdirSync(path.join(ROOT, 'debate-del-dia'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'debate-del-dia', 'index.html'), legacyRedirect('/pregunta/'));
console.log(`Páginas de sección: ${views.join(', ')} y debate-del-dia → /pregunta/`);
