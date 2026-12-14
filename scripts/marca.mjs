// Genera los archivos de marca a partir del símbolo «El marco (reducido)» de identidad/fuente/piezas.mjs.
// Uso: node scripts/marca.mjs   (los PNG necesitan Playwright; si no está en el proyecto: PLAYWRIGHT=/ruta/a/playwright)
// Salida en la raíz del sitio:
//   favicon.svg               pestaña del navegador (campo azul noche: se lee en pestañas claras y oscuras)
//   favicon-32.png            respaldo para navegadores sin SVG
//   apple-touch-icon.png      180 px, pantalla de inicio de iPhone
//   icon-192.png, icon-512.png, icon-maskable-512.png   manifest.json
//   og-default.png            1200 × 630, vista previa al compartir la portada
import { writeFileSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PIEZAS, COLORES } from '../identidad/fuente/piezas.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const pieza = PIEZAS.find(p => p.id === 'el-marco-reducido');
// colores fijos: claro = índice 1, oscuro = índice 2
const pinta = (s, idx) => s.replace(/var\(--([a-z0-9]+)\)/g, (m, k) => COLORES[k][idx]);
const simbolo = idx => `<g fill="none" stroke="${COLORES.i[idx]}" stroke-width="1">${pinta(pieza.d(), idx)}</g>`;

// favicon.svg: campo azul noche con esquinas suaves, para que se lea igual en pestañas claras y oscuras
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#0B1838"/>${simbolo(2)}</svg>\n`;
writeFileSync(join(ROOT, 'favicon.svg'), fav);

// Icono sobre campo azul institucional (app y pantalla de inicio): papel, gris de noche y azul de noche
const PAPEL = COLORES.p[1], NOCHE = '#0B1838';
const icono = (size, escala, radio = 0) => {
  const s = size * escala, o = (size - s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radio}" fill="${NOCHE}"/><g transform="translate(${o} ${o}) scale(${s / 32})">${simbolo(2)}</g></svg>`;
};

// og-default.png: campo de papel, símbolo grande y el nombre compuesto en la tipografía de la casa
const fuente = f => readFileSync(join(ROOT, 'fonts', f)).toString('base64');
const og = () => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:IS;src:url(data:font/woff2;base64,${fuente('instrument-serif-latin-400-normal.woff2')})}
@font-face{font-family:IS;font-style:italic;src:url(data:font/woff2;base64,${fuente('instrument-serif-latin-400-italic.woff2')})}
@font-face{font-family:GM;src:url(data:font/woff2;base64,${fuente('geist-mono-latin-wght-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:${PAPEL};color:${COLORES.i[1]};position:relative;overflow:hidden}
.f{position:absolute;inset:40px;border-top:3px solid ${COLORES.a[1]};border-bottom:1px solid ${COLORES.a[1]}}
.s{position:absolute;left:72px;top:96px;width:128px;height:128px}
h1{position:absolute;left:68px;bottom:142px;font:400 128px/1 IS,serif;letter-spacing:-.025em;white-space:nowrap}
h1 em{color:${COLORES.a[1]}}
p{position:absolute;left:72px;bottom:82px;font:400 22px/1 GM,monospace;letter-spacing:.08em;text-transform:uppercase;color:${COLORES.a[1]}}
</style></head><body><div class="f"></div>
<svg class="s" viewBox="0 0 32 32">${simbolo(1)}</svg>
<h1>El Despacho <em>de Overton</em></h1><p>Europa explicada. Sin filtros.</p></body></html>`;

let chromium;
try { ({ chromium } = (await import('node:module')).createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright')); } catch { console.log('favicon.svg escrito. Sin Playwright: no se rehacen los PNG.'); process.exit(0); }
const b = await chromium.launch();
const png = async (html, w, h, file) => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.setContent(html.startsWith('<svg') ? `<style>*{margin:0}</style>${html}` : html);
  await p.waitForTimeout(200);
  await p.screenshot({ path: join(ROOT, file), omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  await p.close();
};
await png(fav.replace('<svg ', '<svg width="32" height="32" '), 32, 32, 'favicon-32.png');
await png(icono(180, .62), 180, 180, 'apple-touch-icon.png');
await png(icono(192, .62, 0), 192, 192, 'icon-192.png');
await png(icono(512, .62, 0), 512, 512, 'icon-512.png');
await png(icono(512, .5, 0), 512, 512, 'icon-maskable-512.png');
await png(og(), 1200, 630, 'og-default.png');
await b.close();
console.log('Marca: favicon.svg, favicon-32.png, apple-touch-icon.png, icon-192/512, icon-maskable-512, og-default.png');
