// BUG-032: descarga las cinco fotos del hero desde Wikimedia Commons a /img/hero
// y guarda autor, licencia y enlace de cada una en img/hero/creditos.json.
// Se ejecuta una sola vez en GitHub Actions (el entorno de trabajo no llega a Commons).
import { mkdir, writeFile } from 'node:fs/promises';

const FILES = {
  parlamento: '2019_European_Parliament_Strasbourg_Hemicycle_(cropped).jpg',
  comision: 'Berlaymont_from_Schuman_Roundabout_(DSCF7103).jpg',
  tribunal: 'Court_of_Justice_of_the_European_Union_(CJEU),_Luxembourg_(cropped).jpg',
  consejo: 'European_Council_building,_Justus_Lipsius.jpg',
  banderas: 'Flags_of_the_European_Union_and_of_the_Member_States_of_the_EU.jpg',
};
const UA = 'ElDespachoDeOverton/1.0 (https://eldespachodeoverton.es)';
const strip = (h) => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

await mkdir('img/hero', { recursive: true });
const out = {};
for (const [key, file] of Object.entries(FILES)) {
  const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo'
    + '&iiprop=url|extmetadata&iiurlwidth=1600&titles=' + encodeURIComponent('File:' + file);
  const r = await fetch(api, { headers: { 'User-Agent': UA } });
  const j = await r.json();
  const page = Object.values(j.query.pages)[0];
  if (!page.imageinfo) { out[key] = { file, error: 'no existe en Commons' }; console.log(key, 'NO EXISTE'); continue; }
  const ii = page.imageinfo[0], m = ii.extmetadata || {};
  const img = await fetch(ii.thumburl || ii.url, { headers: { 'User-Agent': UA } });
  if (!img.ok) throw new Error(key + ' ' + img.status);
  await writeFile(`img/hero/${key}.jpg`, Buffer.from(await img.arrayBuffer()));
  out[key] = {
    file, page: ii.descriptionurl,
    author: strip(m.Artist?.value), credit: strip(m.Credit?.value),
    license: strip(m.LicenseShortName?.value), licenseUrl: strip(m.LicenseUrl?.value),
    attributionRequired: strip(m.AttributionRequired?.value), attribution: strip(m.Attribution?.value),
  };
  console.log(key, out[key].license, '·', out[key].author);
}
await writeFile('img/hero/creditos.json', JSON.stringify(out, null, 2) + '\n');
