// Escenas «referencia» para el posible final de la UE (23-12-2026): panel sin botón de apagado, Tratado sin caducidad
// que se agrieta, salida del artículo 50, engranaje que gira al revés, montaña de vetos, 27 luces y encuesta.
// Personas sin rasgos; sin logotipos ni personas reales.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { entra, tween, clamp, rnd, shake, easeInOutCubic } from '../animations/easing';
import { Caja, Cilindro, Bandera, Arbol, iso } from '../components/Iso';
import { RC } from './RefScenes';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', ORO = '#C8A85A', PIEL = '#E8B894';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
export const golpe = (f: number, t: number) => (f >= t ? interpolate(f, [t, t + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0);
export const Pill: React.FC<{ t: string; c?: string; tc?: string; s?: number; style?: React.CSSProperties }> = ({ t, c = RC.verde, tc = '#fff', s = 30, style }) => <div style={{ position: 'absolute', fontFamily: UI, fontWeight: 800, fontSize: s, color: tc, background: c, borderRadius: 999, padding: `${s * 0.2}px ${s * 0.65}px`, whiteSpace: 'nowrap', boxShadow: '0 10px 22px rgba(0,0,0,.22)', ...style }}>{t}</div>;
export const Estrella: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = '#FFD617' }) => <polygon fill={c} points={Array.from({ length: 10 }).map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.4 : r; return `${x + Math.cos(a) * q},${y + Math.sin(a) * q}`; }).join(' ')} />;
export const Aro: React.FC<{ r: number; e: number; giro?: number }> = ({ r, e, giro = 0 }) => <g>{Array.from({ length: 12 }).map((_, i) => { const a = i / 12 * Math.PI * 2 + giro; return <Estrella key={i} x={Math.cos(a) * r} y={Math.sin(a) * r} r={e} />; })}</g>;
export const Persona: React.FC<{ c: string; s?: number; anda?: number; f?: number; maleta?: string; pelo?: string }> = ({ c, s = 1, anda = 0, f = 0, maleta, pelo = '#4A2F1D' }) => { const p = Math.sin(f / 4) * 24 * anda; return (
  <g transform={`scale(${s}) translate(0 ${-Math.abs(Math.sin(f / 4)) * 8 * anda})`}><rect x={-24} y={-82} width={20} height={84} rx={9} fill="#22305F" transform={`rotate(${p} -14 -78)`} /><rect x={5} y={-82} width={20} height={84} rx={9} fill="#1A264F" transform={`rotate(${-p} 14 -78)`} /><path d="M-38 -70 L-32 -160 Q0 -180 32 -160 L38 -70 Z" fill={c} /><circle cy={-200} r={29} fill={PIEL} /><path d="M-30 -200 Q-32 -236 2 -234 Q34 -232 29 -200 Q14 -220 -30 -200Z" fill={pelo} />{maleta && <g transform={`translate(58 ${-40})`}><path d="M-14 -34 V-52 H14 V-34" stroke="#3A2A1A" strokeWidth={7} fill="none" /><rect x={-36} y={-36} width={72} height={74} rx={9} fill={maleta} /><path d="M-36 -10 H36 M-36 14 H36" stroke="rgba(255,255,255,.55)" strokeWidth={6} /></g>}</g>
); };

