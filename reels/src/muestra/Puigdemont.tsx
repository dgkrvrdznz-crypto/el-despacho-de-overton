// Reel 41 (29-12-2026): un solo mapa realista, banderas que se pintan y cámara que viaja entre lugares. Todo anclado a la voz.
import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { Activo, Persona, PERSONAS } from '../biblioteca';
import { Marco } from '../Reel';
import datos from './mapa.json';
import voz from './palabras.json';

export const FPS_P = 30;
type Pal = { w: string; s: number; e: number };
const PAL = (voz as any).palabras as Pal[];
const FIN = PAL[PAL.length - 1].e;
export const DUR_P = Math.ceil((FIN + 2.6) * FPS_P);
const nrm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
const NN = PAL.map((p) => nrm(p.w));
/** Segundo en que empieza una frase del guion (n = aparición). */
const en = (t: string, n = 0) => { const q = nrm(t).split(' '); let k = 0; for (let i = 0; i <= NN.length - q.length; i++) if (q.every((x, j) => NN[i + j] === x) && k++ === n) return PAL[i].s; throw new Error('Ancla no encontrada: ' + t); };

const TINTA = '#0E1116', NAVY = '#0B1838', AMA = '#F5E84B', ROJO = '#E5384F', VERDE = '#2FB45A', BL = '#FFFFFF';
const COND = "'Barlow Condensed',sans-serif", UI = "'Inter',sans-serif", SERIF = "'Instrument Serif',serif";
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const io = Easing.inOut(Easing.cubic), sale = Easing.out(Easing.back(1.4)), suave = Easing.out(Easing.cubic);
const tw = (s: number, a: number, b: number, x = 0, y = 1, e: (n: number) => number = io) => interpolate(s, [a, b], [x, y], { ...cl, easing: e });

type XY = [number, number];
const P = datos.pts as unknown as Record<string, XY>;
const MW = 6400, MH = 9728, FX = 540, FY = 800;

// ── Tiempos ──
const T = {
  dosmil: en('En dos mil diecisiete'), belgica: en('Bruselas'), marcha: en('Y él'), destituye: en('destituye'),
  ale: en('Alemania'), det1: en('lo detiene'), libre1: en('libre'), eli: en('Lo eligen'), euro: en('eurodiputado'), ita: en('Italia'), det2: en('lo detiene', 1), libre2: en('Libre', 1),
  v24: en('En dos mil veinticuatro'), pisa: en('pisa'), horas: en('unas horas'), ir: en('Y se vuelve'),
  cambia: en('Lo que cambia'), cong: en('Congreso'), amn: en('la amnistía'), nov: en('En noviembre'), sup: en('Supremo'), causa: en('causa'), sj: en('Sin juicio'),
  unos: en('Para unos'), san: en('Sánchez'), siete: en('siete votos'), acu: en('acuerdo'),
  otros: en('Para otros'), cons: en('Constitucional'), casi: en('casi entera'), lux: en('Luxemburgo'), choque: en('no ve'),
  tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};

// ── Cámara: [sale, llega, x, y, zoom, bajada]. Se aleja a mitad de viaje y vuelve a bajar ──
type V = [number, number, number, number, number, number];
const VIAJES: V[] = [
  [-1, 0, P.bcn[0] - 40, P.bcn[1] - 60, 0.8, 0],
  [T.marcha - 0.1, T.belgica - 0.15, P.bru[0], P.bru[1], 1.2, 0.5],
  [T.ale - 0.4, T.ale + 0.45, 4450, 2560, 0.5, 0.1],
  [T.eli - 0.3, T.eli + 0.55, P.est[0], P.est[1] + 100, 0.3, 0],
  [T.ita - 0.35, T.ita + 0.5, 4700, 5000, 0.42, 0],
  [T.v24 - 0.3, T.pisa, P.bcn[0] - 60, P.bcn[1] + 20, 0.95, 0.25],
  [T.ir - 0.05, T.ir + 0.85, 3150, 4116, 0.3, 0],
  [T.cambia - 0.25, T.cong - 0.35, P.mad[0], P.mad[1], 0.62, 0.05],
  [T.nov - 0.2, T.sup - 0.1, P.mad[0] + 60, P.mad[1] + 60, 0.9, 0.2],
  [T.unos - 0.3, T.unos + 0.6, P.mad[0] + 150, P.mad[1] - 60, 0.44, 0],
  [T.casi + 0.4, T.lux + 0.2, 3700, 3380, 0.47, 0.1],
  [T.tu - 0.4, T.tu + 0.9, 3300, 4300, 0.3, 0],
];
const camara = (s: number): [number, number, number] => {
  let [, , x, y, z] = VIAJES[0]; let quieta = 0;
  for (let i = 1; i < VIAJES.length; i++) {
    const [a, b, x1, y1, z1, d] = VIAJES[i]; if (s < a) break;
    const e = tw(s, a, b), zz = Math.exp(Math.log(z) * (1 - e) + Math.log(z1) * e) * (1 - d * Math.sin(Math.PI * e));
    x += (x1 - x) * e; y += (y1 - y) * e; z = zz; quieta = Math.max(0, s - b);
    if (e < 1) { quieta = 0; break; }
  }
  if (s < VIAJES[1][0]) quieta = s;
  z *= 1 + 0.045 * (1 - Math.exp(-quieta / 3)); // deriva lenta: nunca se queda congelada
  z = Math.max(z, 0.27);
  y = Math.min(Math.max(y, FY / z), MH - (1920 - FY) / z); x = Math.min(Math.max(x, FX / z), MW - (1080 - FX) / z);
  return [x, y, z];
};

