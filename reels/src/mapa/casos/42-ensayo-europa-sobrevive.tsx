// Reel 42: «How Europe Survives» (De Vries y Kentikelenis). Hilo visual: Europa como corazón que late, recibe golpes y sigue. El mapa abre y sitúa las crisis; lo demás lo llevan fotos y dibujos.
import React from 'react';
import { Img, staticFile } from 'remotion';
import voz from './42-ensayo-europa-sobrevive.palabras.json';
import { AMA, COND, NAVY, P, ROJO, VERDE, CasoMapa, Choque, Foto, Objeto, Sello, lector, sale, tw } from '../ReelMapa';

const { en, PAL } = lector(voz as any);
const AZUL = '#1C47B8';
const T = {
  esto: en('esto'), dan: en('La dan'), muerta: en('muerta'), desde: en('desde'), ses: en('sesenta'),
  fra: en('Francia'), tumban: en('tumban'), s1: en('Sigue'), euro: en('Estalla'), s2: en('Sigue', 1), uk: en('El Reino Unido'), va: en('se va'), s3: en('Sigue', 2),
  dos: en('Dos profesores'), maq: en('No es una'), org: en('Es un organismo'), golpes: en('golpes'),
  avi: en('Pero avisan'), justo: en('justo a tiempo'), eso: en('Y eso'), basta: en('no basta'),
  ent: en('Entonces'), esto2: en('esto', 1), ellos: en('Para ellos'), asu: en('Y asumir'), social: en('social'), ina: en('inacabada'), dra: en('Para Mario'), fed: en('federación'), poder: en('poder'),
  tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};
const LATE = [0.4, 1.2, T.esto, T.s1, T.s2, T.s3, T.org, T.org + 0.8, T.golpes, T.golpes + 0.6, T.esto2, T.social];
/** Latido: sube de golpe y baja despacio. */
const lat = (s: number) => LATE.reduce((m, q) => { const d = s - q; return d < 0 || d > 0.6 ? m : Math.max(m, d < 0.08 ? d / 0.08 : Math.exp(-(d - 0.08) * 8)); }, 0);
/** Corazón de Europa: azul con doce estrellas. `t` = tiritas puestas (segundos en los que se pone cada una); `gris` = parada. */
const Corazon: React.FC<{ s: number; a: number; b: number; x: number; y: number; w: number; t?: number[]; gris?: number }> = ({ s, a, b, x, y, w, t = [], gris = 0 }) => { const k = tw(s, a, a + 0.35, 0, 1, sale) * (1 - tw(s, b, b + 0.25)); if (k <= 0.01) return null; const L = lat(s) * (1 - gris);
  const sitio = [[-105, -40, -28], [78, 40, 24], [-20, 118, -12]];
  return <svg viewBox="-300 -300 600 600" width={w} height={w} style={{ position: 'absolute', left: x - w / 2, top: y - w / 2, overflow: 'visible', transform: `scale(${k * (1 + 0.11 * L + 0.012 * Math.sin(s * 5))})`, filter: `drop-shadow(0 24px 34px rgba(0,0,0,.6)) grayscale(${gris}) brightness(${1 - 0.35 * gris})` }}>
    <defs><radialGradient id="cz" cx="38%" cy="30%"><stop offset="0" stopColor="#4C78F0" /><stop offset="0.55" stopColor="#1C47B8" /><stop offset="1" stopColor="#0E2A7A" /></radialGradient></defs>
    {L > 0.05 && <path d="M0 235 C-90 150 -262 60 -250 -90 C-240 -210 -90 -250 0 -130 C90 -250 240 -210 250 -90 C262 60 90 150 0 235Z" fill="none" stroke={AMA} strokeWidth={10} opacity={L * 0.8} transform={`scale(${1.05 + 0.16 * (1 - L)})`} />}
    <path d="M0 235 C-90 150 -262 60 -250 -90 C-240 -210 -90 -250 0 -130 C90 -250 240 -210 250 -90 C262 60 90 150 0 235Z" fill="url(#cz)" stroke="#fff" strokeWidth={9} strokeLinejoin="round" />
    <path d="M-205 -110 C-196 -170 -140 -196 -92 -176" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={14} strokeLinecap="round" />
    {Array.from({ length: 12 }).map((_, i) => { const g = (i * Math.PI) / 6; return <path key={i} transform={`translate(${112 * Math.sin(g)} ${-18 - 112 * Math.cos(g)}) scale(1.15)`} d="M0 -17 L4.6 -5.6 L16.6 -5.2 L7.2 2.2 L10.4 13.8 L0 7.2 L-10.4 13.8 L-7.2 2.2 L-16.6 -5.2 L-4.6 -5.6Z" fill="#FFD617" />; })}
    {t.map((q, i) => { const z = tw(s, q, q + 0.2, 0, 1, sale); return z <= 0 ? null : <g key={i} transform={`translate(${sitio[i][0]} ${sitio[i][1]}) rotate(${sitio[i][2]}) scale(${z})`}><rect x={-78} y={-27} width={156} height={54} rx={27} fill="#F0C9A0" stroke="#C99565" strokeWidth={3} /><rect x={-27} y={-27} width={54} height={54} fill="#F8E2CB" />{[-14, 0, 14].flatMap((u) => [-12, 6].map((v) => <circle key={`${u}${v}`} cx={u} cy={v + 3} r={3} fill="#C99565" />))}</g>; })}
  </svg>; };
