// Escenas «referencia» para la ley agrícola de EE. UU. y los nombres de alimentos (24-12-2026): tabla de cortar y ley,
// escaparate, carguero, carné de la feta, espejo del parmesan, chorizo con apellido, cúpula sobre Europa y lupa.
// Alimentos dibujados; sin logotipos oficiales, sellos reales ni personas reales.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, clamp, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Persona, Estrella } from './RefFinal';
import puntos from '../data/europa-puntos.json';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', ORO = '#C8A85A', PIEL = '#E8B894', AZUL = '#1F45B8';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const PELO = ['#4A2F1D', '#1C1F26', '#B9803E', '#7A3B1D'], COL = ['#2F6BFF', '#F2811D', '#7A4FD0', '#1E8E3E', '#C8A85A', '#3AA6A0', '#B7472A'];
const muelle = Easing.out(Easing.back(1.7));

const Ojos: React.FC<{ f: number; s?: number; mira?: number }> = ({ f, s = 1, mira = 0 }) => { const c = (f + 37) % 74 < 5 ? 0.12 : 1; return <g transform={`scale(${s})`}>{[-26, 26].map((x) => <g key={x} transform={`translate(${x} 0) scale(1 ${c})`}><circle r={17} fill="#fff" stroke={RC.tinta} strokeWidth={4} /><circle cx={mira * 7} r={8} fill={RC.tinta} /></g>)}<path d="M-14 32 Q0 46 14 32" stroke={RC.tinta} strokeWidth={6} fill="none" strokeLinecap="round" /></g>; };
// Ristra en herradura (centro 0,0; unos 300×260)
const Chorizo: React.FC<{ f?: number; cara?: boolean }> = ({ f = 0, cara }) => { const d = 'M-105 -90 Q-128 80 0 96 Q128 80 105 -90'; return <g><path d={d} stroke="#6E1712" strokeWidth={86} fill="none" strokeLinecap="round" /><path d={d} stroke="#B3281C" strokeWidth={72} fill="none" strokeLinecap="round" /><path d="M-122 -80 Q-140 70 -30 92" stroke="#DB5A43" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />{Array.from({ length: 15 }).map((_, i) => { const a = Math.PI * (i / 14); return <ellipse key={i} cx={-Math.cos(a) * 112 + (rnd(i) - 0.5) * 40} cy={-60 + Math.sin(a) * 148 + (rnd(i + 5) - 0.5) * 34} rx={7} ry={4.5} fill="#F2B9A0" transform={`rotate(${rnd(i) * 180} ${-Math.cos(a) * 112} ${-60 + Math.sin(a) * 148})`} />; })}<path d="M-105 -130 Q0 -230 105 -130" stroke="#EADBB6" strokeWidth={9} fill="none" /><rect x={-122} y={-142} width={34} height={20} rx={6} fill="#EADBB6" /><rect x={88} y={-142} width={34} height={20} rx={6} fill="#EADBB6" />{cara && <g transform="translate(0 84)"><Ojos f={f} s={0.8} /></g>}</g>; };
const Feta: React.FC<{ f?: number; cara?: boolean; c?: string }> = ({ f = 0, cara, c = '#fff' }) => <g><polygon points="-140,-50 -60,-110 150,-88 80,-20" fill="#F7F9FC" stroke="#C3CDDF" strokeWidth={5} strokeLinejoin="round" /><polygon points="80,-20 150,-88 150,40 80,118" fill="#D5DDEA" stroke="#C3CDDF" strokeWidth={5} strokeLinejoin="round" /><polygon points="-140,-50 80,-20 80,118 -140,82" fill={c} stroke="#C3CDDF" strokeWidth={5} strokeLinejoin="round" />{[[-110, -10, 8], [-20, 64, 10], [50, 14, 7], [-70, 60, 6], [20, -4, 5], [40, -66, 7], [-20, -76, 5]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#C9D3E4" />)}{cara && <g transform="translate(-32 22)"><Ojos f={f} s={0.9} /></g>}</g>;
const Cuna: React.FC<{ f?: number; cara?: boolean; mira?: number }> = ({ f = 0, cara, mira }) => <g><polygon points="-150,-20 90,-110 150,-60 -150,30" fill="#F6D98A" stroke="#C99B3A" strokeWidth={5} strokeLinejoin="round" /><polygon points="-150,30 150,-60 150,70 -150,120" fill="#F0C75E" stroke="#C99B3A" strokeWidth={5} strokeLinejoin="round" /><polygon points="150,-60 90,-110 112,-104 166,-54 166,66 150,70" fill="#B97C2B" />{[[-90, 60], [-20, 84], [60, 8], [100, 40], [-120, 82]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l14 -5 l8 6`} stroke="#D3A33F" strokeWidth={5} fill="none" />)}{cara && <g transform="translate(20 34)"><Ojos f={f} s={0.9} mira={mira} /></g>}</g>;
const Rueda: React.FC = () => <g><ellipse cy={64} rx={170} ry={62} fill="#A8691F" /><rect x={-170} y={-50} width={340} height={114} fill="#D39A3D" /><ellipse cy={64} rx={170} ry={62} fill="none" stroke="#8D5718" strokeWidth={5} />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-140 + i * 35} ${i % 2 ? 18 : 30} v22`} stroke="#A8691F" strokeWidth={7} strokeLinecap="round" />)}<ellipse cy={-50} rx={170} ry={62} fill="#F2CB6A" stroke="#A8691F" strokeWidth={6} /><polygon points="0,-50 120,-94 166,-66" fill="#FBE6A8" /></g>;
const Mortadela: React.FC<{ f?: number; cara?: boolean }> = ({ f = 0, cara }) => <g><ellipse cx={26} cy={12} rx={132} ry={128} fill="#B9606C" /><circle r={128} fill="#F2A3AB" stroke="#C96F7B" strokeWidth={8} />{Array.from({ length: 16 }).map((_, i) => { const a = i * 2.4, r = 30 + (i * 23) % 82; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={i % 4 ? 11 : 9} fill={i % 4 ? '#FDE9E6' : '#8DAA4A'} />; })}{cara && <Ojos f={f} />}</g>;
const BanderaUSA: React.FC<{ f: number; w?: number }> = ({ f, w = 170 }) => { const h = w * 0.56, y = (i: number) => Math.sin(f / 6 + i) * 4; return <g><rect x={-7} y={-12} width={12} height={h + 130} rx={6} fill="#8E9BB6" />{Array.from({ length: 13 }).map((_, i) => <rect key={i} x={5} y={i * h / 13 + y(0)} width={w} height={h / 13 + 0.6} fill={i % 2 ? '#fff' : '#B3283A'} />)}<rect x={5} y={y(0)} width={w * 0.42} height={h * 7 / 13} fill="#23386F" />{Array.from({ length: 15 }).map((_, i) => <circle key={i} cx={5 + w * 0.05 + (i % 5) * w * 0.08} cy={y(0) + h * 0.09 + Math.floor(i / 5) * h * 0.17} r={w * 0.014} fill="#fff" />)}</g>; };

// ── 1. La tabla de cortar y la ley que cae encima ───────────────────────────────────────────────────
export const RefFirma: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tt = beats.trump ?? Math.round(dur * 0.5), tc = beats.chorizo ?? Math.round(dur * 0.85);
  const cae = tween(f, tt - 10, tt + 2, 0, 1, Easing.in(Easing.quad)); const sh = shake(f, tt + 2, 7, 16, 16); const corta = f < tt - 8 ? Math.abs(Math.sin(f / 7)) : 1; const fir = tween(f, tt + 8, tc + 4); const cir = tween(f, tc - 3, tc + 9);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.1, x: 40, y: 0, rot: -1 }, { t: tt - 10, scale: 1.04, y: 0 }, { t: tt + 4, scale: 1.1, y: 0, rot: 0.6 }, { t: tc + 4, scale: 1.16, y: 10 }, { t: dur, scale: 1.12, y: 10 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <g style={{ filter: 'drop-shadow(16px 26px 16px rgba(60,40,10,.4))' }}><rect x={40} y={620} width={820} height={840} rx={56} fill="#A86B34" /><rect x={40} y={600} width={820} height={840} rx={56} fill="#C98B4E" /><circle cx={130} cy={690} r={30} fill="#8A5526" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M70 ${800 + i * 130} Q450 ${770 + i * 130} 830 ${805 + i * 130}`} stroke="#B4783E" strokeWidth={6} fill="none" />)}</g>
          <g transform="translate(330 960) scale(1.55)"><Chorizo f={f} cara /></g>
          {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${250 + i * 105} ${1330 + (i % 2) * 22})`}><ellipse cx={5} cy={7} rx={52} ry={38} fill="#6E1712" /><ellipse rx={52} ry={38} fill="#C43A2A" stroke="#8B1E15" strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={(rnd(k + i * 7) - 0.5) * 66} cy={(rnd(k + i * 3) - 0.5) * 42} r={5} fill="#F6C9B4" />)}</g>)}
          <g transform={`translate(${640 + (cae > 0.4 ? cae * 330 : 0)} ${1040 - corta * 60}) rotate(${-8 - corta * 8}) scale(.84)`}><path d="M-40 -150 H70 V170 Q70 230 -10 250 Q-40 120 -40 -150Z" fill="#DDE5F0" stroke="#97A3BA" strokeWidth={6} /><path d="M-22 -130 V160" stroke="#fff" strokeWidth={9} /><rect x={-34} y={-400} width={98} height={256} rx={26} fill="#3A2412" /><circle cx={15} cy={-340} r={9} fill={ORO} /><circle cx={15} cy={-200} r={9} fill={ORO} /><g transform="translate(20 -290)"><path d="M-70 40 Q-84 -60 0 -74 Q90 -80 220 -40 V90 Q90 100 0 84 Q-60 74 -70 40Z" fill={PIEL} stroke="#C08A62" strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d={`M-66 ${-16 + i * 32} Q-20 ${-24 + i * 32} 24 ${-14 + i * 32}`} stroke="#C08A62" strokeWidth={5} fill="none" />)}<rect x={200} y={-66} width={60} height={180} rx={14} fill="#fff" /><rect x={250} y={-76} width={330} height={200} rx={20} fill={RC.verde} /></g></g>
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${90 + i * 265} ${1700 + (i % 2) * 70})`}><circle r={74} fill="#fff" stroke="#D7DEEC" strokeWidth={8} /><circle r={48} fill="#EEF2F8" />{i % 2 ? <g transform="scale(.32)"><Feta /></g> : <g transform="scale(.34)"><Mortadela /></g>}</g>)}
        </g></svg>
        <div style={{ position: 'absolute', left: 120, top: 590 - (1 - cae) * 1500, width: 640, height: 810, background: '#FFFDF4', borderRadius: 8, boxShadow: '0 34px 54px rgba(50,30,5,.5)', transform: `translate(${sh.x}px,${sh.y}px) rotate(${3 - (1 - cae) * 24}deg)`, fontFamily: SERIF, color: RC.tinta, padding: '36px 46px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}><div><div style={{ fontFamily: UI, fontWeight: 800, fontSize: 28, color: ROJO }}>ESTADOS UNIDOS</div><div style={{ fontSize: 68, lineHeight: 1 }}>Ley agrícola<br />de 2026</div></div><svg width={150} height={100} viewBox="-10 -14 170 110"><BanderaUSA f={f} w={140} /></svg></div>
          <div style={{ borderTop: `5px solid ${RC.tinta}`, margin: '20px 0 16px' }} /><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#6B7590' }}>Sección 3202 · nombres</div>
          {['feta', 'chorizo', 'mortadella'].map((n, i) => <div key={n} style={{ fontSize: i === 1 ? 104 : 58, lineHeight: 1.12, color: i === 1 ? RC.tinta : '#9AA3B8' }}>{n}</div>)}
          <svg width={640} height={200} style={{ position: 'absolute', left: 0, top: 640, overflow: 'visible' }}><path d="M60 110 H400" stroke="#9AA3B8" strokeWidth={4} /><path d="M80 90 q20 -70 44 -10 t44 -6 t38 6 q26 -90 46 -4 t48 -8 t60 2" pathLength={1} strokeDasharray={`${fir} 1`} stroke="#1B2A6B" strokeWidth={9} fill="none" strokeLinecap="round" /></svg>
          <div style={{ position: 'absolute', left: 60, top: 756, fontFamily: UI, fontWeight: 700, fontSize: 24, color: '#6B7590' }}>Firmada el 23-12-2026</div>
          <svg width={640} height={810} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}><path transform="translate(-10 -30)" d="M36 452 Q30 372 240 368 Q446 370 440 446 Q432 516 230 518 Q34 516 50 428" pathLength={1} strokeDasharray={`${cir} 1`} stroke={ROJO} strokeWidth={cir > 0 ? 13 : 0} fill="none" strokeLinecap="round" /><g transform={`translate(${90 + fir * 290} ${722}) rotate(38)`}><polygon points="0,0 -16,-54 16,-54" fill={ORO} /><rect x={-20} y={-330} width={40} height={280} rx={14} fill="#1A2342" /><rect x={-20} y={-90} width={40} height={16} fill={ORO} /></g></svg>
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. Escaparate con los nombres ───────────────────────────────────────────────────────────────────
export const RefEscaparate: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const T = [-8, beats.feta ?? 20, beats.parmesano ?? 34, beats.mortadella ?? 50]; const tm = beats.mas ?? Math.round(dur * 0.65);
  const P = [['chorizo', 236, 850], ['feta', 636, 860], ['parmesan', 236, 1250], ['mortadella', 636, 1240]] as [string, number, number][];
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.08, x: 34, y: 10 }, { t: tm - 6, scale: 1.02, x: 4 }, { t: tm + 6, scale: 1.08, x: 30 }, { t: dur, scale: 1.04, x: 16 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={20} y={600} width={840} height={850} rx={20} fill="#5E3B19" /><rect x={46} y={640} width={788} height={786} fill="#FFF3D6" />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${46 + i * 60} 640 V1426`} stroke="#F3E1B6" strokeWidth={18} />)}
          {[1010, 1400].map((y) => <g key={y}><rect x={46} y={y} width={788} height={34} fill="#A06A34" /><rect x={46} y={y + 30} width={788} height={10} fill="#6B4420" /></g>)}
          {P.map(([n, x, y], i) => { const k = f < T[i] - 4 ? 0 : tween(f, T[i] - 4, T[i] + 9, 0, 1, muelle); return <g key={n} transform={`translate(${x} ${y + Math.sin(f / 12 + i * 2) * 5}) scale(${k * 1.08})`}>{i === 0 ? <Chorizo f={f} cara /> : i === 1 ? <Feta f={f + 20} cara /> : i === 2 ? <Cuna f={f + 40} cara /> : <Mortadela f={f + 55} cara />}</g>; })}
          {P.map(([n, x, y], i) => <g key={n} transform={`translate(${x} ${i < 2 ? 1026 : 1418}) scale(${golpe(f, T[i])})`}><rect x={-160} y={-36} width={320} height={82} rx={12} fill="#fff" stroke={RC.navy} strokeWidth={6} /><text y={24} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={52} fill={RC.navy}>{n}</text></g>)}
          {/* toldo */}
          {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-6 + i * 89} 510 h89 v112 q-44 50 -89 0 Z`} fill={i % 2 ? '#fff' : ROJO} stroke="rgba(0,0,30,.15)" strokeWidth={3} />)}
          <path d="M-60 1530 H1140 V2000 H-60Z" fill="#1F3C93" /><path d="M-60 1530 H1140" stroke="#4F7BEA" strokeWidth={8} />
          {Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${60 + i * 190} ${1900 + (i % 2) * 40 + Math.sin(f / 10 + i) * 5})`}><Persona c={COL[i % 7]} s={1.55} pelo={PELO[i % 4]} /></g>)}
        </svg>
        <div style={{ position: 'absolute', left: 225, top: 505, background: AMARILLO, border: `10px solid ${RC.navy}`, borderRadius: 34, padding: '0 36px 14px', textAlign: 'center', fontFamily: UI, color: RC.navy, transform: `rotate(-6deg) scale(${golpe(f, tm)})`, boxShadow: '0 28px 50px rgba(0,0,0,.4)' }}><div style={{ fontWeight: 900, fontSize: 150, lineHeight: 1 }}>+50</div><div style={{ fontWeight: 900, fontSize: 42 }}>nombres en la lista</div></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Carguero que quiere pasar sin barreras ───────────────────────────────────────────────────────
