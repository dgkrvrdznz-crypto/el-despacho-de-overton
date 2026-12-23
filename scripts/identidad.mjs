// Genera la biblioteca gráfica de El Despacho de Overton desde identidad/fuente/piezas.mjs.
// Uso: node scripts/identidad.mjs
// Salida:
//   identidad/svg/<familia>/<pieza>.svg   SVG sueltos (claro por defecto, oscuro si el sistema lo pide)
//   identidad/svg/europa/banderas/<pais>.svg
//   identidad/fondos/<fondo>-claro.svg y -oscuro.svg
//   identidad/simbolos.svg                sprite para <use href="/identidad/simbolos.svg#id-...">
//   identidad/laminas.svg                 sprite de las láminas de Noticias y piezas pesadas
//   css/identidad.css                      colores, tamaños de icono, filetes y fondos
//   identidad/LEEME.md                     ficha de cada pieza
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PIEZAS, COLORES, BANDERAS, FILETES, FONDOS, FONDO_COLOR } from '../identidad/fuente/piezas.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'identidad');
const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };

// var(--b) -> var(--id-azul, #3D5BC9)
const pub = (s, fallback) => s.replace(/var\(--([a-z0-9]+)\)/g, (m, k) => {
  const c = COLORES[k]; if (!c) throw new Error('Color desconocido: ' + k);
  return fallback ? `var(--id-${c[0]}, ${c[1]})` : `var(--id-${c[0]})`;
});
const used = s => [...new Set([...s.matchAll(/var\(--([a-z0-9]+)\)/g)].map(m => m[1]))];
const vars = (keys, idx) => keys.map(k => `--id-${COLORES[k][0]}:${COLORES[k][idx]}`).join(';');
const dims = vb => vb.split(' ').slice(2).map(Number);

rmSync(join(OUT, 'svg'), { recursive: true, force: true });
rmSync(join(OUT, 'fondos'), { recursive: true, force: true });

