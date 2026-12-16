// Genera el Reel de un análisis: node scripts/video.mjs <id> [--sin-voz]
// Lee videos/guiones/<id>.json, dibuja cada fotograma con videos/plantilla.html (Playwright)
// y monta el MP4 con ffmpeg en videos/salida/<id>.mp4.
// Voz gratuita: si existe el modelo de Piper (PIPER_MODEL, por defecto videos/voz/es_ES-davefx-medium.onnx) y el
// programa `piper`, cada frase se locuta y la escena dura lo que dure su voz (+0,5 s).
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const id = process.argv[2];
if (!id) { console.error('Uso: node scripts/video.mjs <id>'); process.exit(1); }
const sinVoz = process.argv.includes('--sin-voz');
const FPS = 12;
const guion = JSON.parse(readFileSync(path.join(RAIZ, 'videos/guiones', id + '.json'), 'utf8'));
const tmp = path.join(RAIZ, 'videos/salida/tmp-' + id);
rmSync(tmp, { recursive: true, force: true });
mkdirSync(path.join(tmp, 'f'), { recursive: true });

const sh = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: ['pipe', 'pipe', 'inherit'], ...opts });
const duracion = f => parseFloat(sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());

// 1. Voz
const modelo = process.env.PIPER_MODEL || path.join(RAIZ, 'videos/voz/es_ES-davefx-medium.onnx');
let hayVoz = false;
if (!sinVoz && existsSync(modelo)) {
  try { sh('piper', ['--help']); hayVoz = true; } catch { console.warn('Piper no está instalado: vídeo sin voz.'); }
}
const pistas = [];
guion.escenas.forEach((e, i) => {
  if (hayVoz && e.voz) {
    const wav = path.join(tmp, `voz-${i}.wav`);
    sh('piper', ['--model', modelo, '--output_file', wav, '--length_scale', process.env.PIPER_VELOCIDAD || '0.95', '--sentence-silence', '0.15'], { input: e.voz });
    e.dur = Math.max(e.dur, duracion(wav) + 0.5);
    pistas.push(wav);
  } else if (e.voz) {
    // sin voz: duración estimada a 2,6 palabras por segundo para que dé tiempo a leer
    e.dur = Math.max(e.dur, e.voz.split(/\s+/).length / 2.6 + 0.6);
  }
});

// 2. Fotogramas
const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
await pagina.goto('file://' + path.join(RAIZ, 'videos/plantilla.html'));
await pagina.addScriptTag({ path: path.join(RAIZ, 'videos/escenas', id + '.js') });
await pagina.evaluate(() => document.fonts.ready);
const total = await pagina.evaluate(g => window.cargar(g), guion);
const n = Math.round(total * FPS);
for (let i = 0; i < n; i++) {
  await pagina.evaluate(t => window.render(t), i / FPS);
  await pagina.screenshot({ path: path.join(tmp, 'f', String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 90 });
}
await navegador.close();

// 3. Audio: cada frase rellenada con silencio hasta la duración de su escena
const salida = path.join(RAIZ, 'videos/salida', id + '.mp4');
const args = ['-v', 'error', '-y', '-framerate', String(FPS), '-i', path.join(tmp, 'f/%05d.jpg')];
if (hayVoz) {
  const partes = guion.escenas.map((e, i) => {
    const p = path.join(tmp, `pad-${i}.wav`);
    if (e.voz) sh('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, `voz-${i}.wav`), '-af', `adelay=250|250,apad,atrim=0:${e.dur}`, '-ar', '44100', '-ac', '1', p]);
    else sh('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `anullsrc=r=44100:cl=mono`, '-t', String(e.dur), p]);
    return `file '${p}'`;
  });
  writeFileSync(path.join(tmp, 'lista.txt'), partes.join('\n'));
  sh('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'lista.txt'), path.join(tmp, 'voz.wav')]);
  args.push('-i', path.join(tmp, 'voz.wav'), '-c:a', 'aac', '-b:a', '128k', '-shortest');
}
args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-crf', '20', '-movflags', '+faststart', salida);
sh('ffmpeg', args);
rmSync(tmp, { recursive: true, force: true });
console.log(`${salida} · ${total.toFixed(1)} s · ${hayVoz ? 'con voz' : 'sin voz'}`);