export const RefCarguero: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tm = beats.mundo ?? Math.round(dur * 0.4), tn = beats.nadie ?? Math.round(dur * 0.65);
  const x = interpolate(f, [0, dur], [-40, 70]), y = Math.sin(f / 13) * 10; const sube = tween(f, tn, tn + 16, 0, 1, easeInOutCubic); const N = ['CHORIZO', 'FETA', 'PARMESAN', 'PECORINO', 'GOUDA', 'PANCETTA', 'MORTADELLA', 'ASIAGO', 'GRANA'];
  const ola = (yy: number, c: string, v: number, a: number) => <path d={`M-100 ${yy} ${Array.from({ length: 15 }).map((_, i) => `Q${-60 + i * 90 + ((f * v) % 90)} ${yy - a} ${-15 + i * 90 + ((f * v) % 90)} ${yy}`).join(' ')} V2050 H-100Z`} fill={c} />;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#E9EDF2 0 22%, #CFE3F7 55%)' }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, x: 30, y: 10 }, { t: tm, scale: 1.03 }, { t: tn, scale: 1.02 }, { t: dur, scale: 1.09, x: -20 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <circle cx={760} cy={640} r={74} fill="#FFE08A" />{[[80, 620, 1], [560, 560, 0.8], [360, 700, 0.6]].map(([cx, cy, s], i) => <g key={i} transform={`translate(${cx + f * 0.5 * s} ${cy}) scale(${s})`} fill="#fff"><circle r={52} /><circle cx={60} cy={-18} r={66} /><circle cx={130} r={50} /><rect x={-10} y={0} width={150} height={52} rx={26} /></g>)}
          {ola(1370, '#7FB0E8', 1.1, 34)}
          <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 17) * 1.2} 400 1300)`}>
            {N.map((n, i) => { const c = i % 3, r = Math.floor(i / 3); return <g key={n} transform={`translate(${190 + c * 192} ${1150 - r * 118})`}><rect width={186} height={112} fill={COL[(i * 2 + 1) % 7]} stroke="rgba(0,0,30,.35)" strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${16 + k * 31} 6 V106`} stroke="rgba(255,255,255,.18)" strokeWidth={8} />)}<rect x={8} y={34} width={170} height={44} fill="rgba(255,255,255,.94)" /><text x={93} y={67} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={n.length > 8 ? 24 : n.length > 7 ? 28 : 31} fill={RC.tinta}>{n}</text></g>; })}
            <rect x={30} y={990} width={140} height={272} fill="#fff" stroke="#97A3BA" strokeWidth={6} />{[0, 1, 2].map((i) => <rect key={i} x={48} y={1014 + i * 74} width={104} height={40} rx={6} fill="#23386F" />)}<rect x={66} y={920} width={56} height={74} fill={ROJO} /><g transform="translate(20 800)"><BanderaUSA f={f} w={210} /></g>
            <path d="M-40 1262 H850 L770 1450 H40 Z" fill="#23386F" /><path d="M-40 1262 H850 L838 1290 H-28Z" fill="#fff" /><path d="M22 1410 H788 L770 1450 H40Z" fill="#B3283A" />
          </g>
          {ola(1430, '#4F8BDA', -1.5, 40)}{ola(1580, '#2F6BC4', 1.8, 46)}{ola(1740, '#1F4FA0', -1.2, 50)}
          {/* barrera de aduana sobre boya */}
          <g transform={`translate(868 ${1480 + Math.sin(f / 11) * 9})`}><polygon points="-70,120 70,120 40,-40 -40,-40" fill="#F2811D" stroke="#A9520B" strokeWidth={6} /><rect x={-20} y={-560} width={40} height={530} fill="#fff" stroke="#97A3BA" strokeWidth={5} /><g transform={`translate(0 -520) rotate(${sube * 14}) scale(${1 - sube * 0.86} 1)`}>{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-90 * (i + 1) + 20} y={-24} width={90} height={48} fill={i % 2 ? '#fff' : ROJO} />)}<g transform="translate(-420 0)"><circle r={88} fill="#fff" stroke={ROJO} strokeWidth={24} /><rect x={-54} y={-15} width={108} height={30} fill={ROJO} /></g></g><circle cy={-520} r={32} fill={RC.navy} /></g>
        </svg>
        <Pill t="Lo que busca la ley" c={RC.navy} s={40} style={{ left: 90, top: 540, transform: `scale(${golpe(f, 2)})` }} />
        <Pill t="Paso libre" c={RC.verde} s={66} style={{ left: 330, top: 640, border: '7px solid #fff', transform: `rotate(-4deg) scale(${golpe(f, tn + 10)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. El carné de la feta ──────────────────────────────────────────────────────────────────────────
export const RefDni: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.griega ?? Math.round(dur * 0.65); const e = tween(f, -6, 10, 0, 1, Easing.out(Easing.cubic));
  const campo = (l: string, v: string) => <div style={{ marginBottom: 16 }}><div style={{ fontWeight: 700, fontSize: 24, color: '#6B7590' }}>{l}</div><div style={{ fontWeight: 900, fontSize: 50, lineHeight: 1.05, color: RC.tinta }}>{v}</div></div>;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.13, y: 10, rot: 1 }, { t: t - 4, scale: 1.02, y: 0 }, { t: t + 6, scale: 1.1, y: 0, rot: -0.8 }, { t: dur, scale: 1.06, rot: -1 }]}>
        <div style={{ position: 'absolute', left: 56, top: 600, width: 800, height: 520, background: 'linear-gradient(120deg, #EAF4FF, #D3E6FB)', border: '8px solid #fff', borderRadius: 40, boxShadow: '0 30px 50px rgba(60,40,10,.45)', transform: `rotate(-2deg) translateY(${(1 - e) * 200}px)`, fontFamily: UI, overflow: 'hidden' }}>
          <div style={{ background: '#1D6FC2', color: '#fff', fontWeight: 900, fontSize: 40, padding: '14px 34px', display: 'flex', justifyContent: 'space-between' }}><span>CARNÉ DE QUESO</span><svg width={92} height={56} viewBox="0 0 92 56">{Array.from({ length: 9 }).map((_, i) => <rect key={i} y={i * 6.22} width={92} height={6.3} fill={i % 2 ? '#fff' : '#0D5EAF'} />)}<rect width={32} height={31} fill="#0D5EAF" /><path d="M16 0 V31 M0 15.5 H32" stroke="#fff" strokeWidth={6} /></svg></div>
          <div style={{ display: 'flex', padding: '30px 34px', gap: 34 }}><div style={{ width: 310, height: 340, background: '#fff', borderRadius: 20, border: '5px solid #A9C6E8', display: 'grid', placeItems: 'center' }}><svg width={300} height={300} viewBox="-165 -160 340 320"><Feta f={f} cara /></svg></div><div>{campo('Nombre', 'Feta')}{campo('Nacida en', 'Grecia')}{campo('Protegida en', 'toda la UE')}</div></div>
        </div>
        <svg width={1080} height={1920} style={LLENO}>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${190 + i * 290} ${1300 + (i % 2) * 30}) scale(.8) rotate(${[-6, 4, -3][i]})`} style={{ filter: 'drop-shadow(10px 16px 10px rgba(60,40,10,.35))' }}><Feta c="#F6F1E2" f={f + i * 25} cara /></g>)}
          <g transform="translate(850 1730) rotate(-14)"><ellipse rx={150} ry={64} fill="#4E7A2E" />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-80 + i * 40} cy={(i % 2) * 24 - 14} rx={26} ry={20} fill={i % 2 ? '#2D3A1C' : '#6C8F3A'} />)}</g>
        </svg>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 78 + i * 278, top: 1400 + (i % 2) * 30, background: '#fff', borderRadius: 10, border: `5px solid ${ROJO}`, color: ROJO, fontFamily: UI, fontWeight: 900, fontSize: 34, padding: '4px 14px', transform: `rotate(${[-4, 3, -2][i]}deg) scale(${golpe(f, t + 4 + i * 4)})` }}>queso blanco</div>)}
        <div style={{ position: 'absolute', left: 390, top: 985, border: `11px solid ${RC.verde}`, background: 'rgba(255,255,255,.96)', color: RC.verde, borderRadius: 20, fontFamily: UI, fontWeight: 900, fontSize: 76, padding: '0 26px', transform: `rotate(-7deg) scale(${golpe(f, t)})`, whiteSpace: 'nowrap' }}>SOLO GRIEGA</div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. El parmesan se mira al espejo y aparece el auténtico ─────────────────────────────────────────