// ── 1. Panel de control: hay de todo menos el botón de apagado ──────────────────────────────────────
export const RefApagado: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.tapa ?? Math.round(dur * 0.55);
  const abre = tween(f, t - 8, t + 10, 0, 1, Easing.out(Easing.back(1.5))); const mano = tween(f, 0, t - 10, 0, 1, easeInOutCubic); const sh = shake(f, t + 4, 5, 12, 14);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.1, y: 50 }, { t: t - 8, scale: 1.0, y: 30 }, { t: t + 12, scale: 1.12, y: 40 }, { t: dur, scale: 1.08, y: 40 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <g transform={`translate(${sh.x} ${sh.y})`}>
            <rect x={48} y={520} width={860} height={1260} rx={46} fill="#0B1740" /><rect x={36} y={500} width={860} height={1260} rx={46} fill="#D5DCE8" stroke="#8E9BB6" strokeWidth={6} />
            {[[76, 540], [856, 540], [76, 1720], [856, 1720]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={15} fill="#97A3BA" /><path d={`M${x - 9} ${y - 6} L${x + 9} ${y + 6}`} stroke="#5C6983" strokeWidth={5} /></g>)}
            <rect x={110} y={560} width={712} height={250} rx={24} fill="#0E1C4E" /><g transform="translate(245 685)"><Aro r={84} e={17} giro={f / 90} /></g>
            <polyline points={Array.from({ length: 44 }).map((_, i) => { const u = (i + f / 3) % 11; return `${380 + i * 9.6},${690 + (u < 1 ? -70 : u < 2 ? 55 : Math.sin(i) * 4)}`; }).join(' ')} fill="none" stroke="#54E08A" strokeWidth={7} strokeLinejoin="round" />
            {Array.from({ length: 27 }).map((_, i) => <circle key={i} cx={124 + (i % 14) * 52} cy={850 + Math.floor(i / 14) * 46} r={14} fill={(Math.floor(f / 9) + i * 5) % 7 ? '#33B864' : '#A5E8BE'} stroke="#5C6983" strokeWidth={3} />)}
            {[0, 1].map((k) => <g key={k} transform={`translate(${175 + k * 582} 1090)`}><circle r={74} fill="#fff" stroke="#5C6983" strokeWidth={8} /><path d="M-50 22 A55 55 0 1 1 50 22" fill="none" stroke={k ? '#F2811D' : RC.verde} strokeWidth={11} /><rect x={-4} y={-52} width={8} height={56} rx={4} fill={RC.tinta} transform={`rotate(${Math.sin(f / (13 + k * 5)) * 45})`} /><circle r={9} fill={RC.tinta} /></g>)}
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${150 + i * 45} 1400)`}><rect x={-8} y={-90} width={16} height={190} rx={8} fill="#7F8CA6" /><rect x={-19} y={-60 + Math.sin(f / 20 + i * 2) * 34} width={38} height={28} rx={7} fill={['#2F6BFF', '#F2811D', RC.verde][i]} /></g>)}
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${712 + i * 45} 1400)`}><rect x={-8} y={-90} width={16} height={190} rx={8} fill="#7F8CA6" /><rect x={-19} y={-10 + Math.cos(f / 17 + i * 2) * 40} width={38} height={28} rx={7} fill={['#7A4FD0', ROJO, '#2F6BFF'][i]} /></g>)}
            {/* hueco del botón */}
            <rect x={281} y={1120} width={370} height={370} rx={30} fill={AMARILLO} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${281 + i * 40} 1120 h18 l-30 30 h-18 Z M${291 + i * 38} 1490 h-18 l30 -30 h18 Z`} fill={RC.tinta} opacity={i > 0 && i < 9 ? 1 : 0} />)}
            <rect x={312} y={1152} width={308} height={306} rx={20} fill="#EDEFF4" /><circle cx={466} cy={1306} r={118} fill="#0A1030" /><circle cx={466} cy={1314} r={104} fill="#1B2347" />
            <path d={`M420 1330 q -30 ${60 + Math.sin(f / 8) * 14} 10 96 M500 1330 q 34 ${50 + Math.cos(f / 9) * 12} 0 104`} stroke={ROJO} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M462 1300 q 24 60 -6 ${108 + Math.sin(f / 7) * 8}`} stroke="#3E8BFF" strokeWidth={11} fill="none" strokeLinecap="round" />
            {f > t && [0, 1, 2, 3].map((i) => <path key={i} d={`M${430 + rnd(i + Math.floor(f / 4)) * 70} ${1400 + rnd(i * 3 + Math.floor(f / 4)) * 40} l${(rnd(i + f) - 0.5) * 60} ${-30 - rnd(i) * 30}`} stroke={AMARILLO} strokeWidth={6} strokeLinecap="round" />)}
          </g>
        </svg>
        {/* tapa roja que se levanta */}
        <div style={{ position: 'absolute', left: 300, top: 1140, width: 332, height: 330, perspective: 900 }}><div style={{ width: '100%', height: '100%', transformOrigin: '50% 0%', transform: `rotateX(${abre * 118}deg)`, background: 'linear-gradient(135deg, #F0566D, #B81D36)', borderRadius: 24, border: '9px solid #8E1F33', boxShadow: '0 20px 30px rgba(0,0,0,.35)', display: 'grid', placeItems: 'center', opacity: abre > 0.85 ? 0.96 : 1 }}>{abre < 0.7 && <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 60, lineHeight: 1, color: '#fff', textAlign: 'center' }}>APAGAR<br />LA UE</div>}</div></div>
        {abre > 0.6 && <div style={{ position: 'absolute', left: 150, top: 925, background: '#fff', border: `10px solid ${ROJO}`, borderRadius: 20, color: ROJO, fontFamily: UI, fontWeight: 900, fontSize: 80, padding: '2px 26px', transform: `rotate(-4deg) scale(${golpe(f, t + 3)})`, whiteSpace: 'nowrap' }}>NO HAY BOTÓN</div>}
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${780 - mano * 170 + abre * 130} ${1650 - mano * 220 + abre * 130 + Math.sin(f / 9) * 6}) rotate(-28)`}><rect x={-16} y={150} width={190} height={420} rx={30} fill="#22305F" /><rect x={-24} y={128} width={206} height={52} rx={18} fill="#fff" /><path d="M0 130 Q-20 60 0 20 L10 -96 Q14 -124 38 -122 Q60 -120 58 -92 L54 0 Q84 -22 98 6 Q128 -10 136 20 Q166 12 168 48 Q170 100 150 130 Z" fill={PIEL} stroke="#C08A62" strokeWidth={5} strokeLinejoin="round" /></g></svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. El Tratado y un cartón de leche: uno caduca, el otro no. Luego, tres grietas ─────────────────
export const RefCaduca: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const tn = beats.nunca ?? Math.round(dur * 0.25), tr = beats.romper ?? Math.round(dur * 0.5), t3 = beats.tres ?? Math.round(dur * 0.85); const sh = shake(f, tr, 7, 16, 18);
  const GR = ['M500 760 L450 850 L500 930 L430 1030 L470 1120 L400 1230 L430 1340', 'M450 850 L340 880 L290 960 L190 990', 'M430 1030 L560 1080 L620 1170 L740 1190'];
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 10, rot: 1 }, { t: tr - 4, scale: 1.02, y: 0 }, { t: tr + 8, scale: 1.12, y: 0, rot: -1.2 }, { t: dur, scale: 1.06, y: -10, rot: -0.4 }]}>
        <div style={{ position: 'absolute', left: 84, top: 560, width: 620, height: 830, background: '#14307F', borderRadius: '10px 26px 26px 10px', boxShadow: '26px 34px 44px rgba(60,40,10,.45), inset 18px 0 0 rgba(0,0,0,.22)', transform: `translate(${sh.x}px,${sh.y}px) rotate(-3deg)` }}>
          <div style={{ position: 'absolute', inset: '26px 26px 26px 48px', border: `4px solid ${ORO}`, borderRadius: 12, textAlign: 'center', color: '#fff', fontFamily: SERIF }}>
            <svg width={210} height={210} viewBox="-105 -105 210 210" style={{ marginTop: 22 }}><Aro r={78} e={15} giro={f / 160} /></svg>
            <div style={{ fontSize: 70, lineHeight: 1.02 }}>Tratado de la<br />Unión Europea</div>
            <div style={{ position: 'absolute', left: 26, right: 26, bottom: 30, background: '#FBF8EF', color: RC.tinta, borderRadius: 10, padding: '18px 16px 22px' }}><div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30, color: ROJO }}>Artículo 53</div><div style={{ fontSize: 47, lineHeight: 1.08 }}>«…por un período de<br /><span style={{ background: `linear-gradient(${AMARILLO},${AMARILLO}) no-repeat 0 60% / ${tween(f, tn - 8, tn + 8) * 100}% 80%` }}>tiempo ilimitado</span>»</div></div>
          </div>
        </div>
        <svg width={1080} height={1920} style={LLENO}>
          {/* cartón de leche */}
          <g transform={`translate(${800 + tween(f, tr - 4, tr + 14) * 30} ${1440 + sh.y}) scale(.95) rotate(${4 + tween(f, tr, tr + 16, 0, 1, Easing.in(Easing.quad)) * 12})`} style={{ filter: 'drop-shadow(14px 20px 14px rgba(60,40,10,.4))' }}><path d="M-105 0 V-300 L-60 -385 H60 L105 -300 V0 Z" fill="#fff" stroke="#C9D2E2" strokeWidth={5} /><rect x={-66} y={-428} width={132} height={48} rx={6} fill="#E4EAF4" stroke="#C9D2E2" strokeWidth={5} /><path d="M-105 -300 H105 V-215 Q52 -180 0 -215 T-105 -215 Z" fill="#3E8BFF" /><text y={-245} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={52} fill="#fff">LECHE</text><rect x={-88} y={-160} width={176} height={98} rx={10} fill="none" stroke={ROJO} strokeWidth={7} /><text y={-120} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={31} fill={ROJO}>CADUCA</text><text y={-80} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={38} fill={ROJO}>07 ENE</text></g>
          {/* grietas */}
          {f >= tr && <g transform={`translate(${sh.x - 76} ${sh.y - 20}) rotate(-3 440 980)`}>{GR.map((d, i) => { const k = tween(f, tr + i * 4, tr + 12 + i * 5); return <g key={i}><path d={d} pathLength={1} strokeDasharray={`${k} 1`} stroke="#060C28" strokeWidth={26 - i * 5} fill="none" strokeLinejoin="miter" /><path d={d} pathLength={1} strokeDasharray={`${k} 1`} stroke="#9DB4FF" strokeWidth={4} fill="none" transform="translate(9 -4)" /></g>; })}</g>}
          {f >= tr && Array.from({ length: 16 }).map((_, i) => { const u = tween(f, tr, tr + 34); const a = rnd(i) * 6.28; return <polygon key={i} points="0,-16 15,8 -12,14" fill={i % 3 ? '#14307F' : ORO} opacity={1 - u} transform={`translate(${440 + Math.cos(a) * u * 460} ${980 + Math.sin(a) * u * 380 + u * u * 260}) rotate(${u * 500})`} />; })}
        </svg>
        {f < tr && <div style={{ position: 'absolute', left: 120, top: 1010, border: `10px solid ${RC.verde}`, color: RC.verde, background: 'rgba(255,255,255,.95)', borderRadius: 20, fontFamily: UI, fontWeight: 900, fontSize: 88, padding: '0 30px', transform: `rotate(-6deg) scale(${golpe(f, tn)})`, whiteSpace: 'nowrap' }}>NO CADUCA</div>}
        {[1, 2, 3].map((n, i) => { const e = entra(f, fps, t3 - 12 + i * 6, 'golpe'); return <div key={n} style={{ position: 'absolute', left: 110 + i * 222, top: [1110, 1180, 1090][i], width: 176, height: 176, borderRadius: '50%', background: ROJO, border: '10px solid #fff', boxShadow: '0 18px 30px rgba(40,20,10,.45)', color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 116, display: 'grid', placeItems: 'center', lineHeight: 1, transform: `scale(${e}) rotate(${(i - 1) * 7}deg)` }}>{n}</div>; })}
      </CameraRig>
    </AbsoluteFill>
  );
};

const Riesgo: React.FC<{ n: number; t: string; f: number; fps: number; left?: number; top?: number }> = ({ n, t, f, left = 70, top = 505 }) => <div style={{ position: 'absolute', left, top, display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${interpolate(f, [-3, 7], [1.5, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})`, transformOrigin: '0 50%' }}><div style={{ width: 118, height: 118, borderRadius: '50%', background: ROJO, border: '8px solid #fff', color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 78, display: 'grid', placeItems: 'center', lineHeight: 1, boxShadow: '0 12px 24px rgba(0,0,0,.3)' }}>{n}</div><div style={{ fontFamily: UI, fontWeight: 900, fontSize: 56, color: '#fff', background: RC.navy, border: '5px solid #fff', borderRadius: 20, padding: '8px 28px', whiteSpace: 'nowrap', boxShadow: '0 12px 24px rgba(0,0,0,.25)' }}>{t}</div></div>;

