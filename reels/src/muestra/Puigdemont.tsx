// Reel 41 (29-12-2026): un solo mapa realista, banderas que se pintan y cámara que viaja entre lugares. Todo anclado a la voz.
import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { Persona, PERSONAS } from '../biblioteca';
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
  dosmil: en('En dos mil diecisiete'), belgica: en('Bélgica'), marcha: en('se marcha'), destituye: en('destituye'),
  ale: en('Alemania'), libre1: en('libre'), ita: en('Italia'), libre2: en('libre', 1),
  v24: en('En dos mil veinticuatro'), pisa: en('pisa'), horas: en('unas horas'), ir: en('Y se vuelve'),
  cambia: en('Lo que cambia'), ley: en('esta ley'), amn: en('la amnistía'), nov: en('En noviembre'), sup: en('Supremo'), sj: en('Sin juicio'),
  unos: en('Para unos'), imp: en('impunidad'), siete: en('siete votos'), acu: en('y el acuerdo'),
  otros: en('Para otros'), pag: en('página'), cons: en('Constitucional'), lux: en('Luxemburgo'), choque: en('no ve'),
  tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};

// ── Cámara: [sale, llega, x, y, zoom, bajada]. Se aleja a mitad de viaje y vuelve a bajar ──
type V = [number, number, number, number, number, number];
const ES: XY = [2140, 5560];
const VIAJES: V[] = [
  [-1, 0, P.bcn[0] - 120, P.bcn[1] + 40, 0.86, 0],
  [T.dosmil + 1.6, T.belgica - 0.1, P.bru[0], P.bru[1] + 10, 1.25, 0.5],
  [T.ale - 0.45, T.ale + 0.75, 4380, 2330, 0.52, 0.12],
  [T.ita - 0.45, T.ita + 0.85, 4560, 5060, 0.44, 0.18],
  [T.v24 - 0.3, T.pisa + 0.1, P.bcn[0] - 60, P.bcn[1] + 20, 1.0, 0.25],
  [T.ir - 0.1, T.ir + 0.9, 3150, 4116, 0.3, 0],
  [T.cambia - 0.3, T.ley, P.mad[0] + 60, P.mad[1] - 60, 0.62, 0.1],
  [T.nov - 0.3, T.sup, P.mad[0] + 40, P.mad[1] + 30, 0.85, 0],
  [T.unos - 0.35, T.unos + 0.7, ES[0], ES[1] - 330, 0.41, 0],
  [T.cons + 0.8, T.lux + 0.45, 3599, 3000, 1.5, 0.45],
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
        {tipo === 'cara' && <><rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#C9B88F" /><g transform={`translate(0 ${r * 0.12}) scale(${r / 104})`}><Persona fi={PERSONAS.puigdemont} pose="parado" gesto="sonrisa" f={f * 2} /></g></>}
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
const Titular: React.FC<{ a: string; b?: string; ca?: string; cb?: string; k: number; y?: number; s?: number }> = ({ a, b, ca = AMA, cb = BL, k, y = 372, s = 92 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: COND, fontWeight: 800, fontSize: s, lineHeight: 0.98, letterSpacing: 0.5, textTransform: 'uppercase', opacity: Math.min(1, k), transform: `translateY(${(1 - Math.min(1, k)) * 26}px)`, textShadow: '0 4px 22px rgba(0,0,0,.75), 0 2px 4px rgba(0,0,0,.8)' }}><div style={{ color: ca }}>{a}</div>{b && <div style={{ color: cb }}>{b}</div>}</div>;

// ── Subtítulos: dos líneas, lo que falta en gris ──
const NUM: [RegExp, string][] = [[/dos mil diecisiete/i, '2017'], [/dos mil veinticuatro/i, '2024']];
type Tr = { ps: Pal[]; s: number; e: number };
const TROZOS: Tr[] = (() => {
  const ps: Pal[] = []; for (let i = 0; i < PAL.length; i++) { const tres = PAL.slice(i, i + 3); const m = NUM.find(([r]) => tres.length === 3 && r.test(tres.map((p) => p.w).join(' '))); if (m) { ps.push({ w: tres.map((p) => p.w).join(' ').replace(m[0], m[1]), s: tres[0].s, e: tres[2].e }); i += 2; } else ps.push(PAL[i]); }
  const out: Tr[] = []; let c: Pal[] = []; const cierra = () => { if (c.length) out.push({ ps: c, s: c[0].s, e: c[c.length - 1].e }); c = []; };
  ps.forEach((p, i) => { c.push(p); const l = c.map((x) => x.w).join(' ').length, sig = ps[i + 1]; if (/[.?!…]$/.test(p.w) || (/[,:]$/.test(p.w) && l > 16) || (l > 32) || (sig && l + sig.w.length > 38)) cierra(); }); cierra(); return out;
})();
const CLAVE = new Set(['belgica', 'libre', 'horas', 'ley', 'amnistia', 'juicio', 'votos', 'siete', 'luxemburgo', 'impensable', 'numero', 'vuelta']);
const Subs: React.FC<{ s: number }> = ({ s }) => { const i = TROZOS.findIndex((t, j) => s >= t.s - 0.12 && s < (TROZOS[j + 1] ? Math.min(TROZOS[j + 1].s - 0.12, t.e + 0.7) : t.e + 0.8)); if (i < 0) return null; const t = TROZOS[i];
  return <div style={{ position: 'absolute', left: 130, right: 130, top: 1218, textAlign: 'center', fontFamily: UI, fontWeight: 800, fontSize: 54, lineHeight: 1.18, letterSpacing: -0.9, textShadow: '0 3px 14px rgba(0,0,0,.85)', textWrap: 'balance' as any }}>{t.ps.map((p, j) => { const ya = s >= p.s - 0.05, cv = CLAVE.has(nrm(p.w)); return <span key={j} style={{ color: ya ? (cv ? AMA : BL) : 'rgba(255,255,255,.42)' }}>{p.w}{j < t.ps.length - 1 ? ' ' : ''}</span>; })}</div>; };

const Sfx: React.FC<{ en: number; s: string; v: number }> = ({ en: t, s, v }) => <Sequence from={Math.max(0, Math.round(t * FPS_P))} durationInFrames={60}><Audio src={staticFile(`sonidos/${s}.wav`)} volume={v} /></Sequence>;

const Posturas: React.FC<{ s: number }> = ({ s }) => {
  const out = tw(s, T.tu - 0.45, T.tu, 0, 1);
  const C = (x: number, t0: number, cab: string, tit: string, li: [number, string, string][]) => { const k = tw(s, t0 - 0.1, t0 + 0.4, 0, 1, suave); if (k <= 0) return null;
    return <div key={cab} style={{ position: 'absolute', left: x, top: 322, width: 392, height: 392, background: 'rgba(11,24,56,.95)', borderTop: `8px solid ${AMA}`, boxShadow: '0 22px 50px rgba(0,0,0,.5)', opacity: k * (1 - out), transform: `translateY(${(1 - k) * -40 - out * 60}px)`, padding: '20px 26px', boxSizing: 'border-box', color: BL, fontFamily: COND }}>
      <div style={{ fontSize: 30, letterSpacing: 2, fontWeight: 700, color: '#B9C4DE' }}>{cab}</div><div style={{ fontSize: 62, lineHeight: 1, fontWeight: 800, color: AMA, marginTop: 4, whiteSpace: 'nowrap' }}>{tit}</div>
      {li.map(([t1, a, b]) => { const q = tw(s, t1, t1 + 0.35, 0, 1, suave); return <div key={a} style={{ marginTop: 18, opacity: q, transform: `translateX(${(1 - q) * -20}px)`, borderLeft: '5px solid #5C75B8', paddingLeft: 14 }}><div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.02 }}>{a}</div><div style={{ fontSize: 29, fontWeight: 700, color: '#C9D2E6', lineHeight: 1.1 }}>{b}</div></div>; })}
    </div>; };
  return <>{C(136, T.unos, 'PARA UNOS', 'IMPUNIDAD', [[T.siete, '7 VOTOS DE JUNTS', 'Investidura, nov. 2023'], [T.acu + 0.3, 'EN EL ACUERDO', 'PSOE-Junts, 9 nov. 2023']])}
    {C(552, T.otros, 'PARA OTROS', 'PASAR PÁGINA', [[T.cons, 'CONSTITUCIONAL', 'Avalada, salvo dos puntos'], [T.lux + 0.2, 'TRIBUNAL DE LA UE', '«No se opone», jul. 2026']])}</>;
};