export const RefEspejo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const te = beats.evoca ?? Math.round(dur * 0.6), tr = beats.reggiano ?? Math.round(dur * 0.8); const k = tween(f, te - 4, te + 14, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, x: 50, y: 0 }, { t: te - 10, scale: 1.04, x: 10 }, { t: tr, scale: 1.08, x: -20, y: 10 }, { t: dur, scale: 1.05, x: -10 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <polygon points="610,440 260,1500 960,1500" fill="rgba(255,240,170,.13)" />
          <path d="M-60 1420 H1140 V2000 H-60Z" fill="#8A5A2B" /><path d="M-60 1420 H1140" stroke="#B9803E" strokeWidth={14} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={40 + i * 262} y={1610} width={236} height={230} rx={14} fill="#A06A34" stroke="#6B4420" strokeWidth={6} /><circle cx={158 + i * 262} cy={1725} r={16} fill={ORO} /></g>)}
          {/* espejo */}
          <g transform="translate(590 990)"><ellipse rx={296} ry={400} fill="#8D7130" /><ellipse rx={280} ry={384} fill={ORO} />{Array.from({ length: 28 }).map((_, i) => { const a = i / 28 * 6.283; return <circle key={i} cx={Math.cos(a) * 262} cy={Math.sin(a) * 366} r={11} fill="#F3DFA5" />; })}<clipPath id="esp"><ellipse rx={236} ry={340} /></clipPath><g clipPath="url(#esp)"><rect x={-240} y={-345} width={480} height={690} fill="#BFD8F2" /><path d="M-240 -100 L60 -345 H160 L-240 20Z" fill="rgba(255,255,255,.5)" /><rect x={-240} y={190} width={480} height={160} fill="#9CBCE0" />
            <g opacity={1 - k} transform="translate(30 120) scale(-1 1)"><Cuna f={f} cara mira={1} /></g><g opacity={k} transform={`translate(0 70) scale(${0.7 + 0.42 * k})`}><Rueda /></g>
            {k > 0 && Array.from({ length: 9 }).map((_, i) => <g key={i} opacity={0.5 + 0.5 * Math.sin(f / 5 + i * 2)}><Estrella x={-170 + rnd(i) * 340} y={-260 + rnd(i + 4) * 240} r={11 + rnd(i + 2) * 12} c="#fff" /></g>)}</g></g>
          <g transform={`translate(196 ${1330 + Math.sin(f / 10) * 5}) scale(1.08)`}><Cuna f={f} cara mira={1} /></g>
          {f > te && Array.from({ length: 3 }).map((_, i) => <circle key={i} cx={236 + i * 36} cy={1150 - i * 34} r={9 + i * 5} fill="#fff" opacity={0.85} />)}
          <g transform={`translate(850 1400) rotate(${-14 + (f < 34 ? 46 * Math.abs(Math.sin(f / 34 * Math.PI * 2)) : 0)} 60 0)`}><rect x={-90} y={-46} width={180} height={64} rx={14} fill="#6B4420" /><rect x={-150} y={-20} width={70} height={18} rx={9} fill="#4E2E12" /></g>
        </svg>
        <div style={{ position: 'absolute', left: 76, top: 1385, background: '#fff', border: `6px solid ${RC.navy}`, borderRadius: 12, fontFamily: UI, fontWeight: 900, fontSize: 44, color: RC.navy, padding: '0 18px' }}>«parmesan»</div>
        <div style={{ position: 'absolute', left: 372, top: 1190, width: 440, background: RC.verde, border: '7px solid #fff', borderRadius: 20, fontFamily: UI, fontWeight: 900, fontSize: 58, lineHeight: 1.02, color: '#fff', textAlign: 'center', padding: '10px 0 14px', transform: `rotate(-3deg) scale(${golpe(f, tr)})` }}>Parmigiano<br />Reggiano</div>
        <Pill t="Tribunal de Justicia · 2008 · C-132/05" c={AMARILLO} tc={RC.navy} s={33} style={{ left: 130, top: 520 }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. El chorizo y su apellido ─────────────────────────────────────────────────────────────────────
export const RefApellido: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tl = beats.libre ?? Math.round(dur * 0.35), ta = beats.apellido ?? Math.round(dur * 0.55), tc = beats.cantimpalos ?? Math.round(dur * 0.8); const os = Math.sin(f / 16) * 3; const sh = shake(f, tc, 5, 12, 14);
  const etq = (y: number, w: number, k: number, el: React.ReactNode, c: string) => <div style={{ position: 'absolute', left: 445 - w / 2, top: y, width: w, transform: `rotate(${os * 0.7}deg) scale(${k})`, background: c, borderRadius: 22, border: `7px solid ${RC.navy}`, textAlign: 'center', fontFamily: UI, color: RC.navy, boxShadow: '0 18px 34px rgba(20,30,60,.28)' }}>{el}</div>;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.15, y: 30 }, { t: tl, scale: 1.05, y: 10 }, { t: ta, scale: 1.03, y: -10 }, { t: tc + 6, scale: 1.1, y: -30 }, { t: dur, scale: 1.07, y: -30 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={520} width={1600} height={910} fill="#DCE6F4" />{Array.from({ length: 48 }).map((_, i) => <rect key={i} x={-50 + (i % 8) * 146} y={530 + Math.floor(i / 8) * 150} width={138} height={142} rx={6} fill={(i + Math.floor(i / 8)) % 2 ? '#E9F0FA' : '#D2DEF0'} />)}
          <rect x={-260} y={540} width={1600} height={30} rx={15} fill="#7F8CA6" />
          {[[60, 0.9], [835, 0.95], [1110, 0.8]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${745}) rotate(${Math.sin(f / 17 + i * 2) * 4} 0 -200) scale(${s})`} opacity={0.75}><path d="M0 -190 V-230" stroke="#EADBB6" strokeWidth={9} /><Chorizo /></g>)}
          <g transform={`translate(${445 + sh.x} ${800 + sh.y}) rotate(${os} 0 -240) scale(1.32)`}><path d="M0 -180 V-190" stroke="#7F8CA6" strokeWidth={12} /><Chorizo f={f} cara /></g>
          <path d="M-60 1590 H1140 V2000 H-60Z" fill="#A06A34" /><path d="M-60 1590 H1140" stroke="#6B4420" strokeWidth={12} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${120 + i * 270} ${1720 + (i % 2) * 50})`}><ellipse cy={40} rx={120} ry={34} fill="#6B4420" /><path d="M-104 30 Q-90 -60 0 -62 Q90 -60 104 30Z" fill="#E0A652" stroke="#A8691F" strokeWidth={6} />{[-46, 0, 46].map((q) => <path key={q} d={`M${q - 14} -30 q14 14 28 0`} stroke="#A8691F" strokeWidth={7} fill="none" />)}</g>)}
        </svg>
        {f > 12 && f < tl && <div style={{ position: 'absolute', left: 690, top: 850, fontFamily: UI, fontWeight: 900, fontSize: 210, lineHeight: 1, color: ROJO, transform: `rotate(${10 + Math.sin(f / 7) * 7}deg) scale(${golpe(f, 13)})` }}>?</div>}
        {etq(985, 560, 1, <div style={{ fontWeight: 900, fontSize: 100, lineHeight: 1.1, padding: '4px 0 8px' }}>chorizo</div>, '#fff')}
        <Pill t="palabra libre" c={RC.navy} s={42} style={{ left: 540, top: 935, transform: `rotate(5deg) scale(${golpe(f, tl)})` }} />
        {f > ta - 6 && etq(1160, 690, tween(f, ta - 6, ta + 6, 0.2, 1, muelle), f < tc ? <div style={{ fontWeight: 900, fontSize: 84, lineHeight: 1.25, color: '#8C97B0' }}>de ¿dónde?</div> : <div style={{ fontWeight: 900, fontSize: 80, lineHeight: 1.3, whiteSpace: 'nowrap' }}>de Cantimpalos</div>, f < tc ? '#F3F6FB' : AMARILLO)}
        {f >= tc && <svg width={1080} height={1920} style={LLENO}><g transform={`translate(775 1350) rotate(10) scale(${golpe(f, tc + 3)})`}><polygon points={Array.from({ length: 36 }).map((_, i) => { const a = i / 36 * 6.283, r = i % 2 ? 100 : 88; return `${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(' ')} fill={RC.verde} stroke="#fff" strokeWidth={6} /><text y={-6} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={50} fill="#fff">IGP</text><text y={34} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={25} fill="#fff">protegido</text></g></svg>}
        <Pill t="También: Chorizo Riojano" c="#fff" tc={RC.navy} s={37} style={{ left: 120, top: 1350, transform: `rotate(-2deg) scale(${golpe(f, tc + 12)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Cúpula sobre Europa; la pelea, fuera ─────────────────────────────────────────────────────────
export const RefCupula: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tf = beats.fuera ?? Math.round(dur * 0.4), tt = beats.tratado ?? Math.round(dur * 0.6); const D = puntos.dots as [number, number, number, string][];
  const doc = (i: number, x: number, y: number, r: number, us: boolean) => { const k = f < tt - 6 + i * 7 ? 0 : tween(f, tt - 6 + i * 7, tt + 6 + i * 7, 0, 1, muelle); return <g key={i} transform={`translate(${x} ${y + Math.sin(f / 11 + i * 2) * 8}) rotate(${r}) scale(${k * 0.86})`}><rect x={-112} y={-138} width={224} height={276} rx={12} fill="#fff" stroke="#B9C6DE" strokeWidth={5} /><rect x={-112} y={-138} width={224} height={56} rx={12} fill={us ? '#B3283A' : AZUL} /><text y={-98} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={34} fill="#fff">TRATADO</text><text y={-40} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={29} fill={RC.tinta}>comercial</text>{[0, 1, 2].map((q) => <rect key={q} x={-84} y={-14 + q * 26} width={[168, 140, 156][q]} height={10} rx={5} fill="#C9D0DD" />)}<path d="M-70 96 q16 -44 34 -6 t34 -4 t40 0" stroke={RC.navy} strokeWidth={6} fill="none" /></g>; };
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.32, x: -20, y: -40 }, { t: tf - 6, scale: 1.24, x: -20, y: -40 }, { t: tf + 12, scale: 0.98, x: 0, y: 0 }, { t: dur, scale: 1.04 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <g transform="translate(97 154) scale(.78)">{D.map((d, i) => <circle key={i} cx={d[0] * 0.8 + 70} cy={d[1] * 0.8 + 200} r={d[2] ? 4.4 : 2.6} fill={d[2] ? '#fff' : '#4C5FA3'} opacity={d[2] ? 0.95 : 0.5} />)}
          <g transform="translate(470 1060)"><path d="M-385 330 V10 A385 400 0 0 1 385 10 V330 Q0 400 -385 330Z" fill="rgba(150,200,255,.16)" stroke="#BFE0FF" strokeWidth={9} /><path d="M-310 10 A310 320 0 0 1 -60 -300" stroke="rgba(255,255,255,.65)" strokeWidth={16} fill="none" strokeLinecap="round" /><rect x={-405} y={322} width={810} height={46} rx={20} fill={ORO} /></g>
          <g transform={`translate(262 1215) scale(.5) rotate(${Math.sin(f / 13) * 4})`}><Chorizo f={f} cara /></g><g transform={`translate(716 1262) scale(.46) rotate(${Math.sin(f / 15 + 1) * 4})`}><Feta f={f + 20} cara /></g><g transform={`translate(500 1180) scale(.46) rotate(${Math.sin(f / 14 + 2) * 4})`}><Cuna f={f + 40} cara /></g></g>
          {f > tf && [[90, 1000], [840, 1010], [170, 760], [740, 770]].map(([x, y], i) => { const u = ((f - tf) / 13 + i * 0.27) % 1; return <g key={i} transform={`translate(${x} ${y})`} opacity={1 - u}>{[0, 1, 2, 3, 4, 5].map((q) => <path key={q} d={`M${Math.cos(q * 1.047) * (20 + u * 46)} ${Math.sin(q * 1.047) * (20 + u * 46)} L${Math.cos(q * 1.047) * (44 + u * 66)} ${Math.sin(q * 1.047) * (44 + u * 66)}`} stroke={q % 2 ? AMARILLO : ROJO} strokeWidth={10} strokeLinecap="round" />)}</g>; })}
          {doc(0, 160, 1390, -8, true)}{doc(1, 420, 1410, 4, false)}{doc(2, 680, 1390, -4, true)}{doc(3, 930, 1420, 9, false)}{doc(4, 230, 1760, 6, false)}{doc(5, 520, 1790, -5, true)}{doc(6, 810, 1750, 7, false)}
        </svg>
        <Pill t="Dentro: todo igual" c={RC.verde} s={44} style={{ left: 260, top: 1205, border: '6px solid #fff', transform: `rotate(-2deg) scale(${golpe(f, 4)})` }} />
        <Pill t="Fuera: la pelea" c={ROJO} s={62} style={{ left: 180, top: 530, border: '7px solid #fff', transform: `rotate(-3deg) scale(${golpe(f, tf)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. La Comisión mira la ley con lupa ─────────────────────────────────────────────────────────────
export const RefLupa: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.cerca ?? Math.round(dur * 0.65); const k = tween(f, t - 14, t + 6, 0, 1, easeInOutCubic); const x = 640 - k * 220 + Math.sin(f / 15) * 60 * (1 - k), y = 860 + k * 130 + Math.cos(f / 13) * 50 * (1 - k);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.08, y: 0, rot: -1 }, { t: t - 12, scale: 1.04 }, { t: t + 8, scale: 1.16, y: -10, rot: 0.6 }, { t: dur, scale: 1.2, y: -10 }]}>
        <div style={{ position: 'absolute', left: 70, top: 560, width: 760, height: 1010, background: '#FFFDF4', borderRadius: 8, boxShadow: '0 30px 50px rgba(60,40,10,.42)', transform: 'rotate(-2deg)', padding: '40px 50px', fontFamily: SERIF, color: RC.tinta }}><div style={{ fontFamily: UI, fontWeight: 800, fontSize: 28, color: ROJO }}>SECCIÓN 3202</div><div style={{ fontSize: 62, lineHeight: 1.05, marginBottom: 24 }}>Lista de nombres</div>{['asiago', 'chorizo', 'feta', 'gorgonzola', 'gouda', 'grana', 'mortadella', 'pancetta', 'parmesan'].map((n) => <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 24, height: 78, borderBottom: '3px solid #E6E0CC', fontSize: 52, color: '#59627C' }}><span style={{ width: 14, height: 14, borderRadius: 7, background: '#A9B1C4' }} />{n}<span style={{ flex: 1, height: 9, background: '#EDE8D8', borderRadius: 4 }} /></div>)}</div>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(18px 28px 16px rgba(60,40,10,.4))' }}><g transform={`translate(${x} ${y})`}>
          <g transform="rotate(42)"><rect x={250} y={-34} width={420} height={68} rx={30} fill="#3A2412" /><rect x={232} y={-26} width={60} height={52} fill={ORO} /><g transform="translate(470 0)"><rect x={-110} y={-74} width={230} height={148} rx={60} fill={PIEL} stroke="#C08A62" strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M${-52 + i * 56} -70 V60`} stroke="#C08A62" strokeWidth={6} />)}<rect x={110} y={-90} width={50} height={180} rx={14} fill="#fff" /><rect x={150} y={-104} width={560} height={208} rx={24} fill={AZUL} />{[0, 1, 2].map((i) => <Estrella key={i} x={215 + i * 78} y={0} r={26} />)}</g></g>
          <circle r={250} fill="#FFFDF4" stroke="#8D7130" strokeWidth={14} /><clipPath id="lup"><circle r={238} /></clipPath><g clipPath="url(#lup)"><rect x={-250} y={-250} width={500} height={500} fill="#FFFBE8" /><g opacity={k}><rect x={-230} y={-52} width={460} height={130} fill={AMARILLO} /><text y={44} textAnchor="middle" fontFamily={SERIF} fontSize={150} fill={RC.tinta}>chorizo</text><g transform="translate(0 -150) scale(.5)"><Chorizo f={f} cara /></g></g><g opacity={1 - k}>{[0, 1, 2, 3].map((i) => <rect key={i} x={-190} y={-150 + i * 84 + Math.sin(f / 13) * 30} width={[330, 380, 280, 350][i]} height={30} rx={12} fill="#C9C1A6" />)}</g><path d="M-190 -120 Q-120 -220 0 -224" stroke="rgba(255,255,255,.95)" strokeWidth={20} fill="none" strokeLinecap="round" /></g><circle r={250} fill="none" stroke={ORO} strokeWidth={24} />
        </g></svg>
        <Pill t="Comisión Europea · 22-12-2026" c={AZUL} s={36} style={{ left: 200, top: 525, transform: `rotate(-2deg) scale(${golpe(f, 8)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};
