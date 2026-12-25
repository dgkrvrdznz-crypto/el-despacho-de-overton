// Escenas «referencia» para el Reel de Schrems II (23-12-2026): puente sobre dos acuerdos que cae, cable submarino vigilado,
// reclamación desestimada, acuerdo partido, escudo que se rompe, dos motivos, cinta de maletas y tres pedestales.
// Personas siempre como silueta sin rasgos; sin logotipos de terceros.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { entra, tween, clamp, rnd, easeInOutCubic, shake } from '../animations/easing';
import { Caja, Arbol, Bandera, iso } from '../components/Iso';
import { Hoja } from '../components/Hoja';
import { Sede } from './RefGoogle';
import { RC } from './RefScenes';

const UI = "'Inter', sans-serif";
const SERIF = "'Instrument Serif', serif";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', AMBAR = '#F5A524';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const ESCUDO = 'M0 -100 L88 -66 V8 Q88 76 0 112 Q-88 76 -88 8 V-66 Z';

const Pill: React.FC<{ t: string; c?: string; tc?: string; s?: number; style?: React.CSSProperties }> = ({ t, c = RC.verde, tc = '#fff', s = 30, style }) => <div style={{ display: 'inline-block', fontFamily: UI, fontWeight: 800, fontSize: s, color: tc, background: c, borderRadius: 999, padding: `${s * 0.2}px ${s * 0.65}px`, whiteSpace: 'nowrap', boxShadow: '0 10px 22px rgba(0,0,0,.2)', ...style }}>{t}</div>;
const golpe = (f: number, t: number) => (f >= t ? interpolate(f, [t, t + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0);
const Sello: React.FC<{ t: string; k: number; s?: number; rot?: number; style?: React.CSSProperties }> = ({ t, k, s = 84, rot = -10, style }) => k <= 0 ? null : <div style={{ position: 'absolute', border: `${s * 0.12}px solid ${ROJO}`, color: ROJO, background: 'rgba(255,255,255,.82)', fontFamily: UI, fontWeight: 900, fontSize: s, padding: `2px ${s * 0.35}px`, borderRadius: s * 0.16, whiteSpace: 'nowrap', transform: `rotate(${rot}deg) scale(${k})`, ...style }}>{t}</div>;

// Silueta del usuario: sin cara, abrigo y carpeta. anda 0-1 mueve las piernas.
const Usuario: React.FC<{ f: number; s?: number; anda?: number; c?: string; empuja?: number }> = ({ f, s = 1, anda = 0, c = '#F2811D', empuja = 0 }) => {
  const p = Math.sin(f / 4) * 20 * anda;
  return (
    <svg width={200 * s} height={330 * s} viewBox="-90 -310 200 330" style={{ overflow: 'visible' }}>
      <ellipse cx={0} cy={6} rx={62} ry={11} fill="rgba(0,0,0,.25)" />
      {[p, -p].map((g, i) => <g key={i} transform={`translate(${i ? 15 : -15} -112) rotate(${g})`}><rect x={-13} y={0} width={26} height={104} rx={11} fill="#22305F" /><rect x={-13} y={96} width={44} height={18} rx={9} fill="#0E1838" /></g>)}
      <path d="M-46 -102 L-40 -206 Q-36 -228 0 -230 Q36 -228 40 -206 L46 -102 Z" fill={c} /><path d="M0 -228 V-102" stroke="rgba(0,0,0,.18)" strokeWidth={4} />
      <g transform={`translate(34 -206) rotate(${-72 * empuja - 18 + p * 0.4})`}><rect x={-11} y={0} width={23} height={92} rx={11} fill="#D96E12" /><circle cx={0} cy={95} r={12} fill="#E8B894" /></g>
      <circle cx={0} cy={-262} r={34} fill="#E8B894" /><path d="M-36 -262 Q-38 -304 2 -302 Q40 -300 35 -258 Q22 -282 -6 -280 Q-28 -280 -36 -262Z" fill="#4A2F1D" />
    </svg>
  );
};
// Paquete de datos: tarjeta con icono (foto, mensaje, ubicación, corazón)
const Paquete: React.FC<{ n: number; s?: number }> = ({ n, s = 100 }) => {
  const c = ['#2F6BFF', RC.verde, '#F2811D', '#D6304A'][n % 4];
  const ic = [<g key="a"><rect x={-22} y={-17} width={44} height={34} rx={5} fill="none" stroke="#fff" strokeWidth={5} /><path d="M-18 13 L-5 -3 L5 7 L12 0 L20 11" stroke="#fff" strokeWidth={4} fill="none" /></g>,
    <path key="b" d="M-22 -17 H22 V11 H-4 L-15 22 V11 H-22 Z" fill="#fff" />, <path key="c" d="M0 24 C-22 -3 -18 -22 0 -22 C18 -22 22 -3 0 24 Z M0 -13 a6 6 0 1 0 .1 0" fill="#fff" fillRule="evenodd" />,
    <path key="d" d="M0 20 C-34 -4 -18 -24 0 -9 C18 -24 34 -4 0 20Z" fill="#fff" />][n % 4];
  return <div style={{ width: s, height: s, borderRadius: s * 0.2, background: c, boxShadow: '0 10px 20px rgba(0,0,0,.28)', border: `${s * 0.05}px solid #fff` }}><svg width="100%" height="100%" viewBox="-36 -36 72 72">{ic}</svg></div>;
};
const Acuerdo: React.FC<{ titulo: string; anio: string; w?: number }> = ({ titulo, anio, w = 560 }) => (
  <div style={{ width: w, height: w * 1.24, background: '#FBF8EF', border: `${w * 0.016}px solid #C8A85A`, outline: `${w * 0.05}px solid #FBF8EF`, boxShadow: `0 0 0 ${w * 0.05}px #FBF8EF, 0 30px 60px rgba(0,0,0,.4)`, padding: w * 0.07, textAlign: 'center', fontFamily: SERIF, color: RC.tinta, position: 'relative' }}>
    <div style={{ fontFamily: UI, fontWeight: 800, fontSize: w * 0.043, letterSpacing: '.12em', color: RC.navy }}>ACUERDO · UE-EE. UU.</div>
    <div style={{ fontSize: w * 0.17, lineHeight: 0.95, marginTop: w * 0.06 }}>{titulo}</div>
    <div style={{ fontFamily: UI, fontWeight: 900, fontSize: w * 0.12, color: '#C8A85A', marginTop: w * 0.03 }}>{anio}</div>
    {[88, 74, 82, 66, 78].map((x, i) => <div key={i} style={{ height: w * 0.02, background: '#D3CBB6', width: `${x}%`, margin: `${w * 0.035}px auto` }} />)}
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: w * 0.06 }}>{['UE', 'EE. UU.'].map((t, i) => <div key={t} style={{ width: '43%' }}><svg viewBox="0 0 120 34" width="100%"><path d={i ? 'M8 24 Q26 -8 34 20 T62 16 T92 20 L112 8' : 'M6 20 Q18 2 28 20 T48 18 Q62 -6 70 22 T112 12'} fill="none" stroke="#1C3488" strokeWidth={3} /></svg><div style={{ borderTop: '3px solid #555', fontFamily: UI, fontWeight: 800, fontSize: w * 0.045, paddingTop: 5 }}>{t}</div></div>)}</div>
  </div>
);

