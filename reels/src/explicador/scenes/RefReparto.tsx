// Escenas «referencia» para el reparto de refugiados de 2015 (25-12-2026): dedos que señalan, votación, recursos
// rebotados, contadores a cero, multa de cero euros, sala de sillas vacías, Supremo, 160 figuras y tres botones.
// La ironía va contra los Estados, nunca contra las personas refugiadas. Sin escudos oficiales ni personas reales.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Aro, Persona, Estrella } from './RefFinal';
import { Sede } from './RefGoogle';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', ORO = '#C8A85A', PIEL = '#E8B894', AZUL = '#1F45B8';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const PELO = ['#4A2F1D', '#1C1F26', '#B9803E', '#7A3B1D'], COL = ['#2F6BFF', '#F2811D', '#7A4FD0', '#1E8E3E', '#C8A85A', '#3AA6A0', '#B7472A'];
const muelle = Easing.out(Easing.back(1.7));

type P = 'HU' | 'ES' | 'PL' | 'CZ' | 'SK' | 'RO' | 'FI';
// Banderas esquemáticas, sin escudos (salvo la cruz de Eslovaquia, para no confundirla con otra)
const Band: React.FC<{ p: P; w: number }> = ({ p, w }) => { const h = w * 0.64; const t = (c: string[], v = [1, 1, 1]) => { const s = v.reduce((a, b) => a + b, 0); let y = 0; return c.map((k, i) => { const r = <rect key={i} y={y} width={w} height={h * v[i] / s + 0.5} fill={k} />; y += h * v[i] / s; return r; }); }; return <g>
  {p === 'HU' ? t(['#CE2939', '#fff', '#477050']) : p === 'ES' ? t(['#C60B1E', '#FFC400', '#C60B1E'], [1, 2, 1]) : p === 'PL' ? t(['#fff', '#DC143C'], [1, 1]) : p === 'SK' ? t(['#fff', '#0B4EA2', '#EE1C25']) : p === 'CZ' ? <>{t(['#fff', '#D7141A'], [1, 1])}<polygon points={`0,0 ${w / 2},${h / 2} 0,${h}`} fill="#11457E" /></> : p === 'RO' ? ['#002B7F', '#FCD116', '#CE1126'].map((c, i) => <rect key={c} x={i * w / 3} width={w / 3 + 0.5} height={h} fill={c} />) : <><rect width={w} height={h} fill="#fff" /><rect x={w * 0.28} width={w * 0.17} height={h} fill="#003580" /><rect y={h * 0.4} width={w} height={h * 0.24} fill="#003580" /></>}
  {p === 'SK' && <g transform={`translate(${w * 0.32} ${h * 0.5})`}><path d={`M${-w * 0.15} ${-h * 0.3} H${w * 0.15} V${h * 0.05} Q${w * 0.13} ${h * 0.28} 0 ${h * 0.36} Q${-w * 0.13} ${h * 0.28} ${-w * 0.15} ${h * 0.05}Z`} fill="#EE1C25" stroke="#fff" strokeWidth={w * 0.02} /><path d={`M0 ${-h * 0.24} V${h * 0.2} M${-w * 0.07} ${-h * 0.14} H${w * 0.07} M${-w * 0.1} ${-h * 0.02} H${w * 0.1}`} stroke="#fff" strokeWidth={w * 0.035} /></g>}
  <rect width={w} height={h} fill="none" stroke="rgba(20,30,60,.35)" strokeWidth={4} /></g>; };
// Banderín de mesa sobre peana (0,0 = base)
const Peana: React.FC<{ p: P; n: string; f: number; w?: number }> = ({ p, n, f, w = 220 }) => <g><ellipse cx={10} cy={14} rx={150} ry={30} fill="rgba(60,40,10,.28)" /><path d="M-120 0 H120 L96 -44 H-96Z" fill="#7A4B20" /><rect x={-7} y={-340} width={14} height={300} fill={ORO} /><circle cy={-346} r={15} fill={ORO} /><g transform={`translate(7 -330) skewY(${Math.sin(f / 11) * 3})`}><Band p={p} w={w} /></g><g transform="translate(0 40)"><rect x={-118} y={-34} width={236} height={68} rx={14} fill="#fff" stroke={RC.navy} strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={44} fill={RC.navy}>{n}</text></g></g>;
// Mano que señala hacia la derecha: la punta del índice en 0,0
export const Mano: React.FC<{ manga: string }> = ({ manga }) => <g><rect x={-830} y={-92} width={330} height={210} rx={20} fill={manga} /><rect x={-520} y={-76} width={54} height={178} rx={12} fill="#fff" /><path d="M-470 -60 Q-380 -84 -280 -52 L-30 -30 Q4 -26 4 0 Q4 26 -30 28 L-220 34 Q-196 98 -280 104 Q-390 112 -470 84Z" fill={PIEL} stroke="#C08A62" strokeWidth={6} strokeLinejoin="round" />{[0, 1, 2].map((i) => <path key={i} d={`M-226 ${42 + i * 20} q-52 -2 -84 4`} stroke="#C08A62" strokeWidth={6} fill="none" strokeLinecap="round" />)}<path d="M-330 -52 q60 -46 116 -16" stroke="#C08A62" strokeWidth={6} fill="none" /></g>;
const Silla: React.FC<{ c: string }> = ({ c }) => <g><path d="M-24 0 V38 M24 0 V38" stroke="#66718A" strokeWidth={6} /><rect x={-32} y={-58} width={64} height={50} rx={11} fill={c} /><rect x={-34} y={-14} width={68} height={19} rx={9} fill={c} /></g>;