// ── 3. La puerta del artículo 50 ────────────────────────────────────────────────────────────────────
export const RefSalida: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const tp = beats.puerta ?? Math.round(dur * 0.35), tu = beats.uk ?? Math.round(dur * 0.7);
  const ab = tween(f, tp - 6, tp + 14, 0.12, 1, easeInOutCubic); const uk = tween(f, tu - 14, dur + 10, 0, 1); const COL = ['#2F6BFF', '#F2811D', '#7A4FD0', '#1E8E3E', '#C8A85A', '#3AA6A0', '#B7472A'];
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.1, y: 0 }, { t: tp, scale: 1.02, y: 0 }, { t: tu, scale: 1.05, x: -20 }, { t: dur, scale: 1.13, x: -50, y: -20 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={640} width={1600} height={790} fill="#C9D6EC" /><g opacity={0.6}>{Array.from({ length: 60 }).map((_, i) => <rect key={i} x={-60 + (i % 10) * 122 + (Math.floor(i / 10) % 2) * 60} y={650 + Math.floor(i / 10) * 132} width={112} height={122} fill="#D9E3F4" />)}</g>
          <rect x={-260} y={1420} width={1600} height={600} fill="#8FA4C9" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 + (i - 2) * 190} 1420 L${540 + (i - 2) * 520} 2000`} stroke="#A9BAD9" strokeWidth={7} />)}<rect x={-260} y={1405} width={1600} height={24} fill="#6E84AE" />
          <g transform="translate(200 860)"><rect x={-125} y={-125} width={250} height={250} rx={18} fill="#1F45B8" /><Aro r={82} e={17} giro={f / 120} /></g>
          {/* puerta */}
          <rect x={478} y={800} width={360} height={620} fill="#5C6E95" /><rect x={500} y={822} width={316} height={598} fill="#DFF3FF" /><circle cx={720} cy={930} r={50} fill="#FFE08A" /><path d="M500 1300 Q600 1240 700 1295 T816 1280 V1420 H500Z" fill="#7FC48A" /><path d={`M640 1420 Q690 1340 672 1290`} stroke="#EBD9A8" strokeWidth={34} fill="none" />
          <polygon points={`500,822 ${500 + 316 * (1 - ab * 0.82)},${822 - ab * 44} ${500 + 316 * (1 - ab * 0.82)},${1420 + ab * 58} 500,1420`} fill="#8A5A2B" stroke="#5E3B19" strokeWidth={6} /><circle cx={500 + 316 * (1 - ab * 0.82) - 26} cy={1130} r={14} fill={AMARILLO} />
          <g transform="translate(658 735)"><rect x={-185} y={-56} width={370} height={112} rx={16} fill={RC.verde} stroke="#fff" strokeWidth={7} /><text y={19} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={54} fill="#fff">SALIDA · 50</text></g>
          {/* los que se quedan */}
          {Array.from({ length: 15 }).map((_, i) => { const r = Math.floor(i / 5); return <g key={i} transform={`translate(${-10 + (i % 5) * 104 + r * 46} ${1490 + r * 125 + Math.sin(f / 11 + i * 1.3) * 5})`}><Persona c={COL[(i * 3 + r) % 7]} s={1.02 + r * 0.13} pelo={['#4A2F1D', '#1C1F26', '#B9803E', '#7A3B1D'][i % 4]} /></g>; })}
          {/* el que se va */}
          <g transform={`translate(${720 - uk * 55} ${1690 - uk * 255}) scale(${1 - uk * 0.34})`}><Persona c={ROJO} s={1.62} f={f} anda={f > tu - 14 ? 1 : 0} maleta="#1C3488" pelo="#B9803E" /><g transform="translate(-92 -330) rotate(-16)"><path d="M0 0 V170" stroke="#3A2A1A" strokeWidth={9} /><path d="M-118 14 Q0 -130 118 14 Q88 -10 59 14 Q30 -10 0 14 Q-30 -10 -59 14 Q-88 -10 -118 14Z" fill="#1C3488" stroke="#fff" strokeWidth={6} /></g></g>
        </svg>
        <Pill t="Reino Unido · 31-01-2020" c={AMARILLO} tc={RC.navy} s={44} style={{ left: 250, top: 1130, transform: `rotate(-4deg) scale(${golpe(f, tu)})` }} />
      </CameraRig>
      <Riesgo n={1} t="Que se vayan" f={f} fps={fps} />
    </AbsoluteFill>
  );
};

// ── 4. La máquina europea: un engranaje empieza a girar al revés y cae el mazo ──────────────────────
const Rueda: React.FC<{ x: number; y: number; r: number; n: number; a: number; c: string; children?: React.ReactNode }> = ({ x, y, r, n, a, c, children }) => <g transform={`translate(${x} ${y})`}><g transform={`rotate(${a})`}>{Array.from({ length: n }).map((_, i) => <path key={i} d={`M${-r * Math.PI / n * 0.62} ${-r + 4} L${-r * Math.PI / n * 0.4} ${-r - 26} H${r * Math.PI / n * 0.4} L${r * Math.PI / n * 0.62} ${-r + 4} Z`} fill={c} transform={`rotate(${i * 360 / n})`} />)}<circle r={r} fill={c} /><circle r={r * 0.8} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} r={r * 0.13} cx={Math.cos(i * 1.2566) * r * 0.62} cy={Math.sin(i * 1.2566) * r * 0.62} fill="rgba(8,16,50,.45)" />)}</g>{children}</g>;
export const RefEngranajes: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const tp = beats.polonia ?? Math.round(dur * 0.35), tc = beats.choca ?? Math.round(dur * 0.6), tm = beats.mazo ?? Math.round(dur * 0.85);
  const g = f < tc ? f * 0.9 : tc * 0.9 + Math.sin(f * 1.4) * 3; const pl = f < tp ? -f * 1.6 : -tp * 1.6 + (Math.min(f, tc) - tp) * 1.7 + (f > tc ? Math.sin(f * 1.7) * 5 : 0); const sh = shake(f, tc, 7, 18, 20), sm = shake(f, tm + 2, 9, 16, 18); const caida = tween(f, tm - 12, tm + 2, 0, 1, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 10 }, { t: tp, scale: 1.0, y: 0 }, { t: tc, scale: 1.1, x: -40, y: -40 }, { t: tm, scale: 1.04, y: -20 }, { t: dur, scale: 1.08, y: -20 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x + sm.x} ${sh.y + sm.y})`}>
          <Rueda x={60} y={1520} r={190} n={14} a={-g * 1.5} c="#3F63C8" /><Rueda x={930} y={1640} r={230} n={16} a={-g * 1.1} c="#2F54B8" /><Rueda x={60} y={760} r={150} n={12} a={-g * 1.7} c="#365BC2" /><Rueda x={480} y={1740} r={170} n={13} a={g * 1.6} c="#5478DA" />
          <Rueda x={360} y={1090} r={285} n={20} a={g} c={ORO}><circle r={185} fill="#1F45B8" stroke="#fff" strokeWidth={8} /><Aro r={132} e={24} /></Rueda>
          <Rueda x={764} y={870} r={158} n={12} a={pl} c={f >= tp ? ROJO : '#7F9BE8'}><g transform={`scale(${tween(f, tp - 4, tp + 8, 0.72, 1)})`}><circle r={104} fill="#fff" stroke="#fff" strokeWidth={8} /><path d="M-104 0 A104 104 0 0 0 104 0Z" fill="#DC143C" /></g></Rueda>
          {f > tc && f < tc + 60 && Array.from({ length: 18 }).map((_, i) => { const u = ((f - tc) / 26 + rnd(i)) % 1, a = -0.6 + rnd(i + 7) * 2.6; return <path key={i} d={`M${628 + Math.cos(a) * u * 250} ${965 + Math.sin(a) * u * 260} l${Math.cos(a) * 34} ${Math.sin(a) * 34}`} stroke={i % 2 ? AMARILLO : '#FF9A3C'} strokeWidth={9} strokeLinecap="round" opacity={1 - u} />; })}
          {f > tm - 14 && <g transform="translate(600 1560)"><rect x={-190} y={0} width={380} height={54} rx={16} fill="#6B4420" /><rect x={-150} y={-36} width={300} height={42} rx={12} fill="#8A5A2B" /><g transform={`rotate(${58 - caida * 58} 330 -80)`}><rect x={0} y={-104} width={420} height={36} rx={16} fill="#A06A34" /><rect x={-72} y={-176} width={144} height={142} rx={20} fill="#7A4B20" /><rect x={-84} y={-160} width={168} height={22} rx={8} fill={ORO} /><rect x={-84} y={-72} width={168} height={22} rx={8} fill={ORO} /></g></g>}
        </g></svg>
        {f >= tp - 2 && <Pill t="Polonia · 2021" c="#fff" tc={ROJO} s={46} style={{ left: 520, top: 1064, transform: `rotate(-3deg) scale(${golpe(f, tp - 2)})` }} />}
        {f >= tm && <div style={{ position: 'absolute', left: 118, top: 1150, background: '#fff', border: `11px solid ${ROJO}`, color: ROJO, borderRadius: 20, fontFamily: UI, fontWeight: 900, textAlign: 'center', padding: '4px 34px 10px', transform: `rotate(-5deg) scale(${golpe(f, tm)})` }}><div style={{ fontSize: 88, lineHeight: 1.05 }}>CONDENADA</div><div style={{ fontSize: 34, color: RC.tinta }}>C-448/23 · diciembre 2025</div></div>}
      </CameraRig>
      <Riesgo n={2} t="Que no obedezcan" f={f} fps={fps} />
    </AbsoluteFill>
  );
};