const Ley: React.FC<{ s: number }> = ({ s }) => {
  const k = tw(s, T.ley - 0.35, T.ley + 0.35), v = tw(s, T.nov - 0.35, T.nov + 0.45); if (k <= 0 || v >= 1) return null; const c = tw(s, T.amn + 0.15, T.amn + 0.75);
  return <div style={{ position: 'absolute', left: 170, top: 318, width: 740, height: 800, background: '#FBF8F0', boxShadow: '0 30px 80px rgba(0,0,0,.6)', opacity: k * (1 - tw(s, T.nov + 0.2, T.nov + 0.45)), transform: `translate(${v * -10}px, ${(1 - k) * 60 + v * 120}px) scale(${(0.94 + 0.06 * k + 0.03 * tw(s, T.ley, T.nov)) * (1 - 0.86 * v)})`, padding: '52px 58px', boxSizing: 'border-box', color: '#1c1c1c' }}>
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

export const Puigdemont: React.FC = () => {
  const f = useCurrentFrame(), s = f / FPS_P; const [cx, cy, z] = camara(s);
  const X = (p: XY): XY => [FX + (p[0] - cx) * z, FY + (p[1] - cy) * z];
  const D: XY = [P.sh[0], P.sh[1] + 40], AL = P.alg;
  const ESP = s < 1.3 ? tw(s, 0, 1.3, 0.13, 0.5, Easing.inOut(Easing.quad)) : tw(s, 1.3, 2.4, 0.5, 1), espOp = 1 - 0.55 * tw(s, T.belgica - 0.4, T.belgica + 0.4) + 0.55 * tw(s, T.v24, T.pisa);
  const ruta = (a: XY, b: XY, c: number): string => { const A = X(a), B = X(b), mx = (A[0] + B[0]) / 2 + (B[1] - A[1]) * c, my = (A[1] + B[1]) / 2 - (B[0] - A[0]) * c; return `M${A} Q${mx} ${my} ${B}`; };
  const R: [XY, XY, number, number, number, number][] = [
    [P.bcn, P.bru, 0.14, T.dosmil + 1.7, T.belgica, T.v24 - 0.1], [P.bru, D, 0.16, T.ale - 0.35, T.ale + 0.6, T.v24 - 0.1], [P.bru, AL, -0.14, T.ita - 0.35, T.ita + 0.75, T.v24 - 0.1],
    [P.bru, P.bcn, 0.14, T.v24 - 0.2, T.pisa, T.cambia], [P.bcn, P.bru, 0.14, T.ir, T.ir + 0.9, T.cambia],
  ];
  const ano = s < T.dosmil - 0.1 ? '2026' : s < T.ale - 0.1 ? '2017' : s < T.ita - 0.1 ? '2018' : s < T.v24 - 0.1 ? '2021' : s < T.nov - 0.1 ? '2024' : s < T.unos - 0.1 ? '2026' : s < T.otros - 0.1 ? '2023' : s < T.lux - 0.2 ? '2025' : '2026';
  const cambio = [T.dosmil, T.ale, T.ita, T.v24, T.nov, T.unos, T.otros, T.lux - 0.1].map((t) => t - 0.1).filter((t) => t <= s).pop() ?? -1, kA = tw(s, cambio, cambio + 0.3, 0, 1, suave);
  const oscuro = tw(s, T.ley - 0.4, T.ley + 0.2) * (1 - tw(s, T.nov - 0.2, T.nov + 0.5));
  const pasos: [number, XY][] = [[T.dosmil + 1.7, P.bcn], [T.belgica, P.bru], [T.v24 - 0.2, P.bru], [T.pisa, P.bcn], [T.ir, P.bcn], [T.ir + 0.9, P.bru]];
  const act = pasos.filter(([t]) => t <= s).length; const caraP: XY = act === 0 ? P.bcn : act >= pasos.length ? P.bru : act % 2 ? (() => { const [a, A] = pasos[act - 1], [b, B] = pasos[act], e = tw(s, a, b); return [A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e] as XY; })() : pasos[act - 1][1];
  const caraOp = 1 - tw(s, T.ale - 0.5, T.ale - 0.15) + tw(s, T.v24 - 0.5, T.v24 - 0.2) - tw(s, T.cambia - 0.2, T.cambia + 0.2);
  return <AbsoluteFill style={{ background: '#CDBE9F', overflow: 'hidden' }}>
    <style>{[500, 700, 800].map((w) => `@font-face{font-family:Inter;font-weight:${w};src:url(${staticFile(`fuentes/inter-latin-${w}-normal.woff2`)})}`).join('') + [700, 800].map((w) => `@font-face{font-family:'Barlow Condensed';font-weight:${w};src:url(${staticFile(`fuentes/barlow-condensed-latin-${w}-normal.woff2`)})}`).join('') + `@font-face{font-family:'Instrument Serif';src:url(${staticFile('fuentes/instrument-serif-latin-400-normal.woff2')})}`}</style>
    {/* Mundo */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: MW, height: MH, transformOrigin: '0 0', transform: `translate(${FX - cx * z}px,${FY - cy * z}px) scale(${z})` }}>
      <Img src={staticFile('mapa/base.jpg')} style={{ position: 'absolute', width: MW, height: MH }} />
      <svg width={MW} height={MH} style={{ position: 'absolute' }}><path d={datos.bordes} fill="none" stroke="#D8CDB4" strokeOpacity={0.42} strokeWidth={1.8 / z} strokeLinejoin="round" /></svg>
      <Bandera id="ESP" de={P.bcn} k={ESP} op={espOp} z={z} />
      <Bandera id="BEL" de={P.bru} k={tw(s, T.belgica - 0.35, T.belgica + 0.6)} op={1 - 0.45 * tw(s, T.ale, T.ale + 0.5) - 0.55 * tw(s, T.cambia - 0.3, T.cambia + 0.2)} z={z} />
      <Bandera id="DEU" de={D} k={tw(s, T.ale - 0.1, T.ale + 1.1)} op={1 - 0.55 * tw(s, T.ita, T.ita + 0.5) - 0.45 * tw(s, T.v24, T.pisa)} z={z} />
      <Bandera id="ITA" de={AL} k={tw(s, T.ita - 0.05, T.ita + 1.2)} op={1 - tw(s, T.v24, T.pisa)} z={z} />
      <Bandera id="LUX" de={P.lux} k={tw(s, T.lux - 0.1, T.lux + 0.6)} z={z} />
    </div>
    {/* Velos: viñeta y banda de lectura */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 62% at 50% 42%, transparent 55%, rgba(10,10,14,.5) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(10,10,14,.62) 0, rgba(10,10,14,.22) 420px, transparent 560px, transparent 1060px, rgba(10,10,14,.80) 1200px, rgba(10,10,14,.80) 1370px, rgba(10,10,14,.35) 1560px, rgba(10,10,14,.6) 1920px)' }} />
    {/* Rutas y fichas */}
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <defs><filter id="desenf" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      {R.map(([a, b, c, t0, t1, tf], i) => { const k = tw(s, t0, t1), o = 1 - tw(s, tf, tf + 0.35); if (k <= 0 || o <= 0) return null; const d = ruta(a, b, c); return <g key={i} opacity={o}><path d={d} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={13} pathLength={1} strokeDasharray={`${k} 2`} /><path d={d} fill="none" stroke={AMA} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 2`} /></g>; })}
      <Ficha p={X(D)} tipo="DEU" k={tw(s, T.ale + 0.35, T.ale + 0.75, 0, 1, sale)} op={1 - tw(s, T.v24 - 0.3, T.v24)} rot="ALEMANIA · 25 MAR 2018" sub={s < T.libre1 - 0.05 ? 'DETENIDO' : 'LIBRE'} subC={s < T.libre1 - 0.05 ? ROJO : VERDE} f={f} />
      <Ficha p={X(AL)} tipo="ITA" k={tw(s, T.ita + 0.45, T.ita + 0.85, 0, 1, sale)} op={1 - tw(s, T.v24 - 0.3, T.v24)} rot="CERDEÑA · 23 SEP 2021" sub={s < T.libre2 - 0.05 ? 'DETENIDO' : 'LIBRE'} subC={s < T.libre2 - 0.05 ? ROJO : VERDE} f={f} />
      <Ficha p={X(caraP)} tipo="cara" r={104} k={1} op={Math.max(0, Math.min(1, caraOp))} rot={act < 1 ? 'CARLES PUIGDEMONT' : act < 2 ? undefined : act < 3 ? 'BÉLGICA · OCT 2017' : act === 4 ? 'BARCELONA · 8 AGO 2024' : undefined} f={f} />
      <Ficha p={X(P.mad)} tipo="juez" r={84} k={tw(s, T.sup - 0.35, T.sup + 0.1, 0, 1, sale)} op={1 - tw(s, T.unos - 0.4, T.unos)} rot="TRIBUNAL SUPREMO · 23 NOV 2026" sub="CAUSA ARCHIVADA" subC={VERDE} f={f} />
      <Ficha p={X([P.mad[0], P.mad[1] - 60])} tipo="ESP" r={56} k={tw(s, T.unos + 0.3, T.unos + 0.7, 0, 1, sale)} op={1 - tw(s, T.cons - 0.35, T.cons - 0.1)} f={f} />
      <Ficha p={X([P.mad[0], P.mad[1] - 60])} tipo="juez" r={66} k={tw(s, T.cons - 0.2, T.cons + 0.15, 0, 1, sale)} op={1 - tw(s, T.cons + 1.1, T.cons + 1.5)} rot="CONSTITUCIONAL · 26 JUN 2025" f={f} />
      {Array.from({ length: 7 }).map((_, i) => { const q = tw(s, T.siete + i * 0.07, T.siete + 0.35 + i * 0.07, 0, 1, sale), o = 1 - tw(s, T.otros - 0.3, T.otros); return q > 0 && o > 0 ? <g key={i} transform={`translate(${540 + (i - 3) * 78} 1040) scale(${q})`} opacity={o}><rect x={-30} y={-38} width={60} height={76} rx={5} fill="#FBF8F0" /><path d="M-14 0 L-3 12 L16 -12" fill="none" stroke={NAVY} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g> : null; })}
      <Ficha p={[X(P.lux)[0] - 345, X(P.lux)[1] - 110]} tipo="ue" r={74} k={tw(s, T.lux, T.lux + 0.45, 0, 1, sale)} op={1 - tw(s, T.tu - 0.3, T.tu)} rot="TJUE · 16 JUL 2026" f={f} />
    </svg>
    {/* Fecha fija */}
    <div style={{ position: 'absolute', right: 140, top: 236, borderLeft: `7px solid ${AMA}`, paddingLeft: 16, fontFamily: COND, fontWeight: 800, fontSize: 84, lineHeight: 0.86, color: BL, opacity: 1 - tw(s, T.tu - 0.3, T.tu), textShadow: '0 3px 14px rgba(0,0,0,.6)', overflow: 'hidden', height: 74 }}><div style={{ transform: `translateY(${(1 - kA) * 50}px)`, opacity: 0.25 + 0.75 * kA }}>{ano}</div></div>
    <div style={{ position: 'absolute', left: 140, top: 240, display: 'flex', alignItems: 'center', gap: 12, opacity: 1 - tw(s, T.tu - 0.3, T.tu) }}><Marco tam={46} tinta="#fff" azul={AMA} /><span style={{ fontFamily: SERIF, fontSize: 32, lineHeight: 0.95, color: BL, textShadow: '0 2px 10px rgba(0,0,0,.7)' }}>El Despacho<br />de Overton</span></div>
    <Titular a="Se fue en 2017." b="Vuelve sin juicio." k={1 - tw(s, T.dosmil + 0.2, T.dosmil + 0.5)} />
    <Titular a="Destituido" b="Artículo 155" k={tw(s, T.destituye - 0.1, T.destituye + 0.2, 0, 1, suave) * (1 - tw(s, T.marcha + 0.2, T.marcha + 0.5))} />
    <Titular a="Unas horas" b="Y se vuelve a ir" y={372 + 230 * tw(s, T.ir - 0.1, T.ir + 0.9)} k={tw(s, T.horas, T.horas + 0.2, 0, 1, suave) * (1 - tw(s, T.cambia - 0.3, T.cambia))} />
    <Titular a="Sin juicio" k={tw(s, T.sj, T.sj + 0.15, 0, 1, suave) * (1 - tw(s, T.unos - 0.35, T.unos - 0.1))} s={128} />
    <AbsoluteFill style={{ background: `rgba(8,10,16,${0.45 * oscuro})` }} />
    <Ley s={s} /><Posturas s={s} /><Ventana s={s} />
    {s < T.num + 0.1 || s < FIN + 0.2 ? <Subs s={s} /> : null}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center', fontFamily: UI, fontWeight: 700, fontSize: 25, color: 'rgba(255,255,255,.8)', opacity: 1 - tw(s, T.tu - 0.3, T.tu) }}>eldespachodeoverton.es · Recreación ilustrada</div>
    <Audio src={staticFile('v/voz.wav')} /><Audio src={staticFile('v/musica.wav')} volume={0.2} />
    {[T.dosmil + 1.7, T.ale - 0.4, T.ita - 0.4, T.v24 - 0.3, T.ir, T.cambia - 0.2, T.cons + 0.55].map((t) => <Sfx key={t} en={t} s="whoosh" v={0.32} />)}
    {[T.belgica - 0.1, T.sup, T.lux].map((t) => <Sfx key={t} en={t} s="golpe" v={0.4} />)}{[T.libre1, T.libre2, T.sj, T.num].map((t) => <Sfx key={t} en={t} s="sello" v={0.45} />)}<Sfx en={T.ley - 0.2} s="papel" v={0.5} />
  </AbsoluteFill>;
};
