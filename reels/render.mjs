// node render.mjs <id> [--fotogramas]  → salida/<id>.mp4 (o una hoja de fotogramas para revisar)
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { readFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';
const id = process.argv[2]; const RAIZ = path.dirname(new URL(import.meta.url).pathname);
const caso = JSON.parse(readFileSync(path.join(RAIZ, 'casos', id, 'caso.json'), 'utf8'));
const palabras = JSON.parse(readFileSync(path.join(RAIZ, 'public', id, 'palabras.json'), 'utf8'));
const credF = path.join(RAIZ, 'public', id, 'medios', 'creditos.json');
const creditos = existsSync(credF) ? JSON.parse(readFileSync(credF, 'utf8')) : {};
const CENTRADO = process.argv.includes('--centrado');
// Fondos rotativos (Bitan, 27-12-2026): el vídeo no se renderiza ni se da por centrado si vuelve a los tres fondos de
// siempre o repite los de los Reels anteriores. Ver pipeline/fondos.py. Saltarlo solo para pruebas: SIN_CONTROL_FONDOS=1
const { spawnSync } = await import('node:child_process');
const FOTOS = process.argv.includes('--fotogramas');
if (caso.formato === 'explicador' && !FOTOS && !process.env.TRAMO && process.env.SIN_CONTROL_FONDOS !== '1') {
  const r = spawnSync('python3', [path.join(RAIZ, 'pipeline/fondos.py'), 'control', id], { stdio: 'inherit' });
  if (r.status !== 0) { console.error('Render parado por el control de fondos.'); process.exit(1); }
}
const inputProps = { caso, palabras, creditos, ...(CENTRADO ? { medir: true } : {}) };
const browserExecutable = process.env.CHROME_PATH || undefined;
const serveUrl = await bundle({ entryPoint: path.join(RAIZ, 'src/index.ts'), publicDir: path.join(RAIZ, 'public') });
process.on('exit', () => rmSync(serveUrl, { recursive: true, force: true })); // cada paquete ocupa lo que public/: sin esto se llena el disco
const comp = await selectComposition({ serveUrl, id: caso.tipo === 'personajes' ? 'Dialogo' : caso.formato === 'documental' ? 'Documental' : caso.formato === 'explicador' ? 'Explicador' : 'Reel', inputProps, browserExecutable });
mkdirSync(path.join(RAIZ, 'salida'), { recursive: true });
if (CENTRADO) {
  // Control obligatorio antes de publicar: mide dos momentos de cada escena (tras entrar y casi al final) y avisa si el
  // conjunto se desvía más de 30 px del eje, si un texto queda a menos de 60 px del borde o si el fondo deja un hueco.
  // Con PASO=30 mide cada 30 fotogramas. Sale con error si algo falla.
  const { norm } = { norm: (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').trim() };
  const W = palabras.palabras.map((p) => norm(p.w)); let desde = 0;
  const ini = caso.escenas.map((e, i) => { if (!i) return 0; const a = norm(e.en).split(/ +/); let k = desde; while (k < W.length && !a.every((x, j) => W[k + j] === x)) k++; desde = k + 1; return Math.round((palabras.palabras[k].s + (e.tarde ?? 0)) * comp.fps); });
  const F = []; ini.forEach((a, i) => { const b = ini[i + 1] ?? comp.durationInFrames; const paso = Number(process.env.PASO || 0); if (paso) for (let f = a + 6; f < b - 2; f += paso) F.push([i, f]); else F.push([i, a + Math.round((b - a) * 0.4)], [i, b - 4]); });
  let mal = 0; const cola = [...F]; const filas = [];
  await Promise.all([0, 1, 2].map(async () => { for (let x; (x = cola.shift());) { let m = null; await renderStill({ composition: comp, serveUrl, inputProps, frame: x[1], output: path.join(RAIZ, 'salida', `centrado-${x[1]}.jpg`), imageFormat: 'jpeg', browserExecutable, scale: 0.25, onBrowserLog: (l) => { if (l.text.startsWith('CENTRADO ')) m = JSON.parse(l.text.slice(9)); } }); filas.push([...x, m]); } }));
  filas.sort((a, b) => a[1] - b[1]).forEach(([i, f, m]) => { const sin = caso.escenas[i].tipo === 'ref_cierre' || caso.escenas[i].tipo === 'outro'; const ko = !m ? !sin : (Math.abs(m.desvio) > 30 || m.fuera.length || m.huecos.length); if (ko) mal++; console.log(`${ko ? 'MAL' : 'ok '} f${f} ${caso.escenas[i].tipo} ${m ? `${m.izq}..${m.der} desvío ${m.desvio} ${m.fuera.length ? 'FUERA ' + m.fuera.join(' | ') : ''} ${m.huecos.length ? 'HUECO ' + m.huecos.join(' ') : ''}` : (sin ? 'cierre (centrado por diseño)' : 'NO MEDIDO')}`); });
  console.log(mal ? `CENTRADO: ${mal} fallos` : 'CENTRADO: todo bien'); process.exit(mal ? 1 : 0);
} else if (process.argv.includes('--fotogramas')) {
  const n = Number(process.env.N || 24); const esc = Number(process.env.ESCALA || 0.25);
  const T = process.env.T ? process.env.T.split(',').map(Number) : null; // segundos concretos: T=27.6,29,31
  for (let k = 0; k < (T ? T.length : n); k++) {
    const frame = T ? Math.round(T[k] * comp.fps) : Math.round((k + 0.5) * comp.durationInFrames / n);
    await renderStill({ composition: comp, serveUrl, inputProps, frame, output: path.join(RAIZ, 'salida', `f-${String(k).padStart(2, '0')}.jpg`), imageFormat: 'jpeg', browserExecutable, scale: esc });
  }
} else {
  // TRAMO=220-575 → solo esos fotogramas, sin sonido, a salida/<id>-220-575.mp4 (para corregir una escena sin rehacer todo)
  const tramo = process.env.TRAMO?.split('-').map(Number);
  await renderMedia({ ...(tramo ? { frameRange: tramo, muted: true } : {}), composition: comp, serveUrl, codec: 'h264', inputProps, outputLocation: path.join(RAIZ, 'salida', id + (tramo ? '-' + tramo.join('-') : '') + '.mp4'), browserExecutable, crf: 20, concurrency: Number(process.env.HILOS || 4), onProgress: ({ progress }) => { if (Math.round(progress * 100) % 10 === 0) process.stdout.write(`\r${Math.round(progress * 100)}%`); } });
  console.log('\nlisto', comp.durationInFrames / comp.fps, 's');
  if (caso.formato === 'explicador' && !tramo) spawnSync('python3', [path.join(RAIZ, 'pipeline/fondos.py'), 'registrar', id], { stdio: 'inherit' });
}