// ── 5. Montaña de expedientes con VETO ──────────────────────────────────────────────────────────────
export const RefVetos: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.vetos ?? Math.round(dur * 0.45); const n = Math.round(tween(f, t - 16, t + 34, 1, 48)); const vis = Math.round(tween(f, -10, t + 34, 12, 48)); const baja = Math.abs(Math.sin(f / 5));
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 10, rot: -1 }, { t: t, scale: 1.03, y: 0 }, { t: dur, scale: 1.1, y: -10, rot: 0.8 }]}>
        {Array.from({ length: vis }).map((_, i) => { const e = tween(f, i < 12 ? -20 : -10 + (i / 48) * (t + 44) - 6, i < 12 ? -10 : -10 + (i / 48) * (t + 44) + 5, 0, 1, Easing.out(Easing.cubic)); const x = -40 + rnd(i) * 760, y = 1560 - (i / 48) * 560 + rnd(i + 30) * 120; return <div key={i} style={{ position: 'absolute', left: x, top: y - (1 - e) * 300, opacity: e, width: 270, height: 340, background: ['#fff', '#FFF6DC', '#EAF1FF'][i % 3], borderRadius: 8, boxShadow: '0 14px 22px rgba(60,40,10,.32)', transform: `rotate(${(rnd(i + 9) - 0.5) * 56}deg)`, padding: 24 }}><div style={{ height: 20, width: '60%', background: RC.navy, borderRadius: 4, marginBottom: 16 }} />{[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ height: 9, width: `${70 + ((k * 31 + i * 7) % 30)}%`, background: '#C9D0DD', borderRadius: 4, marginBottom: 13 }} />)}<div style={{ position: 'absolute', left: 28, top: 126, border: `8px solid ${ROJO}`, color: ROJO, borderRadius: 12, fontFamily: UI, fontWeight: 900, fontSize: 64, lineHeight: 1.1, padding: '0 12px', transform: 'rotate(-14deg)', background: 'rgba(255,255,255,.7)' }}>VETO</div></div>; })}
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${735} ${1130 - baja * 90}) rotate(9)`} style={{ filter: 'drop-shadow(16px 26px 14px rgba(60,40,10,.4))' }}><rect x={-105} y={0} width={210} height={54} rx={12} fill="#3A2412" /><rect x={-95} y={50} width={190} height={22} fill={ROJO} /><path d="M-62 0 Q-30 -60 -34 -120 H34 Q30 -60 62 0Z" fill="#8A5A2B" /><circle cy={-150} r={62} fill="#A06A34" /><circle cx={-18} cy={-170} r={17} fill="rgba(255,255,255,.35)" /></g></svg>
        <div style={{ position: 'absolute', left: 80, top: 670, background: '#0E1838', borderRadius: 32, padding: '12px 44px 26px', color: '#fff', fontFamily: UI, textAlign: 'center', boxShadow: '0 26px 48px rgba(60,40,10,.45)', transform: `rotate(-2deg) scale(${entra(f, fps, t - 18, 'golpe')})` }}><div style={{ fontWeight: 900, fontSize: 250, lineHeight: 1, color: AMARILLO, fontVariantNumeric: 'tabular-nums' }}>{n}</div><div style={{ fontWeight: 800, fontSize: 46 }}>vetos desde 2011</div><div style={{ fontWeight: 600, fontSize: 25, color: '#9DB4FF', marginTop: 8 }}>Recuento: EU Veto Tracker (UCL)</div></div>
      </CameraRig>
      <Riesgo n={3} t="Que no decidan" f={f} fps={fps} />
    </AbsoluteFill>
  );
};

// ── 6. Caja fuerte del presupuesto con 27 luces: una dice no ────────────────────────────────────────
export const RefVeintisiete: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const ts = beats.sies ?? Math.round(dur * 0.5), t = beats.no ?? Math.round(dur * 0.8); const sh = shake(f, t, 7, 14, 18); const no = f >= t;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 10 }, { t: ts, scale: 1.02, y: 0 }, { t: t + 4, scale: 1.12, y: -10 }, { t: dur, scale: 1.07, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          {Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${-20 + i * 135} ${1800 - (i % 3) * 26})`}>{Array.from({ length: 5 + (i * 3) % 5 }).map((_, k) => <g key={k}><ellipse cy={-k * 24} rx={66} ry={24} fill="#D9A92E" /><ellipse cy={-k * 24 - 8} rx={66} ry={24} fill="#F7CE55" stroke="#B9861A" strokeWidth={3} /></g>)}</g>)}
          <g transform={`translate(${sh.x} ${sh.y})`}>
            <rect x={88} y={545} width={770} height={1090} rx={44} fill="#1C2A55" /><rect x={70} y={520} width={770} height={1090} rx={44} fill="#42578F" stroke="#26376B" strokeWidth={10} /><rect x={112} y={562} width={686} height={1006} rx={28} fill="#536AA8" stroke="#33477F" strokeWidth={6} />
            {[150, 760].flatMap((x) => [600, 1530].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={13} fill="#33477F" />))}{[700, 1300].map((y) => <rect key={y} x={822} y={y} width={40} height={130} rx={12} fill="#26376B" />)}
            <rect x={165} y={596} width={580} height={136} rx={18} fill="#0E1838" /><text x={455} y={650} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={38} fill="#9DB4FF">Presupuesto de la UE</text><text x={455} y={710} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={54} fill={AMARILLO}>2028 - 2034</text>
            {Array.from({ length: 27 }).map((_, i) => { const x = 171 + (i % 9) * 71, y = 806 + Math.floor(i / 9) * 96; const on = f > ts - 26 + i * 1.5; const malo = i === 16; const c = malo && no ? ROJO : on && !malo ? '#2BB35A' : malo && on ? '#F0B429' : '#2A3A6C'; return <g key={i} transform={`translate(${x} ${y}) scale(${malo && no ? 1.35 + Math.sin(f / 4) * 0.08 : 1})`}><circle r={31} fill={c} stroke="#fff" strokeWidth={4} />{on && !malo && <path d="M-13 1 L-4 11 L14 -10" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />}{malo && no && <path d="M-11 -11 L11 11 M11 -11 L-11 11" stroke="#fff" strokeWidth={8} strokeLinecap="round" />}</g>; })}
            <g transform={`translate(455 1330) rotate(${no ? Math.sin((f - t) * 1.1) * Math.max(0, 14 - (f - t) * 0.4) : -f * 1.4})`}><circle r={172} fill="#D5DCE8" stroke="#8E9BB6" strokeWidth={12} />{[0, 60, 120].map((a) => <rect key={a} x={-182} y={-17} width={364} height={34} rx={17} fill="#8E9BB6" transform={`rotate(${a})`} />)}<circle r={62} fill="#33477F" stroke="#fff" strokeWidth={7} /></g>
          </g>
        </svg>
        {no && <div style={{ position: 'absolute', left: 120, top: 1190, background: '#fff', border: `12px solid ${ROJO}`, color: ROJO, borderRadius: 22, fontFamily: UI, fontWeight: 900, fontSize: 94, lineHeight: 1.05, padding: '4px 36px', transform: `rotate(-6deg) scale(${golpe(f, t)})`, whiteSpace: 'nowrap' }}>SIN ACUERDO</div>}
        {no && <Pill t="Noviembre de 2026 · Nueva cita en enero" c={RC.navy} s={31} style={{ left: 112, top: 1385, transform: `scale(${entra(f, fps, t + 10, 'golpe')})` }} />}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Siete de cada diez: plaza europea con diez personas ──────────────────────────────────────────
