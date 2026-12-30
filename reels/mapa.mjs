// Reels con mapa. Fotogramas: node mapa.mjs <id> 0.2,3,7   ·   vídeo listo para Instagram: node mapa.mjs <id> v   (guía: MAPA.md)
import { bundle } from '@remotion/bundler'; import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import fs from 'fs'; import path from 'path'; import { execFileSync, spawnSync } from 'child_process';
const R = path.dirname(new URL(import.meta.url).pathname), [id, que] = process.argv.slice(2);
const PF = process.env.MAPA_FUENTE || '/mnt/project-files/videos/nueva-etapa', pub = `/tmp/mapa-pub/${id}`, sal = process.env.SALIDA || `/tmp/mapa-sal/${id}`;
if (!id || !que) { console.error('Uso: node mapa.mjs <id> <segundos separados por comas | v>'); process.exit(1); }
fs.mkdirSync(`${pub}/v`, { recursive: true }); fs.mkdirSync(sal, { recursive: true });
// carpeta pública: mapa y banderas, letras y sonidos de project-files; voz y música del caso
for (const [de, a] of [['fuente-mapa', 'mapa'], ['fuente-mapa-es', 'mapa-es'], ['publico/fuentes', 'fuentes'], ['publico/sonidos', 'sonidos']]) { const d = `${PF}/${de}/`, h = `${pub}/${a}`; fs.mkdirSync(h, { recursive: true }); for (const x of fs.readdirSync(d)) if (/\.(webp|jpg|woff2|wav)$/.test(x)) { const o = d + x, y = `${h}/${x}`, q = fs.statSync(o); if (!fs.existsSync(y) || fs.statSync(y).size !== q.size || fs.statSync(y).mtimeMs < q.mtimeMs) fs.copyFileSync(o, y); } }
// fotos reales del caso (siempre con licencia comprobada): project-files videos/nueva-etapa/fotos/<id>/
if (fs.existsSync(`${PF}/fotos/${id}/`)) { fs.mkdirSync(`${pub}/fotos`, { recursive: true }); for (const x of fs.readdirSync(`${PF}/fotos/${id}/`)) if (/\.(jpe?g|png|webp)$/.test(x)) fs.copyFileSync(`${PF}/fotos/${id}/${x}`, `${pub}/fotos/${x}`); }
for (const x of ['voz.wav', 'musica.wav']) { const o = `${R}/public/${id}/${x}`; if (!fs.existsSync(o)) { console.error(`Falta public/${id}/${x}: copia la voz del caso y pasa interpreta.py y banda.py`); process.exit(1); } fs.copyFileSync(o, `${pub}/v/${x}`); }
const nav = { browserExecutable: process.env.CHROME_PATH || '/opt/pw-browsers/chromium', chromeMode: 'chrome-for-testing' };
const serveUrl = await bundle({ entryPoint: `${R}/src/mapa/index.tsx`, publicDir: pub });
const composition = await selectComposition({ serveUrl, id, ...nav });
if (que === 'v') {
  const crudo = `${sal}/crudo.mp4`, fin = `${sal}/${id}.mp4`; let u = 0;
  const TR = process.env.TRAMO?.split('-').map(Number), viejo = `${sal}/crudo-antes.mp4`, trozo = `${sal}/tramo.mp4`; if (TR) fs.renameSync(crudo, viejo); // TRAMO=600-720: regenera solo esos fotogramas
  await renderMedia({ composition, serveUrl, ...(TR ? { frameRange: TR, muted: true } : {}), codec: 'h264', crf: TR ? 15 : 19, outputLocation: TR ? trozo : crudo, concurrency: +(process.env.CON || 1), imageFormat: 'jpeg', jpegQuality: 92, onProgress: ({ progress }) => { if (progress >= u + 0.1) { u = progress; console.log(`${Math.round(progress * 100)} %`); } }, ...nav });
  if (TR) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', viejo, '-i', trozo, '-filter_complex', `[0:v]trim=end_frame=${TR[0]},setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[0:v]trim=start_frame=${TR[1] + 1},setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0[v]`, '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-crf', '15', '-preset', 'veryfast', '-c:a', 'copy', crudo]);
  // volumen en dos pasadas: con una sola, la ganancia va cambiando mientras suena la primera frase
  const med = JSON.parse(spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', crudo, '-vn', '-af', 'loudnorm=I=-15:TP=-2.5:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.match(/\{[^{}]*\}\s*$/)[0]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', crudo, '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-af', `volume=${(-15 - med.input_i).toFixed(2)}dB,alimiter=limit=0.75:attack=4:release=60:level=false`, '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', fin]);
  // control: con varias pestañas a la vez el navegador puede repetir trozos de la imagen (30-12-2026). Si hay fotogramas rotos, no vale.
  console.log(execFileSync('python3', [`${R}/pipeline/rotos.py`, fin], { encoding: 'utf8' }).trim()); console.log(fin);
} else { const T = que.split(',').map(Number); let i = 0; await Promise.all([0, 1, 2].map(async () => { for (; i < T.length;) { const k = i++; await renderStill({ composition, serveUrl, frame: Math.round(T[k] * FPS()), output: `${sal}/p-${String(k).padStart(2, '0')}.jpg`, imageFormat: 'jpeg', scale: 0.5, ...nav }); } })); console.log(sal); }
function FPS() { return composition.fps; }
