// Sección Noticias: recoge titulares sobre la UE de fuentes oficiales y medios de referencia
// y los guarda en noticias.json. Solo se guarda el titular, el medio, la fecha y el enlace
// a la fuente original: nunca el texto de la noticia (art. 129 bis LPI: los hipervínculos y
// las palabras sueltas o extractos muy breves no están sujetos al derecho de los editores de prensa).
// Uso: node scripts/noticias.mjs   (lo lanza .github/workflows/noticias.yml cada 3 días)
// Si una fuente falla, se salta y se conservan sus titulares anteriores.
import fs from 'node:fs';
import path from 'node:path';

// Tema y país por palabras clave: el mismo archivo que usa la página
new Function(fs.readFileSync(path.join(process.cwd(), 'js', 'noticias-temas.js'), 'utf8'))();
const { tema, pais } = globalThis.NT_TEMAS;

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'noticias.json');
const DAYS = 30;          // antigüedad máxima de un titular
const MAX_PER_SOURCE = 20; // tope por fuente en la lista final: con un tope global, la que más publica expulsaba a las oficiales

// tipo: 'oficial' (institución de la UE) o 'medio' (prensa)
const SOURCES = [
  { id: 'tjue', name: 'Tribunal de Justicia de la UE', tipo: 'oficial',
    urls: ['https://curia.europa.eu/site/rss.jsp?lang=es&secondLang=en'] },
  { id: 'pe', name: 'Parlamento Europeo', tipo: 'oficial',
    urls: ['https://www.europarl.europa.eu/rss/doc/press-releases/es.xml',
           'https://www.europarl.europa.eu/rss/doc/press-releases/en.xml'] },
  { id: 'consejo', name: 'Consejo de la UE', tipo: 'oficial',
    urls: ['https://www.consilium.europa.eu/es/rss/pressreleases.ashx'] },
  { id: 'politico', name: 'Politico Europe', tipo: 'medio',
    urls: ['https://www.politico.eu/feed/'] },
  { id: 'euractiv', name: 'Euractiv', tipo: 'medio',
    urls: ['https://www.euractiv.com/feed/'] },
];

const UA = 'Mozilla/5.0 (compatible; DespachoOvertonNoticias/1.0; +https://eldespachodeoverton.es/noticias/)';

const decode = s => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;|&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();

const tag = (block, name) => {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? decode(m[1]) : '';
};