// ── 1. Todos señalan a Hungría… y una mano nueva señala a España ────────────────────────────────────
export const RefDedos: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.espana ?? Math.round(dur * 0.65); const pun = Math.sin(f / 5) * 14; const sh = shake(f, t + 3, 6, 14, 14); const g = tween(f, t - 6, t + 10, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, x: 0, y: 40, rot: -0.8 }, { t: t - 8, scale: 1.04, y: 30 }, { t: t + 6, scale: 1.1, y: -20, rot: 0.6 }, { t: dur, scale: 1.06, y: -20 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(12px 20px 12px rgba(60,40,10,.3))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform="translate(450 1290)"><rect x={-350} y={-300} width={700} height={620} rx={10} fill="#FFFDF4" /><text y={-20} textAnchor="middle" fontFamily={SERIF} fontSize={74} fill={RC.tinta} opacity={1 - g}>Decisión 2015/1601</text>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-290} y={50 + i * 38} width={[580, 540, 570, 500, 340][i]} height={13} rx={6} fill="#DDD8C8" />)}</g>
          <g transform="translate(640 880) scale(1.12)"><Peana p="HU" n="Hungría" f={f} /></g>
          <g transform={`translate(${470 + pun} 660) rotate(8)`}><Mano manga={AZUL} /></g>
          <g transform={`translate(${490 - pun} 850) rotate(-9)`}><Mano manga={RC.verde} /></g>
          <g transform={`translate(300 ${1400 + (1 - tween(f, t - 6, t + 6, 0, 1, muelle)) * 900}) scale(1.16)`}><Peana p="ES" n="España" f={f + 20} /></g>
          <g transform={`translate(${800 - g * 200 + pun * 0.6} ${1010 + g * 190}) scale(-1 1) rotate(${-22 + g * 26})`}><Mano manga={ROJO} /></g>
        </g></svg>
        <Pill t="Reparto de refugiados · 2015" c={RC.navy} s={38} style={{ left: 60, top: 510 }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. La votación del Consejo ──────────────────────────────────────────────────────────────────────
export const RefVotacion: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const to = beats.obligatorio ?? Math.round(dur * 0.35), tn = beats.no ?? Math.round(dur * 0.6), tp = beats.pierden ?? Math.round(dur * 0.85);
  const NO: [P, string][] = [['CZ', 'Chequia'], ['HU', 'Hungría'], ['RO', 'Rumanía'], ['SK', 'Eslovaquia']]; const sh = shake(f, to, 5, 12, 14); const baja = tween(f, tp, tp + 12, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.1, y: -10 }, { t: to, scale: 1.05, y: -10 }, { t: tn - 6, scale: 1.02, y: 0 }, { t: tn + 10, scale: 1.06, y: -40 }, { t: dur, scale: 1.03, y: -40 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <polygon points="450,470 60,1570 860,1570" fill="rgba(255,240,170,.10)" />
          {/* gradas de delegados que votan sí */}
          {[0, 1, 2].map((r) => <g key={r}><rect x={-260} y={1010 + r * 74 + 40} width={1600} height={64} fill={['#22408F', '#1D3780', '#182F70'][r]} />{Array.from({ length: 9 }).map((_, i) => { const x = 10 + i * 112 + (r % 2) * 50; const m = f > tn - 14 && !(r === 2); return <g key={i} transform={`translate(${x} ${1062 + r * 74})`}>{m && <path d="M26 -20 L44 -78" stroke={PIEL} strokeWidth={13} strokeLinecap="round" />}{m && <rect x={26} y={-116} width={38} height={44} rx={6} fill={RC.verde} />}<path d="M-32 0 Q-32 -34 0 -34 T32 0Z" fill={COL[(i + r * 3) % 7]} /><circle cy={-52} r={20} fill={PIEL} /><path d="M-21 -52 Q-20 -76 2 -76 Q22 -74 21 -52 Q10 -64 -21 -52Z" fill={PELO[(i + r) % 4]} /></g>; })}</g>)}
          {/* atriles de los cuatro en contra */}
          {NO.map(([p, n], i) => { const vo = f >= tn + i * 3; return <g key={p} transform={`translate(${44 + i * 212} ${1275 + baja * 14 + Math.sin(f / 11 + i) * 4})`}><rect x={-14} y={-4} width={204} height={212} rx={16} fill="#fff" stroke={vo ? ROJO : '#9FB0DA'} strokeWidth={8} /><g transform="translate(18 18)"><Band p={p} w={140} /></g><text x={88} y={150} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={n.length > 8 ? 33 : 38} fill={RC.tinta}>{n}</text><g transform={`translate(88 190) rotate(-9) scale(${golpe(f, tn + i * 3)}) translate(-88 -190)`}><rect x={34} y={162} width={108} height={58} rx={10} fill={ROJO} /><text x={88} y={206} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={44} fill="#fff">NO</text></g></g>; })}
          <rect x={-260} y={1560} width={1600} height={500} fill="#6B4420" /><rect x={-260} y={1560} width={1600} height={22} fill="#A06A34" />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${45 + i * 270} 1700)`}><path d="M0 60 Q-6 -20 40 -70" stroke="#1A2342" strokeWidth={12} fill="none" /><circle cx={44} cy={-76} r={18} fill="#1A2342" /><circle cx={44} cy={-76} r={7} fill={f % 40 < 20 ? ROJO : '#6B2030'} /><rect x={-50} y={56} width={100} height={26} rx={10} fill="#1A2342" /></g>)}
        </svg>
        <div style={{ position: 'absolute', left: 175, top: 520, width: 560, height: 480, background: '#FFFDF4', borderRadius: 10, padding: '30px 38px', boxShadow: '0 26px 50px rgba(0,0,0,.42)', transform: `translate(${sh.x}px,${sh.y}px)`, fontFamily: SERIF, color: RC.tinta }}>
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 26, color: AZUL }}>CONSEJO DE LA UE · 22-09-2015</div><div style={{ fontSize: 66, lineHeight: 1.02, margin: '8px 0 14px' }}>Reparto de<br />refugiados</div>
          {[92, 100, 84, 96, 70].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 12, borderRadius: 6, background: '#DDD8C8', marginBottom: 16 }} />)}
          <div style={{ position: 'absolute', left: 24, top: 268, border: `11px solid ${RC.verde}`, borderRadius: 18, color: RC.verde, background: 'rgba(255,255,255,.95)', fontFamily: UI, fontWeight: 900, fontSize: 66, padding: '2px 18px', transform: `rotate(-7deg) scale(${golpe(f, to)})` }}>OBLIGATORIO</div>
        </div>
        <Pill t="Aprobado por mayoría" c={RC.verde} s={52} style={{ left: 170, top: 1170, border: '6px solid #fff', transform: `rotate(-2deg) scale(${golpe(f, tp)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Dos recursos que vuelven rebotados ───────────────────────────────────────────────────────────
export const RefRebote: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tt = beats.tribunal ?? Math.round(dur * 0.5), tp = beats.pierden ?? Math.round(dur * 0.75); const va = tween(f, 2, tt, 0, 1, easeInOutCubic), ab = tween(f, tt + 2, tp - 2, 0, 1, easeInOutCubic); const sh = shake(f, tp, 7, 14, 14);
  const sobre = (p: P, n: string, i: number) => { const x = 60 + i * 400, y0 = 1010 + i * 70; const y = y0 - Math.sin(va * Math.PI / 2) * 90 * (1 - ab) + ab * 40; return <div key={p} style={{ position: 'absolute', left: x, top: y, width: 380, height: 270, background: '#FBF3DC', border: '5px solid #D8C698', borderRadius: 12, transform: `rotate(${(i ? 6 : -6) + ab * (i ? 4 : -4)}deg)`, boxShadow: '0 22px 34px rgba(60,40,10,.4)', fontFamily: UI, color: RC.tinta }}><svg width={380} height={270} style={{ position: 'absolute', inset: 0 }}><path d="M4 6 L190 140 L376 6" stroke="#D8C698" strokeWidth={6} fill="none" /><g transform="translate(24 180)"><Band p={p} w={100} /></g></svg><div style={{ position: 'absolute', left: 142, top: 168, fontWeight: 700, fontSize: 28, color: '#6B7590' }}>Recurso de</div><div style={{ position: 'absolute', left: 142, top: 200, fontWeight: 900, fontSize: 40 }}>{n}</div></div>; };
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.13, y: -20, rot: 0.8 }, { t: tt, scale: 1.04, y: 20 }, { t: tp - 4, scale: 1.03 }, { t: tp + 6, scale: 1.1, y: -20, rot: -0.6 }, { t: dur, scale: 1.07 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(14px 22px 12px rgba(60,40,10,.35))' }}>
          {/* buzón del Tribunal con columnas */}
          <polygon points="90,640 455,500 820,640" fill="#F1E7CF" stroke="#CDBB8C" strokeWidth={8} /><rect x={90} y={640} width={730} height={60} fill="#E6D8B4" stroke="#CDBB8C" strokeWidth={6} /><rect x={110} y={700} width={690} height={250} fill="#F7F0DE" /><g transform="translate(455 596)">{Array.from({ length: 8 }).map((_, i) => <Estrella key={i} x={Math.cos(i * 0.785) * 40} y={Math.sin(i * 0.785) * 30} r={9} c={AZUL} />)}</g>
          {[140, 250, 640, 750].map((x) => <g key={x}><rect x={x - 22} y={700} width={52} height={250} fill="#EADDBD" stroke="#CDBB8C" strokeWidth={5} /><path d={`M${x - 6} 712 V940 M${x + 12} 712 V940`} stroke="#D8C698" strokeWidth={5} /></g>)}
          <rect x={300} y={740} width={310} height={160} rx={14} fill={RC.navy} /><rect x={330} y={780 + (f > tt - 14 && f < tt + 10 ? 14 : 0)} width={250} height={26} rx={12} fill="#050B22" /><text x={455} y={872} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={44} fill="#fff">RECURSOS</text>
          <rect x={60} y={950} width={790} height={40} rx={8} fill="#DCCBA0" />
        </svg>
        {sobre('HU', 'Hungría', 0)}{sobre('SK', 'Eslovaquia', 1)}
        <div style={{ position: 'absolute', left: 120, top: 1330, border: `12px solid ${ROJO}`, background: 'rgba(255,255,255,.96)', color: ROJO, borderRadius: 20, fontFamily: UI, fontWeight: 900, fontSize: 88, padding: '0 26px', transform: `translate(${sh.x}px,${sh.y}px) rotate(-5deg) scale(${golpe(f, tp)})`, whiteSpace: 'nowrap' }}>RECHAZADOS</div>
        <Pill t="Tribunal de Justicia · 6-09-2017" c={AMARILLO} tc={RC.navy} s={34} style={{ left: 290, top: 1000, transform: `rotate(2deg) scale(${golpe(f, tt)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. Dos contadores a cero ────────────────────────────────────────────────────────────────────────
export const RefCeros: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const th = beats.hcero ?? Math.round(dur * 0.35), tp = beats.polonia ?? Math.round(dur * 0.5), ts = beats.si ?? Math.round(dur * 0.7), tc = beats.pcero ?? Math.round(dur * 0.88);
  const marcador = (p: P, n: string, y: number, ini: number, fin: number) => { const e = f < ini ? 0 : tween(f, ini, ini + 12, 0, 1, muelle); const sh = shake(f, fin, 6, 12, 14); return <g transform={`translate(${445 + sh.x} ${y + sh.y}) scale(${e || 0.0001})`}>
    <rect x={-385} y={-190} width={770} height={380} rx={34} fill="#101A3E" /><rect x={-385} y={-190} width={770} height={104} rx={34} fill={RC.navy} /><rect x={-385} y={-120} width={770} height={34} fill={RC.navy} /><g transform="translate(-355 -172)"><Band p={p} w={108} /></g><text x={-226} y={-114} fontFamily={UI} fontWeight={900} fontSize={58} fill="#fff">{n}</text><text x={352} y={-118} textAnchor="end" fontFamily={UI} fontWeight={700} fontSize={33} fill="#B9C7F2">acogidos</text>
    {[0, 1, 2, 3].map((i) => { const para = fin - 6 + i * 2; const v = f >= para ? '0' : '?'; const r = f >= para ? 0 : Math.sin(f / 4 + i) * 9; return <g key={i} transform={`translate(${-270 + i * 180} 50)`}><rect x={-78} y={-112} width={156} height={224} rx={18} fill={f >= fin ? ROJO : '#26345F'} /><text y={68 + r} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={190} fill="#fff">{v}</text><rect x={-78} y={-3} width={156} height={6} fill="rgba(0,0,20,.4)" /></g>; })}</g>; };
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 70 }, { t: th + 4, scale: 1.08, y: 60 }, { t: tp, scale: 1.03, y: 0 }, { t: tc + 4, scale: 1.08, y: -40 }, { t: dur, scale: 1.05, y: -40 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          {/* vestíbulo de llegadas */}
          <rect x={-260} y={520} width={1600} height={1010} fill="#DCE6F4" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-20 + i * 140} 520 V1530`} stroke="#CBD8EC" strokeWidth={8} />)}<path d="M-60 1020 H1140" stroke="#CBD8EC" strokeWidth={8} />
          <rect x={-260} y={1530} width={1600} height={500} fill="#C3CFE3" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${100 + i * 270} 1530 L${-120 + i * 420} 2000`} stroke="#B2C0D8" strokeWidth={7} />)}
          {marcador('HU', 'Hungría', 740, -12, th)}{marcador('PL', 'Polonia', 1210, tp - 4, tc)}
          {/* puertas de llegada cerradas antes de Polonia */}
          {f < tp - 4 && <g><rect x={210} y={1010} width={470} height={520} fill="#EEF3FA" stroke="#8FA0C0" strokeWidth={12} /><path d="M445 1010 V1530" stroke="#8FA0C0" strokeWidth={10} /><rect x={400} y={1240} width={22} height={90} rx={10} fill="#5E6D8E" /><rect x={468} y={1240} width={22} height={90} rx={10} fill="#5E6D8E" /><rect x={250} y={1060} width={390} height={70} rx={12} fill={RC.navy} /><text x={445} y={1111} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={46} fill="#fff">LLEGADAS</text></g>}
          {/* postes con cinta */}
          {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${30 + i * 240} 1720)`}><path d="M0 -110 Q120 -60 240 -110" stroke={ROJO} strokeWidth={16} fill="none" /><rect x={-9} y={-130} width={18} height={180} fill="#5E6D8E" /><circle cy={-136} r={17} fill={ORO} /><ellipse cy={54} rx={54} ry={15} fill="#5E6D8E" /></g>)}
        </svg>
        <Pill t="En 2015 votó que sí" c={RC.verde} s={46} style={{ left: 330, top: 930, border: '6px solid #fff', transform: `rotate(-3deg) scale(${golpe(f, ts)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. Condena sin multa ────────────────────────────────────────────────────────────────────────────
export const RefMulta: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tc = beats.condeno ?? Math.round(dur * 0.25), tm = beats.multa ?? Math.round(dur * 0.65), tn = beats.ninguna ?? Math.round(dur * 0.82); const sale = tween(f, tm - 4, tn, 0, 1, easeInOutCubic), dz = tween(f, tm - 16, tm, 0, 1, easeInOutCubic); const sh = shake(f, tc, 6, 12, 14);
  const T: [P, string, string][] = [['PL', 'Polonia', '0'], ['HU', 'Hungría', '0'], ['CZ', 'Chequia', '12']];
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 20 }, { t: tc, scale: 1.05, y: 20 }, { t: tm - 4, scale: 1.02, y: 0 }, { t: tn + 4, scale: 1.12, y: -60 }, { t: dur, scale: 1.08, y: -60 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <g transform="translate(450 1640) scale(3)" opacity={0.95}><Sede tipo="tribunal" f={f} /></g>
          <g transform={`translate(${sh.x + 90 * dz} ${sh.y + 106 * dz}) scale(${1 - 0.2 * dz})`} style={{ filter: 'drop-shadow(0 22px 26px rgba(0,0,20,.45))' }}><rect x={110} y={530} width={680} height={600} rx={12} fill="#FFFDF4" /><text x={450} y={592} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={27} fill={AZUL}>TRIBUNAL DE JUSTICIA · 2-04-2020</text><text x={450} y={664} textAnchor="middle" fontFamily={SERIF} fontSize={66} fill={RC.tinta}>Incumplieron</text>
            {T.map(([p, n, v], i) => { return <g key={p} transform={`translate(150 ${708 + i * 128})`}><rect width={600} height={108} rx={16} fill="#F1ECDD" /><g transform="translate(18 18)"><Band p={p} w={112} /></g><text x={156} y={70} fontFamily={UI} fontWeight={900} fontSize={46} fill={RC.tinta}>{n}</text><text x={452} y={72} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={52} fill={ROJO}>{v}</text><text x={464} y={68} fontFamily={UI} fontWeight={700} fontSize={26} fill="#6B7590">acogidos</text></g>; })}
            <g transform={`translate(640 1118) rotate(-5) scale(${golpe(f, tc)})`}><rect x={-124} y={-42} width={248} height={80} rx={12} fill={ROJO} /><text y={16} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={44} fill="#fff">CONDENA</text></g></g>
          {/* máquina de multas */}
          <g transform={`translate(450 ${1255 + (1 - tween(f, tm - 14, tm, 0, 1, Easing.out(Easing.cubic))) * 900})`}><g transform={`translate(0 ${-20 - sale * 190})`}><path d="M-190 210 V-60 l24 -18 l24 18 l24 -18 l24 18 l24 -18 l24 18 l24 -18 l24 18 l24 -18 l24 18 l24 -18 l24 18 l24 -18 l24 18 l24 -18 l20 16 V210Z" fill="#fff" stroke="#C9D3E8" strokeWidth={4} /><text y={-2} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={40} fill="#6B7590">MULTA</text><text y={128} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={136} fill={ROJO}>0 €</text></g><rect x={-300} y={40} width={600} height={210} rx={30} fill="#2B3A6E" stroke="#5B72B8" strokeWidth={8} /><rect x={-220} y={52} width={440} height={24} rx={12} fill="#050B22" />{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-250 + (i % 5) * 72} y={104 + Math.floor(i / 5) * 62} width={56} height={46} rx={10} fill={f > tm && Math.floor(f / 4) % 10 === i ? AMARILLO : '#D5DEF5'} />)}<rect x={128} y={104} width={130} height={108} rx={16} fill={RC.verde} /></g>
        </svg>
        <Pill t="en esa sentencia" c={AMARILLO} tc={RC.navy} s={38} style={{ left: 520, top: 1085, transform: `rotate(5deg) scale(${golpe(f, tn + 5)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. La sala de sillas vacías ─────────────────────────────────────────────────────────────────────
export const RefSillas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tt = beats.tocaban ?? Math.round(dur * 0.45), tl = beats.llegaron ?? Math.round(dur * 0.75); const cu = Math.round(19449 * tween(f, tt - 16, tt + 4, 0, 1, Easing.out(Easing.cubic))), cl = Math.round(1359 * tween(f, tl - 10, tl + 6, 0, 1, Easing.out(Easing.cubic)));
  const OC = [3, 11, 24, 38, 56, 59, 72]; const num = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.16, x: 20, y: 30 }, { t: tt, scale: 1.05, y: 10 }, { t: tl + 4, scale: 1.02, y: 0 }, { t: dur, scale: 1.07, y: -10 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={500} width={1600} height={420} fill="#DCE6F4" /><rect x={-260} y={910} width={1600} height={1100} fill="#CBD6E8" />{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-260 ${960 + i * 118} H1340`} stroke="#BBC8DE" strokeWidth={5} />)}
          <path d="M150 500 V530 M740 500 V530" stroke="#5E6D8E" strokeWidth={12} /><rect x={50} y={526} width={790} height={340} rx={24} fill="#101A3E" stroke="#5E6D8E" strokeWidth={10} /><g transform="translate(84 556)"><Band p="ES" w={92} /></g><text x={196} y={606} fontFamily={UI} fontWeight={900} fontSize={48} fill="#fff">España</text><text x={806} y={602} textAnchor="end" fontFamily={UI} fontWeight={700} fontSize={29} fill="#B9C7F2">reparto 2015-2017</text>
          <text x={86} y={718} fontFamily={UI} fontWeight={800} fontSize={42} fill="#B9C7F2">Le tocaban</text><text x={806} y={728} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={100} fill={AMARILLO}>{num(cu)}</text>
          <text x={86} y={824} fontFamily={UI} fontWeight={800} fontSize={42} fill="#B9C7F2" opacity={f > tl - 12 ? 1 : 0.35}>Llegaron</text><text x={806} y={834} textAnchor="end" fontFamily={MONO} fontWeight={800} fontSize={100} fill="#fff" opacity={f > tl - 10 ? 1 : 0}>{num(cl)}</text>
          {/* 100 sillas: 7 ocupadas (7 %) */}
          {Array.from({ length: 100 }).map((_, i) => { const r = Math.floor(i / 10), c = i % 10; const e = f < 0 ? 0 : tween(f, r * 1.5 - 10, r * 1.5 - 2, 0.6, 1); const oc = OC.indexOf(i); const k = oc >= 0 && f > tl - 8 + oc * 2 ? tween(f, tl - 8 + oc * 2, tl + 4 + oc * 2, 0, 1, muelle) : 0; return <g key={i} transform={`translate(${12 + c * 98 + (r % 2) * 20} ${980 + r * 98}) scale(${e})`}>{k > 0 && <g transform={`translate(0 0) scale(${0.52 * k})`}><Persona c={COL[oc % 7]} pelo={PELO[oc % 4]} /></g>}{k === 0 && <Silla c={oc >= 0 ? '#4F7BEA' : '#7F9BD8'} />}</g>; })}
        </svg>
        <Pill t="7 de cada 100" c={ROJO} s={58} style={{ left: 300, top: 1215, border: '7px solid #fff', transform: `rotate(-3deg) scale(${golpe(f, tl + 14)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. El Supremo ───────────────────────────────────────────────────────────────────────────────────
export const RefSupremo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.incumplio ?? Math.round(dur * 0.65); const m = tween(f, t - 12, t, 0, 1, Easing.in(Easing.quad)); const sh = shake(f, t, 8, 14, 14); const reb = f > t ? Math.exp(-(f - t) / 8) * 14 * Math.abs(Math.cos((f - t) / 5)) : 0;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.05, y: 0, rot: -0.8 }, { t: t - 2, scale: 1.02 }, { t: t + 6, scale: 1.12, y: 10, rot: 0.6 }, { t: dur, scale: 1.09, y: 10 }]}>
        <div style={{ position: 'absolute', left: 80, top: 530, width: 730, height: 900, background: '#FFFDF4', borderRadius: 10, boxShadow: '0 30px 50px rgba(60,40,10,.42)', transform: `translate(${sh.x}px,${sh.y}px)`, padding: '44px 54px', fontFamily: SERIF, color: RC.tinta }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}><svg width={110} height={76} viewBox="-3 -3 112 76"><Band p="ES" w={106} /></svg><div style={{ fontSize: 74, lineHeight: 1 }}>Tribunal Supremo</div></div>
          <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 29, color: '#6B7590', margin: '16px 0 26px' }}>Sentencia 1168/2018 · 9 de julio</div>
          {[100, 94, 98, 86].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 13, borderRadius: 6, background: '#DDD8C8', marginBottom: 20 }} />)}
          <div style={{ fontSize: 58, lineHeight: 1.08, marginTop: 20, opacity: f > t - 4 ? 1 : 0.1 }}><span style={{ background: f > t ? AMARILLO : 'transparent' }}>España incumplió<br />en parte</span><br />el reparto.</div>
          {[96, 90, 72].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 13, borderRadius: 6, background: '#DDD8C8', marginTop: 24 }} />)}
        </div>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(16px 24px 14px rgba(60,40,10,.4))' }}><g transform="translate(560 1510)"><ellipse rx={190} ry={54} fill="#5E3514" /><ellipse cy={-22} rx={190} ry={54} fill="#8A5526" /><ellipse cy={-22} rx={140} ry={36} fill="#A06A34" /></g>
          <g transform={`translate(${740} ${1420 - reb}) rotate(${52 - m * 52} 120 60)`}><rect x={-60} y={-22} width={230} height={36} rx={18} fill="#7A4B20" /><rect x={-300} y={-86} width={250} height={164} rx={26} fill="#5E3514" /><rect x={-268} y={-86} width={24} height={164} fill={ORO} /><rect x={-106} y={-86} width={24} height={164} fill={ORO} /></g>
          {f >= t && f < t + 14 && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${560 + Math.cos(3.5 + i * 0.6) * 210} ${1470 + Math.sin(3.5 + i * 0.6) * 90} l${Math.cos(3.5 + i * 0.6) * 60} ${Math.sin(3.5 + i * 0.6) * 60}`} stroke={ROJO} strokeWidth={12} strokeLinecap="round" />)}</svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. 160 figuras: cada una, mil personas ──────────────────────────────────────────────────────────
export const RefMilpuntos: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tp = beats.prometio ?? Math.round(dur * 0.4), tm = beats.movio ?? Math.round(dur * 0.8);
  const fig = (c: string) => <><circle cy={-26} r={13} fill={c} /><path d="M-19 26 V4 Q-19 -11 0 -11 T19 4 V26Z" fill={c} /></>;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.09, y: 5 }, { t: tp, scale: 1.05, y: 10 }, { t: tm - 6, scale: 1.02 }, { t: tm + 8, scale: 1.09, y: -10 }, { t: dur, scale: 1.05 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={35} y={690} width={830} height={700} rx={34} fill="rgba(8,18,60,.55)" stroke="#4F7BEA" strokeWidth={6} />
          {Array.from({ length: 160 }).map((_, i) => { const x = 79 + (i % 16) * 49.5, y = 750 + Math.floor(i / 16) * 66; const on = f > i * 0.16 - 18; const mv = i < 35 && f > tm - 20 + i * 0.5; return <g key={i} transform={`translate(${x} ${y + Math.sin(f / 9 + i) * 2}) scale(${on ? (mv ? 1.16 : 1) : 0.4})`} opacity={on ? 1 : 0.3}>{fig(mv ? AMARILLO : f > tm ? '#5467A8' : '#DCE6FF')}</g>; })}
          <g transform="translate(690 1700)"><Aro r={150} e={26} giro={f / 90} /></g>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${50 + i * 195} ${1880 + (i % 2) * 30})`} opacity={0.55}><path d="M-80 60 Q-80 -30 0 -30 T80 60Z" fill="#4F6FD0" /><circle cy={-72} r={44} fill="#4F6FD0" /></g>)}
        </svg>
        <div style={{ position: 'absolute', left: 78, top: 530, width: 770, display: 'flex', alignItems: 'baseline', gap: 22, fontFamily: UI, fontWeight: 900, color: '#fff', transform: `scale(${golpe(f, tp - 6)})`, transformOrigin: 'left center' }}><span style={{ fontSize: 130, lineHeight: 1 }}>160.000</span><span style={{ fontSize: 38, color: '#B9C7F2' }}>anunciados</span></div>
        <div style={{ position: 'absolute', left: 120, top: 1130, background: AMARILLO, color: RC.navy, border: `9px solid ${RC.navy}`, borderRadius: 28, padding: '0 34px 14px', fontFamily: UI, fontWeight: 900, textAlign: 'center', transform: `rotate(-3deg) scale(${golpe(f, tm)})`, boxShadow: '0 24px 44px rgba(0,0,0,.45)' }}><div style={{ fontSize: 136, lineHeight: 1.1 }}>34.705</div><div style={{ fontSize: 42 }}>reubicados de verdad</div></div>
        <Pill t="1 figura = 1.000 personas" c={RC.navy} s={31} style={{ left: 420, top: 1405, border: '4px solid #4F7BEA' }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. Hoy: tres botones ────────────────────────────────────────────────────────────────────────────
export const RefBotones: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const T = [beats.acoger ?? 30, beats.pagar ?? 45, beats.ayuda ?? 60]; const B = [['Acoger', RC.verde, 'personas'], ['Pagar', '#F2811D', '20.000 € por persona'], ['Mandar ayuda', AZUL, 'medios y personal']];
  const act = f < T[0] ? -1 : f < T[1] ? 0 : f < T[2] ? 1 : 2; const yB = (i: number) => 800 + i * 218; const y = act < 0 ? yB(0) + 60 : interpolate(f, [T[act], T[act] + 7], [act ? yB(act - 1) : yB(0) + 60, yB(act)], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const icono = (i: number) => i === 0 ? <g><path d="M-44 -4 L0 -44 L44 -4 V44 H-44Z" fill="#fff" /><rect x={-13} y={10} width={26} height={34} fill={RC.verde} /></g> : i === 1 ? <g>{[0, 1, 2].map((k) => <ellipse key={k} cy={24 - k * 22} rx={42} ry={17} fill="#fff" stroke="#F2811D" strokeWidth={5} />)}</g> : <g><rect x={-48} y={-24} width={58} height={50} rx={6} fill="#fff" /><path d="M12 -8 H34 L48 12 V26 H12Z" fill="#fff" /><circle cx={-26} cy={30} r={12} fill={RC.navy} stroke="#fff" strokeWidth={5} /><circle cx={28} cy={30} r={12} fill={RC.navy} stroke="#fff" strokeWidth={5} /></g>;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 20, rot: 0.8 }, { t: T[0], scale: 1.05, y: 20 }, { t: T[1], scale: 1.05, y: 0 }, { t: T[2], scale: 1.07, y: -20 }, { t: dur, scale: 1.04, y: -20 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(16px 26px 14px rgba(60,40,10,.4))' }}>
          <rect x={50} y={510} width={790} height={930} rx={54} fill="#22305F" /><rect x={74} y={534} width={742} height={882} rx={40} fill="#EEF3FA" /><rect x={74} y={534} width={742} height={136} rx={40} fill={RC.navy} /><rect x={74} y={620} width={742} height={52} fill={RC.navy} /><g transform="translate(150 604)"><Aro r={40} e={9} /></g><text x={218} y={622} fontFamily={UI} fontWeight={900} fontSize={50} fill="#fff">Elige una opción</text>
          {B.map(([n, c, d], i) => { const p = f >= T[i] && f < T[i] + 9 ? 12 : 0; const on = f >= T[i]; return <g key={n} transform={`translate(104 ${yB(i) - 90 + p})`}><rect y={16 - p} width={682} height={180} rx={36} fill="rgba(20,30,70,.35)" /><rect width={682} height={180} rx={36} fill={on ? c : '#9AA8C4'} stroke="#fff" strokeWidth={7} /><g transform="translate(100 90)">{icono(i)}</g><text x={184} y={88} fontFamily={UI} fontWeight={900} fontSize={62} fill="#fff">{n}</text><text x={186} y={136} fontFamily={UI} fontWeight={700} fontSize={33} fill="rgba(255,255,255,.92)">{d}</text></g>; })}
        </svg>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(12px 18px 10px rgba(60,40,10,.4))' }}><g transform={`translate(700 ${y + 30}) scale(-1 1) rotate(-24)`}><Mano manga={RC.navy} /></g></svg>
        <Pill t="Reglas nuevas · desde junio de 2026" c={AMARILLO} tc={RC.navy} s={34} style={{ left: 130, top: 1385, transform: `rotate(-2deg) scale(${golpe(f, 6)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};
