// Escenas «referencia» para «Fracasos de la UE» 1: el cambio de hora (24-12-2026).
// Votación con despertador gigante, avalancha de respuestas, mapa del origen, calendario del Parlamento,
// sogatira verano/invierno y mesa con la pila de estudios. Personas sin rasgos; sin logotipos.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { entra, tween, clamp, rnd, easeInOutCubic, shake } from '../animations/easing';
import { Caja, Cilindro, Bandera, Arbol, iso } from '../components/Iso';
import { RC } from './RefScenes';
import puntos from '../data/europa-puntos.json';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', AMBAR = '#F5A524';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };

const Pill: React.FC<{ t: string; c?: string; tc?: string; s?: number; style?: React.CSSProperties }> = ({ t, c = RC.verde, tc = '#fff', s = 30, style }) => <div style={{ display: 'inline-block', fontFamily: UI, fontWeight: 800, fontSize: s, color: tc, background: c, borderRadius: 999, padding: `${s * 0.2}px ${s * 0.65}px`, whiteSpace: 'nowrap', boxShadow: '0 10px 22px rgba(0,0,0,.2)', ...style }}>{t}</div>;
const golpe = (f: number, t: number) => (f >= t ? interpolate(f, [t, t + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0);

// Despertador (centro 0,0; radio 150). h y m en grados
export const Despertador: React.FC<{ h: number; m: number; c?: string; suena?: number }> = ({ h, m, c = ROJO, suena = 0 }) => (
  <g transform={`rotate(${suena})`}>
    <path d="M-95 118 L-128 172 M95 118 L128 172" stroke="#8E1F33" strokeWidth={24} strokeLinecap="round" />
    {[-1, 1].map((k) => <g key={k} transform={`rotate(${k * 38}) translate(0 -172)`}><path d="M-58 24 A58 58 0 0 1 58 24 Z" fill={AMBAR} /><rect x={-9} y={20} width={18} height={20} fill="#8E1F33" /></g>)}
    <rect x={-10} y={-204} width={20} height={50} rx={8} fill="#8E1F33" />
    <circle r={156} fill={c} /><circle r={128} fill="#FBF8EF" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-5} y={-118} width={10} height={i % 3 ? 14 : 27} rx={4} fill={RC.navy} transform={`rotate(${i * 30})`} />)}
    <rect x={-8} y={-64} width={16} height={74} rx={8} fill={RC.tinta} transform={`rotate(${h})`} /><rect x={-5} y={-98} width={10} height={112} rx={5} fill={RC.tinta} transform={`rotate(${m})`} /><circle r={13} fill={AMBAR} />
  </g>
);
const Persona: React.FC<{ c: string; tira?: number; s?: number }> = ({ c, tira = 0, s = 1 }) => (
  <g transform={`scale(${s}) rotate(${tira})`}><rect x={-24} y={-80} width={20} height={82} rx={9} fill="#22305F" /><rect x={5} y={-80} width={20} height={82} rx={9} fill="#22305F" /><path d="M-38 -70 L-32 -160 Q0 -180 32 -160 L38 -70 Z" fill={c} /><circle cy={-200} r={29} fill="#E8B894" /><path d="M-30 -200 Q-32 -236 2 -234 Q34 -232 29 -200 Q14 -220 -30 -200Z" fill="#4A2F1D" /></g>
);
const Sobre: React.FC<{ w?: number; c?: string }> = ({ w = 150, c = '#fff' }) => <svg width={w} height={w * 0.68} viewBox="0 0 150 102" style={{ filter: 'drop-shadow(0 8px 10px rgba(60,40,10,.28))', overflow: 'visible' }}><rect width={150} height={102} rx={6} fill={c} stroke="rgba(20,30,60,.25)" strokeWidth={3} /><path d="M3 5 L75 62 L147 5" fill="none" stroke="rgba(20,30,60,.4)" strokeWidth={5} /><circle cx={75} cy={60} r={14} fill={ROJO} /></svg>;