/** Línea del monitor: se dibuja de izquierda a derecha, con un pico en cada latido y plana cuando «la dan por muerta». */
const Pulso: React.FC<{ s: number; a: number; b: number; y: number; plano?: number }> = ({ s, a, b, y, plano = 99 }) => { const o = tw(s, a, a + 0.2) * (1 - tw(s, b, b + 0.2)); if (o <= 0) return null; const pts: string[] = []; for (let i = 0; i <= 160; i++) { const x = 140 + i * 5, q = s - (160 - i) * 0.011, p = ((q % 0.8) + 0.8) % 0.8; const h = q > plano ? 0 : p < 0.05 ? -p * 900 : p < 0.11 ? -45 + (p - 0.05) * 2900 : p < 0.17 ? 129 - (p - 0.11) * 2150 : 0; pts.push(`${x},${y + h}`); }
  const c = s > plano ? ROJO : AMA; return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: o }}><polyline points={pts.join(' ')} fill="none" stroke="#000" strokeOpacity={0.4} strokeWidth={17} strokeLinejoin="round" /><polyline points={pts.join(' ')} fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" /><circle cx={940} cy={+pts[160].split(',')[1]} r={14} fill={c} /></svg>; };
/** Moneda de euro que se raja. */
const Moneda: React.FC<{ s: number; a: number; b: number; raja: number }> = ({ s, a, b, raja }) => { const k = tw(s, a, a + 0.35, 0, 1, sale) * (1 - tw(s, b, b + 0.22)); if (k <= 0.01) return null; const r = tw(s, raja, raja + 0.3), M = (d: 1 | -1) => <g transform={`translate(${d * 26 * r} ${8 * r}) rotate(${d * 7 * r})`}><clipPath id={`m${d}`}><path d={d < 0 ? 'M-300 -300 H20 L-34 -120 L30 -30 L-28 90 L16 300 H-300Z' : 'M300 -300 H20 L-34 -120 L30 -30 L-28 90 L16 300 H300Z'} /></clipPath><g clipPath={`url(#m${d})`}><circle r={250} fill="#C9A227" /><circle r={236} fill="#E8C65A" /><circle r={178} fill="#DDE2E8" stroke="#A9B2BD" strokeWidth={6} /><text textAnchor="middle" y={92} fontFamily="'Inter',sans-serif" fontWeight={800} fontSize={270} fill={NAVY}>€</text></g></g>;
  return <svg viewBox="-300 -300 600 600" width={620} height={620} style={{ position: 'absolute', left: 230, top: 545, overflow: 'visible', transform: `scale(${k}) rotate(${-6 + 3 * Math.sin(s * 2)}deg)`, filter: 'drop-shadow(0 24px 30px rgba(0,0,0,.55))' }}>{M(-1)}{M(1)}</svg>; };