export const RefSieteDiez: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.siete ?? Math.round(dur * 0.25), tg = beats.gana ?? Math.round(dur * 0.85);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, y: -20 }, { t: t + 10, scale: 1.02, y: 0 }, { t: tg, scale: 1.06, y: -10 }, { t: dur, scale: 1.1, y: -20 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <g transform="translate(455 1130) scale(2.35)"><polygon points={[iso(-190, -150), iso(170, -150), iso(170, 190), iso(-190, 190)].map((q) => q.join(',')).join(' ')} fill="#2A4AB0" /><Caja x={-170} y={-130} w={90} d={90} h={96} c="#D8DCE3" ventanas={{ filas: 4, cols: 4 }} /><Caja x={-60} y={-130} w={110} d={70} h={66} c="#E8E2D2" ventanas={{ filas: 3, cols: 5 }} /><Cilindro x={105} y={-85} r={34} h={82} c="#C9D6E8" franjas={4} /><Bandera x={60} y={-40} z={0} f={f} alto={92} /><Bandera x={-60} y={-40} z={0} f={f + 9} alto={92} /><Caja x={-170} y={0} w={60} d={80} h={50} c="#C98F6B" ventanas={{ filas: 2, cols: 3 }} /><Arbol x={-70} y={20} /><Arbol x={130} y={0} /><Arbol x={145} y={40} s={0.8} /></g>
          <path d="M-60 1390 Q540 1290 1140 1390 V2000 H-60Z" fill="#1F3C93" /><path d="M-60 1390 Q540 1290 1140 1390" stroke="#4F7BEA" strokeWidth={8} fill="none" />
          {Array.from({ length: 10 }).map((_, i) => { const r = Math.floor(i / 5), si = r === 0 || i > 7, o = i > 7 ? i - 3 : i, k = tween(f, t - 6 + o * 3, t + 4 + o * 3); const on = si && k > 0.4; const salto = si && f > tg ? Math.abs(Math.sin((f - tg) / 6 + i)) * 26 : 0; const x = 110 + (i % 5) * 168 + r * 12, y = 1450 + r * 425 - salto; return <g key={i} transform={`translate(${x} ${y})`}><ellipse cy={6 + salto} rx={66} ry={15} fill="rgba(5,12,45,.45)" /><Persona c={on ? AMARILLO : '#6C84CC'} s={1.36} pelo={['#4A2F1D', '#1C1F26', '#B9803E', '#7A3B1D'][i % 4]} />{on && <g transform={`translate(58 -262) scale(${k})`}><circle r={33} fill={RC.verde} stroke="#fff" strokeWidth={5} /><path d="M-14 1 L-4 11 L15 -11" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}</g>; })}
        </svg>
        <div style={{ position: 'absolute', left: 150, top: 560, background: '#fff', borderRadius: 30, padding: '10px 38px 20px', fontFamily: UI, textAlign: 'center', boxShadow: '0 24px 46px rgba(0,0,0,.35)', transform: `rotate(-2deg) scale(${entra(f, fps, t - 4, 'golpe')})` }}><div style={{ fontWeight: 900, fontSize: 164, lineHeight: 1.05, color: RC.verde }}>7 de 10</div><div style={{ fontWeight: 800, fontSize: 37, color: RC.tinta }}>«Mi país ha salido ganando»</div><div style={{ fontWeight: 600, fontSize: 25, color: '#6B7590', marginTop: 6 }}>Eurobarómetro · otoño de 2026</div></div>
      </CameraRig>
    </AbsoluteFill>
  );
};
