// BUG-008 (B): genera una página estática por análisis publicado en /analisis/<id>-<slug>/
// para que Google la indexe y para que WhatsApp, X y LinkedIn muestren título, resumen e imagen.
// Lee la base de datos con la misma clave pública que usa la web (solo análisis publicados).
// Uso: node scripts/build-analisis.mjs            (desde la raíz del repositorio)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE = 'https://eldespachodeoverton.es';
const idx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const URL_ = process.env.SUPABASE_URL || idx.match(/SUPA_URL\s*=\s*'([^']+)'/)[1];
const KEY = process.env.SUPABASE_ANON_KEY || idx.match(/SUPA_KEY\s*=\s*'([^']+)'/)[1];

// Debe coincidir con artSlug() de index.html
export function artSlug(t) {
  return String(t || '').split(':')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
}
const artDir = a => { const s = artSlug(a.title); return `${a.id}${s ? '-' + s : ''}`; };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fechaEs = iso => new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
const TYPE = { sentencia: 'Sentencia del TJUE', directiva: 'Legislación UE', medioambiente: 'Medio ambiente UE', opinion: 'Opinión', otro: 'Documento', ia: 'IA y Trabajo' };

// Identidad gráfica (fase 2): símbolo de sección en la apertura, ventana de Overton y cronología.
const TIPO = { sentencia: ['sala-de-vistas', 'sentencias'], directiva: ['diario-oficial', 'directivas'], medioambiente: ['tratado', 'medioambiente'], opinion: ['ponderacion', 'opinion'], otro: ['biblioteca', 'otros'], ia: ['ia-y-trabajo', 'ia'] };
const ico = (id, cls, label) => `<svg class="${cls}"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}><use href="/identidad/simbolos.svg#id-${id}"/></svg>`;
const GRADOS = ['Impensable', 'Radical', 'Aceptable', 'Sensata', 'Popular', 'Política'];
function indicador(n) {
  n = parseInt(n, 10); if (!(n >= 1 && n <= 6)) return '';
  const a = Math.max(1, Math.min(4, n - 1));
  return `<div class="ovt"><div class="lbl">Ventana de Overton</div><div class="id-ovt" style="--a:${a};--n:${n}"><div class="id-ovt-eje" aria-hidden="true"><span class="id-ovt-marco"></span><span class="id-ovt-punto"></span></div><ol class="id-ovt-grados">${GRADOS.map((g, i) => `<li${i + 1 === n ? ' aria-current="true"' : ''}>${g}</li>`).join('')}</ol></div></div>`;
}
const cronologia = c => Array.isArray(c) && c.length
  ? `<div class="crono"><div class="lbl">Cronología</div><ol class="id-crono">${c.map(it => `<li><span class="id-crono-f">${esc(it.fecha)}</span><span class="id-crono-t">${esc(it.texto)}</span></li>`).join('')}</ol></div>` : '';

// El cuerpo lo escribe el editor desde el panel (puede llevar enlaces <a>); se respeta igual que en la web.
// Mismas reglas que formatArtBody() de index.html: epígrafes, listas, listas numeradas, citas «> » y firma de cierre.
function body(text) {
  const out = []; let list = null, ol = null, quote = null;
  const flush = () => {
    if (list) { out.push('<ul>' + list.join('') + '</ul>'); list = null; }
    if (ol) { out.push('<ol class="det-ol">' + ol.join('') + '</ol>'); ol = null; }
    if (quote) { out.push('<blockquote class="det-cita"><p>' + quote.join(' ') + '</p></blockquote>'); quote = null; }
  };
  for (const raw of String(text || '').split('\n')) {
    const l = raw.trim();
    if (!l) { flush(); continue; }
    if (/^[-•]\s+/.test(l)) { if (ol || quote) flush(); (list ||= []).push('<li>' + l.replace(/^[-•]\s+/, '') + '</li>'); continue; }
    if (/^\d{1,2}[.)]\s+/.test(l)) { if (list || quote) flush(); (ol ||= []).push('<li>' + l.replace(/^\d{1,2}[.)]\s+/, '') + '</li>'); continue; }
    if (/^>\s?/.test(l)) { if (list || ol) flush(); (quote ||= []).push(l.replace(/^>\s?/, '')); continue; }
    flush();
    const letters = l.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '');
    if (letters.length >= 4 && letters === letters.toUpperCase() && l.length < 80) {
      out.push('<h2>' + l + '</h2>'); // epígrafe en mayúsculas, como lo escribe el editor
    } else out.push('<p>' + l + '</p>');
  }
  flush();
  for (let i = out.length - 1; i >= 0; i--) if (out[i].startsWith('<p>')) { out[i] = out[i].replace(/<\/p>$/, ico('firma-cierre', 'firma') + '</p>'); break; }
  return '<div class="det">' + out.join('\n') + '</div>';
}

