// Construye la biblioteca visual: SVG y PNG de cada activo, catálogo JSON/CSV y página de consulta.
//   node biblioteca/construir.mjs            → todo
//   node biblioteca/construir.mjs --sin-png  → solo SVG, catálogo y página (rápido)
//   node biblioteca/construir.mjs --hoja=PERSONAJE  → además, hoja de contactos de una categoría en /tmp/bib/
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..');
const TMP = '/tmp/bib';
const args = process.argv.slice(2);
const sinPng = args.includes('--sin-png');
const hoja = (args.find((a) => a.startsWith('--hoja=')) || '').split('=')[1];
const solo = (args.find((a) => a.startsWith('--solo=')) || '').split('=')[1];
fs.mkdirSync(TMP, { recursive: true });

await build({
  entryPoints: [path.join(RAIZ, 'src/biblioteca/exportar.tsx')], bundle: true, platform: 'node', format: 'esm',
  outfile: path.join(RAIZ, 'node_modules/.cache/bib/exportar.mjs'), jsx: 'automatic', logLevel: 'error', external: ['react', 'react/*', 'react-dom', 'react-dom/*'],
  nodePaths: [path.join(RAIZ, 'node_modules')], absWorkingDir: RAIZ,
});
// Motor de movimiento de la página: las mismas piezas de React, dibujadas en vivo.
await build({
  entryPoints: [path.join(RAIZ, 'src/biblioteca/animar.tsx')], bundle: true, minify: true, platform: 'browser', format: 'iife',
  outfile: path.join(AQUI, 'pagina/animar.js'), jsx: 'automatic', logLevel: 'error', define: { 'process.env.NODE_ENV': '"production"' }, absWorkingDir: RAIZ,
});
const { exportar } = await import(pathToFileURL(path.join(RAIZ, 'node_modules/.cache/bib/exportar.mjs')).href + '?t=' + Date.now());
let activos = exportar();
if (solo) activos = activos.filter((a) => a.id.startsWith(solo));

const SVG = path.join(AQUI, 'svg'), PNG = path.join(AQUI, 'png');
for (const d of [SVG, PNG]) fs.mkdirSync(d, { recursive: true });
if (!solo) for (const d of [SVG]) for (const f of fs.readdirSync(d)) fs.unlinkSync(path.join(d, f));
for (const a of activos) fs.writeFileSync(path.join(SVG, a.id + '.svg'), a.svg);

const meta = activos.map(({ svg, ...m }) => ({ archivo: `png/${m.id}.png`, svg: `svg/${m.id}.svg`, ...m }));
if (!solo) {
  fs.writeFileSync(path.join(AQUI, 'catalogo.json'), JSON.stringify(meta, null, 1));
  const cols = ['archivo', 'id', 'cat', 'sub', 'quien', 'desc', 'aparece', 'emocion', 'funcion', 'usoReel', 'claves', 'estilo', 'w', 'h', 'transparente', 'tipo', 'real', 'aviso', 'animacion', 'registro', 'codigo'];
  const esc = (v) => { const s = Array.isArray(v) ? v.join('; ') : String(v ?? ''); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  fs.writeFileSync(path.join(AQUI, 'catalogo.csv'), [cols.join(','), ...meta.map((m) => cols.map((c) => esc(m[c])).join(','))].join('\n'));
  // Página de consulta: metadatos en datos.json y los SVG por categoría (se cargan aparte)
  const PAG = path.join(AQUI, 'pagina');
  for (const f of fs.readdirSync(PAG)) if (/^(datos|svg-.*)\.json$/.test(f)) fs.unlinkSync(path.join(PAG, f));
  fs.writeFileSync(path.join(PAG, 'datos.json'), '[\n' + activos.map(({ svg, ...m }) => JSON.stringify(m)).join(',\n') + '\n]');
  const cats = [...new Set(activos.map((a) => a.cat))];
  for (const c of cats) fs.writeFileSync(path.join(PAG, `svg-${c}.json`), '[\n' + activos.filter((a) => a.cat === c).map((a) => JSON.stringify([a.id, a.svg])).join(',\n') + '\n]');
}
console.log(`${activos.length} activos`);

if (!sinPng || hoja) {
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch { const { execSync } = await import('node:child_process'); const g = execSync('npm root -g').toString().trim(); ({ chromium } = await import(pathToFileURL(path.join(g, 'playwright/index.mjs')).href)); }
  const nav = await chromium.launch();
  const pg = await nav.newPage({ viewport: { width: 1200, height: 1200 } });
  await pg.setContent('<html><body style="margin:0;background:transparent"><div id="c"></div></body></html>');
  if (!sinPng) {
    if (!solo) for (const f of fs.readdirSync(PNG)) fs.unlinkSync(path.join(PNG, f));
    let i = 0; const cola = [...activos];
    // Tres pestañas a la vez: con 4 núcleos es el punto en el que deja de compensar abrir más
    await Promise.all([0, 1, 2].map(async () => {
      const pg = await nav.newPage({ viewport: { width: 1200, height: 1200 } });
      await pg.setContent('<html><body style="margin:0;background:transparent"><div id="c"></div></body></html>');
      for (let a; (a = cola.shift());) {
        const esc = a.w > 1100 || a.h > 1100 ? Math.min(1080 / a.w, 1920 / a.h, 1) : 1;
        await pg.evaluate(({ svg, w, h }) => { const c = document.getElementById('c'); c.innerHTML = svg; const s = c.firstChild; s.setAttribute('width', w); s.setAttribute('height', h); c.style.width = w + 'px'; c.style.height = h + 'px'; }, { svg: a.svg, w: Math.round(a.w * esc), h: Math.round(a.h * esc) });
        await pg.setViewportSize({ width: Math.max(200, Math.round(a.w * esc)), height: Math.max(200, Math.round(a.h * esc)) });
        await (await pg.$('#c')).screenshot({ path: path.join(PNG, a.id + '.png'), omitBackground: a.transparente });
        if (++i % 100 === 0) console.log(`  ${i} PNG`);
      }
      await pg.close();
    }));
  }
  if (hoja) {
    const sel = activos.filter((a) => hoja.split(',').some((h) => a.id.includes(h)) || a.cat === hoja);
    const cel = 300;
    for (let p = 0; p * 24 < sel.length; p++) {
      const lote = sel.slice(p * 24, p * 24 + 24);
      const html = `<html><body style="margin:0;background:#E9EDF2;font:12px Inter,sans-serif;display:flex;flex-wrap:wrap;width:${cel * 6}px">${lote.map((a) => `<div style="width:${cel}px;height:${cel + 18}px;box-sizing:border-box;padding:6px;border:1px solid #ccd"><div style="height:${cel - 12}px;display:flex;align-items:center;justify-content:center">${a.svg.replace('<svg ', `<svg style="max-width:100%;max-height:100%" `)}</div><div style="overflow:hidden;white-space:nowrap">${a.id}</div></div>`).join('')}</body></html>`;
      await pg.setViewportSize({ width: cel * 6, height: 800 });
      await pg.setContent(html);
      await pg.screenshot({ path: path.join(TMP, `hoja-${hoja.slice(0,20)}-${p + 1}.jpg`), fullPage: true, quality: 70, type: 'jpeg' });
    }
    console.log(`hojas en ${TMP}/hoja-${hoja.slice(0,20)}-*.jpg`);
  }
  await nav.close();
}