// ── 1. Hemiciclo que vota sí y un despertador que sigue a lo suyo ───────────────────────────────────
export const RefVotoHora: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.reloj ?? Math.round(dur * 0.7);
  const ring = f > t ? Math.sin(f * 1.5) * 7 : Math.sin(f / 10) * 2; const zoom = tween(f, t - 6, t + 10, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 10 }, { t: t - 6, scale: 1.02, y: 0 }, { t: t + 10, scale: 1.12, y: 40 }, { t: dur, scale: 1.08, y: 30 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          {[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M${540 - 370 - r * 85} ${1420 + r * 105} A${370 + r * 85} ${230 + r * 42} 0 0 1 ${540 + 370 + r * 85} ${1420 + r * 105} L${540 + 370 + r * 85} 2000 L${540 - 370 - r * 85} 2000 Z`} fill={['#24439F', '#1F3C93', '#1B3587', '#172F7B', '#13286B', '#112460'][r]} stroke="#4F7BEA" strokeWidth={4} />)}
          {[0, 1, 2, 3, 4, 5].flatMap((r) => Array.from({ length: 7 + r }).map((_, i) => { const n = 7 + r, a = Math.PI * (0.1 + 0.8 * i / (n - 1)); const x = 540 - Math.cos(a) * (370 + r * 85), y = 1420 + r * 105 - Math.sin(a) * (230 + r * 42); const up = entra(f + 24, fps, rnd(i + r * 9) * 26, 'leve'); return <g key={`${r}-${i}`} transform={`translate(${x} ${y + 45}) scale(${0.72 + r * 0.08})`}><path d="M-44 55 Q-42 -14 0 -14 Q42 -14 44 55Z" fill={['#2F6BFF', '#F2811D', '#7A4FD0', '#1E8E3E', '#9DB4FF'][(i * 3 + r) % 5]} /><circle cy={-42} r={28} fill="#E8B894" /><g transform={`translate(34 ${10 - up * 74})`}><rect x={-5} y={0} width={10} height={62} fill="#fff" /><circle r={30} fill={RC.verde} stroke="#fff" strokeWidth={5} /><path d="M-13 0 L-4 10 L14 -11" stroke="#fff" strokeWidth={7} fill="none" /></g></g>; }))}
          <g transform={`translate(${500} ${820 + zoom * 90}) scale(${1.62 + zoom * 0.25})`}><Despertador h={f * 1.1} m={f * 8} suena={ring} />{f > t && [-1, 1].map((k) => [0, 1].map((j) => <path key={`${k}${j}`} d={`M${k * (180 + j * 28)} -60 q ${k * 24} 55 0 110`} stroke={AMARILLO} strokeWidth={10} fill="none" strokeLinecap="round" opacity={(Math.floor(f / 6) + j) % 2 ? 1 : 0.25} />))}</g>
        </svg>
        <Pill t="Votado en 2019" c={AMARILLO} tc={RC.navy} s={48} style={{ position: 'absolute', left: 90, top: 1090, transform: `rotate(-5deg) scale(${1 - zoom * 0.15})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. Avalancha de respuestas con contador y sello del 84 % ────────────────────────────────────────
export const RefConsulta: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const tm = beats.millones ?? Math.round(dur * 0.4), t = beats.basta ?? Math.round(dur * 0.75);
  const n = tween(f, 6, tm + 20, 0.2, 4.6); const sh = shake(f, t, 3, 14, 14);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 10, rot: -1 }, { t: tm, scale: 1.02, y: 0 }, { t: t, scale: 1.1, y: 0, rot: 1 }, { t: dur, scale: 1.05, y: 0 }]}>
        {Array.from({ length: 62 }).map((_, i) => { const e = tween(f + 30, i * 2.6, i * 2.6 + 26, 0, 1, Easing.in(Easing.quad)); const fila = Math.floor(i / 9); return <div key={i} style={{ position: 'absolute', left: -40 + (i % 9) * 118 + rnd(i) * 60, top: interpolate(e, [0, 1], [-300, 1560 - fila * 92 + rnd(i + 5) * 60]), transform: `rotate(${(rnd(i + 9) - 0.5) * 70 + (1 - e) * 200}deg)` }}><Sobre w={190} c={['#fff', '#FFF3C9', '#DCE8FF', '#FBDDE2'][i % 4]} /></div>; })}
        <div style={{ position: 'absolute', left: 110, top: 520, width: 720, background: '#0E1838', borderRadius: 34, padding: '34px 30px', textAlign: 'center', fontFamily: UI, color: '#fff', boxShadow: '0 28px 54px rgba(60,40,10,.4)', transform: `translate(${sh.x}px,${sh.y}px) rotate(-1.5deg)` }}>
          <div style={{ fontWeight: 800, fontSize: 38, color: '#9DB4FF' }}>¿Quitamos el cambio de hora?</div>
          <div style={{ fontWeight: 900, fontSize: 186, lineHeight: 1.05, color: AMARILLO, fontVariantNumeric: 'tabular-nums' }}>{n.toFixed(1).replace('.', ',')}<span style={{ fontSize: 66, color: '#fff' }}> millones</span></div>
          <div style={{ fontWeight: 700, fontSize: 34 }}>de respuestas en seis semanas</div>
        </div>
        {f >= t - 2 && <div style={{ position: 'absolute', left: 170, top: 960, border: `13px solid ${ROJO}`, color: ROJO, background: 'rgba(255,255,255,.94)', borderRadius: 24, fontFamily: UI, fontWeight: 900, padding: '6px 36px', textAlign: 'center', transform: `rotate(-7deg) scale(${golpe(f, t - 2)})` }}><div style={{ fontSize: 190, lineHeight: 1 }}>84 %</div><div style={{ fontSize: 62, lineHeight: 1.15 }}>¡QUITADLO!</div></div>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Mapa: siete de cada diez sobres salen de Alemania ────────────────────────────────────────────
const D = puntos.dots as [number, number, number, string][];
export const RefOrigen: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.alemania ?? Math.round(dur * 0.75);
  const de = D.filter((d) => d[3] === '276'); const cx = de.reduce((a, d) => a + d[0], 0) / de.length, cy = de.reduce((a, d) => a + d[1], 0) / de.length;
  const k = tween(f, 0, dur, 1.55, 1.75), px = 470, py = 900; const on = tween(f, t - 4, t + 10);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <svg width={1080} height={1920} style={LLENO}>
        <g transform={`translate(${px} ${py}) scale(${k}) translate(${-cx} ${-cy})`}>{D.map((d, i) => { const a = d[3] === '276'; return <circle key={i} cx={d[0]} cy={d[1]} r={a ? 4.2 + on * 2 : 4.2} fill={a && on > 0.3 ? AMBAR : '#8FA2C4'} opacity={a ? 0.75 + on * 0.25 : 0.75} />; })}</g>
      </svg>
      <AbsoluteFill style={{ background: `linear-gradient(${RC.claro} 24%, rgba(233,237,242,0) 31%)` }} />
      {Array.from({ length: 14 }).map((_, i) => { const u = ((f / 80 + i / 14) % 1); const a = rnd(i) * Math.PI * 2; return <div key={i} style={{ position: 'absolute', left: px - 45 + Math.cos(a) * u * 420, top: py - 30 + Math.sin(a) * u * 330 - Math.sin(u * Math.PI) * 90, transform: `scale(${Math.min(1, u * 5) * (1 - u * 0.5)}) rotate(${(rnd(i + 4) - 0.5) * 50}deg)`, opacity: 1 - u * u }}><Sobre w={96} c={AMARILLO} /></div>; })}
      <div style={{ position: 'absolute', left: 80, top: 1160, width: 760, background: '#fff', borderRadius: 28, padding: '24px 28px', boxShadow: '0 22px 44px rgba(20,30,60,.25)', fontFamily: UI }}>
        <div style={{ fontWeight: 900, fontSize: 40, color: RC.tinta, marginBottom: 14 }}>De cada 10 respuestas…</div>
        <div style={{ display: 'flex', gap: 9 }}>{Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ transform: `scale(${entra(f + 8, fps, i * 4, 'leve')}) translateY(${i < 7 && on > 0 ? -on * 8 : 0}px)` }}><Sobre w={62} c={i < 7 ? AMBAR : '#E3E7EE'} /></div>)}</div>
      </div>
      {f >= t - 2 && <Pill t="7 de Alemania" c={RC.navy} s={62} style={{ position: 'absolute', left: 200, top: 590, transform: `rotate(-3deg) scale(${golpe(f, t - 2)})` }} />}
    </AbsoluteFill>
  );
};

