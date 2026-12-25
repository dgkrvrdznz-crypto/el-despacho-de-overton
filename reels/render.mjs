// node render.mjs <id> [--fotogramas]  → salida/<id>.mp4 (o una hoja de fotogramas para revisar)
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';
const id = process.argv[2]; const RAIZ = path.dirname(new URL(import.meta.url).pathname);
const caso = JSON.parse(readFileSync(path.join(RAIZ, 'casos', id, 'caso.json'), 'utf8'));
const palabras = JSON.parse(readFileSync(path.join(RAIZ, 'public', id, 'palabras.json'), 'utf8'));
const credF = path.join(RAIZ, 'public', id, 'medios', 'creditos.json');
const creditos = existsSync(credF) ? JSON.parse(readFileSync(credF, 'utf8')) : {};
const inputProps = { caso, palabras, creditos };
const browserExecutable = process.env.CHROME_PATH || undefined;
const serveUrl = await bundle({ entryPoint: path.join(RAIZ, 'src/index.ts'), publicDir: path.join(RAIZ, 'public') });
const comp = await selectComposition({ serveUrl, id: caso.tipo === 'personajes' ? 'Dialogo' : caso.formato === 'documental' ? 'Documental' : caso.formato === 'explicador' ? 'Explicador' : 'Reel', inputProps, browserExecutable });
mkdirSync(path.join(RAIZ, 'salida'), { recursive: true });
if (process.argv.includes('--fotogramas')) {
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
}