// ---------- SVG sueltos ----------
const ficha = [];
for (const p of PIEZAS) {
  const raw = p.d();
  if (/<text/.test(raw)) throw new Error('Regla: ninguna letra dentro de un dibujo (' + p.id + ')');
  const keys = [...new Set(['i', ...used(raw)])];
  const [w, h] = dims(p.vb);
  const style = `:root{${vars(keys, 1)}}@media (prefers-color-scheme:dark){:root{${vars(keys, 2)}}}` + (raw.includes('class="ov"') ? '.ov{mix-blend-mode:multiply}@media (prefers-color-scheme:dark){.ov{mix-blend-mode:screen}}' : '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${p.vb}" width="${w}" height="${h}" fill="none" stroke="var(--id-tinta)" stroke-width="${p.sw || 2}" role="img" aria-label="${p.t}"><title>${p.t}</title><style>${style}</style>${pub(raw)}</svg>\n`;
  write(join(OUT, 'svg', p.fam, p.id + '.svg'), svg);
  ficha.push({ ...p, w, h, keys, bytes: Buffer.byteLength(svg) });
}

// ---------- banderas ----------
for (const [k, f] of Object.entries(BANDERAS)) {
  const [w, h] = f.r;
  write(join(OUT, 'svg', 'europa', 'banderas', k + '.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 30 / h}" height="30" role="img" aria-label="${f.n}"><title>${f.n}</title>${f.d()}</svg>\n`);
}

// ---------- fondos ----------
for (const f of FONDOS) {
  ['claro', 'oscuro'].forEach((m, i) => write(join(OUT, 'fondos', `${f.id}-${m}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" width="${f.w}" height="${f.h}" viewBox="0 0 ${f.w} ${f.h}">${f.d(FONDO_COLOR[i])}</svg>\n`));
}

// ---------- sprites ----------
// Las piezas van en sprites para que sigan el tema elegido en la web (claro u oscuro), cosa que un <img> no puede.
//   simbolos.svg  marca, derecho, cultura, instrumentos, editorial, foro, abstracta, europa ligera
//   laminas.svg   láminas de Noticias y piezas pesadas de instituciones (solo las cargan las páginas que las usan)
const PESADAS = new Set(['hemiciclo', 'doble-mayoria', 'unanimidad', 'cartograma']);
const enLaminas = p => p.fam === 'noticias' || PESADAS.has(p.id);
const spriteDe = ps => `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n` + ps.map(p =>
  `<symbol id="id-${p.id}" viewBox="${p.vb}" fill="none" stroke="var(--id-tinta, #0B1838)" stroke-width="${p.sw || 2}">${pub(p.d(), true)}</symbol>`).join('\n') + `\n</svg>\n`;
const iconos = PIEZAS.filter(p => !enLaminas(p));
const sprite = spriteDe(iconos), laminas = spriteDe(PIEZAS.filter(enLaminas));
write(join(OUT, 'simbolos.svg'), sprite);
write(join(OUT, 'laminas.svg'), laminas);

// ---------- CSS ----------
const SECCIONES = { sentencias: 'b', directivas: 'piz', medioambiente: 'ver', opinion: 'ter', otros: 'bur', glosario: 'a', pregunta: 'ocr', noticias: 'a', foro: 'ter', ia: 'sil', entrevistas: 'a' };
const all = Object.keys(COLORES);
const css = `/* Universo gráfico de El Despacho de Overton · generado por scripts/identidad.mjs: no editar a mano */
:root{${all.map(k => `--id-${COLORES[k][0]}:${COLORES[k][1]}`).join(';')};
${Object.entries(SECCIONES).map(([s, k]) => `--id-sec-${s}:var(--id-${COLORES[k][0]})`).join(';')}}
[data-theme=dark]{${all.map(k => `--id-${COLORES[k][0]}:${COLORES[k][2]}`).join(';')}}

/* Iconos del sprite: <svg class="id-ico" aria-hidden="true"><use href="/identidad/simbolos.svg#id-tipo-analisis"/></svg> */
.id-ico{width:1.25em;height:1.25em;display:inline-block;vertical-align:-.25em;flex:none;color:inherit}
.id-ico--16{width:16px;height:16px}.id-ico--20{width:20px;height:20px}.id-ico--24{width:24px;height:24px}.id-ico--32{width:32px;height:32px}.id-ico--48{width:48px;height:48px}
/* Símbolos de familia: nunca por debajo de 32 px */
.id-simbolo{width:48px;height:auto;display:block;flex:none}
@media (min-width:700px){.id-simbolo{width:64px}}

/* Filete nacional: <span class="id-filete id-filete--es" role="img" aria-label="España"></span> */
.id-filete{display:inline-block;width:22px;height:7px;vertical-align:middle;box-shadow:0 0 0 1px color-mix(in srgb,var(--id-tinta) 22%,transparent)}
${Object.entries(FILETES).map(([k, c]) => {
  const n = c.length, stops = c.map((col, i) => `${col} ${(i * 100 / n).toFixed(2)}% ${((i + 1) * 100 / n).toFixed(2)}%`).join(',');
  return `.id-filete--${k}{background:linear-gradient(90deg,${stops})}`;
}).join('\n')}

/* Fondos: solo en cabeceras de sección, nunca detrás de texto largo */
${FONDOS.map(f => `.id-fondo--${f.id}{background-image:url(/identidad/fondos/${f.id}-claro.svg)}\n[data-theme=dark] .id-fondo--${f.id}{background-image:url(/identidad/fondos/${f.id}-oscuro.svg)}`).join('\n')}
`;
write(join(ROOT, 'css', 'identidad.css'), css);

// ---------- LEEME ----------
const FAM = { marca: 'Marca', derecho: 'Derecho y justicia', instituciones: 'Instituciones y política', europa: 'Europa e internacional', cultura: 'Conocimiento y cultura', instrumentos: 'Instrumentos editoriales', editorial: 'Editorial', noticias: 'Láminas de Noticias', foro: 'Foro', abstracta: 'Geometría abstracta', trabajo: 'Trabajo y tecnología' };
let md = `# Universo gráfico de El Despacho de Overton

Biblioteca de piezas de la identidad visual. Todo se genera con \`node scripts/identidad.mjs\` a partir de \`identidad/fuente/piezas.mjs\`: para cambiar una pieza se edita la fuente y se vuelve a generar. Los archivos de marca de la raíz (favicon, iconos de la app y og-default.png) salen del símbolo reducido con \`node scripts/marca.mjs\`.

## Reglas
- Ninguna letra dentro de un dibujo. Siglas, cifras y etiquetas van como texto de la página (el generador falla si encuentra texto).
- Texto de lectura a 17 px como mínimo, metadatos a 13 px; la mono solo en etiquetas cortas y nunca por debajo de 12 px.
- Contraste de 4,5:1 en todo texto. Los colores secundarios nunca se usan para letras.
- Un símbolo por tarjeta o bloque y un solo acento de color por pantalla.
- Símbolos de familia a 32 px como mínimo. Solo el símbolo reducido, los iconos, las insignias y los avatares bajan a 16-24 px.
- Fondos solo en cabeceras de sección. Nada se mueve.

## Cómo se usan
- **Iconos** (sprite, heredan los colores claro/oscuro de la web): \`<svg class="id-ico id-ico--20" aria-hidden="true"><use href="/identidad/simbolos.svg#id-tipo-analisis"/></svg>\`
- **Símbolos y láminas** (archivo suelto): \`<img src="/identidad/svg/derecho/ponderacion.svg" alt="" class="id-simbolo">\`. El archivo cambia a oscuro según el sistema; si debe seguir al botón de tema de la web, se inserta en línea.
- **Filete de país**: \`<span class="id-filete id-filete--fr" role="img" aria-label="Francia"></span>\`
- **Fondos**: clase \`id-fondo--trama\`, \`id-fondo--catastral\` o \`id-fondo--papel-oficio\`.
- **Colores**: \`var(--id-lacre)\`, \`var(--id-sec-sentencias)\`… definidos en \`css/identidad.css\`, con versión de noche bajo \`[data-theme=dark]\`.

## Paleta
| Color | Variable | Claro | Oscuro |
|---|---|---|---|
${Object.values(COLORES).map(c => `| ${c[0]} | \`--id-${c[0]}\` | ${c[1]} | ${c[2]} |`).join('\n')}

`;
for (const [fam, title] of Object.entries(FAM)) {
  const ps = ficha.filter(p => p.fam === fam);
  md += `## ${title}\n| Pieza | Archivo | Medidas | Colores | Peso | Uso |\n|---|---|---|---|---|---|\n`;
  md += ps.map(p => `| ${p.t} | \`svg/${p.fam}/${p.id}.svg\`${` · \`${enLaminas(p) ? 'laminas' : 'simbolos'}.svg#id-${p.id}\``} | ${p.w} × ${p.h} | ${p.keys.map(k => COLORES[k][0]).join(', ')} | ${(p.bytes / 1024).toFixed(1)} KB | ${p.uso} |`).join('\n') + '\n\n';
}
md += `## Banderas\nEn \`svg/europa/banderas/\`, con proporciones y colores oficiales: ${Object.values(BANDERAS).map(b => b.n).join(', ')}. Las banderas con escudo (Portugal, Croacia, Eslovaquia, Eslovenia, Chipre, Malta y la oficial de España) se añadirán desde el vector oficial de cada país.\n\n`;
md += `## Fondos\n${FONDOS.map(f => `- **${f.t}** (\`fondos/${f.id}-claro.svg\`, \`-oscuro.svg\`): ${f.uso}`).join('\n')}\n`;
write(join(OUT, 'LEEME.md'), md);

console.log(`${ficha.length} piezas, ${Object.keys(BANDERAS).length} banderas, ${FONDOS.length} fondos, ${iconos.length} símbolos (${(Buffer.byteLength(sprite) / 1024).toFixed(1)} KB) y ${PIEZAS.length - iconos.length} láminas (${(Buffer.byteLength(laminas) / 1024).toFixed(1)} KB)`);
