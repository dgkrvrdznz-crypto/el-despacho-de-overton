// BUG-032: descarga las cinco fotos del hero desde Wikimedia Commons a /img/hero
// y guarda autor, licencia y enlace de cada una en img/hero/creditos.json.
// Se ejecutó con una tarea de GitHub Actions de un solo uso (ya borrada), porque el entorno
// de trabajo no llega a Commons. Las .jpg resultantes se pasaron a WebP (1600 y 960 px).
// Primera pasada (08-12): ninguno de los cinco nombres existía en Commons (las URL daban 404).
// Tercera pasada: archivos sustitutos elegidos entre las candidatas con licencia libre. Esta pasada
// sigue redirecciones, comprueba si las URL que usa la web responden y, para las que
// no existan, guarda candidatas (sin descargarlas) para elegir una con licencia libre.
import { mkdir, writeFile } from 'node:fs/promises';

const FILES = {
  parlamento: { file: 'European Parliament Strasbourg Hemicycle - Diliff.jpg', q: 'European Parliament Strasbourg hemicycle', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/2019_European_Parliament_Strasbourg_Hemicycle_%28cropped%29.jpg/1280px-2019_European_Parliament_Strasbourg_Hemicycle_%28cropped%29.jpg' },
  comision: { file: 'Berlaymont building Brussels.jpg', q: 'Berlaymont building Brussels', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Berlaymont_from_Schuman_Roundabout_%28DSCF7103%29.jpg/1280px-Berlaymont_from_Schuman_Roundabout_%28DSCF7103%29.jpg' },
  tribunal: { file: 'European Court of Justice (ECJ) in Luxembourg with flags 0017 (1674479483).jpg', q: 'Court of Justice of the European Union Luxembourg Kirchberg', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Court_of_Justice_of_the_European_Union_%28CJEU%29%2C_Luxembourg_%28cropped%29.jpg/1280px-Court_of_Justice_of_the_European_Union_%28CJEU%29%2C_Luxembourg_%28cropped%29.jpg' },
  consejo: { file: 'Justus Lipsius building 2007-05-08.jpg', q: 'Justus Lipsius building Brussels', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/European_Council_building%2C_Justus_Lipsius.jpg/1280px-European_Council_building%2C_Justus_Lipsius.jpg' },
  banderas: { file: '14 EU Member Flags in front of European Parliament in Brussels.jpg', q: 'flags of the European Union member states', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Flags_of_the_European_Union_and_of_the_Member_States_of_the_EU.jpg/1280px-Flags_of_the_European_Union_and_of_the_Member_States_of_the_EU.jpg' },
};
const UA = 'ElDespachoDeOverton/1.0 (https://eldespachodeoverton.es)';
const strip = (h) => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const API = 'https://commons.wikimedia.org/w/api.php?format=json&action=query&redirects=1&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1600';
const meta = (ii) => {
  const m = ii.extmetadata || {};
  return {
    page: ii.descriptionurl, width: ii.width, height: ii.height,
    author: strip(m.Artist?.value), credit: strip(m.Credit?.value),
    license: strip(m.LicenseShortName?.value), licenseUrl: strip(m.LicenseUrl?.value),
    attributionRequired: strip(m.AttributionRequired?.value), attribution: strip(m.Attribution?.value),
    thumb: ii.thumburl || ii.url,
  };
};
const get = async (u) => (await fetch(u, { headers: { 'User-Agent': UA } })).json();

await mkdir('img/hero', { recursive: true });
const out = {};
for (const [key, f] of Object.entries(FILES)) {
  const o = { file: f.file };
  if (f.url) { try { o.liveUrlStatus = (await fetch(f.url, { method: 'HEAD', headers: { 'User-Agent': UA } })).status; } catch (e) { o.liveUrlStatus = String(e); } }
  const j = await get(API + '&titles=' + encodeURIComponent('File:' + f.file));
  const page = Object.values(j.query.pages)[0];
  if (page.imageinfo) {
    Object.assign(o, meta(page.imageinfo[0]));
    const img = await fetch(o.thumb, { headers: { 'User-Agent': UA } });
    if (img.ok) { await writeFile(`img/hero/${key}.jpg`, Buffer.from(await img.arrayBuffer())); o.saved = `img/hero/${key}.jpg`; }
  } else {
    o.error = 'no existe en Commons';
    const s = await get('https://commons.wikimedia.org/w/api.php?format=json&action=query&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch='
      + encodeURIComponent(f.q + ' filetype:bitmap') + '&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1600');
    o.candidates = Object.values(s.query?.pages || {}).sort((a, b) => a.index - b.index)
      .map(p => ({ title: p.title, ...meta(p.imageinfo[0]) }))
      .filter(c => c.width >= 1600 && c.width > c.height);
  }
  out[key] = o;
  console.log(key, o.error || o.license, o.liveUrlStatus ?? '');
}
await writeFile('img/hero/creditos.json', JSON.stringify(out, null, 2) + '\n');