// Publirreportajes: Politico los marca en el enlace y Euractiv en el titular («[Partner Content]», a veces cortado)
const publicidad = (titulo, enlace) => /\/sponsored-content\/|\/partner-content\/|\bsponsored\b/i.test(enlace) || /\[?(partner|sponsored) cont|\[(advertorial|promoted)/i.test(titulo);
// Avisos de trámite o de agenda que se repiten con el mismo titular y no aportan nada al lector
const tramite = titulo => /adhesión de determinados (terceros )?países a las medidas restrictivas|alignment of certain (third )?countries concerning restrictive measures|^EP TODAY$/i.test(titulo);

// El título del RSS del Tribunal solo dice «Sentencia… en el asunto C-308/25». El titular de verdad de la nota de prensa
// («IVA: la terminación de litigios…») va en la descripción: se usa ese, con el número de asunto detrás.
function titularTjue(bloque, titulo) {
  const html = decode(bloque.match(/<description>([\s\S]*?)<\/description>/i)?.[1] || ''); // primera pasada: entidades → etiquetas
  const m = html.match(/<div class="wysiwyg">([\s\S]*?)<\/div>/i);
  const nota = m ? decode(m[1]) : '';
  if (nota.length < 20) return titulo;
  const asunto = `${titulo} ${html}`.match(/\b[CTF]-\d+\/\d{2}(?: P)?/);
  return cortar(nota, 200) + (asunto ? ` (${asunto[0]})` : '');
}
const cortar = (t, n) => t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '').replace(/[,;:]$/, '') + '…';

function parseFeed(xml, id) {
  const items = [];
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (const b of blocks) {
    // Quita prefijos de tipo «Press release - » o «Comunicado de prensa - »
    let title = tag(b, 'title').replace(/^(press release|comunicado de prensa|notas? de prensa)\s*[-–:]\s*/i, '')
      .replace(/^\d+\/\d{4}\s*:\s*\d{1,2} \S+ \d{4}\s*-\s*/, ''); // «188/2026 : 17 diciembre 2026 - » del Tribunal: la fecha ya se muestra aparte
    if (id === 'tjue') title = titularTjue(b, title);
    let link = tag(b, 'link');
    if (!/^https?:\/\//.test(link)) {
      const href = b.match(/<link[^>]*href="([^"]+)"/i);
      link = href ? href[1].replace(/&amp;/g, '&') : (tag(b, 'guid') || '');
    }
    const when = tag(b, 'pubDate') || tag(b, 'dc:date') || tag(b, 'published') || tag(b, 'updated') || tag(b, 'a10:updated');
    const d = when ? new Date(when) : null;
    if (!title || !/^https?:\/\//.test(link)) continue;
    // Auditoría 23-12: fuera el contenido patrocinado (Politico publica publirreportajes en su RSS)
    if (publicidad(title, link)) continue;
    items.push({ t: cortar(title, 220), url: link.replace(/^http:\/\/curia/, 'https://curia'), date: d && !isNaN(d) ? d.toISOString() : null });
  }
  return items;
}

async function fetchSource(src) {
  for (const url of src.urls) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept': 'application/rss+xml, application/xml, text/xml' }, signal: AbortSignal.timeout(20000) });
      if (!r.ok) { console.log(`  ${src.id}: ${url} → HTTP ${r.status}`); continue; }
      const items = parseFeed(await r.text(), src.id);
      if (items.length) { console.log(`  ${src.id}: ${items.length} titulares (${url})`); return items; }
      console.log(`  ${src.id}: ${url} sin titulares legibles`);
    } catch (e) {
      console.log(`  ${src.id}: ${url} → ${e.message}`);
    }
  }
  return null;
}

const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { items: [] };
const now = Date.now();
const fresh = [];
const ok = [];

for (const src of SOURCES) {
  const got = await fetchSource(src);
  if (!got) continue;
  ok.push(src.id);
  got.filter(i => !tramite(i.t)).slice(0, MAX_PER_SOURCE).forEach(i => fresh.push({ ...i, src: src.id, date: i.date || new Date(now).toISOString() }));
}

// Se mezclan con los anteriores (así una fuente caída no deja la sección vacía) y se quitan repetidos.
const seen = new Set();
const cuantos = {};
const items = [...fresh, ...(prev.items || [])]
  .filter(i => { const k = i.url.replace(/[?#].*$/, ''); if (seen.has(k)) return false; seen.add(k); return true; })
  .filter(i => !publicidad(i.t, i.url))
  .filter(i => now - new Date(i.date).getTime() < DAYS * 864e5 && new Date(i.date).getTime() <= now + 864e5)
  .sort((a, b) => b.date.localeCompare(a.date))
  .filter(i => (cuantos[i.src] = (cuantos[i.src] || 0) + 1) <= MAX_PER_SOURCE)
  .map(i => { const o = { t: i.t, url: i.url, date: i.date, src: i.src }; const te = i.src === 'tjue' ? 'sentencia' : tema(i.t), pa = pais(i.t); if (te) o.tema = te; if (pa) o.pais = pa; return o; });

const out = {
  updated: new Date(now).toISOString(),
  sources: SOURCES.map(({ id, name, tipo }) => ({ id, name, tipo })),
  items,
};
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
// Aviso visible en GitHub Actions si una fuente falla o se queda sin titulares: así no desaparece sin que nadie lo note
for (const s of SOURCES) {
  if (!ok.includes(s.id)) console.log(`::warning::Noticias: ${s.name} no ha respondido; se conservan ${cuantos[s.id] || 0} titulares anteriores`);
  else if (!cuantos[s.id]) console.log(`::warning::Noticias: ${s.name} responde, pero no queda ningún titular suyo en la lista`);
}
console.log(`noticias.json: ${items.length} titulares · fuentes que han respondido: ${ok.join(', ') || 'ninguna'}`);
if (!ok.length && !items.length) process.exitCode = 1;
