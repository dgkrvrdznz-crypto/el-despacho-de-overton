// Imagen para compartir de cada análisis (1200 × 630): og/<id>.png
// Composición: pieza abstracta del universo gráfico a la izquierda, sobre el campo de su sección;
// tipo, título y referencia en la tipografía de la casa a la derecha; marca abajo.
// Uso: node scripts/og-analisis.mjs            (lee los análisis publicados de Supabase)
//      ARTICLES_JSON=archivo.json node scripts/og-analisis.mjs   (sin red)
// Necesita Playwright (PLAYWRIGHT=/ruta/a/playwright si no está en el proyecto). Solo crea las que faltan;
// con --todas las rehace. build-analisis.mjs usa og/<id>.png si existe y og-default.png si no.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { PIEZAS, COLORES } from '../identidad/fuente/piezas.mjs';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'og');
const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const URL_ = process.env.SUPABASE_URL || idx.match(/SUPA_URL\s*=\s*'([^']+)'/)[1];
const KEY = process.env.SUPABASE_ANON_KEY || idx.match(/SUPA_KEY\s*=\s*'([^']+)'/)[1];
const TODAS = process.argv.includes('--todas');

// Pieza abstracta por análisis (elegida por su idea); los nuevos rotan entre las cuatro
const ABSTRACTA = { 2: 'asimetria', 3: 'reforma', 4: 'interseccion', 5: 'friccion', 6: 'interseccion', 7: 'friccion', 8: 'asimetria',
  9: 'friccion', 10: 'asimetria', 11: 'interseccion', 12: 'reforma', 13: 'reforma', 14: 'interseccion' };
const CUATRO = ['asimetria', 'friccion', 'interseccion', 'reforma'];
const CAMPO = { sentencia: '#15286C', directiva: '#3B4A63', medioambiente: '#2F5D50', opinion: '#8C4430', otro: '#6E2233', ia: '#0E6B6F' };
const TIPO = { sentencia: 'Sentencia del TJUE', directiva: 'Legislación UE', medioambiente: 'Medio ambiente UE', opinion: 'Opinión', otro: 'Análisis', ia: 'IA y Trabajo' };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// colores de noche: la pieza va sobre un campo oscuro
const pinta = s => s.replace(/var\(--([a-z0-9]+)\)/g, (m, k) => COLORES[k][2]);
const fuente = f => fs.readFileSync(path.join(ROOT, 'fonts', f)).toString('base64');
const marco = `<rect x="1.5" y="10" width="2.5" height="12" fill="#8A8E98"/><rect x="9.5" y="10" width="3" height="12" fill="#0B1838"/><rect x="14.5" y="10" width="3" height="12" fill="#0B1838"/><rect x="19.5" y="10" width="3" height="12" fill="#0B1838"/><rect x="28" y="10" width="2.5" height="12" fill="#8A8E98"/><rect x="6.5" y="7" width="19" height="18" fill="none" stroke="#3D5BC9" stroke-width="2"/>`;

function html(a) {
  const id = ABSTRACTA[a.id] || CUATRO[a.id % 4];
  const p = PIEZAS.find(x => x.id === id);
  const t = String(a.title || '');
  const [cab, resto] = t.includes(':') ? [t.slice(0, t.indexOf(':')), t.slice(t.indexOf(':') + 1).trim()] : [t, ''];
  const ref = String(a.ref || '').split('·')[0].trim();
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:IS;src:url(data:font/woff2;base64,${fuente('instrument-serif-latin-400-normal.woff2')})}
@font-face{font-family:IS;font-style:italic;src:url(data:font/woff2;base64,${fuente('instrument-serif-latin-400-italic.woff2')})}
@font-face{font-family:GM;src:url(data:font/woff2;base64,${fuente('geist-mono-latin-wght-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#EAE7DC;color:#0B1838;display:grid;grid-template-columns:420px 1fr;overflow:hidden}
.c{background:${CAMPO[a.type] || CAMPO.otro};display:flex;align-items:center;justify-content:center}
.c svg{width:250px;height:250px}
.d{padding:64px 64px 52px 60px;display:flex;flex-direction:column}
.k{font:500 20px/1 GM,monospace;letter-spacing:.08em;text-transform:uppercase;color:#15286C;display:flex;align-items:center;gap:14px}
.k::before{content:"";width:30px;height:4px;background:${CAMPO[a.type] || CAMPO.otro}}
h1{font:400 76px/.98 IS,serif;letter-spacing:-.025em;margin-top:34px}
h2{font:400 italic 40px/1.08 IS,serif;color:#15286C;margin-top:18px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.r{font:500 20px/1 GM,monospace;letter-spacing:.06em;text-transform:uppercase;color:#5E6470;margin-top:auto}
.m{display:flex;align-items:center;gap:14px;font:400 30px/1 IS,serif;margin-top:22px;padding-top:20px;border-top:3px solid #15286C}
.m em{color:#2A43A0}
</style></head><body>
<div class="c"><svg viewBox="${p.vb}" fill="none" stroke="${COLORES.i[2]}" stroke-width="${p.sw || 2}">${pinta(p.d())}</svg></div>
<div class="d"><div class="k">${esc(TIPO[a.type] || 'Análisis')}</div><h1>${esc(cab)}</h1>${resto ? `<h2>${esc(resto)}</h2>` : ''}
<div class="r">${esc(ref)}</div>
<div class="m"><svg width="40" height="40" viewBox="0 0 32 32">${marco}</svg><span>El Despacho <em>de Overton</em></span></div></div>
</body></html>`;
}

let rows;
if (process.env.ARTICLES_JSON) rows = JSON.parse(fs.readFileSync(process.env.ARTICLES_JSON, 'utf8'));
else {
  const res = await fetch(`${URL_}/rest/v1/articles?select=id,title,type,ref,status&status=eq.published&order=id`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
  if (!res.ok) throw new Error('Supabase ' + res.status);
  rows = await res.json();
}
rows = rows.filter(a => (a.status || 'published') === 'published');
fs.mkdirSync(OUT, { recursive: true });
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
let n = 0;
for (const a of rows) {
  const f = path.join(OUT, `${a.id}.png`);
  if (fs.existsSync(f) && !TODAS) continue;
  await pg.setContent(html(a)); await pg.waitForTimeout(120);
  await pg.screenshot({ path: f }); n++;
}
await b.close();
console.log(`Imágenes para compartir: ${n} nuevas en og/`);
