// Plan de crecimiento (16-12): avisa a Bing, Yandex, Seznam y Naver (protocolo IndexNow, gratuito)
// de las direcciones del sitemap, para que vean antes los análisis nuevos o cambiados.
// La clave es pública por diseño: el archivo <clave>.txt de la raíz demuestra que la web es nuestra.
// Uso: node scripts/indexnow.mjs   (lo lanza el workflow «Páginas de análisis» cuando hay cambios)
import fs from 'node:fs';

const SITE = 'https://eldespachodeoverton.es';
const keyFile = fs.readdirSync('.').find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) { console.log('Sin archivo de clave IndexNow; no se avisa.'); process.exit(0); }
const key = keyFile.slice(0, -4);
const urls = [...fs.readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${keyFile}`, urlList: urls }),
});
// 200 y 202 son éxito; cualquier otra cosa se registra pero no rompe la publicación.
console.log(`IndexNow: ${urls.length} direcciones → ${res.status}`);