const AUTHOR = 'Esteban Sánchez García'; // BUG-003: firma de los análisis (igual que SITE_AUTHOR en index.html)
const IG = 'https://www.instagram.com/eldespachodeoverton/'; // plan de crecimiento 16-12: la web enlaza a Instagram
// Reel de cada análisis (id del análisis → enlace del Reel). Lo rellena el bucle de Reels al publicar.
const REELS = fs.existsSync(path.join(ROOT, 'ig', 'reels.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'ig', 'reels.json'), 'utf8')) : {};

// Mejora continua (25-12): «Sigue leyendo» con tres análisis más (primero los de la misma sección,
// luego los más recientes) para que quien llega desde Google o Instagram no se vaya tras uno solo.
let ARTS = [];
const reciente = (x, y) => String(y.created_at || '').localeCompare(String(x.created_at || '')) || y.id - x.id;
function relacionados(a) {
  const otros = ARTS.filter(o => o.id !== a.id);
  const lista = [...otros.filter(o => o.type === a.type).sort(reciente), ...otros.filter(o => o.type !== a.type).sort(reciente)].slice(0, 3);
  if (!lista.length) return '';
  return `<nav class="rel" aria-label="Sigue leyendo"><div class="lbl">Sigue leyendo</div><ul>${lista.map(o => `<li><a href="/analisis/${artDir(o)}/"><span class="rt">${esc(o.title)}</span><span class="rs">${esc(TYPE[o.type] || 'Análisis')}${REELS[o.id] ? ' · con vídeo' : ''}</span></a></li>`).join('')}</ul></nav>`;
}

function page(a) {
  const dir = artDir(a), url = `${SITE}/analisis/${dir}/`;
  // Imagen para compartir propia (scripts/og-analisis.mjs) o la general
  const og = fs.existsSync(path.join(ROOT, 'og', `${a.id}.png`)) ? `${SITE}/og/${a.id}.png` : `${SITE}/og-default.png`;
  const title = `${a.title} — El Despacho de Overton`;
  const desc = String(a.summary || a.exec || '').replace(/\s+/g, ' ').trim().slice(0, 300);
  const iso = (a.created_at || '').slice(0, 10);
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: desc, url,
    image: og, datePublished: iso || undefined, dateModified: a.updated_at ? a.updated_at.slice(0, 10) : undefined, inLanguage: 'es',
    author: { '@type': 'Person', name: AUTHOR, url: SITE + '/about/' },
    publisher: { '@type': 'Organization', name: 'El Despacho de Overton', url: SITE + '/', sameAs: [IG] },
    mainEntityOfPage: url };
  const impacts = Array.isArray(a.impacts) ? a.impacts : [];
  const main = a.type === 'opinion'
    ? body(a.opinion_content)
    : `${a.exec ? `<div class="exec"><div class="lbl">En pocas palabras</div><p>${esc(a.exec)}</p></div>` : ''}
${impacts.length ? `<div class="imp"><div class="lbl">Cómo te afecta</div><ul>${impacts.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>` : ''}
${body(a.detail)}
${cronologia(a.cronologia)}`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"/>
<link rel="canonical" href="${url}"/>
<meta property="og:type" content="article"/>
<meta property="og:title" content="${esc(title)}"/>
<meta property="og:description" content="${esc(desc)}"/>
<meta property="og:url" content="${url}"/>
<meta property="og:image" content="${og}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:locale" content="es_ES"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:image" content="${og}"/>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"/>
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin/>
<style>
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-ext-400-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+1E00-1EFF}
@font-face{font-family:"Instrument Serif";font-style:italic;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-italic.woff2) format("woff2")}
@font-face{font-family:"Geist";font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/geist-latin-wght-normal.woff2) format("woff2")}
@font-face{font-family:"Geist Mono";font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/geist-mono-latin-wght-normal.woff2) format("woff2")}
:root{--id-tinta:#0B1838;--id-gris:#8A8E98;--id-azul:#3D5BC9;--bg:#ECE7DC;--ink:#0D1424;--muted:#5E6470;--blue:#14286B;--night:#0B1838;--gold:#C9A227;--line:rgba(13,20,36,.16);--serif:"Instrument Serif",Georgia,serif;--sans:"Geist",system-ui,sans-serif;--mono:"Geist Mono",ui-monospace,monospace}
@media (prefers-color-scheme:dark){:root{--id-tinta:#EAE7DC;--id-gris:#5D6A88;--id-azul:#8EA2EC;--bg:#0B1838;--ink:#ECE7DC;--muted:#9AA3B8;--blue:#9DB2F0;--line:rgba(236,231,220,.18)}}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--sans);background:var(--bg);color:var(--ink);line-height:1.7;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px}
header{border-bottom:1px solid var(--line);padding:14px clamp(18px,4vw,48px);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.logo{color:var(--ink);text-decoration:none;display:flex;align-items:center;gap:10px;font:400 1.4rem/1 var(--serif);letter-spacing:-.02em}.logo svg{width:30px;height:30px;flex:0 0 auto}.logo em{font-style:italic}
header nav a{color:var(--ink);text-decoration:none;font:500 .75rem/1 var(--mono);text-transform:uppercase;letter-spacing:.08em;margin-left:18px}
header nav a:hover{text-decoration:underline;text-decoration-color:var(--gold)}
main{max-width:760px;margin:0 auto;padding:clamp(40px,8vh,80px) 18px 80px}
.crumb,.meta,.lbl,.ref,.by{font:500 .75rem/1.5 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}
.crumb{margin-bottom:22px}.crumb a{text-decoration:none}
.meta{color:var(--gold);margin-bottom:12px}
h1{font:400 clamp(2.2rem,6vw,3.8rem)/1 var(--serif);letter-spacing:-.025em;color:var(--ink);margin-bottom:18px}
.by{margin-bottom:6px}.ref{margin-bottom:28px;padding-bottom:20px;border-bottom:1px solid var(--line)}
.lbl{margin-bottom:10px}
.exec,.imp{border-left:2px solid var(--gold);padding:2px 0 2px 20px;margin-bottom:26px}
.exec p{font:400 1.3rem/1.45 var(--serif);color:var(--ink)}
h2{font:400 clamp(1.5rem,3vw,2rem)/1.15 var(--serif);letter-spacing:-.015em;color:var(--ink);margin:40px 0 12px}
p,li{font-size:1.02rem;margin-bottom:12px}ul{margin:0 0 14px 20px}li::marker{color:var(--gold)}
.ficha{display:grid;grid-template-columns:max-content 1fr;gap:6px 16px;font-size:.9rem;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 0;margin:-8px 0 26px}.ficha dt{font:500 .75rem/1.9 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}.ficha dd{overflow-wrap:anywhere}
.cta{margin-top:48px;padding:26px 0;border-top:1px solid var(--ink);font:400 1.25rem/1.4 var(--serif)}
footer{background:var(--night);color:rgba(236,231,220,.75);font:500 .75rem/1.6 var(--mono);text-transform:uppercase;letter-spacing:.06em;padding:28px clamp(18px,4vw,48px) 36px}
footer a{color:rgba(236,231,220,.9);text-decoration:none}
/* evolución: azul de la casa en acentos (blanco en oscuro), oro secundario, doble filete de prensa */
:root{--acc:#14286B;--acc2:#2A43A0}@media (prefers-color-scheme:dark){:root{--acc:#FFFFFF;--acc2:#ECE7DC}}
header{border-top:3px solid var(--acc)}.logo em{color:var(--acc2)}header nav a:hover{color:var(--acc)}
.crumb,.lbl{color:var(--acc)}h2{color:var(--acc)}h2::before{content:"§ ";content:"§ "/"";color:var(--gold)}
.ref{border-bottom:0;background:linear-gradient(var(--acc),var(--acc)) bottom 4px left/100% 2px no-repeat,linear-gradient(var(--acc),var(--acc)) bottom/100% 1px no-repeat}
.cta{border-top:2px solid var(--acc)}
/* identidad gráfica (fase 2): mismas piezas que la web */
:root{--id-papel:#EAE7DC;--id-oro:#CAA328;--id-lacre:#A3352E;--id-pizarra:#5B6B84;--id-verde:#2F5D50;--id-terracota:#B5553A;--id-burdeos:#6E2233;--id-azul-inst:#15286C}
@media (prefers-color-scheme:dark){:root{--id-papel:#0B1838;--id-lacre:#D2675C;--id-pizarra:#9AA8C2;--id-verde:#6FAE96;--id-terracota:#D98666;--id-burdeos:#B8697A;--id-azul-inst:#EAE7DC}}
main{--sec:var(--id-azul)}main[data-sec=directivas]{--sec:var(--id-pizarra)}main[data-sec=medioambiente]{--sec:var(--id-verde)}main[data-sec=opinion]{--sec:var(--id-terracota)}main[data-sec=otros]{--sec:var(--id-burdeos)}main[data-sec=ia]{--sec:var(--id-silicio)}
.simb{line-height:0;margin-bottom:22px}.id-simbolo{width:56px;height:56px}@media (min-width:700px){.id-simbolo{width:64px;height:64px}}
.meta{display:flex;align-items:center;gap:10px}.meta::before{content:"";width:22px;height:3px;background:var(--sec)}
.crumb,.meta,.lbl,.ref,.by,.ficha dt,header nav a,footer{font-size:.75rem!important}
.ficha dd{display:flex;align-items:center;gap:8px}.fp{width:16px;height:16px;flex:0 0 auto}
.det{counter-reset:par}.det>p{counter-increment:par;position:relative}
.det>p:first-of-type::first-letter{float:left;font:400 4.4em/.82 var(--serif);margin:.06em .1em 0 0;color:var(--acc)}
@media (min-width:980px){.det>p::before{content:counter(par);position:absolute;left:-52px;top:.42em;width:34px;text-align:right;font:500 .75rem/1 var(--mono);color:var(--muted)}}
.det-ol{list-style:none;margin:0 0 16px;padding:0;counter-reset:ol}.det-ol li{counter-increment:ol;position:relative;padding-left:2.4em}.det-ol li::before{content:counter(ol);position:absolute;left:0;top:-.08em;font:400 1.6em/1 var(--serif);color:var(--acc)}
.det-cita{position:relative;margin:30px 0;padding:18px 22px}.det-cita::before,.det-cita::after{content:"";position:absolute;width:18px;height:18px;border:0 solid var(--acc)}.det-cita::before{left:0;top:0;border-left-width:2px;border-top-width:2px}.det-cita::after{right:0;bottom:0;border-right-width:2px;border-bottom-width:2px}.det-cita p{font:400 1.4rem/1.4 var(--serif);margin:0}
.firma{width:.95em;height:.95em;display:inline-block;vertical-align:-.12em;margin-left:.35em}
header nav{display:flex;gap:18px;flex-wrap:wrap}header nav a{margin-left:0!important}
.ovt,.crono{margin:0 0 30px}.crono{margin-top:36px}.meta{color:var(--acc)!important}
.id-ovt{--w:calc(100% / 6);padding:6px 0 2px}.id-ovt-eje{position:relative;height:30px}.id-ovt-eje::before{content:"";position:absolute;left:calc(var(--w) / 2);right:calc(var(--w) / 2);top:50%;height:1px;background:var(--id-gris)}
.id-ovt-marco{position:absolute;top:2px;bottom:2px;left:calc(var(--w) * (var(--a) - 1) + 4px);width:calc(var(--w) * 3 - 8px);border:3px solid var(--id-azul)}
.id-ovt-punto{position:absolute;top:50%;left:calc(var(--w) * (var(--n) - .5));width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--id-oro)}
.id-ovt-grados{display:grid;grid-template-columns:repeat(6,1fr);list-style:none;margin:8px 0 0;padding:0}.id-ovt-grados li{text-align:center;font:500 .75rem/1.3 var(--mono);text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin:0}.id-ovt-grados li[aria-current]{color:var(--ink)}
@media (max-width:520px){.id-ovt-grados li{font-size:0}.id-ovt-grados li[aria-current]{font-size:.8125rem;grid-column:1/-1;grid-row:1;text-align:left}}
.id-crono{list-style:none;margin:0;padding:0 0 0 22px;border-left:1px solid var(--id-gris)}.id-crono li{position:relative;padding:0 0 16px;margin:0}.id-crono li::before{content:"";position:absolute;left:-27px;top:.45em;width:9px;height:9px;background:var(--id-tinta)}.id-crono li:last-child::before{background:var(--id-azul)}.id-crono-f{display:block;font:500 .75rem/1.4 var(--mono);letter-spacing:.06em;color:var(--muted)}.id-crono-t{display:block}
.id-sep{height:30px;margin:48px 0 0;background:linear-gradient(var(--line),var(--line)) left center/calc(50% - 30px) 1px no-repeat,linear-gradient(var(--line),var(--line)) right center/calc(50% - 30px) 1px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cg fill='%238A8E98'%3E%3Crect x='1.5' y='10' width='2.5' height='12'/%3E%3Crect x='9.5' y='10' width='3' height='12'/%3E%3Crect x='14.5' y='10' width='3' height='12'/%3E%3Crect x='19.5' y='10' width='3' height='12'/%3E%3Crect x='28' y='10' width='2.5' height='12'/%3E%3C/g%3E%3Crect x='6.5' y='7' width='19' height='18' fill='none' stroke='%238A8E98' stroke-width='2'/%3E%3C/svg%3E") center/26px 26px no-repeat}
.cta{margin-top:8px}
.ig{margin-top:14px;font:500 .8125rem/1.5 var(--mono);letter-spacing:.04em;color:var(--muted)}
.rel{margin:44px 0 0}.rel ul{list-style:none;margin:0;padding:0}.rel li{margin:0;border-top:1px solid var(--line)}.rel li:last-child{border-bottom:1px solid var(--line)}.rel a{display:block;padding:14px 0;text-decoration:none}.rel .rt{display:block;font:400 1.25rem/1.25 var(--serif);color:var(--ink)}.rel .rs{display:block;margin-top:4px;font:500 .75rem/1.4 var(--mono);text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}.rel a:hover .rt,.rel a:focus-visible .rt{text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px}
</style>
</head>
<body>
<header><a class="logo" href="/"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect x="1.5" y="10" width="2.5" height="12" fill="var(--id-gris)"/><rect x="9.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="14.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="19.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="28" y="10" width="2.5" height="12" fill="var(--id-gris)"/><rect x="6.5" y="7" width="19" height="18" fill="none" stroke="var(--id-azul)" stroke-width="2"/></svg><span>El Despacho <em>de Overton</em></span></a>
<nav><a href="/analisis/">Análisis</a><a href="/glosario/">Glosario</a><a href="/pregunta/">Debates</a></nav></header>
<main data-sec="${(TIPO[a.type] || TIPO.otro)[1]}">
<div class="simb">${ico((TIPO[a.type] || TIPO.otro)[0], 'id-simbolo')}</div>
<div class="crumb"><a href="/">Inicio</a> › <a href="/analisis/">Análisis</a></div>
<div class="meta">${esc(TYPE[a.type] || 'Análisis')}${a.cat ? ' · ' + esc(a.cat) : ''}</div>
<h1>${esc(a.title)}</h1>
<p class="by">Por <a href="/about/">${esc(AUTHOR)}</a></p>
<p class="ref">${esc(a.ref || '')}${a.date ? ' · Publicado el ' + esc(a.date) : ''}${a.updated_at ? ' · Actualizado el ' + esc(fechaEs(a.updated_at)) : ''}</p>
${(a.ecli || /^https:\/\//.test(a.source_url || '')) ? `<dl class="ficha">${a.ecli ? `<dt>ECLI</dt><dd>${esc(a.ecli)}</dd>` : ''}${/^https:\/\//.test(a.source_url || '') ? `<dt>Texto oficial</dt><dd>${ico('fuente-primaria', 'fp', 'Fuente primaria')}<a href="${esc(a.source_url)}" rel="noopener">${esc(new URL(a.source_url).hostname.replace(/^www\./, ''))} ↗</a></dd>` : ''}</dl>` : ''}
${indicador(a.overton)}
${main}
${relacionados(a)}
<div class="id-sep" aria-hidden="true"></div>
<div class="cta">¿Quieres comentar este análisis o votar en el debate? <a href="/?_art=${a.id}">Ábrelo en la web</a> o <a href="/analisis/">mira todos los análisis</a>.</div>
<p class="ig">¿Estudias Derecho o Relaciones Internacionales? <a href="/colabora/">Escribe con nosotros</a>.</p>
<p class="ig">${REELS[a.id] ? `<a href="${esc(REELS[a.id])}" rel="noopener">Míralo en 45 segundos en Instagram ↗</a>` : `Cada análisis, también en vídeo: <a href="${IG}" rel="noopener">síguenos en Instagram ↗</a>`}</p>
</main>
<footer>El Despacho de Overton · <a href="${IG}" rel="noopener">Instagram</a> · <a href="/aviso-legal.html">Aviso legal</a> · <a href="/politica-privacidad.html">Privacidad</a><br>Medio colaborador de Iluminados TV</footer>
<script src="/js/vistas.js" defer></script>
</body>
</html>
`;
}

let rows;
if (process.env.ARTICLES_JSON) rows = JSON.parse(fs.readFileSync(process.env.ARTICLES_JSON, 'utf8')); // pruebas sin red
else {
const res = await fetch(`${URL_}/rest/v1/articles?select=*&status=eq.published&order=id`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
if (!res.ok) { console.error('No se pudieron leer los análisis:', res.status, await res.text()); process.exit(1); }
rows = await res.json();
}
const now = Date.now();
const arts = rows.filter(a => (a.status || 'published') === 'published').filter(a => !a.publish_at || new Date(a.publish_at).getTime() <= now);
ARTS = arts;

const base = path.join(ROOT, 'analisis');
fs.mkdirSync(base, { recursive: true });
const keep = new Set(arts.map(artDir));
for (const d of fs.readdirSync(base)) if (!keep.has(d) && fs.statSync(path.join(base, d)).isDirectory()) fs.rmSync(path.join(base, d), { recursive: true });
for (const a of arts) {
  const d = path.join(base, artDir(a)); fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'index.html'), page(a));
}

// BUG-041: el sitemap se rehace entero en cada ejecución, con fechas reales.
// Las secciones solo entran si tienen análisis publicados; las fechas salen de los propios análisis.
// Las páginas sin fecha fiable (glosario, comunidad…) van sin <lastmod>, que es opcional.
const day = a => (a.updated_at || a.created_at || '').slice(0, 10);
const maxDay = list => list.map(day).filter(Boolean).sort().pop();
const SECTIONS = { sentencias: 'sentencia', directivas: 'directiva', medioambiente: 'medioambiente', opinion: 'opinion', otros: 'otro' };
const LEGAL = [['aviso-legal.html', 'legal-notice.html'], ['politica-privacidad.html', 'privacy-policy.html'],
  ['politica-cookies.html', 'cookie-policy.html'], ['terminos-condiciones.html', 'terms-of-use.html']];
const url = (loc, lastmod, extra = '') =>
  `  <url>\n    <loc>${SITE}${loc}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}${extra}  </url>\n`;
let sm = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<!-- Generado por scripts/build-analisis.mjs. No editar a mano. -->\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
sm += url('/', maxDay(arts));
if (arts.length) sm += url('/analisis/', maxDay(arts));
for (const [v, type] of Object.entries(SECTIONS)) {
  const list = arts.filter(a => a.type === type);
  if (list.length) sm += url(`/${v}/`, maxDay(list));
}
for (const v of ['ia', 'entrevistas', 'noticias', 'foro', 'pregunta', 'glosario', 'comunidad', 'about']) sm += url(`/${v}/`);
{ // Convocatoria de colaboradores (17-12): página estática en español e inglés.
  const alt = `    <xhtml:link rel="alternate" hreflang="es" href="${SITE}/colabora/"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/colabora/en/"/>\n`;
  sm += url('/colabora/', '', alt) + url('/colabora/en/', '', alt);
}
for (const a of arts) sm += url(`/analisis/${artDir(a)}/`, day(a));
for (const [es, en] of LEGAL) {
  const alt = `    <xhtml:link rel="alternate" hreflang="es" href="${SITE}/${es}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/${en}"/>\n`;
  sm += url(`/${es}`, '', alt) + url(`/${en}`, '', alt);
}
sm += '</urlset>\n';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
console.log(`Páginas de análisis: ${arts.length} (${[...keep].join(', ')})`);

// Plan de crecimiento (16-12): /ig/ es la página del enlace del perfil de Instagram.
// Se rehace en cada ejecución con los últimos análisis, así que siempre apunta a lo más nuevo.
const recientes = [...arts].sort((x, y) => String(y.created_at || '').localeCompare(String(x.created_at || '')) || y.id - x.id).slice(0, 6);
const btn = (href, txt, sub = '', cls = '') =>
  `<a class="b${cls ? ' ' + cls : ''}" href="${esc(href)}"${/^https:/.test(href) ? ' rel="noopener"' : ''}><span class="t">${esc(txt)}</span>${sub ? `<span class="s">${esc(sub)}</span>` : ''}</a>`;
const ig = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>El Despacho de Overton · Enlaces</title>
<meta name="description" content="Los análisis más recientes, el foro, las noticias y la newsletter de El Despacho de Overton."/>
<meta name="robots" content="noindex, follow"/>
<link rel="canonical" href="${SITE}/ig/"/>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
<style>
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Instrument Serif";font-style:italic;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-italic.woff2) format("woff2")}
@font-face{font-family:"Geist";font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/geist-latin-wght-normal.woff2) format("woff2")}
@font-face{font-family:"Geist Mono";font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/geist-mono-latin-wght-normal.woff2) format("woff2")}
:root{--bg:#ECE7DC;--ink:#0D1424;--muted:#5E6470;--acc:#14286B;--azul:#3D5BC9;--gris:#8A8E98;--gold:#C9A227;--line:rgba(13,20,36,.16);--card:#F5F2EA}
@media (prefers-color-scheme:dark){:root{--bg:#0B1838;--ink:#ECE7DC;--muted:#9AA3B8;--acc:#FFFFFF;--azul:#8EA2EC;--gris:#5D6A88;--line:rgba(236,231,220,.18);--card:#12224A}}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Geist",system-ui,sans-serif;background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased;border-top:3px solid var(--acc)}
main{max-width:520px;margin:0 auto;padding:40px 18px 56px}
.logo{display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--ink);font:400 1.7rem/1 "Instrument Serif",Georgia,serif;letter-spacing:-.02em}.logo em{font-style:italic;color:var(--acc)}.logo svg{width:40px;height:40px}
.lema{margin:14px 0 30px;font-size:1.0625rem;line-height:1.5;color:var(--muted)}
h2{font:500 .75rem/1.4 "Geist Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;color:var(--acc);margin:28px 0 10px}
.b{display:block;text-decoration:none;color:var(--ink);background:var(--card);border:1px solid var(--line);border-left:3px solid var(--azul);padding:15px 16px;margin-bottom:10px;min-height:48px}
.b:hover,.b:focus-visible{border-color:var(--acc)}.b .t{display:block;font-size:1.0625rem;line-height:1.35}.b .s{display:block;margin-top:4px;font:500 .8125rem/1.4 "Geist Mono",ui-monospace,monospace;color:var(--muted)}
.b.prim{background:var(--acc);border-color:var(--acc);color:var(--bg)}.b.prim .s{color:var(--bg);opacity:.8}
.b.vid{border-left-color:var(--gold)}
footer{margin-top:36px;font:500 .75rem/1.6 "Geist Mono",ui-monospace,monospace;color:var(--muted)}footer a{color:inherit}
</style>
</head>
<body>
<main>
<a class="logo" href="/"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1.5" y="10" width="2.5" height="12" fill="var(--gris)"/><rect x="9.5" y="10" width="3" height="12" fill="var(--ink)"/><rect x="14.5" y="10" width="3" height="12" fill="var(--ink)"/><rect x="19.5" y="10" width="3" height="12" fill="var(--ink)"/><rect x="28" y="10" width="2.5" height="12" fill="var(--gris)"/><rect x="6.5" y="7" width="19" height="18" fill="none" stroke="var(--azul)" stroke-width="2"/></svg><span>El Despacho <em>de Overton</em></span></a>
<p class="lema">Sentencias y leyes de la UE explicadas con sus fuentes y sin tecnicismos.</p>
${recientes.length ? btn(`/analisis/${artDir(recientes[0])}/`, recientes[0].title, 'Último análisis · léelo completo', 'prim') : ''}
${recientes[0] && REELS[recientes[0].id] ? btn(REELS[recientes[0].id], 'Ver el vídeo de este análisis', 'Instagram · 45 segundos', 'vid') : ''}
<h2>Más análisis</h2>
${recientes.slice(1).map(a => btn(`/analisis/${artDir(a)}/`, a.title, REELS[a.id] ? `${TYPE[a.type] || 'Análisis'} · tiene vídeo` : (TYPE[a.type] || 'Análisis'))).join('\n')}
${btn('/analisis/', 'Todos los análisis', 'Sentencias, directivas y reglamentos')}
<h2>Participa</h2>
${btn('/foro/', 'Foro', 'Debate cada caso con otros lectores')}
${btn('/pregunta/', 'Pregunta del día', 'Vota y mira qué opina el resto')}
${btn('/#newsletter', 'Newsletter', 'Un correo a la semana, sin spam')}
<h2>Al día</h2>
${btn('/noticias/', 'Noticias de la UE', 'Titulares de fuentes oficiales y medios especializados')}
${btn('/glosario/', 'Glosario', 'Los términos del derecho europeo, en claro')}
${btn('/colabora/', 'Escribe con nosotros', 'Convocatoria para estudiantes y jóvenes juristas')}
<footer>eldespachodeoverton.es · <a href="${IG}" rel="noopener">Instagram</a> · <a href="/aviso-legal.html">Aviso legal</a></footer>
</main>
<script src="/js/vistas.js" defer></script>
</body>
</html>
`;
fs.mkdirSync(path.join(ROOT, 'ig'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'ig', 'index.html'), ig);
console.log(`Página /ig/: ${recientes.length} análisis recientes`);

// Mejora continua (25-12): /analisis/ daba 404. Ahora es el índice de todos los análisis, por secciones:
// una página estática que Google puede rastrear (enlaza cada análisis) y a la que llevan el menú,
// la miga de pan y «Sigue leyendo» de cada análisis.
{
  const GRUPOS = [['sentencia', 'Sentencias del TJUE'], ['directiva', 'Legislación de la UE'], ['ia', 'IA y Trabajo'],
    ['medioambiente', 'Medio ambiente'], ['opinion', 'Opinión'], ['otro', 'Otros documentos']];
  const conocidos = new Set(GRUPOS.map(g => g[0]));
  const deTipo = t => arts.filter(a => (conocidos.has(a.type) ? a.type : 'otro') === t).sort(reciente);
  const resumen = a => { const t = String(a.exec || a.summary || '').replace(/\s+/g, ' ').trim(); return t.length > 190 ? t.slice(0, 187).replace(/\s+\S*$/, '') + '…' : t; };
  const item = a => `<li><a href="/analisis/${artDir(a)}/"><span class="it">${esc(a.title)}</span>${resumen(a) ? `<span class="ir">${esc(resumen(a))}</span>` : ''}<span class="im">${esc(a.ref || TYPE[a.type] || 'Análisis')}${REELS[a.id] ? ' · con vídeo' : ''}</span></a></li>`;
  const grupos = GRUPOS.map(([t, n]) => [t, n, deTipo(t)]).filter(g => g[2].length);
  const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Todos los análisis — El Despacho de Overton', url: `${SITE}/analisis/`, inLanguage: 'es',
    mainEntity: { '@type': 'ItemList', numberOfItems: arts.length, itemListElement: grupos.flatMap(g => g[2]).map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/analisis/${artDir(a)}/`, name: a.title })) } };
  const hub = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<!-- Generado por scripts/build-analisis.mjs. No editar a mano. -->
<title>Todos los análisis: sentencias y leyes de la UE explicadas — El Despacho de Overton</title>
<meta name="description" content="Los ${arts.length} análisis de El Despacho de Overton: sentencias del Tribunal de Justicia de la UE, reglamentos y directivas explicados con la fuente oficial y sin tecnicismos."/>
<link rel="canonical" href="${SITE}/analisis/"/>
<meta property="og:type" content="website"/>
<meta property="og:title" content="Todos los análisis — El Despacho de Overton"/>
<meta property="og:description" content="Sentencias y leyes de la UE explicadas con la fuente oficial y sin tecnicismos."/>
<meta property="og:url" content="${SITE}/analisis/"/>
<meta property="og:image" content="${SITE}/og-default.png"/>
<meta name="twitter:card" content="summary_large_image"/>
<link rel="icon" href="/favicon.svg" type="image/svg+xml"/>
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin/>
<style>
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-ext-400-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+1E00-1EFF}
@font-face{font-family:"Instrument Serif";font-style:italic;font-weight:400;font-display:swap;src:url(/fonts/instrument-serif-latin-400-italic.woff2) format("woff2")}
@font-face{font-family:"Geist";font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/geist-latin-wght-normal.woff2) format("woff2")}
@font-face{font-family:"Geist Mono";font-style:normal;font-weight:100 900;font-display:swap;src:url(/fonts/geist-mono-latin-wght-normal.woff2) format("woff2")}
:root{--id-tinta:#0B1838;--id-gris:#8A8E98;--id-azul:#3D5BC9;--bg:#ECE7DC;--ink:#0D1424;--muted:#5E6470;--night:#0B1838;--gold:#C9A227;--line:rgba(13,20,36,.16);--acc:#14286B;--acc2:#2A43A0;--serif:"Instrument Serif",Georgia,serif;--sans:"Geist",system-ui,sans-serif;--mono:"Geist Mono",ui-monospace,monospace}
@media (prefers-color-scheme:dark){:root{--id-tinta:#EAE7DC;--id-gris:#5D6A88;--id-azul:#8EA2EC;--bg:#0B1838;--ink:#ECE7DC;--muted:#9AA3B8;--line:rgba(236,231,220,.18);--acc:#FFFFFF;--acc2:#ECE7DC}}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--sans);background:var(--bg);color:var(--ink);line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit}
header{border-top:3px solid var(--acc);border-bottom:1px solid var(--line);padding:14px clamp(18px,4vw,48px);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.logo{color:var(--ink);text-decoration:none;display:flex;align-items:center;gap:10px;font:400 1.4rem/1 var(--serif);letter-spacing:-.02em}.logo svg{width:30px;height:30px;flex:0 0 auto}.logo em{font-style:italic;color:var(--acc2)}
header nav{display:flex;gap:18px;flex-wrap:wrap}header nav a{color:var(--ink);text-decoration:none;font:500 .75rem/1 var(--mono);text-transform:uppercase;letter-spacing:.08em}
header nav a[aria-current]{text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:4px}header nav a:hover{color:var(--acc)}
main{max-width:820px;margin:0 auto;padding:clamp(40px,8vh,80px) 18px 80px}
.crumb,.lbl,.cuenta{font:500 .75rem/1.5 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--acc)}
.crumb{margin-bottom:22px}.crumb a{text-decoration:none}
h1{font:400 clamp(2.4rem,6.5vw,4.2rem)/1 var(--serif);letter-spacing:-.025em;margin-bottom:16px}h1 em{font-style:italic;color:var(--acc2)}
.lema{font:400 1.3rem/1.45 var(--serif);color:var(--muted);max-width:34em;margin-bottom:12px}
.cuenta{color:var(--muted);padding-bottom:22px;border-bottom:2px solid var(--acc);margin-bottom:8px}
.indice{display:flex;flex-wrap:wrap;gap:8px 18px;margin:18px 0 6px}.indice a{font:500 .75rem/1.6 var(--mono);text-transform:uppercase;letter-spacing:.06em;text-decoration:none;color:var(--ink);border-bottom:1px solid var(--gold)}
section{margin-top:44px;scroll-margin-top:16px}
h2{font:400 clamp(1.6rem,3.4vw,2.2rem)/1.1 var(--serif);letter-spacing:-.015em;color:var(--acc);margin-bottom:6px}h2::before{content:"§ ";content:"§ "/"";color:var(--gold)}
h2 small{font:500 .75rem/1 var(--mono);letter-spacing:.08em;color:var(--muted);margin-left:10px;vertical-align:middle}
ul{list-style:none}li{border-top:1px solid var(--line)}li:last-child{border-bottom:1px solid var(--line)}
li a{display:block;padding:16px 0;text-decoration:none;min-height:48px}
.it{display:block;font:400 1.35rem/1.22 var(--serif);letter-spacing:-.01em}
.ir{display:block;margin-top:6px;font-size:.98rem;line-height:1.55;color:var(--muted)}
.im{display:block;margin-top:6px;font:500 .75rem/1.4 var(--mono);text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
li a:hover .it,li a:focus-visible .it{text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px}
.cta{margin-top:48px;padding:22px 0;border-top:2px solid var(--acc);font:400 1.2rem/1.45 var(--serif)}.cta a{text-decoration:underline;text-decoration-color:var(--gold);text-underline-offset:3px}
footer{background:var(--night);color:rgba(236,231,220,.75);font:500 .75rem/1.6 var(--mono);text-transform:uppercase;letter-spacing:.06em;padding:28px clamp(18px,4vw,48px) 36px}footer a{color:rgba(236,231,220,.9);text-decoration:none}
</style>
</head>
<body>
<header><a class="logo" href="/"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><rect x="1.5" y="10" width="2.5" height="12" fill="var(--id-gris)"/><rect x="9.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="14.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="19.5" y="10" width="3" height="12" fill="var(--id-tinta)"/><rect x="28" y="10" width="2.5" height="12" fill="var(--id-gris)"/><rect x="6.5" y="7" width="19" height="18" fill="none" stroke="var(--id-azul)" stroke-width="2"/></svg><span>El Despacho <em>de Overton</em></span></a>
<nav><a href="/analisis/" aria-current="page">Análisis</a><a href="/glosario/">Glosario</a><a href="/pregunta/">Debates</a></nav></header>
<main>
<div class="crumb"><a href="/">Inicio</a> › Análisis</div>
<h1>Todos los <em>análisis</em></h1>
<p class="lema">Sentencias y leyes de la Unión Europea explicadas con la fuente oficial en la mano y sin tecnicismos.</p>
<p class="cuenta">${arts.length} análisis${Object.keys(REELS).length ? ` · ${arts.filter(a => REELS[a.id]).length} con vídeo` : ''}</p>
${grupos.length > 1 ? `<nav class="indice" aria-label="Secciones">${grupos.map(([t, n]) => `<a href="#${t}">${esc(n)}</a>`).join('')}</nav>` : ''}
${grupos.map(([t, n, l]) => `<section id="${t}" aria-labelledby="h-${t}"><h2 id="h-${t}">${esc(n)}<small>${l.length}</small></h2><ul>${l.map(item).join('')}</ul></section>`).join('\n')}
<div class="cta">¿Prefieres verlos en vídeo? <a href="${IG}" rel="noopener">Síguenos en Instagram</a>. ¿Quieres debatirlos? <a href="/foro/">Entra en el foro</a>.</div>
</main>
<footer>El Despacho de Overton · <a href="${IG}" rel="noopener">Instagram</a> · <a href="/aviso-legal.html">Aviso legal</a> · <a href="/politica-privacidad.html">Privacidad</a><br>Medio colaborador de Iluminados TV</footer>
<script src="/js/vistas.js" defer></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(base, 'index.html'), hub);
  console.log(`Índice /analisis/: ${arts.length} análisis en ${grupos.length} secciones`);
}
