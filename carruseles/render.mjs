// Carruseles de Instagram (plan de crecimiento, 16-12): convierte carruseles/casos/<id>.json
// en imágenes JPEG de 1080×1350 (formato vertical 4:5) en carruseles/salida/<id>/01.jpg, 02.jpg…
// Usa las fuentes y la identidad gráfica de la web (símbolo «El marco», papel, tinta, azul y oro).
// Uso (desde la raíz del repositorio): node carruseles/render.mjs 10-superliga [otro-id…]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = process.cwd();
const fuente = f => 'data:font/woff2;base64,' + fs.readFileSync(path.join(ROOT, 'fonts', f)).toString('base64');
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const MARCO = c => `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1.5" y="10" width="2.5" height="12" fill="${c.gris}"/><rect x="9.5" y="10" width="3" height="12" fill="${c.tinta}"/><rect x="14.5" y="10" width="3" height="12" fill="${c.tinta}"/><rect x="19.5" y="10" width="3" height="12" fill="${c.tinta}"/><rect x="28" y="10" width="2.5" height="12" fill="${c.gris}"/><rect x="6.5" y="7" width="19" height="18" fill="none" stroke="${c.azul}" stroke-width="2"/></svg>`;
const CLARO = { fondo: '#EAE7DC', tinta: '#0B1838', gris: '#8A8E98', azul: '#3D5BC9', acento: '#15286C', suave: '#5E6470' };
const NOCHE = { fondo: '#0B1838', tinta: '#EAE7DC', gris: '#5D6A88', azul: '#8EA2EC', acento: '#FFFFFF', suave: '#9AA3B8' };

const css = `
@font-face{font-family:IS;src:url(${fuente('instrument-serif-latin-400-normal.woff2')})}
@font-face{font-family:IS;font-style:italic;src:url(${fuente('instrument-serif-latin-400-italic.woff2')})}
@font-face{font-family:G;font-weight:100 900;src:url(${fuente('geist-latin-wght-normal.woff2')})}
@font-face{font-family:GM;font-weight:100 900;src:url(${fuente('geist-mono-latin-wght-normal.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:G,sans-serif;-webkit-font-smoothing:antialiased}
.d{position:relative;width:1080px;height:1350px;padding:96px 92px 0;display:flex;flex-direction:column;background:var(--fondo);color:var(--tinta);border-top:14px solid var(--acento)}
.top{display:flex;align-items:center;justify-content:space-between;font:500 26px/1 GM,monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--suave)}
.marca{display:flex;align-items:center;gap:16px}.marca svg{width:52px;height:52px}
.et{margin-top:auto;display:flex;align-items:center;gap:18px;font:500 30px/1.2 GM,monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--acento)}
.et::before{content:"";width:44px;height:5px;background:#CAA328}
h1{margin-top:34px;font:400 104px/1.02 IS,serif;letter-spacing:-.02em}
h2{margin-top:34px;font:400 124px/1.02 IS,serif;letter-spacing:-.02em}
p{margin-top:48px;font:400 52px/1.4 G,sans-serif;color:var(--tinta);max-width:880px}
.portada h1{margin-top:auto;font-size:118px}.portada p{font:400 italic 56px/1.25 IS,serif;color:var(--azul);margin-bottom:40px}
.cierre h2{font-size:108px}.cierre p{font-size:44px}
.fuente{margin-top:36px;font:500 24px/1.45 GM,monospace;color:var(--suave);letter-spacing:.02em}
.pie{margin-top:auto;flex:0 0 auto;height:132px;display:flex;align-items:center;justify-content:space-between;border-top:2px solid var(--gris);font:500 26px/1 GM,monospace;letter-spacing:.06em;color:var(--suave)}
.portada .pie,.cierre .pie{margin-top:60px}
.d:not(.portada):not(.cierre) .pie{margin-top:auto}
.d:not(.portada):not(.cierre) p{margin-bottom:0}
.sig{color:var(--acento)}
`;

function diapositiva(caso, d, i, total) {
  const c = d.tipo === 'portada' || d.tipo === 'cierre' ? NOCHE : CLARO;
  const vars = Object.entries(c).map(([k, v]) => `--${k}:${v}`).join(';');
  const cuerpo = d.tipo === 'portada'
    ? `<h1>${esc(d.titulo)}</h1><p>${esc(d.texto)}</p>`
    : d.tipo === 'cierre'
      ? `<div class="et">Debate</div><h2>${esc(d.titulo)}</h2><p>${esc(d.texto)}</p>${d.fuente ? `<div class="fuente">Fuente: ${esc(d.fuente)}</div>` : ''}`
      : `<div class="et">${esc(d.etiqueta)}</div><h2>${esc(d.titulo)}</h2><p>${esc(d.texto)}</p>`;
  const sig = i < total ? '<span class="sig">Desliza →</span>' : '<span>eldespachodeoverton.es</span>';
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="d ${d.tipo || ''}" style="${vars}">
<div class="top"><span class="marca">${MARCO(c)}<span>${esc(caso.seccion)}</span></span><span>${i}/${total}</span></div>
${cuerpo}
<div class="pie"><span>${esc(caso.referencia)}</span>${sig}</div>
</div></body></html>`;
}

const ids = process.argv.slice(2);
if (!ids.length) { console.error('Uso: node carruseles/render.mjs <id> [<id>…]'); process.exit(1); }
const nav = await chromium.launch();
const pag = await nav.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
for (const id of ids) {
  const caso = JSON.parse(fs.readFileSync(path.join(ROOT, 'carruseles', 'casos', `${id}.json`), 'utf8'));
  const n = caso.diapositivas.length;
  if (n < 2 || n > 10) throw new Error(`${id}: Instagram admite de 2 a 10 imágenes por carrusel (hay ${n})`);
  const dir = path.join(ROOT, 'carruseles', 'salida', id);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (const [k, d] of caso.diapositivas.entries()) {
    await pag.setContent(diapositiva(caso, d, k + 1, n), { waitUntil: 'load' });
    await pag.evaluate(() => document.fonts.ready);
    // Comprobación: ningún texto puede salirse de la imagen
    const desborda = await pag.evaluate(() => document.querySelector('.d').scrollHeight > 1350);
    if (desborda) throw new Error(`${id}, diapositiva ${k + 1}: el texto no cabe; acórtalo`);
    await pag.screenshot({ path: path.join(dir, `${String(k + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  console.log(`${id}: ${n} imágenes en carruseles/salida/${id}/`);
}
await nav.close();