// ── 4. El Parlamento arranca hojas del calendario hasta 2021 ────────────────────────────────────────
export const RefFecha: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.fecha ?? Math.round(dur * 0.65); const sh = shake(f, t, 4, 12, 14);
  const hoja = (a: string, st: React.CSSProperties, marca = false) => <div style={{ position: 'absolute', left: 0, top: 70, width: 560, height: 470, background: '#fff', borderRadius: '0 0 22px 22px', textAlign: 'center', fontFamily: UI, boxShadow: '0 20px 40px rgba(0,0,0,.28)', ...st }}><div style={{ fontWeight: 800, fontSize: 40, color: '#6B7690', marginTop: 34 }}>{marca ? 'Último cambio' : a === '2018' ? 'La Comisión propone' : 'El Parlamento vota'}</div><div style={{ fontWeight: 900, fontSize: 206, lineHeight: 1.1, color: marca ? ROJO : RC.navy }}>{a}</div><div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 10, padding: '6px 44px' }}>{Array.from({ length: 14 }).map((_, i) => <div key={i} style={{ height: 24, borderRadius: 6, background: marca && i === 13 ? ROJO : '#DCE2EA' }} />)}</div></div>;
  const ep = beats.ep ?? Math.round(dur * 0.4); const caeH = (i: number) => tween(f, (i ? t : ep) - 14, (i ? t : ep) + 8, 0, 1, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, y: -50 }, { t: Math.round(dur * 0.4), scale: 1.0, y: 0 }, { t: t + 6, scale: 1.1, y: 30 }, { t: dur, scale: 1.05, y: 10 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform="translate(520 1390) scale(3.1)"><polygon points={[iso(-150, -130), iso(150, -130), iso(150, 130), iso(-150, 130)].map((q) => q.join(',')).join(' ')} fill="#2A4AB0" /><Caja x={-110} y={-100} w={210} d={60} h={52} c="#D8DCE3" ventanas={{ filas: 3, cols: 9, color: '#7FA6CF' }} /><Cilindro x={-10} y={10} r={56} h={112} c="#C9D6E8" franjas={6} /><Cilindro x={-10} y={10} z={112} r={40} h={14} c="#AFC0D6" /><Caja x={60} y={40} w={60} d={60} h={34} c="#E8E2D2" ventanas={{ filas: 2, cols: 3 }} /><Bandera x={110} y={-60} z={0} f={f} alto={80} /><Arbol x={-120} y={80} /><Arbol x={-85} y={110} s={0.8} /></g></svg>
        <div style={{ position: 'absolute', left: 190, top: 530, width: 560, height: 540, transform: `translate(${sh.x}px,${sh.y}px) rotate(-2deg)` }}>
          {hoja('2021', {}, true)}
          {['2019', '2018'].map((a, k) => { const c = caeH(1 - k); return <React.Fragment key={a}>{c < 1 && hoja(a, { transformOrigin: '0% 0%', transform: `translate(${c * 520}px, ${c * 900}px) rotate(${c * 58}deg)`, opacity: 1 - c * 0.4 })}</React.Fragment>; })}
          <div style={{ position: 'absolute', left: -10, top: 0, width: 580, height: 84, background: ROJO, borderRadius: '22px 22px 0 0', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 26, height: 70, marginTop: -58, borderRadius: 13, background: '#C9CED6', border: '4px solid #8A919C' }} />)}</div>
        </div>
        <Pill t="Parlamento Europeo" c={RC.verde} s={38} style={{ position: 'absolute', left: 250, top: 1190, transform: `scale(${entra(f, fps, beats.ep ?? 10, 'golpe')})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. Sogatira: equipo verano contra equipo invierno; la cuerda se rompe ───────────────────────────
export const RefSogatira: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const tv = beats.verano ?? Math.round(dur * 0.25), ti = beats.invierno ?? Math.round(dur * 0.45), t = beats.nunca ?? Math.round(dur * 0.7);
  const v = entra(f, fps, tv - 4, 'leve'), w = entra(f, fps, ti - 4, 'leve'); const roto = f >= t; const c = tween(f, t, t + 16, 0, 1, Easing.out(Easing.back(1.4))); const caida = tween(f, t, t + 26, 0, 1, Easing.in(Easing.quad));
  const dx = roto ? 0 : -tween(f, tv, tv + 16) * 52 + tween(f, ti, ti + 16) * 104 - tween(f, ti + 40, ti + 60) * 52 + Math.sin(f / 5) * 9; const sh = shake(f, t + 22, 6, 14, 18);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <AbsoluteFill style={{ clipPath: 'polygon(0 27%, 54% 27%, 46% 100%, 0 100%)', background: 'linear-gradient(#FFE3A3, #FFC861 62%, #F3D9A0 62.2%)', opacity: 0.35 + v * 0.65 }} />
      <AbsoluteFill style={{ clipPath: 'polygon(54% 27%, 100% 27%, 100% 100%, 46% 100%)', background: 'linear-gradient(#BFD8FA, #8DB6EE 62%, #F4F8FF 62.2%)', opacity: 0.35 + w * 0.65 }} />
      <AbsoluteFill style={{ background: `linear-gradient(${RC.claro} 24%, rgba(233,237,242,0) 31%)` }} />
      <svg width={1080} height={1920} style={LLENO}>
        <g transform={`translate(190 690) scale(${0.6 + v * 0.5})`}>{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-9} y={-150} width={18} height={44} rx={9} fill={AMBAR} transform={`rotate(${i * 30 + f / 2})`} />)}<circle r={88} fill="#FFB020" /></g>
        <g transform={`translate(800 700) scale(${0.6 + w * 0.5}) rotate(${f / 3})`}>{[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -120 V120 M-28 -92 L0 -64 L28 -92 M-28 92 L0 64 L28 92" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" /></g>)}</g>
        {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={590 + rnd(i) * 480} cy={560 + ((rnd(i + 8) * 1300 + f * (2 + rnd(i) * 2)) % 1330)} r={5 + rnd(i + 3) * 7} fill="#fff" opacity={w} />)}
        <g transform="translate(250 1905) scale(.8)"><rect x={-7} y={-240} width={14} height={250} fill="#8A5A2B" /><path d="M-150 -220 Q0 -390 150 -220 Z" fill={ROJO} /><path d="M-55 -220 Q0 -390 55 -220 Z" fill="#fff" /></g>
        <g transform="translate(930 1810)"><circle cy={-60} r={84} fill="#fff" stroke="#C9D8EE" strokeWidth={5} /><circle cy={-185} r={60} fill="#fff" stroke="#C9D8EE" strokeWidth={5} /><circle cx={-20} cy={-196} r={7} fill="#1C1F26" /><circle cx={16} cy={-196} r={7} fill="#1C1F26" /><path d="M-4 -182 L-54 -172 L-4 -168Z" fill="#F2811D" /><rect x={-42} y={-290} width={84} height={58} fill={RC.navy} /><rect x={-64} y={-240} width={128} height={14} fill={RC.navy} /></g>
        <g transform={`translate(${dx + sh.x} ${sh.y})`}>
          {[0, 1, 2].map((i) => <g key={'v' + i} transform={`translate(${70 + i * 118 - c * 50} 1370)`}><Persona c={['#F2811D', '#D6304A', '#1E8E3E'][i]} tira={-15 - c * 48} s={1.2} /></g>)}
          {[0, 1, 2].map((i) => <g key={'w' + i} transform={`translate(${715 + i * 118 + c * 50} 1370)`}><Persona c={['#1C3488', '#7A4FD0', '#2F6BFF'][i]} tira={15 + c * 48} s={1.2} /></g>)}
          <path d={roto ? `M40 1235 Q200 1330 ${360 - c * 40} ${1330}` : 'M20 1232 L1040 1232'} stroke="#8A5A2B" strokeWidth={17} fill="none" strokeLinecap="round" />{roto && <path d={`M1030 1235 Q860 1330 ${700 + c * 40} 1330`} stroke="#8A5A2B" strokeWidth={17} fill="none" strokeLinecap="round" />}
        </g>
        <g transform={`translate(${500 + dx} ${1090 + caida * 330 + sh.y}) rotate(${caida * 24}) scale(.98)`}><Despertador h={f / 2} m={f * 6} suena={Math.sin(f / 3) * 5} /></g>
      </svg>
      <Pill t="Verano" c="#E07B00" s={48} style={{ position: 'absolute', left: 75, top: 850, transform: `scale(${v})` }} /><Pill t="Invierno" c={RC.navy} s={48} style={{ position: 'absolute', left: 630, top: 850, transform: `scale(${w})` }} />
      {f < tv + 6 && <Pill t="Consejo · los gobiernos" c={RC.navy} s={46} style={{ position: 'absolute', left: 215, top: 760, opacity: tween(f, tv - 6, tv + 6, 1, 0) }} />}
      {roto && <div style={{ position: 'absolute', left: 185, top: 640, background: '#fff', border: `12px solid ${ROJO}`, color: ROJO, borderRadius: 20, padding: '4px 32px', fontFamily: UI, fontWeight: 900, fontSize: 84, transform: `rotate(-6deg) scale(${golpe(f, t)})`, whiteSpace: 'nowrap' }}>SIN ACUERDO</div>}
    </AbsoluteFill>
  );
};

// ── 6. La mesa del estudio: la pila crece y el calendario llega a 2031 ──────────────────────────────
export const RefEstudio: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.calendario ?? Math.round(dur * 0.45), t31 = beats.fin ?? Math.round(dur * 0.8); const anios = [2027, 2028, 2029, 2030, 2031];
  const tomos = ['Consulta · 2018', 'Propuesta · 2018', 'Voto del Parlamento · 2019', 'Prueba propuesta · 2025', 'Nuevo estudio · 2026'];
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 10, rot: 1 }, { t: t, scale: 1.02, y: 0, rot: 0 }, { t: t31, scale: 1.08, y: -40 }, { t: dur, scale: 1.04, y: -20, rot: -0.6 }]}>
        {tomos.map((x, i) => { const e = entra(f + 22, fps, i * 11, 'leve'); return <div key={x} style={{ position: 'absolute', left: 110 + (i % 2 ? 34 : 0) + (rnd(i) - 0.5) * 30, top: 1000 - i * 104 - (1 - e) * 700, width: 660, height: 100, opacity: e > 0.02 ? 1 : 0, background: ['#1C3488', RC.verde, ROJO, '#F2811D', '#7A4FD0'][i], borderRadius: 12, boxShadow: '0 16px 24px rgba(60,40,10,.35)', transform: `rotate(${(rnd(i + 3) - 0.5) * 4}deg)`, display: 'flex', alignItems: 'center', fontFamily: UI, fontWeight: 800, fontSize: 38, color: '#fff', paddingLeft: 40 }}><div style={{ position: 'absolute', right: 0, top: 8, bottom: 8, width: 66, background: 'repeating-linear-gradient(#fff 0 5px, #D5DAE3 5px 8px)' }} />{x}</div>; })}
        {anios.map((a, i) => { const e = entra(f, fps, t + i * Math.max(4, Math.round((t31 - t) / 5)), 'golpe'); const u = i === 4; return <div key={a} style={{ position: 'absolute', left: 62 + i * 160, top: 1160 + (i % 2) * 18, width: 148, height: 210, opacity: e > 0.02 ? 1 : 0, background: '#fff', borderRadius: 14, boxShadow: '0 14px 24px rgba(60,40,10,.35)', transform: `scale(${e * (u ? 1.16 : 1)}) rotate(${(rnd(i + 20) - 0.5) * 9}deg)`, textAlign: 'center', fontFamily: UI, overflow: 'hidden' }}><div style={{ height: 46, background: u ? ROJO : RC.navy }} /><div style={{ fontWeight: 900, fontSize: 54, color: u ? ROJO : RC.navy, marginTop: 12 }}>{a}</div><svg width={66} height={66} viewBox="-30 -30 60 60"><circle r={24} fill="none" stroke={RC.tinta} strokeWidth={5} /><path d="M0 -14 V0 L10 8" stroke={RC.tinta} strokeWidth={5} fill="none" strokeLinecap="round" /></svg></div>; })}
      </CameraRig>
    </AbsoluteFill>
  );
};