/** Máquina de tres engranajes que giran y se tachan. */
const Maquina: React.FC<{ s: number; a: number; b: number; x: number }> = ({ s, a, b, x }) => { const k = tw(s, a, a + 0.3, 0, 1, sale) * (1 - tw(s, b, b + 0.2)); if (k <= 0.01) return null; const R = (r: number, n: number) => { let d = ''; for (let i = 0; i < n * 4; i++) { const g = (i * Math.PI) / (n * 2), q = i % 4 < 2 ? r : r * 0.82; d += `${i ? 'L' : 'M'}${q * Math.sin(g)} ${-q * Math.cos(g)}`; } return d + 'Z'; }, c = tw(s, x, x + 0.3);
  return <svg viewBox="-300 -300 600 600" width={680} height={680} style={{ position: 'absolute', left: 200, top: 520, overflow: 'visible', transform: `scale(${k})`, filter: 'drop-shadow(0 22px 28px rgba(0,0,0,.55))' }}>{([[-70, -60, 150, 12, 1, '#AEB9C8'], [132, 62, 118, 10, -1.27, '#8593A8'], [-104, 158, 92, 8, -1.62, '#C8D1DD']] as const).map(([u, v, r, n, w, col], i) => <g key={i} transform={`translate(${u} ${v}) rotate(${s * 80 * w})`}><path d={R(r, n)} fill={col} stroke="#fff" strokeWidth={5} /><circle r={r * 0.34} fill={NAVY} stroke="#fff" strokeWidth={5} /></g>)}
    {[[-210, -210, 210, 210], [210, -210, -210, 210]].map(([p, q, r, t], i) => <line key={i} x1={p} y1={q} x2={r} y2={t} stroke={ROJO} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.max(0, Math.min(1, c * 2 - i))} 2`} opacity={c > i * 0.5 ? 1 : 0} />)}</svg>; };
const Libro: React.FC<{ s: number; a: number; b: number }> = ({ s, a, b }) => { const k = tw(s, a, a + 0.4, 0, 1, sale) * (1 - tw(s, b, b + 0.22)); return k <= 0.01 ? null : <Img src={staticFile('fotos/libro.png')} style={{ position: 'absolute', left: 540 - 262, top: 545, width: 524, height: 641, borderRadius: 16, border: '10px solid #FBF8F0', boxSizing: 'border-box', transform: `scale(${k * (1 + 0.02 * (s - a))}) rotate(1.5deg)`, boxShadow: '0 26px 60px rgba(0,0,0,.6)' }} />; };
const C = { x: 215, y: 640, w: 290 };

export const caso: CasoMapa = {
  palabras: PAL,
  claves: ['esto', 'sesenta', 'sigue', 'organismo', 'basta', 'no', 'social', 'inacabada', 'federacion', 'poder', 'impensable', 'numero', 'muerta'],
  viajes: [
    [-1, 0, 3500, 3900, 0.42, 0],
    [0.05, T.dan, 3400, 3700, 0.3, 0],
    [T.fra - 0.35, T.fra + 0.6, P.paris[0] + 150, P.paris[1] - 100, 0.5, 0.05],
    [T.euro - 0.35, T.euro + 0.4, 4300, 4700, 0.4, 0],
    [T.uk - 0.35, T.uk + 0.45, P.londres[0] - 150, P.londres[1] - 100, 0.5, 0.1],
    [T.dos - 0.3, T.dos + 0.6, P.mad[0] + 300, P.mad[1] - 200, 0.45, 0.1],
    [T.org - 0.3, T.org + 0.6, 3400, 3700, 0.3, 0],
    [T.avi - 0.3, T.avi + 0.7, P.bru[0], P.bru[1], 0.7, 0],
    [T.ent - 0.3, T.ent + 0.8, 3400, 3700, 0.3, 0],
    [T.tu - 0.4, T.tu + 0.9, 3300, 4300, 0.3, 0],
  ],
  banderas: [
    { id: 'UE', de: P.bru, k: (s) => s < 5 ? 0.35 + 0.65 * tw(s, -0.2, T.esto) : 1, op: (s) => (1 - 0.75 * tw(s, T.muerta, T.muerta + 0.3)) * (1 - tw(s, T.fra - 0.3, T.fra)) + tw(s, T.euro - 0.2, T.euro + 0.2) * (1 - tw(s, T.uk - 0.3, T.uk)) + tw(s, T.org - 0.1, T.org + 0.4) * (1 - 0.5 * tw(s, T.avi, T.avi + 0.5)) },
    { id: 'FRA', de: P.paris, k: (s) => tw(s, T.fra - 0.15, T.fra + 0.6), op: (s) => 1 - tw(s, T.euro - 0.2, T.euro + 0.1) },
    { id: 'NLD', de: P.haya, k: (s) => tw(s, T.fra + 0.2, T.fra + 0.9), op: (s) => 1 - tw(s, T.euro - 0.2, T.euro + 0.1) },
    { id: 'GBR', de: P.londres, k: (s) => tw(s, T.uk - 0.2, T.uk + 0.5), op: (s) => 1 - tw(s, T.dos - 0.2, T.dos + 0.2) },
  ],
  rutas: [],
  puntos: [[P.paris, T.fra, T.euro - 0.2], [P.haya, T.fra + 0.2, T.euro - 0.2], [P.londres, T.uk, T.dos - 0.2], [P.bru, T.avi, T.ent - 0.2]],
  anos: [[-9, '2026'], [T.desde - 0.2, 'AÑOS 60 1960'], [T.fra, '2005'], [T.euro, '2010'], [T.uk, '2020'], [T.dos, '2026']],
  contador: { rotulo: 'crisis, y sigue', uno: 'crisis, y sigue', fin: T.maq - 0.2, valores: [[T.s1, 1], [T.s2, 2], [T.s3, 3]] },
  aviso: 'Dibujos: recreación',
  golpes: [T.esto, T.muerta, T.golpes, T.basta],
  grandes: [],
  gancho: { a: 'Solo sobrevivirá', b: 'si hace esto', fin: T.dan - 0.05 },
  cabeceras: [
    [T.dan, T.fra - 0.3, 'Dada por muerta', 'Al menos una vez cada década'],
    [T.fra - 0.05, T.euro - 0.25, 'El «no» de 2005', 'A la Constitución europea'],
    [T.euro - 0.05, T.uk - 0.25, 'Crisis del euro', 'Rescates y recortes'],
    [T.uk - 0.05, T.dos - 0.25, 'Brexit', '31 de enero de 2020'],
    [T.dos, T.maq - 0.25, 'El libro', 'Oxford University Press, 2026'],
    [T.maq - 0.05, T.org - 0.2, 'No es una máquina', 'Según los autores'],
    [T.org - 0.05, T.avi - 0.25, 'Es un organismo', 'Según los autores'],
    [T.avi, T.ent - 0.25, 'El aviso', '«Lo justo ya no es suficiente»'],
    [T.ent, T.ellos - 0.3, 'Dos respuestas', '¿Qué es «esto»?'],
    [T.ellos - 0.05, T.asu - 0.3, 'Más social', 'La respuesta de los autores'],
  ],
  focos: [[T.dan, T.dan + 0.3, T.fra - 0.3, T.fra], [T.fra + 0.7, T.fra + 1, T.euro - 0.4, T.euro - 0.1], [T.euro - 0.1, T.euro + 0.2, T.uk - 0.35, T.uk - 0.1], [T.uk + 0.15, T.uk + 0.4, T.dos - 0.3, T.dos], [T.dos, T.dos + 0.3, T.org, T.org + 0.3], [T.avi, T.avi + 0.3, T.ent - 0.3, T.ent], [T.ellos - 0.3, T.ellos, T.tu - 0.2, T.tu + 0.2]],
  piezas: (s) => <>
    <Pulso s={s} a={-1} b={T.fra - 0.35} y={860} plano={T.muerta + 0.1} />
    <Corazon s={s} a={-1} b={T.fra - 0.35} x={540} y={850} w={620} gris={tw(s, T.muerta, T.muerta + 0.25)} />
    <Sello s={s} a={T.muerta + 0.1} b={T.fra - 0.35} t="«MUERTA»" c={ROJO} y={1120} z={112} />
    <Foto s={s} a={T.fra + 0.55} b={T.euro - 0.3} src="non.jpg" y={552} w={800} h={470} pos="72% 45%" pie="Borgoña, campaña de 2005" autor="Foto: Justinc · CC BY‑SA 2.0" />
    <Moneda s={s} a={T.euro - 0.1} b={T.uk - 0.35} raja={T.euro + 0.5} />
    <Foto s={s} a={T.uk + 0.05} b={T.dos - 0.3} src="brexit.jpg" y={552} w={800} h={470} pie="Londres, 31‑1‑2020" autor="Foto: Andrew Davidson · CC BY‑SA 4.0" rot={1.3} />
    <Corazon s={s} a={T.s1 - 0.25} b={T.dos - 0.3} {...C} t={[T.s1, T.s2, T.s3]} />
    {[[T.s1, T.euro - 0.25], [T.s2, T.uk - 0.3], [T.s3, T.dos - 0.25]].map(([a, b], i) => <Sello key={i} s={s} a={a} b={b} t="SIGUE" c={VERDE} y={945} z={104} />)}
    <Libro s={s} a={T.dos - 0.05} b={T.maq - 0.25} />
    <Maquina s={s} a={T.maq - 0.15} b={T.org - 0.2} x={T.maq + 0.35} />
    <Corazon s={s} a={T.org - 0.15} b={T.avi - 0.3} x={540} y={850} w={640} t={[-9, -9, -9]} />
    <Sello s={s} a={T.golpes} b={T.avi - 0.3} t="APRENDE A GOLPES" c={AZUL} y={1125} z={96} />
    <Objeto s={s} a={T.avi} b={T.ent - 0.3} id="OBJETO_RELOJ_ARENA_01" w={700} x={540} y={840} />
    <Sello s={s} a={T.basta - 0.05} b={T.ent - 0.3} t="YA NO BASTA" c={ROJO} y={1120} z={116} />
    <Corazon s={s} a={T.ent - 0.1} b={T.ellos - 0.35} x={540} y={850} w={560} t={[-9, -9, -9]} />
    <Foto s={s} a={T.ellos - 0.25} b={T.asu - 0.3} src="social.jpg" y={552} w={820} h={480} pos="0% 40%" pie="Budapest, 9‑4‑2011" autor="Foto: Derzsi Elekes Andor · CC BY‑SA 3.0" />
    <Corazon s={s} a={T.social - 0.1} b={T.asu - 0.3} {...C} t={[-9, -9, -9]} />
    <Choque s={s} a={T.asu - 0.15} b={T.tu - 0.1} fuente="Traducción propia · fuente en el pie" uno={{ src: 'libro.png', pos: '50% 50%', nombre: 'Kentikelenis', partido: 'autor', cita: '«La Unión Europea funciona estando inacabada»', a: T.asu }} otro={{ src: 'draghi.jpg', pos: '72% 30%', nombre: 'Draghi', partido: '2‑2‑2026', cita: '«El poder exige pasar de la confederación a la federación»', a: T.dra }} />
    <div style={{ position: 'absolute', left: 495, top: 1050, width: 430, fontFamily: "'Inter',sans-serif", fontWeight: 500, fontSize: 21, lineHeight: 1.3, color: '#C9D2E6', opacity: tw(s, T.asu + 0.3, T.asu + 0.5) * (1 - tw(s, T.tu - 0.1, T.tu + 0.2)) }}>Foto: Aquisgrán, 13‑5‑2026<br />Grunpfnul · CC BY‑SA 4.0</div>
  </>,
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'EUROPA FEDERAL', pregunta: '¿DÓNDE LA PONES TÚ?' },
  sonidos: [...LATE.slice(0, 3).map((q, i) => [q, 'golpe', i ? 0.3 : 0.08]), [T.muerta, 'golpes', 0.4], ...[T.s1, T.s2, T.s3, T.golpes, T.basta].map((q) => [q, 'sello', 0.42]), [T.euro + 0.5, 'golpe', 0.4], [T.maq + 0.35, 'whoosh', 0.3], ...[T.fra + 0.5, T.uk, T.dos].map((q) => [q, 'papel', 0.42]), [T.ellos, 'papel', 0.42], [T.asu, 'golpe', 0.35], [T.dra, 'golpe', 0.35]] as [number, string, number][],
};
void COND;