/** Bandera que se pinta sobre el país desde un punto. */
const Bandera: React.FC<{ id: keyof typeof datos.paises; de: XY; k: number; op?: number; z: number }> = ({ id, de, k, op = 1, z }) => {
  if (k <= 0 || op <= 0) return null;
  const p = datos.paises[id], cx = de[0] - p.x, cy = de[1] - p.y, max = Math.hypot(Math.max(cx, p.w - cx), Math.max(cy, p.h - cy)) + 120, r = k * max, bl = 0.1 * max;
  const m = k >= 1 ? undefined : `radial-gradient(circle at ${cx}px ${cy}px, #000 ${Math.max(0, r - bl)}px, transparent ${r}px)`;
  return <div style={{ position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, opacity: op, WebkitMaskImage: m, maskImage: m }}>
    <Img src={staticFile(`mapa/${id}.webp`)} style={{ width: p.w, height: p.h, display: 'block' }} />
    <svg width={p.w} height={p.h} viewBox={`${p.x} ${p.y} ${p.w} ${p.h}`} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}><path d={p.d} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={2.6 / z} strokeLinejoin="round" /></svg>
  </div>;
};

const FR: Record<string, [boolean, [string, number][]]> = {
  ESP: [false, [['#C8102E', 1], ['#FFC61E', 2], ['#C8102E', 1]]], BEL: [true, [['#1B1B1B', 1], ['#FDDA25', 1], ['#EF3340', 1]]], DEU: [false, [['#1B1B1B', 1], ['#DD0000', 1], ['#FFCE00', 1]]],
  ITA: [true, [['#009246', 1], ['#F4F5F0', 1], ['#CE2B37', 1]]], LUX: [false, [['#EF3340', 1], ['#fff', 1], ['#00A3E0', 1]]],
};
const Estrellas: React.FC<{ r: number; e: number }> = ({ r, e }) => <>{Array.from({ length: 12 }).map((_, i) => { const a = (i * Math.PI) / 6; return <polygon key={i} transform={`translate(${Math.sin(a) * r} ${-Math.cos(a) * r}) scale(${e})`} points="0,-10 2.4,-3.1 9.5,-3.1 3.8,1.2 5.9,8.1 0,4 -5.9,8.1 -3.8,1.2 -9.5,-3.1 -2.4,-3.1" fill="#FFCC00" />; })}</>;
/** Ficha redonda clavada en el mapa. */
const Ficha: React.FC<{ p: XY; k: number; r?: number; tipo: string; rot?: string; sub?: string; subC?: string; f: number; op?: number }> = ({ p, k, r = 62, tipo, rot, sub, subC = NAVY, f, op = 1 }) => {
  if (k <= 0 || op <= 0) return null; const id = `c${tipo}${Math.round(p[0])}`, fl = FR[tipo];
  let ac = 0; const tot = fl ? fl[1].reduce((a, b) => a + b[1], 0) : 1;
  return <g transform={`translate(${p[0]} ${p[1]})`} opacity={op}>
    <g transform={`scale(${k})`}>
      <ellipse cy={r * 0.16} rx={r * 1.12} ry={r * 1.12} fill="#000" opacity={0.35} filter="url(#desenf)" />
      <clipPath id={id}><circle r={r} /></clipPath>
      <circle r={r + 7} fill="#fff" /><g clipPath={`url(#${id})`}>
        {fl ? fl[1].map(([c, n], i) => { const a = (ac / tot) * 2 * r - r; ac += n; const h = (n / tot) * 2 * r + 1; return fl[0] ? <rect key={i} x={a} y={-r} width={h} height={2 * r} fill={c} /> : <rect key={i} y={a} x={-r} width={2 * r} height={h} fill={c} />; }) : null}
        {tipo === 'cara' && <><rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#C9B88F" /><g transform={`translate(0 ${r * 0.12}) scale(${r / 104})`}><Persona fi={PERSONAS.puigdemont} pose={'parado' as any} gesto="sonrisa" f={f * 2} /></g></>}
        {tipo === 'ue' && <><rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#003399" /><Estrellas r={r * 0.66} e={r / 62} /></>}
        {tipo === 'juez' && <><rect x={-r} y={-r} width={2 * r} height={2 * r} fill={NAVY} /><g stroke={AMA} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`scale(${r / 60})`}><path d="M0 -36 V30 M-22 34 H22 M-32 -24 H32 M-32 -24 L-46 6 H-18 Z M32 -24 L18 6 H46 Z" strokeWidth={4.5} /></g></>}
      </g>
      <circle r={r} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={3} />
    </g>
    {rot && <Rotulo y={r + 38} t={rot} k={k} />}
    {sub && <Rotulo y={r + 94} t={sub} k={k} c={subC} />}
  </g>;
};
const ancho = (t: string, s: number) => t.length * s * 0.5 + s * 1.1;
const Rotulo: React.FC<{ x?: number; y: number; t: string; k: number; c?: string; tc?: string; s?: number }> = ({ x = 0, y, t, k, c = TINTA, tc = BL, s = 36 }) => { const w = ancho(t, s) + t.length * 1.5; return k <= 0 ? null : <g transform={`translate(${x} ${y})`} opacity={Math.min(1, k)}><rect x={-w / 2} y={-s * 0.75} width={w * Math.min(1, k)} height={s * 1.45} fill={c} /><text textAnchor="middle" y={s * 0.35} fontFamily={COND} fontWeight={700} fontSize={s} letterSpacing={1.5} fill={tc}>{t}</text></g>; };

/** Titular de dos líneas, condensado, con sombra: arriba. */
const Titular: React.FC<{ a: string; b?: string; ca?: string; cb?: string; k: number; y?: number; s?: number; sb?: number }> = ({ a, b, ca = AMA, cb = BL, k, y = 344, s = 104, sb }) => k <= 0 ? null : <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: COND, fontWeight: 800, fontSize: s, lineHeight: 0.98, letterSpacing: 0.5, textTransform: 'uppercase', opacity: Math.min(1, k), transform: `translateY(${(1 - Math.min(1, k)) * 26}px)`, textShadow: '0 4px 22px rgba(0,0,0,.75), 0 2px 4px rgba(0,0,0,.8)' }}><div style={{ color: ca }}>{a}</div>{b && <div style={{ color: cb, fontSize: sb, marginTop: sb ? 10 : 0, lineHeight: 1 }}>{b}</div>}</div>;