// ── 1. Gancho: tus datos cruzan un puente apoyado en dos acuerdos; un usuario empuja y cae todo ──────
export const RefPuente: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.cae ?? Math.round(dur * 0.7);
  const c1 = tween(f, t, t + 22, 0, 1, Easing.in(Easing.quad)), c2 = tween(f, t + 13, t + 38, 0, 1, Easing.in(Easing.quad)), cp = tween(f, t + 10, t + 44, 0, 1, Easing.in(Easing.quad));
  const sh = shake(f, t + 20, 4, 15, 22); const llega = tween(f, 0, t - 8, 0, 1, (x) => x);
  const Pilar = ({ x, n, k, r }: { x: number; n: number; k: number; r: number }) => (
    <div style={{ position: 'absolute', left: x, top: 810, width: 250, height: 520, transformOrigin: '100% 100%', transform: `rotate(${k * r}deg)` }}>
      {[5, 4, 3, 2, 1].map((i) => <div key={i} style={{ position: 'absolute', inset: 0, transform: `translate(${i * 8}px, ${-i * 5}px)`, background: i === 5 ? '#A88C46' : '#C8A85A' }} />)}
      <div style={{ position: 'absolute', inset: 0, background: '#FBF8EF', border: '8px solid #C8A85A', textAlign: 'center', fontFamily: UI, color: RC.tinta, paddingTop: 26 }}>
        <div style={{ fontWeight: 900, fontSize: 150, lineHeight: 1, color: RC.navy }}>{n}</div><div style={{ fontWeight: 800, fontSize: 36, marginTop: 6 }}>Acuerdo</div><div style={{ fontWeight: 800, fontSize: 30, color: ROJO }}>UE-EE. UU.</div>
        {[70, 58, 66, 50].map((w, i) => <div key={i} style={{ height: 11, background: '#D3CBB6', width: `${w}%`, margin: '18px auto' }} />)}
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.1, y: 0 }, { t: t - 4, scale: 1.0, y: 0 }, { t: t + 18, scale: 1.08, y: -20 }, { t: dur, scale: 1.02, y: -10 }]}>
        <div style={{ position: 'absolute', left: -300, width: 1700, top: 1330, height: 900, background: 'linear-gradient(#24439F, #13286B 60%)', borderTop: '8px solid #4F7BEA' }} />
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${rnd(i) * 1150 - 60 + Math.sin(f / 25 + i) * 14} ${1385 + rnd(i + 30) * 480} q 17 -13 34 0 t 34 0 t 34 0`} stroke="#6F93F2" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />)}
          <g transform={`translate(${760 - f * 0.25} ${1640 + Math.sin(f / 18) * 6})`}><path d="M-120 0 H130 L95 58 H-90 Z" fill="#E9EDF2" /><path d="M-90 58 H95 L110 34 H-104 Z" fill={ROJO} />{[-90, -34, 22].map((x, i) => <rect key={x} x={x} y={-42} width={50} height={42} fill={['#F5A524', '#2F6BFF', '#1E8E3E'][i]} stroke="#13286B" strokeWidth={3} />)}<rect x={82} y={-66} width={34} height={66} fill="#fff" /></g>
          <g transform={`translate(${170 + f * 0.2} ${1745 + Math.sin(f / 22) * 6}) scale(.8)`}><path d="M-90 0 H90 L60 40 H-60 Z" fill="#F2811D" /><path d="M0 -130 L70 -12 H0 Z" fill="#fff" /><path d="M-8 -110 L-58 -12 H-8 Z" fill="#DCE4F7" /></g>
        </svg>
        <Pill t="2 acuerdos · 1 usuario" c={AMARILLO} tc={RC.navy} s={48} style={{ position: 'absolute', left: 190, top: 510, opacity: tween(f, t - 6, t + 4, 1, 0), transform: 'rotate(-1.5deg)' }} />
        <div style={{ position: 'absolute', inset: 0, transform: `translate(${sh.x}px, ${sh.y}px)` }}>
          <Pilar x={215} n={1} k={c1} r={62} /><Pilar x={560} n={2} k={c2} r={84} />
          <div style={{ position: 'absolute', left: -260, top: 735, width: 1600, height: 74, background: '#E9EDF2', borderBottom: '16px solid #9DB4FF', transformOrigin: '30% 50%', transform: `translateY(${cp * 480}px) rotate(${cp * 11}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,.35)' }}><div style={{ margin: '24px 0', borderTop: '8px dashed #9AA3B5' }} /></div>
          {Array.from({ length: 9 }).map((_, i) => { const x = -200 + ((i * 175 + Math.min(f, t + 10) * 3.4) % 1560); const u = Math.max(0, f - t - 10) / fps; return <div key={i} style={{ position: 'absolute', left: x + u * (rnd(i) - 0.4) * 500, top: 628 - u * (380 + rnd(i + 2) * 420) + u * u * 1500, transform: `rotate(${u * (rnd(i + 4) - 0.5) * 700}deg)` }}><Paquete n={i} s={108} /></div>; })}
          <div style={{ position: 'absolute', left: 8 + llega * 62, top: 1052 }}><Usuario f={f} s={0.88} anda={f < t - 8 ? 1 : 0} empuja={tween(f, t - 12, t - 1)} /></div>
          {f > t + 20 && Array.from({ length: 14 }).map((_, i) => { const u = tween(f, t + 20, t + 60); return <div key={i} style={{ position: 'absolute', left: 260 + rnd(i) * 620 + (rnd(i + 9) - 0.5) * 260 * u, top: 1290 - rnd(i + 3) * 150 * u, width: 70 + 90 * u, height: 70 + 90 * u, borderRadius: '50%', background: '#DCE4F7', opacity: 0.5 * (1 - u) }} />; })}
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. Cable submarino: de tu móvil a una granja de servidores; al final se abre un ojo ─────────────
const bez = (t: number, p: number[][]) => [0, 1].map((k) => (1 - t) ** 3 * p[0][k] + 3 * (1 - t) ** 2 * t * p[1][k] + 3 * (1 - t) * t * t * p[2][k] + t ** 3 * p[3][k]);
const CABLE = [[330, 1170], [900, 1130], [120, 900], [570, 830]];
export const RefCable: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.espia ?? Math.round(dur * 0.75);
  const ab = entra(f, fps, t - 6, 'leve'); const mira = Math.sin(f / 13) * 11;
  const losa = (x: number, y: number, a: number, b: number, c: string, h = 34) => <g transform={`translate(${x} ${y})`}><Caja x={-a} y={-b} w={2 * a} d={2 * b} h={h} c={c} /></g>;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, y: 75, x: 40 }, { t: Math.round(dur * 0.45), scale: 1.05, y: 0 }, { t: t, scale: 1.14, y: 70, x: -10 }, { t: dur, scale: 1.08, y: 30 }]}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <polygon points="-420,1010 500,480 1500,1010 560,1580" fill="#BCD3F2" /><polygon points="-420,1010 560,1580 560,1620 -420,1050" fill="#8FB0DD" /><polygon points="560,1580 1500,1010 1500,1050 560,1620" fill="#7C9FD0" />
          {Array.from({ length: 24 }).map((_, i) => { const [a, b] = iso((rnd(i) - 0.5) * 900, (rnd(i + 40) - 0.5) * 900); return <path key={i} d={`M${540 + a} ${1030 + b + Math.sin(f / 20 + i) * 4} q 14 -10 28 0 t 28 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} />; })}
          {losa(590, 800, 195, 165, '#DCE2EA')}
          <path d={`M${CABLE[0]} C${CABLE[1]} ${CABLE[2]} ${CABLE[3]}`} stroke="#0E1838" strokeWidth={32} fill="none" strokeLinecap="round" /><path d={`M${CABLE[0]} C${CABLE[1]} ${CABLE[2]} ${CABLE[3]}`} stroke="#4F7BEA" strokeWidth={12} strokeDasharray="34 26" strokeDashoffset={-f * 5} fill="none" />
          {[[-130, -100], [-20, -100], [90, -100], [-130, 30], [-20, 30], [90, 30]].map(([x, y], i) => <g key={i} transform="translate(590 766)"><Caja x={x} y={y} w={72} d={92} h={165} c={ab > 0.5 ? '#3A3F5C' : '#34467F'} ventanas={{ filas: 7, cols: 3, color: (Math.floor(f / 9) + i) % 3 ? '#5FE08A' : AMARILLO }} /></g>)}
          {losa(310, 1250, 165, 140, '#CFE3C4')}
          <g transform="translate(310 1216)"><Arbol x={-115} y={-90} s={1.2} /><Caja x={-95} y={-60} w={80} d={80} h={92} c="#F0E3CC" ventanas={{ filas: 3, cols: 2 }} /><Caja x={25} y={-95} w={80} d={80} h={130} c="#E9C9B4" ventanas={{ filas: 4, cols: 2 }} /><Bandera x={115} y={60} z={0} f={f} alto={110} /><Arbol x={-60} y={95} /></g>
        </svg>
        {Array.from({ length: 6 }).map((_, i) => { const u = ((f * 0.0052 + i / 6) % 1); const [x, y] = bez(u, CABLE); return <div key={i} style={{ position: 'absolute', left: x - 46, top: y - 74, transform: `scale(${Math.min(1, u * 8, (1 - u) * 8)})` }}><Paquete n={i} s={92} /></div>; })}
        <div style={{ position: 'absolute', left: 95, top: 985 }}><Usuario f={f} s={0.78} /></div>
        {beats.queja !== undefined && f >= beats.queja && <div style={{ position: 'absolute', left: 125, top: 845, background: '#fff', border: `6px solid ${RC.navy}`, borderRadius: 26, padding: '12px 26px', fontFamily: UI, fontWeight: 900, fontSize: 40, color: RC.navy, whiteSpace: 'nowrap', transformOrigin: '30% 100%', transform: `scale(${entra(f, fps, beats.queja, 'golpe')}) rotate(-3deg)`, boxShadow: '0 14px 26px rgba(20,30,60,.25)' }}>¿Y quién mira?<div style={{ position: 'absolute', left: 70, bottom: -21, width: 30, height: 30, background: '#fff', borderRight: `6px solid ${RC.navy}`, borderBottom: `6px solid ${RC.navy}`, transform: 'rotate(45deg)' }} /></div>}
        <Pill t="Tus datos · Europa" c={RC.navy} s={32} style={{ position: 'absolute', left: 130, top: 1312 }} />
        <Pill t="Servidores · EE. UU." c={RC.navy} s={32} style={{ position: 'absolute', left: 610, top: 990 }} />
        <svg width={440} height={260} viewBox="-110 -65 220 130" style={{ position: 'absolute', left: 360, top: 480, transform: `scale(${ab}, ${ab * (f % 95 < 5 && f > t + 20 ? 0.15 : 1)})`, filter: 'drop-shadow(0 14px 18px rgba(20,30,60,.35))' }}><path d="M-104 0 Q0 -92 104 0 Q0 92 -104 0Z" fill="#fff" stroke={ROJO} strokeWidth={11} /><circle cx={mira} r={34} fill={ROJO} /><circle cx={mira} r={15} fill="#1C1F26" /><circle cx={mira + 11} cy={-11} r={7} fill="#fff" /></svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Mesa de la autoridad irlandesa: reclamación con sello ────────────────────────────────────────
export const RefReclamacion: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.no ?? Math.round(dur * 0.6); const sh = shake(f, t, 3, 14, 12); const e = entra(f + 10, fps, 0, 'leve');
  const mano = tween(f, t - 14, t, 0, 1, Easing.in(Easing.cubic)) - tween(f, t + 5, t + 22);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, y: 40, rot: -2 }, { t: t, scale: 1.04, y: 10, rot: 0 }, { t: dur, scale: 1.1, y: 0, rot: 1 }]}>
        {[7, -5].map((r, i) => <div key={i} style={{ position: 'absolute', left: 170, top: 530, transform: `rotate(${r}deg)`, filter: 'brightness(.93)' }}><Hoja w={610} lineas={24} /></div>)}
        <div style={{ position: 'absolute', left: 150, top: 520 + (1 - e) * 200, width: 640, height: 880, background: '#fff', boxShadow: '0 24px 50px rgba(60,40,10,.35)', transform: `rotate(-2deg) translate(${sh.x}px,${sh.y}px)`, padding: 44, fontFamily: UI, color: RC.tinta }}>
          <div style={{ display: 'flex', gap: 22, alignItems: 'center', borderBottom: `7px solid ${RC.verde}`, paddingBottom: 20 }}><svg width={86} height={86} viewBox="-100 -110 200 230"><path d={ESCUDO} fill={RC.verde} /><path d="M-36 0 L-8 30 L42 -32" stroke="#fff" strokeWidth={18} fill="none" /></svg><div><div style={{ fontWeight: 900, fontSize: 36, lineHeight: 1.05 }}>Autoridad de protección de datos</div><div style={{ fontWeight: 700, fontSize: 28, color: RC.verde }}>Irlanda</div></div></div>
          <div style={{ fontFamily: SERIF, fontSize: 82, marginTop: 24 }}>Reclamación</div>
          {['De: un usuario de Facebook', 'Pide: que sus datos no vayan', 'a Estados Unidos'].map((x, i) => <div key={x} style={{ fontWeight: 700, fontSize: 32, marginTop: i === 2 ? 2 : 16 }}>{x}</div>)}
          {[90, 78, 86, 60, 82, 70].map((w, i) => <div key={i} style={{ height: 13, background: '#D5DAE3', width: `${w}%`, marginTop: 24 }} />)}
        </div>
        <Sello t="DESESTIMADA" k={golpe(f, t)} s={90} rot={-12} style={{ left: 120, top: 1060 }} />
        <svg width={270} height={330} viewBox="0 0 270 330" style={{ position: 'absolute', left: 620 - mano * 230, top: 1010 - 130 * (1 - mano) + (mano <= 0 && f > t ? 200 : 0), transform: `rotate(${14 - mano * 26}deg)`, filter: 'drop-shadow(8px 18px 12px rgba(60,40,10,.4))' }}><rect x={95} y={20} width={80} height={170} rx={38} fill="#7A3B1E" /><circle cx={135} cy={44} r={52} fill="#94502B" /><rect x={30} y={185} width={210} height={56} rx={14} fill="#5C2A14" /><rect x={42} y={241} width={186} height={22} fill={ROJO} /></svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. El Tribunal parte el primer acuerdo ──────────────────────────────────────────────────────────
const ZIG = [[50, 0], [44, 14], [55, 28], [45, 42], [56, 56], [46, 70], [54, 84], [48, 100]];
export const RefAnulado: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame(); const t = beats.rompe ?? Math.round(dur * 0.65); const k = tween(f, t, t + 22, 0, 1, Easing.out(Easing.back(1.3))); const sh = shake(f, t, 5, 16, 18); const e = entra(f, fps, 4, 'leve');
  const izq = `polygon(-15% -10%, ${ZIG.map(([x, y]) => `${x}% ${y === 0 ? -10 : y === 100 ? 110 : y}%`).join(',')}, -15% 110%)`, der = `polygon(115% -10%, ${ZIG.map(([x, y]) => `${x}% ${y === 0 ? -10 : y === 100 ? 110 : y}%`).join(',')}, 115% 110%)`;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.1, y: 45 }, { t: Math.round(dur * 0.42), scale: 1.02, y: 0 }, { t: t + 4, scale: 1.1, y: 0 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}><g transform="translate(500 1345) scale(3.5)"><polygon points={[iso(-150, -120), iso(150, -120), iso(150, 120), iso(-150, 120)].map((q) => q.join(',')).join(' ')} fill="#2A4AB0" /><Arbol x={-125} y={70} s={0.8} /><Arbol x={125} y={-70} s={0.8} /><Sede tipo="tribunal" f={f} /></g></svg>
        <div style={{ position: 'absolute', left: 215, top: 545, transform: `translate(${sh.x}px, ${sh.y + (1 - e) * -160}px) rotate(-2deg) scale(${0.85 + e * 0.15})` }}>
          <div style={{ clipPath: izq, transformOrigin: '20% 100%', transform: `translate(${-k * 62}px, ${k * 26}px) rotate(${-k * 9}deg)` }}><Acuerdo titulo={p.titulo || 'Puerto seguro'} anio={p.anio || '2000'} w={500} /></div>
          <div style={{ position: 'absolute', left: 0, top: 0, clipPath: der, transformOrigin: '80% 100%', transform: `translate(${k * 62}px, ${k * 40}px) rotate(${k * 11}deg)` }}><Acuerdo titulo={p.titulo || 'Puerto seguro'} anio={p.anio || '2000'} w={500} /></div>
        </div>
        <Sello t="INVÁLIDO" k={golpe(f, t + 4)} s={104} rot={-8} style={{ left: 180, top: 890 }} />
        <Pill t={p.caida || '2015'} c={AMARILLO} tc={RC.navy} s={66} style={{ position: 'absolute', left: 600, top: 500, transform: `rotate(6deg) scale(${entra(f, fps, 10, 'golpe')})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. El Escudo de la privacidad se levanta, el usuario vuelve y el escudo se hace añicos ──────────
const TROZOS = [[[-100, -110], [10, -110], [-14, -30]], [[10, -110], [100, -110], [40, -10], [-14, -30]], [[100, -110], [100, 20], [40, -10]], [[-100, -110], [-14, -30], [-34, 20], [-100, 0]], [[-14, -30], [40, -10], [16, 50], [-34, 20]], [[40, -10], [100, 20], [70, 120], [16, 50]], [[-100, 0], [-34, 20], [-20, 120], [-100, 120]], [[-34, 20], [16, 50], [70, 120], [-20, 120]]];
export const RefEscudo: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const tv = beats.vuelve ?? Math.round(dur * 0.45), t = beats.cae ?? Math.round(dur * 0.75);
  const e = entra(f + 6, fps, 0, 'leve'); const and = tween(f, tv - 8, tv + 34, 0, 1, easeInOutCubic); const sh = shake(f, t, 7, 16, 20); const u = Math.max(0, f - t) / fps;
  const Dibujo = () => <><path d={ESCUDO} fill="#1C3488" stroke="#C8A85A" strokeWidth={9} />{Array.from({ length: 12 }).map((_, i) => { const a = i / 12 * Math.PI * 2; return <text key={i} x={Math.cos(a) * 67} y={-8 + Math.sin(a) * 70} fontSize={21} textAnchor="middle" dominantBaseline="central" fill="#FFD617">★</text>; })}<text y={-15} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={17} fill="#fff">Escudo de</text><text y={5} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={17} fill="#fff">la privacidad</text><text y={27} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={17} fill="#FFD617">2016</text></>;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.16, y: 60 }, { t: tv, scale: 1.04, y: 0 }, { t: t - 4, scale: 1.12, y: -30 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <g transform="translate(500 1330)"><Caja x={-420} y={-250} w={840} d={500} h={46} c="#D3DBE7" /></g>
          {[[-330, -190], [-200, -190], [-70, -190], [60, -190], [190, -190], [320, -190]].map(([x, y], i) => <g key={i} transform="translate(500 1284)"><Caja x={x} y={y} w={90} d={110} h={210 + rnd(i) * 130} c="#8FA2C4" ventanas={{ filas: 8, cols: 3, color: (Math.floor(f / 10) + i) % 3 ? '#D9F7E4' : AMARILLO }} /></g>)}
        </svg>
        {Array.from({ length: 5 }).map((_, i) => { const a = f / 45 + i * 1.257; return <div key={i} style={{ position: 'absolute', left: 500 + Math.cos(a) * 385 - 50, top: 840 + Math.sin(a) * 300 - 50 + u * u * 700 }}><Paquete n={i} s={100} /></div>; })}
        <svg width={760} height={800} viewBox="-105 -112 210 226" style={{ position: 'absolute', left: 120, top: 530, overflow: 'visible', transform: `translate(${sh.x}px, ${sh.y + (1 - e) * 500}px)`, filter: 'drop-shadow(0 24px 26px rgba(20,30,60,.35))' }}>
          {u === 0 ? <Dibujo /> : TROZOS.map((q, i) => { const cx = q.reduce((a, b) => a + b[0], 0) / q.length, cy = q.reduce((a, b) => a + b[1], 0) / q.length; const v = Math.min(u, 0.32) + Math.max(0, u - 0.32) * 0.5; return <g key={i} transform={`translate(${cx * v * 0.95} ${cy * v * 0.35 + v * v * 62}) rotate(${(rnd(i + 3) - 0.5) * 75 * v} ${cx} ${cy})`}><clipPath id={`tz${i}`}><polygon points={q.map((z) => z.join(',')).join(' ')} /></clipPath><g clipPath={`url(#tz${i})`}><Dibujo /></g></g>; })}
        </svg>
        <div style={{ position: 'absolute', left: -240 + and * 330, top: 1030 }}><Usuario f={f} s={1.22} anda={and > 0 && and < 1 ? 1 : 0} empuja={tween(f, t - 12, t)} /></div>
        {f >= t && <Pill t="2020" c={AMARILLO} tc={RC.navy} s={84} style={{ position: 'absolute', left: 470, top: 510, transform: `rotate(5deg) scale(${entra(f, fps, t, 'golpe')})` }} />}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. Los dos motivos: vigilancia que se pasa de la raya y puerta del juez cerrada ─────────────────
export const RefMotivos: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t1 = beats.mas ?? 30, t2 = beats.juez ?? Math.round(dur * 0.5), t3 = beats.puerta ?? Math.round(dur * 0.8);
  const b = tween(f, 4, t1, 0.12, 0.6) + tween(f, t1, t1 + 26, 0, 0.36, Easing.out(Easing.back(1.5))); const e2 = entra(f, fps, t2 - 8, 'leve'); const sh = shake(f, t3, 6, 10, 14);
  const carp = (n: string, tit: string, c: string, hijo: React.ReactNode, st: React.CSSProperties) => <div style={{ position: 'absolute', left: 90, width: 760, ...st }}><div style={{ width: 300, height: 52, background: c, borderRadius: '16px 16px 0 0' }} /><div style={{ background: c, padding: 16, boxShadow: '0 24px 44px rgba(60,40,10,.35)', borderRadius: '0 16px 16px 16px' }}><div style={{ background: '#fff', padding: '20px 28px', fontFamily: UI, color: RC.tinta, height: 372, overflow: 'hidden', position: 'relative' }}><div style={{ display: 'flex', gap: 16, alignItems: 'center', fontWeight: 900, fontSize: 40 }}><span style={{ width: 60, height: 60, borderRadius: 30, background: c, color: '#fff', display: 'grid', placeItems: 'center' }}>{n}</span>{tit}</div>{hijo}</div></div></div>;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.08, y: 45, rot: -1 }, { t: t2 - 6, scale: 1.1, y: 55, rot: 0 }, { t: t2 + 16, scale: 1.0, y: 0 }, { t: dur, scale: 1.04, y: -20, rot: 0.6 }]}>
        {carp('1', 'Vigilancia', ROJO, <svg width={700} height={280} viewBox="0 0 700 280" style={{ marginTop: 4 }}>
          <rect x={10} y={110} width={670} height={84} rx={42} fill="#E3E7EE" /><rect x={10} y={110} width={Math.max(84, 670 * b)} height={84} rx={42} fill={b > 0.62 ? ROJO : '#2F6BFF'} />
          <g transform={`translate(${10 + 670 * b - 44} 152) scale(1.25)`}><path d="M-24 0 Q0 -22 24 0 Q0 22 -24 0Z" fill="#fff" /><circle r={8} fill="#1C1F26" /></g>
          <path d="M420 70 V230" stroke={RC.tinta} strokeWidth={8} strokeDasharray="14 9" /><text x={420} y={52} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={30} fill={RC.tinta}>lo necesario</text>
          {f >= t1 + 16 && <text x={560} y={246} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={36} fill={ROJO}>¡se pasa!</text>}</svg>, { top: 485, transform: 'rotate(-1.2deg)' })}
        {carp('2', 'Defensa', RC.navy, <div style={{ position: 'relative', height: 300, transform: `translate(${sh.x}px,${sh.y}px)` }}>
          <svg width={430} height={300} viewBox="0 0 430 300" style={{ position: 'absolute', left: 260, top: -14 }}><path d="M20 80 L215 6 L410 80 Z" fill="#C8A85A" /><rect x={30} y={80} width={370} height={20} fill="#A88C46" />{[45, 105, 305, 365].map((x) => <rect key={x} x={x} y={100} width={24} height={172} fill="#E4D6B0" stroke="#B89B55" strokeWidth={3} />)}<rect x={20} y={272} width={390} height={22} fill="#A88C46" /><rect x={150} y={112} width={134} height={160} fill="#0E1838" />{[0, 1].map((k) => <rect key={k} x={k ? 217 + 60 * (1 - tween(f, t3 - 12, t3)) : 150 - 60 * (1 - tween(f, t3 - 12, t3))} y={112} width={67} height={160} fill="#7A3B1E" stroke="#4A2010" strokeWidth={4} />)}<text x={215} y={66} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={30} fill="#fff">JUEZ</text>{f >= t3 && <g transform={`translate(217 196) scale(${entra(f, fps, t3, 'golpe')})`}><circle r={42} fill={ROJO} stroke="#fff" strokeWidth={7} /><rect x={-24} y={-7} width={48} height={14} fill="#fff" /></g>}</svg>
          <div style={{ position: 'absolute', left: 30 + tween(f, t2, t3, 0, 70), top: 10 }}><Usuario f={f} s={0.8} anda={f < t3 ? 1 : 0} /></div></div>, { top: 960, transform: 'rotate(1deg)' })}
        <div style={{ position: 'absolute', left: 90, top: 1012, width: 760, height: 404, background: 'linear-gradient(160deg, #24439F, #13286B)', borderRadius: '0 16px 16px 16px', transformOrigin: '50% 0%', transform: `rotate(1deg) perspective(1400px) rotateX(${e2 * 100}deg)`, opacity: e2 > 0.88 ? 0 : 1, display: 'grid', placeItems: 'center', fontFamily: UI, fontWeight: 900, fontSize: 200, color: '#fff', boxShadow: '0 24px 44px rgba(60,40,10,.35)' }}><div style={{ border: '10px solid rgba(255,255,255,.5)', borderRadius: 24, padding: '0 60px', lineHeight: 1.15 }}>2</div></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Cinta de maletas: los datos viajan, pero con su escudo pegado ────────────────────────────────
export const RefMaletas: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.proteccion ?? Math.round(dur * 0.45);
  const cols = ['#2F6BFF', '#F2811D', RC.verde, '#7A4FD0', '#D6304A']; const av = f * 2.1;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 40 }, { t: t, scale: 1.04, y: 0 }, { t: dur, scale: 1.1, y: -10 }]}>
        <div style={{ position: 'absolute', left: 90, top: 520, width: 750, background: '#0E1838', borderRadius: 24, padding: '22px 30px', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: AMARILLO, boxShadow: '0 22px 44px rgba(20,30,60,.35)' }}>
          <div style={{ color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: 34 }}>Salidas internacionales</div>
          {[['TUS FOTOS'], ['MENSAJES'], ['UBICACIÓN']].map(([a], i) => { const ok = f >= t + i * 9; return <div key={a} style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #2A3A72', marginTop: 12, paddingTop: 12, fontSize: 31 }}><span>{a}</span><span style={{ color: ok ? '#5FE08A' : '#fff' }}>{ok ? 'CON ESCUDO' : 'UE → EE. UU.'}</span></div>; })}
        </div>
        <div style={{ position: 'absolute', left: -200, width: 1500, top: 1275, height: 76, background: '#2B3350', borderRadius: 38, backgroundImage: 'repeating-linear-gradient(100deg, transparent 0 56px, rgba(255,255,255,.18) 56px 64px)', backgroundPositionX: av, boxShadow: '0 24px 40px rgba(20,30,60,.3)' }} />
        {[40, 440, 840].map((x) => <div key={x} style={{ position: 'absolute', left: x, top: 1350, width: 54, height: 700, background: '#9AA3B5' }} />)}
        <div style={{ position: 'absolute', left: -200, width: 1500, top: 1790, height: 56, background: '#3B4468', borderRadius: 28, backgroundImage: 'repeating-linear-gradient(80deg, transparent 0 46px, rgba(255,255,255,.16) 46px 53px)', backgroundPositionX: -av }} />
        {Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: ((i * 205 - av * 0.8 + 3280) % 1640) - 250, top: 1664 }}><Paquete n={i} s={128} /></div>)}
        {Array.from({ length: 5 }).map((_, i) => { const x = ((i * 330 + av + 1200) % 1650) - 400; const k = f >= t + i * 4 ? interpolate(f, [t + i * 4, t + i * 4 + 8], [2.4, 1], clamp) : 0; return (
          <div key={i} style={{ position: 'absolute', left: x, top: 885 + Math.abs(Math.sin(f / 8 + i)) * -5, width: 285, height: 392 }}>
            <div style={{ position: 'absolute', left: 90, top: 0, width: 105, height: 80, border: '15px solid #3B4468', borderRadius: 20 }} />
            <div style={{ position: 'absolute', left: 0, top: 58, width: 285, height: 310, borderRadius: 34, background: cols[i], boxShadow: 'inset -20px -14px 0 rgba(0,0,0,.14), 0 16px 26px rgba(20,30,60,.25)' }}>{[70, 142, 214].map((y) => <div key={y} style={{ position: 'absolute', left: 0, right: 0, top: y, height: 7, background: 'rgba(0,0,0,.13)' }} />)}
              <div style={{ position: 'absolute', left: 34, top: 24, background: '#fff', borderRadius: 10, padding: '7px 16px', fontFamily: UI, fontWeight: 800, fontSize: 34, color: RC.tinta }}>Tus datos</div>
              {k > 0 && <svg width={170} height={190} viewBox="-100 -112 200 230" style={{ position: 'absolute', left: 58, top: 100, transform: `scale(${k}) rotate(${-7 + i * 4}deg)` }}><path d={ESCUDO} fill={RC.verde} stroke="#fff" strokeWidth={14} /><path d="M-40 0 L-10 32 L46 -34" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" /></svg>}</div>
            {[40, 215].map((w) => <div key={w} style={{ position: 'absolute', left: w, top: 364, width: 32, height: 32, borderRadius: 16, background: '#1C1F26' }} />)}
          </div>); })}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. Tres pedestales: dos rotos y el tercero, en pie pero recurrido ───────────────────────────────
export const RefTercero: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.recurso ?? Math.round(dur * 0.6); const tem = f >= t ? Math.sin((f - t) / 3) * 5 * Math.max(0.25, 1 - (f - t) / 70) : 0;
  const P = [{ x: 60, h: 230, n: 'Puerto seguro', a: '2000-2015', roto: true }, { x: 330, h: 330, n: 'Escudo', a: '2016-2020', roto: true }, { x: 600, h: 450, n: 'Marco de privacidad', a: 'Desde 2023', roto: false }];
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <div style={{ position: 'absolute', left: 725 - 330, top: 400, width: 660, height: 1100, background: 'linear-gradient(rgba(245,232,75,.0), rgba(245,232,75,.26))', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)' }} />
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.18, x: 80, y: -20 }, { t: Math.round(dur * 0.4), scale: 1.02, y: 0 }, { t: t + 6, scale: 1.12, x: -50, y: 20 }, { t: dur, scale: 1.04, y: 0 }]}>
        {P.map((q, i) => { const e = entra(f + 12, fps, i * 7, 'leve'); const top = 1390 - q.h * e; return <React.Fragment key={i}>
          <div style={{ position: 'absolute', left: q.x, top, width: 250, height: 1200, background: i === 2 ? '#C8A85A' : '#5F78BC', boxShadow: 'inset -26px 0 0 rgba(0,0,0,.14)', borderTop: `18px solid ${i === 2 ? '#E9D08A' : '#8FA6E0'}`, textAlign: 'center', fontFamily: UI, color: i === 2 ? RC.tinta : '#fff' }}><div style={{ fontWeight: 900, fontSize: 96, lineHeight: 1.05 }}>{i + 1}</div><div style={{ fontWeight: 800, fontSize: 28, lineHeight: 1.1, padding: '0 14px' }}>{q.n}</div><div style={{ fontWeight: 700, fontSize: 25, marginTop: 6 }}>{q.a}</div></div>
          {q.roto ? <div style={{ position: 'absolute', left: q.x + 8, top: top - 232 }}>{[0, 1].map((k) => <div key={k} style={{ position: 'absolute', left: 0, top: 0, clipPath: k ? 'polygon(52% 0,100% 0,100% 100%,46% 100%,58% 60%,44% 35%)' : 'polygon(0 0,52% 0,44% 35%,58% 60%,46% 100%,0 100%)', transform: `translate(${k ? 24 : -14}px, ${k ? 26 : 12}px) rotate(${k ? 20 : -15}deg)` }}><div style={{ width: 215, height: 215, background: '#FBF8EF', border: '7px solid #B8B3A4', padding: 18 }}>{[90, 70, 80, 60, 76].map((w, z) => <div key={z} style={{ height: 11, background: '#C5BEAC', width: `${w}%`, marginBottom: 18 }} />)}</div></div>)}</div>
            : <div style={{ position: 'absolute', left: q.x - 25, top: top - 362, transform: `rotate(${tem}deg)`, transformOrigin: '50% 100%' }}><Acuerdo titulo="Tercero" anio="2023" w={285} /></div>}
        </React.Fragment>; })}
        {f >= t && <Pill t="Recurso pendiente" c={ROJO} s={52} style={{ position: 'absolute', left: 290, top: 760, transform: `rotate(-5deg) scale(${golpe(f, t)})` }} />}
      </CameraRig>
    </AbsoluteFill>
  );
};