// ── Subtítulos: dos líneas, lo que falta en gris ──
const NUM: [RegExp, string][] = [[/dos mil diecisiete/i, '2017'], [/dos mil veinticuatro/i, '2024']];
type Tr = { ps: Pal[]; s: number; e: number };
const TROZOS: Tr[] = (() => {
  const ps: Pal[] = []; for (let i = 0; i < PAL.length; i++) { const tres = PAL.slice(i, i + 3); const m = NUM.find(([r]) => tres.length === 3 && r.test(tres.map((p) => p.w).join(' '))); if (m) { ps.push({ w: tres.map((p) => p.w).join(' ').replace(m[0], m[1]), s: tres[0].s, e: tres[2].e }); i += 2; } else ps.push(PAL[i]); }
  // Frases enteras; si no caben en dos líneas se parten cerca del centro, mejor en coma y nunca tras una palabra de enlace.
  const largo = (c: Pal[]) => c.map((x) => x.w).join(' ').length, ENLACE = /^(es|una|un|la|el|del|de|lo|los|y|no|con|su|en|a|al|se|que|para|casi)$/;
  const parte = (c: Pal[]): Pal[][] => { if (largo(c) <= 46) return [c]; const L = largo(c); let best = 1, nota = 1e9;
    for (let k = 1; k < c.length; k++) { const n = Math.abs(largo(c.slice(0, k)) - L / 2) - (/[,:]$/.test(c[k - 1].w) ? 9 : 0) + (ENLACE.test(nrm(c[k - 1].w)) ? 20 : 0); if (n < nota) { nota = n; best = k; } }
    return [...parte(c.slice(0, best)), ...parte(c.slice(best))]; };
  const frases: Pal[][] = [[]]; ps.forEach((p) => { frases[frases.length - 1].push(p); if (/[.?!]$/.test(p.w)) frases.push([]); });
  return frases.filter((c) => c.length).flatMap(parte).map((c) => ({ ps: c, s: c[0].s, e: c[c.length - 1].e }));
})();
const CLAVE = new Set(['bruselas', 'eurodiputado', 'congreso', 'supremo', 'constitucional', 'libre', 'horas', 'ley', 'amnistia', 'juicio', 'votos', 'siete', 'luxemburgo', 'impensable', 'numero', 'vuelta']);
const Subs: React.FC<{ s: number }> = ({ s }) => { const i = TROZOS.findIndex((t, j) => s >= t.s - 0.12 && s < (TROZOS[j + 1] ? Math.min(TROZOS[j + 1].s - 0.12, t.e + 0.7) : t.e + 0.8)); if (i < 0) return null; const t = TROZOS[i];
  return <div style={{ position: 'absolute', left: 130, right: 130, top: 1218, textAlign: 'center', fontFamily: UI, fontWeight: 800, fontSize: 54, lineHeight: 1.18, letterSpacing: -0.9, textShadow: '0 3px 14px rgba(0,0,0,.85)', textWrap: 'balance' as any }}>{t.ps.map((p, j) => { const ya = s >= p.s - 0.05, cv = CLAVE.has(nrm(p.w)); return <span key={j} style={{ color: ya ? (cv ? AMA : BL) : 'rgba(255,255,255,.42)' }}>{p.w}{j < t.ps.length - 1 ? ' ' : ''}</span>; })}</div>; };

const Sfx: React.FC<{ en: number; s: string; v: number }> = ({ en: t, s, v }) => <Sequence from={Math.max(0, Math.round(t * FPS_P))} durationInFrames={60}><Audio src={staticFile(`sonidos/${s}.wav`)} volume={v} /></Sequence>;

/** Protagonista: nace en su punto del mapa, crece hasta llenar la pantalla y vuelve a él. */
type G = { a: number; b: number; p: XY; id: string; vb: [number, number]; w: number; top: number; ini?: number; corte?: boolean; dx?: number };
const GRANDES: G[] = [
  { a: -1, b: T.dosmil - 0.05, p: P.bcn, id: 'PERSONAJE_PUIGDEMONT_SALUDANDO_01', vb: [600, 800], w: 850, top: 350, corte: true },
  { a: T.dosmil + 0.05, b: T.marcha - 0.1, p: P.bcn, id: 'INSTITUCION_PALAU_GENERALITAT_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.belgica - 0.2, b: T.ale - 0.35, p: P.bru, id: 'INSTITUCION_COMISION_BERLAYMONT_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.det1 - 0.1, b: T.eli - 0.25, p: P.sh, id: 'FIGURA_POLICIA_BUSTO_01', vb: [600, 800], w: 660, top: 480, corte: true },
  { a: T.euro - 0.3, b: T.ita - 0.3, p: P.est, id: 'INSTITUCION_PARLAMENTO_EUROPEO_01', vb: [900, 900], w: 960, top: 290 },
  { a: T.pisa + 0.05, b: T.ir, p: P.bcn, id: 'PERSONAJE_PUIGDEMONT_DISCURSO_ATRIL_01', vb: [600, 960], w: 740, top: 350, corte: true },
  { a: T.cong - 0.45, b: T.nov - 0.2, p: P.mad, id: 'INSTITUCION_CONGRESO_DIPUTADOS_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.sup - 0.35, b: T.unos - 0.25, p: P.mad, id: 'INSTITUCION_TRIBUNAL_SUPREMO_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.san - 0.3, b: T.otros - 0.25, p: P.mad, id: 'PERSONAJE_SANCHEZ_HABLANDO_01', vb: [600, 800], w: 800, top: 330, corte: true },
  { a: T.cons - 0.3, b: T.lux - 0.4, p: P.mad, id: 'INSTITUCION_TRIBUNAL_CONSTITUCIONAL_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.lux + 0.0, b: T.tu - 0.2, p: P.lux, id: 'INSTITUCION_TJUE_01', vb: [900, 900], w: 920, top: 345 },
];
const kG = (s: number, g: G) => Math.max(0, tw(s, g.a, g.a + 0.5, 0, 1, sale) * (1 - tw(s, g.b, g.b + 0.32)));
const Grande: React.FC<{ s: number; f: number; g: G; X: (p: XY) => XY }> = ({ s, f, g, X }) => {
  const k = kG(s, g); if (k <= 0.01) return null; const h = (g.w * g.vb[1]) / g.vb[0], alto = g.corte ? 1205 - g.top : h, o = X(g.p), cy = g.top + alto / 2, q = Math.min(1, k);
  const m = g.corte ? 260 : 0; // margen para que ningún brazo se corte
  const deriva = 1 + 0.018 * Math.max(0, s - g.a);
  return <div style={{ position: 'absolute', left: 540 - g.w / 2 - m + (o[0] - 540) * (1 - q), top: g.top + (o[1] - cy) * (1 - q), width: g.w + 2 * m, height: alto, overflow: g.corte ? 'hidden' : 'visible', opacity: Math.min(1, k * 3), transform: `scale(${(0.05 + 0.95 * k) * deriva})`, transformOrigin: g.corte ? '50% 100%' : '50% 60%', filter: 'drop-shadow(0 26px 34px rgba(0,0,0,.55))', WebkitMaskImage: g.corte ? 'linear-gradient(#000 88%, transparent)' : undefined }}>
    <svg viewBox={`0 0 ${g.vb[0]} ${g.vb[1]}`} width={g.w} height={h} style={{ display: 'block', overflow: 'visible', marginLeft: m }}><Activo id={g.id} f={Math.max(0, Math.round((s - g.a) * 30)) + 6} /></svg></div>;
};
const Objeto: React.FC<{ s: number; a: number; b: number; id: string; w: number; x: number; y: number; rot?: number; f?: number }> = ({ s, a, b, id, w, x, y, rot = 0, f = 60 }) => { const k = tw(s, a, a + 0.35, 0, 1, sale) * (1 - tw(s, b, b + 0.25)); return k <= 0.01 ? null : <svg viewBox="0 0 600 600" width={w} height={w} style={{ position: 'absolute', left: x - w / 2, top: y - w / 2, transform: `scale(${k}) rotate(${rot}deg)`, overflow: 'visible', filter: 'drop-shadow(0 16px 20px rgba(0,0,0,.5))' }}><Activo id={id} f={f} /></svg>; };
/** Sello que golpea: rojo o verde. */
const Sello: React.FC<{ s: number; a: number; b: number; t: string; c: string; y?: number; z?: number }> = ({ s, a, b, t, c, y = 1080, z = 92 }) => { const k = tw(s, a, a + 0.16, 0, 1, Easing.in(Easing.quad)), o = k * (1 - tw(s, b, b + 0.2)); return o <= 0 ? null : <div style={{ position: 'absolute', left: 0, right: 0, top: y - z * 0.7, display: 'flex', justifyContent: 'center', opacity: o, transform: `scale(${1.7 - 0.7 * k}) rotate(-5deg)` }}><span style={{ fontFamily: COND, fontWeight: 800, fontSize: z, lineHeight: 1, letterSpacing: 2, color: BL, background: c, border: '7px solid #fff', padding: '8px 34px 14px', boxShadow: '0 16px 40px rgba(0,0,0,.5)', whiteSpace: 'nowrap' }}>{t}</span></div>; };
const Acuerdo: React.FC<{ s: number }> = ({ s }) => { const k = tw(s, T.acu - 0.15, T.acu + 0.3, 0, 1, sale) * (1 - tw(s, T.otros - 0.3, T.otros)); return k <= 0 ? null : <div style={{ position: 'absolute', left: 270, top: 905, width: 540, height: 300, background: '#FBF8F0', transform: `scale(${k}) rotate(-2deg)`, boxShadow: '0 26px 60px rgba(0,0,0,.6)', padding: '24px 42px', boxSizing: 'border-box', color: '#1c1c1c', fontFamily: SERIF }}><div style={{ fontSize: 30, borderBottom: '3px solid #1c1c1c', paddingBottom: 10 }}>9 de noviembre de 2023</div><div style={{ fontSize: 66, lineHeight: 1.02, marginTop: 22 }}>Acuerdo PSOE&#8209;Junts</div><div style={{ fontSize: 48, marginTop: 20 }}><span style={{ background: AMA, padding: '2px 12px' }}>Ley de amnistía</span></div><div style={{ position: 'absolute', left: 42, bottom: 10, fontFamily: UI, fontSize: 19, color: '#857F70' }}>Recreación</div></div>; };
/** Cabecera de cada parada: quién manda en ese momento. */
const CAB: [number, number, string, string][] = [
  [T.dosmil + 0.1, T.marcha, 'Generalitat', 'Artículo 155'], [T.belgica - 0.05, T.ale - 0.3, 'Bruselas', 'Sede de la Unión Europea'],
  [T.ale + 0.1, T.eli - 0.25, 'Alemania', '25 de marzo de 2018'], [T.eli + 0.15, T.ita - 0.3, 'Parlamento Europeo', 'Elecciones de 2019'], [T.ita + 0.1, T.v24 - 0.25, 'Italia', '23 de septiembre de 2021'],
  [T.pisa, T.ir - 0.05, 'Barcelona', '8 de agosto de 2024'], [T.cong - 0.3, T.amn - 0.3, 'Congreso', '177 votos a favor, 172 en contra'],
  [T.sup - 0.2, T.unos - 0.3, 'Tribunal Supremo', '23 de noviembre de 2026'],
  [T.unos - 0.05, T.san - 0.25, 'Impunidad', 'Lo que dicen unos'], [T.san - 0.15, T.otros - 0.25, 'Siete votos', 'Investidura de noviembre de 2023'],
  [T.otros - 0.05, T.cons - 0.25, 'Pasar página', 'Lo que dicen otros'], [T.cons - 0.15, T.lux - 0.4, 'Constitucional', '26 de junio de 2025'], [T.lux - 0.05, T.tu - 0.3, 'Tribunal de Justicia UE', '16 de julio de 2026'],
];

const Ley: React.FC<{ s: number }> = ({ s }) => {
  const k = tw(s, T.amn - 0.3, T.amn + 0.25), v = tw(s, T.nov - 0.35, T.nov + 0.45); if (k <= 0 || v >= 1) return null; const c = tw(s, T.amn + 0.3, T.amn + 0.8);
  return <div style={{ position: 'absolute', left: 170, top: 318, width: 740, height: 800, background: '#FBF8F0', boxShadow: '0 30px 80px rgba(0,0,0,.6)', opacity: k * (1 - tw(s, T.nov + 0.2, T.nov + 0.45)), transform: `translate(${v * -10}px, ${(1 - k) * 160 + v * 120}px) scale(${(0.3 + 0.7 * k + 0.03 * tw(s, T.amn, T.nov)) * (1 - 0.86 * v)})`, padding: '52px 58px', boxSizing: 'border-box', color: '#1c1c1c' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: SERIF, fontSize: 30, borderBottom: '3px solid #1c1c1c', paddingBottom: 14 }}><span>BOLETÍN OFICIAL DEL ESTADO</span><span>11 jun. 2024</span></div>
    <div style={{ fontFamily: SERIF, fontSize: 60, lineHeight: 1.12, marginTop: 36, position: 'relative' }}>Ley Orgánica 1/2024, de 10 de junio, <span style={{ position: 'relative', whiteSpace: 'nowrap' }}>de amnistía<svg viewBox="0 0 300 90" preserveAspectRatio="none" style={{ position: 'absolute', left: -18, top: -10, width: 'calc(100% + 36px)', height: 92, overflow: 'visible' }}><path d="M40 20 C120 -8 290 0 292 44 C292 88 60 96 14 62 C-14 36 60 4 180 8" fill="none" stroke={ROJO} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${c} 2`} /></svg></span> para la normalización institucional, política y social en Cataluña.</div>
    {[1, 0.94, 0.98, 0.9, 0.55].map((w, i) => <div key={i} style={{ height: 11, width: `${w * 100}%`, background: '#D9D3C4', marginTop: i ? 17 : 40 }} />)}
    <div style={{ position: 'absolute', left: 58, bottom: 26, fontFamily: UI, fontSize: 21, color: '#857F70' }}>Recreación del título de la ley</div>
  </div>;
};

const Ventana: React.FC<{ s: number }> = ({ s }) => {
  const k = tw(s, T.tu - 0.1, T.tu + 0.5); if (k <= 0) return null; const G = ['Impensable', 'Radical', 'Aceptable', 'Sensato', 'Popular', 'Ley'];
  const m = interpolate(s, [T.uno, T.uno + 0.3, T.seis, T.seis + 0.3], [0, 0, 5, 5], { ...cl, easing: io }), todo = tw(s, T.num - 0.1, T.num + 0.4), kf = tw(s, T.num, T.num + 0.5), A = 134;
  return <AbsoluteFill style={{ opacity: k }}>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,rgba(8,12,24,.80),rgba(8,12,24,.88))' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: COND, fontWeight: 800, fontSize: 104, lineHeight: 0.98, color: BL }}>LA AMNISTÍA<div style={{ color: AMA }}>¿DÓNDE LA PONES TÚ?</div></div>
    <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: 'absolute', left: 0, top: 640 }}>
      {G.map((g, i) => { const q = tw(s, T.tu + 0.3 + i * 0.09, T.tu + 0.65 + i * 0.09, 0, 1, sale), on = todo > 0 || Math.round(m) === i; return <g key={g} transform={`translate(${540 + (i - 2.5) * A} 110) scale(${q})`}><rect x={-60} y={-86} width={120} height={172} rx={10} fill={on ? '#1C3488' : '#13204A'} stroke="#5C75B8" strokeWidth={2.5} /><text textAnchor="middle" y={32} fontFamily={COND} fontWeight={800} fontSize={92} fill={BL}>{i + 1}</text><text textAnchor="middle" y={128} fontFamily={COND} fontWeight={700} fontSize={31} fill={on ? AMA : '#C9D2E6'}>{g}</text></g>; })}
      {s > T.uno - 0.1 && <rect x={540 + (m - 2.5) * A * (1 - todo) - 68 - 335 * todo} y={16} width={136 + 670 * todo} height={188} rx={14} fill="none" stroke={AMA} strokeWidth={9} />}
    </svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, textAlign: 'center', opacity: kf, transform: `translateY(${(1 - kf) * 20}px)` }}><span style={{ fontFamily: COND, fontWeight: 800, fontSize: 58, background: AMA, color: NAVY, padding: '8px 30px 12px' }}>COMENTA TU NÚMERO</span>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, marginTop: 340 }}><Marco tam={62} tinta="#fff" azul={AMA} /><span style={{ fontFamily: SERIF, fontSize: 50, color: BL }}>El Despacho de Overton</span></div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 25, color: '#C9D2E6', marginTop: 12 }}>Medio neutral · Sin afiliación a partidos · Solo datos</div></div>
  </AbsoluteFill>;
};

const Marca: React.FC<{ s: number; ano: string; kA: number }> = ({ s, ano, kA }) => <>
    <div style={{ position: 'absolute', right: 140, top: 236, borderLeft: `7px solid ${AMA}`, paddingLeft: 16, fontFamily: COND, fontWeight: 800, fontSize: 84, lineHeight: 0.86, color: BL, opacity: 1 - tw(s, T.tu - 0.3, T.tu), textShadow: '0 3px 14px rgba(0,0,0,.6)', overflow: 'hidden', height: 74 }}><div style={{ transform: `translateY(${(1 - kA) * 50}px)`, opacity: 0.25 + 0.75 * kA }}>{ano}</div></div>
    <div style={{ position: 'absolute', left: 140, top: 240, display: 'flex', alignItems: 'center', gap: 12, opacity: 1 - tw(s, T.tu - 0.3, T.tu) }}><Marco tam={46} tinta="#fff" azul={AMA} /><span style={{ fontFamily: SERIF, fontSize: 32, lineHeight: 0.95, color: BL, textShadow: '0 2px 10px rgba(0,0,0,.7)' }}>El Despacho<br />de Overton</span></div>
</>;

export const Puigdemont: React.FC = () => {
  const f = useCurrentFrame(), s = f / FPS_P; const [cx, cy, z] = camara(s);
  const X = (p: XY): XY => [FX + (p[0] - cx) * z, FY + (p[1] - cy) * z];
  const AL = P.alg;
  const ESP = s < 1.3 ? tw(s, 0, 1.3, 0.13, 0.5, Easing.inOut(Easing.quad)) : tw(s, 1.3, 2.4, 0.5, 1), espOp = 1 - 0.6 * tw(s, T.belgica - 0.4, T.belgica + 0.2) + 0.6 * tw(s, T.v24, T.pisa);
  const ruta = (a: XY, b: XY, c: number): string => { const A = X(a), B = X(b), mx = (A[0] + B[0]) / 2 + (B[1] - A[1]) * c, my = (A[1] + B[1]) / 2 - (B[0] - A[0]) * c; return `M${A} Q${mx} ${my} ${B}`; };
  const R: [XY, XY, number, number, number, number][] = [
    [P.bcn, P.bru, 0.14, T.marcha, T.belgica - 0.1, T.v24 - 0.1], [P.bru, P.sh, 0.16, T.ale - 0.35, T.ale + 0.35, T.v24 - 0.1], [P.sh, P.est, 0.1, T.eli - 0.25, T.eli + 0.45, T.v24 - 0.1], [P.est, AL, -0.12, T.ita - 0.3, T.ita + 0.45, T.v24 - 0.1],
    [P.bru, P.bcn, 0.14, T.v24 - 0.2, T.pisa, T.cambia - 0.1], [P.bcn, P.bru, 0.14, T.ir, T.ir + 0.8, T.cambia - 0.1], [P.mad, P.lux, -0.12, T.casi + 0.45, T.lux + 0.15, T.tu],
  ];
  const ANOS: [number, string][] = [[-9, '2026'], [T.dosmil, '2017'], [T.ale, '2018'], [T.eli, '2019'], [T.ita, '2021'], [T.v24, '2024'], [T.nov, '2026'], [T.unos, '2023'], [T.otros, '2025'], [T.lux - 0.1, '2026']];
  const aA = ANOS.filter(([q]) => q - 0.1 <= s).pop()!, ano = aA[1], kA = tw(s, aA[0] - 0.1, aA[0] + 0.2, 0, 1, suave);
  const foco = Math.max(...GRANDES.map((g) => Math.min(1, kG(s, g))), tw(s, T.amn - 0.3, T.amn) * (1 - tw(s, T.nov - 0.2, T.nov + 0.3)));
  const viaje: [number, number, XY, XY][] = [[T.marcha, T.belgica - 0.1, P.bcn, P.bru], [T.v24 - 0.2, T.pisa, P.bru, P.bcn], [T.ir, T.ir + 0.8, P.bcn, P.bru]];
  const vj = viaje.find(([a, b]) => s >= a - 0.25 && s <= b + 0.55), caraP: XY = vj ? (() => { const e = tw(s, vj[0], vj[1]); return [vj[2][0] + (vj[3][0] - vj[2][0]) * e, vj[2][1] + (vj[3][1] - vj[2][1]) * e] as XY; })() : P.bcn;
  const caraOp = vj ? tw(s, vj[0] - 0.15, vj[0] + 0.05) * (1 - tw(s, vj[1] + (vj[0] === T.ir ? 0.3 : 0), vj[1] + (vj[0] === T.ir ? 0.5 : 0.2))) : 0;
  return <AbsoluteFill style={{ background: '#CDBE9F', overflow: 'hidden' }}>
    <style>{[500, 700, 800].map((w) => `@font-face{font-family:Inter;font-weight:${w};src:url(${staticFile(`fuentes/inter-latin-${w}-normal.woff2`)})}`).join('') + [700, 800].map((w) => `@font-face{font-family:'Barlow Condensed';font-weight:${w};src:url(${staticFile(`fuentes/barlow-condensed-latin-${w}-normal.woff2`)})}`).join('') + `@font-face{font-family:'Instrument Serif';src:url(${staticFile('fuentes/instrument-serif-latin-400-normal.woff2')})}`}</style>
    {/* Mundo */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: MW, height: MH, transformOrigin: '0 0', transform: `translate(${FX - cx * z}px,${FY - cy * z}px) scale(${z})` }}>
      <Img src={staticFile('mapa/base.jpg')} style={{ position: 'absolute', width: MW, height: MH }} />
      <svg width={MW} height={MH} style={{ position: 'absolute' }}><path d={datos.bordes} fill="none" stroke="#D8CDB4" strokeOpacity={0.42} strokeWidth={1.8 / z} strokeLinejoin="round" /></svg>
      <Bandera id="ESP" de={P.bcn} k={ESP} op={espOp} z={z} />
      <Bandera id="BEL" de={P.bru} k={tw(s, T.belgica - 0.5, T.belgica + 0.3)} op={1 - tw(s, T.eli, T.eli + 0.5)} z={z} />
      <Bandera id="DEU" de={P.sh} k={tw(s, T.ale - 0.15, T.ale + 0.7)} op={1 - tw(s, T.eli, T.eli + 0.5)} z={z} />
      <Bandera id="UE" de={P.est} k={tw(s, T.eli - 0.1, T.euro + 0.4)} op={1 - tw(s, T.ita, T.ita + 0.4)} z={z} />
      <Bandera id="ITA" de={AL} k={tw(s, T.ita - 0.05, T.ita + 0.8)} op={1 - tw(s, T.v24, T.pisa)} z={z} />
      <Bandera id="UE" de={P.lux} k={tw(s, T.lux - 0.1, T.choque + 0.6)} op={1 - tw(s, T.tu - 0.1, T.tu + 0.6)} z={z} />
      <Bandera id="LUX" de={P.lux} k={tw(s, T.lux - 0.4, T.lux + 0.1)} z={z} />
    </div>
    {/* Velos: viñeta y banda de lectura */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 62% at 50% 42%, transparent 55%, rgba(10,10,14,.5) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(10,10,14,.62) 0, rgba(10,10,14,.22) 420px, transparent 560px, transparent 1060px, rgba(10,10,14,.80) 1200px, rgba(10,10,14,.80) 1370px, rgba(10,10,14,.35) 1560px, rgba(10,10,14,.6) 1920px)' }} />
    {/* Rutas y fichas */}
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <defs><filter id="desenf" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      {R.map(([a, b, c, t0, t1, tf], i) => { const k = tw(s, t0, t1), o = 1 - tw(s, tf, tf + 0.35); if (k <= 0 || o <= 0) return null; const d = ruta(a, b, c); return <g key={i} opacity={o}><path d={d} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={13} pathLength={1} strokeDasharray={`${k} 2`} /><path d={d} fill="none" stroke={AMA} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 2`} /></g>; })}
      {[P.bcn, P.bru, P.sh, P.est, AL, P.mad, P.lux].map((p, i) => { const q = X(p), on = [s < T.cambia, s > T.belgica - 0.3 && s < T.cambia, s > T.ale && s < T.v24, s > T.eli && s < T.v24, s > T.ita && s < T.v24, s > T.cambia && s < T.tu, s > T.lux - 0.3 && s < T.tu][i]; return on ? <g key={i} transform={`translate(${q[0]} ${q[1]})`}><circle r={16 + 22 * ((s * 1.1) % 1)} fill="none" stroke={AMA} strokeWidth={4} opacity={1 - ((s * 1.1) % 1)} /><circle r={11} fill={AMA} stroke={TINTA} strokeWidth={5} /></g> : null; })}
      <Ficha p={X(caraP)} tipo="cara" r={92} k={1} op={caraOp} f={f} />
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 46% at 50% 44%, rgba(9,14,30,.36), rgba(9,14,30,.64))', opacity: foco }} />
    <Marca s={s} ano={ano} kA={kA} />
    {GRANDES.map((g) => <Grande key={g.id} s={s} f={f} g={g} X={X} />)}
    <Titular a="Se fue en 2017." b="Vuelve sin juicio." k={1 - tw(s, T.dosmil - 0.1, T.dosmil + 0.1)} />
    {CAB.map(([a, b, x, y]) => <Titular key={a} a={x} b={y} s={x.length > 15 ? 96 : 118} sb={52} k={tw(s, a, a + 0.25, 0, 1, suave) * (1 - tw(s, b, b + 0.2))} />)}
    <Sello s={s} a={T.destituye} b={T.marcha - 0.15} t="DESTITUIDO" c={ROJO} />
    <Objeto s={s} a={T.det1 + 0.15} b={T.libre1 - 0.05} id="OBJETO_ESPOSAS_01" w={620} x={540} y={1020} />
    <Sello s={s} a={T.libre1} b={T.eli - 0.3} t="LIBRE" c={VERDE} />
    <Sello s={s} a={T.euro + 0.1} b={T.ita - 0.35} t="EURODIPUTADO" c="#1C47B8" />
    <Objeto s={s} a={T.det2 - 0.1} b={T.libre2 - 0.05} id="OBJETO_ESPOSAS_01" w={900} x={540} y={860} rot={-6} />
    <Sello s={s} a={T.libre2} b={T.v24 - 0.3} t="LIBRE OTRA VEZ" c={VERDE} y={860} z={112} />
    <Sello s={s} a={T.horas} b={T.ir - 0.1} t="UNAS HORAS" c={ROJO} />
    <Objeto s={s} a={T.causa - 0.35} b={T.unos - 0.3} id="OBJETO_MAZO_JUDICIAL_01" w={330} x={835} y={655} />
    <Sello s={s} a={T.sj} b={T.unos - 0.3} t="SIN JUICIO" c={ROJO} />
    {Array.from({ length: 7 }).map((_, i) => { const q = tw(s, T.siete + i * 0.06, T.siete + 0.3 + i * 0.06, 0, 1, sale) * (1 - tw(s, T.acu - 0.15, T.acu + 0.1)); return q > 0 ? <div key={i} style={{ position: 'absolute', left: 540 + (i - 3) * 112 - 50, top: 1010 - Math.abs(i - 3) * -9, width: 100, height: 130, background: '#FBF8F0', borderRadius: 6, transform: `scale(${q}) rotate(${(i - 3) * 4}deg)`, boxShadow: '0 12px 26px rgba(0,0,0,.5)', textAlign: 'center', fontFamily: COND, fontWeight: 800, color: NAVY }}><div style={{ fontSize: 28, marginTop: 10 }}>JUNTS</div><div style={{ fontSize: 62, lineHeight: 1 }}>{i + 1}</div></div> : null; })}
    <Acuerdo s={s} />
    <Sello s={s} a={T.casi - 0.2} b={T.lux - 0.4} t="AVALADA CASI ENTERA" c="#1C47B8" z={78} />
    <Sello s={s} a={T.choque} b={T.tu - 0.3} t="«NO SE OPONE»" c="#1C47B8" />
    <Ley s={s} /><Ventana s={s} />
    {s < T.num + 0.1 || s < FIN + 0.2 ? <Subs s={s} /> : null}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center', fontFamily: UI, fontWeight: 700, fontSize: 25, color: 'rgba(255,255,255,.8)', opacity: 1 - tw(s, T.tu - 0.3, T.tu) }}>eldespachodeoverton.es · Recreación ilustrada</div>
    <Audio src={staticFile('v/voz.wav')} /><Audio src={staticFile('v/musica.wav')} volume={0.2} />
    {VIAJES.slice(1).map((v) => <Sfx key={v[0]} en={v[0]} s="whoosh" v={0.3} />)}
    {GRANDES.slice(1).map((g) => <Sfx key={g.a} en={g.a + 0.12} s="golpe" v={0.3} />)}{[T.destituye, T.libre1, T.euro + 0.1, T.libre2, T.horas, T.sj, T.casi - 0.2, T.choque].map((q) => <Sfx key={q} en={q} s="sello" v={0.42} />)}{[T.amn - 0.2, T.siete, T.acu].map((q) => <Sfx key={q} en={q} s="papel" v={0.45} />)}
  </AbsoluteFill>;
};
