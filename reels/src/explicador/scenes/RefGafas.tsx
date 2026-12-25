// Escenas «referencia» para el tribunal de Ámsterdam y las gafas con cámara de Meta (25-12-2026): taxímetro, la cena con
// el cuñado, la lucecita, vídeos a escondidas (sin chistes), el alegato, el plano, el recurso y la foto final.
// Dibujadas en el eje x=540. Gafas genéricas, sin logotipos ni modelo reconocible; personas inventadas.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Persona } from './RefFinal';
import { Mano } from './RefReparto';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', ORO = '#C8A85A', PIEL = '#E8B894', AZUL = '#1F45B8', LED = '#FF3B3B';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const COL = ['#2F6BFF', '#F2811D', '#7A4FD0', '#1E8E3E', '#C8A85A', '#3AA6A0', '#B7472A'], PELO = ['#4A2F1D', '#1C1F26', '#B9803E', '#7A3B1D'];
const muelle = Easing.out(Easing.back(1.7));

// Gafas de pasta vistas de frente (0,0 = puente; ancho 620). La cámara va en la esquina izquierda y la luz en la derecha.
const Gafas: React.FC<{ luz?: boolean; linea?: string; cristal?: string; children?: React.ReactNode }> = ({ luz, linea, cristal = 'rgba(190,215,255,.32)', children }) => {
  const lente = (s: number) => `M${s * 46} -78 Q${s * 60} -112 ${s * 120} -114 L${s * 262} -110 Q${s * 304} -104 ${s * 298} -56 L${s * 280} 50 Q${s * 264} 112 ${s * 180} 114 Q${s * 78} 116 ${s * 60} 30Z`;
  const est = linea ? { fill: 'none', stroke: linea, strokeWidth: 7 } : { fill: cristal, stroke: '#14171F', strokeWidth: 34, strokeLinejoin: 'round' as const };
  return <g>{children}<path d={lente(-1)} {...est} /><path d={lente(1)} {...est} /><path d="M-52 -52 Q0 -92 52 -52" fill="none" stroke={linea || '#14171F'} strokeWidth={linea ? 7 : 30} />
    {!linea && <><path d="M-250 -70 L-200 20 M-216 -76 L-150 40" stroke="#fff" strokeWidth={12} opacity={0.35} strokeLinecap="round" /><path d="M150 -70 L200 20" stroke="#fff" strokeWidth={12} opacity={0.35} strokeLinecap="round" /></>}
    <g transform="translate(-284 -100)"><circle r={19} fill={linea ? 'none' : '#2A3040'} stroke={linea || '#4A5470'} strokeWidth={5} /><circle r={9} fill={linea || '#6FA0FF'} /></g>
    <g transform="translate(284 -100)">{luz && <circle r={34} fill="rgba(255,255,255,.28)" />}<circle r={9} fill={luz ? '#fff' : linea || '#2A3040'} /></g></g>;
};
// Banda neerlandesa / española sin escudo
const Bandera: React.FC<{ c: [string, string, string]; v?: [number, number, number]; w: number }> = ({ c, v = [1, 1, 1], w }) => { const h = w * 0.64, s = v[0] + v[1] + v[2]; let y = 0; return <g>{c.map((k, i) => { const r = <rect key={i} y={y} width={w} height={h * v[i] / s + 0.5} fill={k} />; y += h * v[i] / s; return r; })}<rect width={w} height={h} fill="none" stroke="rgba(20,30,60,.35)" strokeWidth={4} /></g>; };
const NL: [string, string, string] = ['#AE1C28', '#fff', '#21468B'], ESP: [string, string, string] = ['#C60B1E', '#FFC400', '#C60B1E'];

// Cara del cuñado (0,0 = entrecejo)
const Cunado: React.FC<{ f: number; luz?: boolean; sonrisa?: number; corona?: boolean; children?: React.ReactNode }> = ({ f, luz, sonrisa = 0, corona = true, children }) => { const parp = f % 150 > 144 ? 0.12 : 1; return <g>
  <path d="M-420 760 Q-400 400 -150 350 H150 Q400 400 420 760 V1500 H-420Z" fill="#B3263C" />{[0, 1, 2, 3, 4, 5, 6].map((r) => <path key={r} d={`M${-372 + Math.min(r, 3) * -14} ${520 + r * 80} ${Array.from({ length: 13 }).map((_, i) => `l${30} ${i % 2 ? 26 : -26} l${30} ${i % 2 ? -26 : 26}`).join(' ')}`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.85} />)}
  <path d="M-104 250 V372 Q0 440 104 372 V250Z" fill="#D9A27C" />
  <ellipse cx={-262} cy={40} rx={40} ry={62} fill="#DDA783" /><ellipse cx={262} cy={40} rx={40} ry={62} fill="#DDA783" />
  <path d="M-258 -120 Q-270 -300 0 -304 Q270 -300 258 -120 L244 130 Q220 330 0 344 Q-220 330 -244 130Z" fill={PIEL} />
  <path d="M-262 -90 Q-300 -330 0 -340 Q300 -330 262 -90 Q236 -220 90 -226 Q-60 -200 -190 -236 Q-250 -180 -262 -90Z" fill="#3B2618" />
  <path d="M-206 150 Q-190 318 0 330 Q190 318 206 150 Q150 226 0 224 Q-150 226 -206 150Z" fill="#3B2618" opacity={0.28} />
  <ellipse cx={-172} cy={-6} rx={34} ry={36 * parp} fill="#fff" /><ellipse cx={172} cy={-6} rx={34} ry={36 * parp} fill="#fff" /><circle cx={-172} cy={-4} r={17 * parp} fill="#2A1C12" /><circle cx={172} cy={-4} r={17 * parp} fill="#2A1C12" />
  <path d="M-236 -146 Q-170 -178 -106 -146 M106 -146 Q170 -178 236 -146" stroke="#3B2618" strokeWidth={20} fill="none" strokeLinecap="round" transform={`translate(0 ${-sonrisa * 14})`} />
  <path d="M-10 20 Q-44 112 0 118 Q34 118 30 100" stroke="#C08A62" strokeWidth={12} fill="none" strokeLinecap="round" />
  <path d={`M${-86 - sonrisa * 26} ${192 - sonrisa * 12} Q0 ${236 + sonrisa * 66} ${86 + sonrisa * 26} ${192 - sonrisa * 12} ${sonrisa > 0.3 ? 'Z' : ''}`} fill={sonrisa > 0.3 ? '#fff' : 'none'} stroke="#8E4A32" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
  {corona && <g><path d="M-236 -226 L-250 -400 L-160 -320 L-84 -420 L0 -326 L84 -420 L160 -320 L250 -400 L236 -226 Q0 -270 -236 -226Z" fill="#F2B21D" stroke="#C98A0C" strokeWidth={8} strokeLinejoin="round" />{[-160, 0, 160].map((x) => <circle key={x} cx={x} cy={-276 + Math.abs(x) * 0.1} r={14} fill={ROJO} />)}</g>}
  <g transform="scale(.93)"><Gafas luz={luz}>{children}</Gafas></g></g>; };
const Visor: React.FC<{ f: number; on: number; x0?: number; y0?: number; x1?: number; y1?: number; seg?: number }> = ({ f, on, x0 = 160, y0 = 520, x1 = 920, y1 = 1450, seg = 0 }) => <g opacity={on}>{[[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].map(([x, y, a, b], i) => <path key={i} d={`M${x} ${y + b * 110} V${y} H${x + a * 110}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
  <g transform={`translate(${x0 + 36} ${y0 + 34})`}><rect width={326} height={78} rx={39} fill="rgba(10,14,30,.82)" /><circle cx={44} cy={39} r={18} fill={f % 40 < 26 ? LED : '#5A2030'} /><text x={76} y={55} fontFamily={MONO} fontWeight={800} fontSize={43} fill="#fff">REC 0:{String(seg + Math.floor(f / 60)).padStart(2, '0')}</text></g></g>;
const Luces: React.FC<{ f: number; y: number }> = ({ f, y }) => <g><path d={`M-260 ${y} ${Array.from({ length: 8 }).map(() => 'q100 90 200 0').join(' ')}`} stroke="#2F5A35" strokeWidth={9} fill="none" />{Array.from({ length: 24 }).map((_, i) => { const u = (i % 3 + 0.5) / 3; return <circle key={i} cx={-260 + Math.floor(i / 3) * 200 + u * 200} cy={y + 4 * 45 * u * (1 - u) + 15} r={16} fill={['#FFD23F', ROJO, '#4FA3FF', '#3FC46B'][i % 4]} opacity={(Math.floor(f / 18) + i) % 3 ? 1 : 0.45} />; })}</g>;

// ── 1. El taxímetro: 100.000 € al día ───────────────────────────────────────────────────────────────
export const RefTaximetro: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tm = beats.meta ?? Math.round(dur * 0.4), tp = beats.paises ?? Math.round(dur * 0.8);
  const n = 100000; const sh = shake(f, 4, 9, 16, 14); const dia = f < tm ? 1 : 1 + Math.floor((f - tm) / 9);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.12, y: 40 }, { t: 34, scale: 1.05, y: 20 }, { t: tp, scale: 1.0, y: 0 }, { t: dur, scale: 1.06, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={1330} width={1600} height={800} fill="#0C1A48" /><rect x={-260} y={1330} width={1600} height={16} fill="#3350A8" />
          <g transform={`translate(${540 + sh.x} ${800 + sh.y})`}>
            <rect x={-400} y={-270} width={800} height={560} rx={48} fill="#0A1230" stroke="#5B72B8" strokeWidth={12} />
            <text y={-186} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={52} fill="#B9C7F2" letterSpacing={6}>CONTADOR DE META</text>
            <rect x={-360} y={-150} width={720} height={236} rx={24} fill="#1B0A12" /><text y={26} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={142} fill={LED} style={{ filter: 'drop-shadow(0 0 18px rgba(255,60,60,.7))' }} letterSpacing={-9}>{n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')} €</text>
            <g transform="translate(0 188)"><rect x={-210} y={-60} width={420} height={110} rx={55} fill={AMARILLO} /><text y={22} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={76} fill={RC.navy}>AL DÍA</text></g>
          </g>
          <g transform={`translate(540 ${1222 + Math.sin(f / 20) * 6}) scale(.78)`}><Gafas cristal="rgba(210,228,255,.55)" luz={f % 36 < 24} /></g>
          {/* monedas que se apilan */}
          {Array.from({ length: 5 }).map((_, c) => { const alto = Math.min(9, 2 + c % 2 + Math.max(0, dia - 1 - c % 3)); return <g key={c} transform={`translate(${210 + c * 165} 1400)`}>{Array.from({ length: alto }).map((_, k) => <g key={k} transform={`translate(${(rnd(c * 9 + k) - 0.5) * 12} ${-k * 26})`}><ellipse cy={14} rx={70} ry={22} fill="#9C7A22" /><ellipse rx={70} ry={22} fill="#F2C53D" stroke="#C99A1E" strokeWidth={5} /></g>)}</g>; })}
          {/* Países Bajos */}
          <g transform={`translate(540 1222) scale(${tween(f, tp - 4, tp + 10, 0, 1, muelle)})`}><rect x={-330} y={-66} width={660} height={132} rx={26} fill="#fff" stroke={RC.navy} strokeWidth={6} /><g transform="translate(-296 -40)"><Bandera c={NL} w={126} /></g><text x={-140} y={22} fontFamily={UI} fontWeight={900} fontSize={62} fill={RC.tinta}>Países Bajos</text></g>
        </svg>
        <Pill t="desde el 18 de enero · tope: 10 millones" c="#fff" tc={RC.navy} s={32} style={{ left: 176, top: 1420, opacity: tween(f, tm, tm + 8) }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. La cena con el cuñado ────────────────────────────────────────────────────────────────────────
export const RefCunado: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tq = beats.porque ?? Math.round(dur * 0.4), t = beats.grabando ?? Math.round(dur * 0.75); const on = tween(f, t - 2, t + 5); const sh = shake(f, t, 5, 12, 14);
  return (
    <AbsoluteFill style={{ background: '#F1DDB4' }}>
      <AbsoluteFill style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(190,140,70,.16) 0 46px, transparent 46px 92px)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: tq, scale: 1.04, y: 10 }, { t: t - 4, scale: 1.13, y: 60 }, { t: t + 8, scale: 1.0, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><Luces f={f} y={500} />
          <g transform={`translate(${540 + sh.x} ${900 + sh.y + Math.sin(f / 22) * 6})`} style={{ filter: 'drop-shadow(0 20px 22px rgba(90,60,10,.3))' }}><g transform="scale(.94)"><Cunado f={f} luz={on > 0.5} sonrisa={tween(f, 4, 16) * 0.5}>
            {/* reflejo: quien mira, en los cristales */}
            {[-172, 172].map((x) => <g key={x} opacity={on * 0.95} transform={`translate(${x} 78) scale(.62)`}><Persona c={AZUL} pelo="#4A2F1D" /></g>)}
          </Cunado></g></g>
          {/* mesa de Navidad */}
          <rect x={-260} y={1370} width={1600} height={760} fill="#fff" /><path d={`M-260 1370 ${Array.from({ length: 20 }).map(() => 'q40 44 80 0').join(' ')} V1360 H-260Z`} fill="#fff" stroke="#DDD3BC" strokeWidth={4} /><rect x={-260} y={1356} width={1600} height={18} fill="#fff" />
          <g transform="translate(540 1440)"><ellipse cy={44} rx={250} ry={46} fill="#D9DEE8" /><path d="M-190 30 Q-200 -90 0 -96 Q200 -90 190 30 Q0 66 -190 30Z" fill="#B86A26" /><path d="M-120 -40 Q-30 -76 70 -62" stroke="#E09A50" strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M170 -10 L262 -58" stroke="#B86A26" strokeWidth={44} strokeLinecap="round" /><circle cx={280} cy={-70} r={20} fill="#fff" /><path d="M-170 -10 L-262 -58" stroke="#B86A26" strokeWidth={44} strokeLinecap="round" /><circle cx={-280} cy={-70} r={20} fill="#fff" /></g>
          {[150, 930].map((x, i) => <g key={x} transform={`translate(${x} 1430)`}><path d="M-44 -120 H44 L34 -30 Q0 6 -34 -30Z" fill={i ? '#7A1530' : '#F6E3A0'} opacity={0.92} /><path d="M0 -14 V70 M-38 74 H38" stroke="#AEB9CC" strokeWidth={9} strokeLinecap="round" /></g>)}
          <Visor f={f - t} on={on} seg={41} />
          <g transform={`translate(818 760) scale(${f < t ? tween(f, tq - 2, tq + 9, 0, 1, muelle) : 0})`}><circle r={72} fill={AMARILLO} stroke={RC.navy} strokeWidth={8} /><text y={40} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={112} fill={RC.navy}>?</text></g>
        </svg>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 1190, display: 'flex', justifyContent: 'center' }}><Pill t="Tu cuñado" c={RC.navy} s={56} style={{ position: 'relative', transform: `scale(${golpe(f, 5) || (f < 5 ? 0 : 1)})` }} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. La lucecita que nadie ve ─────────────────────────────────────────────────────────────────────
export const RefLucecita: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tl = beats.luz ?? Math.round(dur * 0.3), tt = beats.tribunal ?? Math.round(dur * 0.5), tn = beats.nadie ?? Math.round(dur * 0.85); const on = f > tl && f % 36 < 26; const sh = shake(f, tn, 6, 12, 14); const fl = tween(f, tl - 4, tl + 8, 0, 1, muelle), pq = tween(f, tt - 6, tt + 10, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 90 }, { t: tl + 4, scale: 1.14, y: 110 }, { t: tt + 8, scale: 1.0, y: 0 }, { t: dur, scale: 1.05, y: -10 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          {/* calle */}
          <rect x={-260} y={1000} width={1600} height={340} fill="#D5DFEE" />{Array.from({ length: 10 }).map((_, i) => { const h = 130 + rnd(i) * 170; return <g key={i} transform={`translate(${-240 + i * 160} ${1330 - h})`}><rect width={140} height={h + 10} fill={['#B9C8E2', '#C9D5EA', '#AEBFDD'][i % 3]} /><path d="M0 0 L70 -56 L140 0Z" fill={['#8FA4CC', '#9DB0D4'][i % 2]} />{[0, 1, 2, 3].map((k) => <rect key={k} x={24 + (k % 2) * 56} y={26 + Math.floor(k / 2) * 58} width={34} height={38} fill="#F6E9B0" />)}</g>; })}
          <rect x={-260} y={1330} width={1600} height={800} fill="#B9C5DA" /><path d="M-260 1480 H1340" stroke="#fff" strokeWidth={14} strokeDasharray="90 60" />
          {/* gafas gigantes con la luz */}
          <g transform={`translate(540 ${780 - pq * 60 + Math.sin(f / 24) * 6}) scale(${1.24 - pq * 0.14})`} style={{ filter: 'drop-shadow(0 24px 22px rgba(20,30,60,.32))' }}><Gafas luz={on} /></g>
          <g opacity={fl} transform={`translate(${852 - pq * 8} ${(656 - pq * 50)})`}><circle r={62 + Math.sin(f / 6) * 7} fill="none" stroke={ROJO} strokeWidth={11} /><path d="M-24 180 Q-40 120 -14 78" stroke={ROJO} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-36 100 L-10 72 L8 106" stroke={ROJO} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
          {/* gente que pasa sin enterarse */}
          {Array.from({ length: 7 }).map((_, i) => { const d = i % 2 ? 1 : -1; const x = ((i * 190 + d * f * (1.5 + rnd(i)) + 4000) % 1330) - 125; return <g key={i} transform={`translate(${x} ${1395 + (i % 3) * 34}) scale(${1.02 * d} 1.02)`}><Persona c={COL[i]} pelo={PELO[i % 4]} anda={1} f={f + i * 9} /><rect x={24} y={-150} width={22} height={36} rx={4} fill="#14171F" /></g>; })}
        </svg>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 945, display: 'flex', justifyContent: 'center' }}><Pill t="Este es el aviso" c={ROJO} s={50} style={{ position: 'relative', opacity: f > tt - 2 ? 0 : 1, transform: `scale(${fl})` }} /></div>
        <div style={{ position: 'absolute', left: 190, top: 890, width: 700, background: '#FFFDF4', borderRadius: 14, boxShadow: '0 24px 44px rgba(20,30,60,.35)', padding: '26px 38px 34px', fontFamily: SERIF, color: RC.tinta, transform: `translateY(${(1 - pq) * 1100}px)` }}>
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 28, color: AZUL }}>TRIBUNAL DE ÁMSTERDAM · 24-12-2026</div><div style={{ fontSize: 68, lineHeight: 1.02, marginTop: 8 }}>¿La luz avisa a quien pasa?</div>
        </div>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 1120, display: 'flex', justifyContent: 'center', transform: `translate(${sh.x}px,${sh.y}px)` }}><div style={{ border: `12px solid ${ROJO}`, background: 'rgba(255,255,255,.96)', color: ROJO, borderRadius: 20, fontFamily: UI, fontWeight: 900, fontSize: 84, padding: '0 30px', transform: `rotate(-4deg) scale(${golpe(f, tn)})`, whiteSpace: 'nowrap' }}>NO ES CREÍBLE</div></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. Grabadas a escondidas (sin chistes) ──────────────────────────────────────────────────────────
export const RefGrabadas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const te = beats.escondidas ?? Math.round(dur * 0.4), tg = beats.grupo ?? Math.round(dur * 0.65), tt = beats.treinta ?? Math.round(dur * 0.85); const g = tween(f, tg - 16, tg + 14, 0, 1, easeInOutCubic); const N = Math.round(30000 * tween(f, tt - 14, tt + 10, 0, 1, Easing.out(Easing.cubic)));
  const tono = ['#5C6FA8', '#4A5C96', '#6B7DB4', '#51649E'];
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(80% 55% at 50% 50%, #16255A, #0A1433 78%)' }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.12, y: 0 }, { t: tg - 16, scale: 1.02, y: 0 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <defs><clipPath id="movil"><rect x={250} y={650} width={580} height={620} /></clipPath><filter id="bor"><feGaussianBlur stdDeviation="7" /></filter></defs>
          <g opacity={g} transform={`translate(0 ${(1 - g) * 60})`}><rect x={222} y={490} width={636} height={1000} rx={64} fill="#050B22" stroke="#7F93CF" strokeWidth={10} /><rect x={250} y={520} width={580} height={940} rx={42} fill="#101C46" /><rect x={250} y={520} width={580} height={130} fill="#22367A" /><circle cx={322} cy={586} r={38} fill="#5C6FA8" /><text x={380} y={578} fontFamily={UI} fontWeight={800} fontSize={42} fill="#fff">Grupo de Telegram</text><text x={380} y={624} fontFamily={UI} fontWeight={500} fontSize={30} fill="#B9C7F2">vídeos compartidos</text></g>
          <g clipPath={g > 0.6 ? 'url(#movil)' : undefined}><g transform={`translate(${540} ${975 - g * 15 - Math.max(0, f - tg - 14) * 0.8}) scale(${1 - g * 0.3})`}>
            {Array.from({ length: 20 }).map((_, i) => { const c = i % 4, r = Math.floor(i / 4); const a = i < 5 ? 1 : tween(f, (i - 5) * (te / 16), (i - 5) * (te / 16) + 8); return <g key={i} opacity={a} transform={`translate(${-394 + c * 200} ${-460 + r * 192})`}><rect width={188} height={180} rx={18} fill={tono[(i * 3 + r) % 4]} /><g filter="url(#bor)"><circle cx={94} cy={74} r={29} fill="#C9D3EE" /><path d={`M${62} ${66} Q60 ${34} 94 ${36} Q130 ${34} 127 ${70} L132 ${114} H56Z`} fill="#26345F" opacity={0.85} /><circle cx={94} cy={76} r={21} fill="#C9D3EE" /><path d="M38 180 Q42 116 94 116 T150 180Z" fill="#8FA0D0" /></g><circle cx={24} cy={24} r={9} fill={LED} opacity={(f + i * 7) % 50 < 34 ? 1 : 0.3} /></g>; })}
          </g></g>
          <g transform={`translate(540 1366)`} opacity={tween(f, tt - 14, tt - 4)}><rect x={-270} y={-76} width={540} height={150} rx={28} fill="#fff" /><text y={14} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={88} fill={ROJO}>+{N.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}</text><text y={54} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={32} fill={RC.tinta}>miembros</text></g>
        </svg>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 940, display: 'flex', justifyContent: 'center', opacity: (1 - g) * tween(f, te - 2, te + 6) }}><Pill t="Cientos de mujeres" c="#fff" tc={RC.navy} s={64} style={{ position: 'relative' }} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. El alegato: un dedo enorme para tres usuarios ────────────────────────────────────────────────
export const RefAlegato: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.pocos ?? Math.round(dur * 0.65); const m = tween(f, t - 12, t + 2, 0, 1, easeInOutCubic); const pun = Math.sin(f / 5) * 12 * m;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 60 }, { t: t - 8, scale: 1.0, y: 0 }, { t: t + 6, scale: 1.05, y: 14 }, { t: dur, scale: 1.02, y: 6 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 16px 10px rgba(60,40,10,.3))' }}>
          {/* estantería llena de gafas */}
          <rect x={150} y={500} width={780} height={560} rx={16} fill="#7A4B20" />{[0, 1, 2].map((r) => <g key={r}><rect x={176} y={524 + r * 178} width={728} height={156} fill="#5A3514" />{[0, 1, 2].map((c) => <g key={c} transform={`translate(${296 + c * 244} ${608 + r * 178}) scale(.34)`}><Gafas cristal="rgba(200,220,255,.55)" luz={(Math.floor(f / 12) + r * 3 + c) % 5 === 0} /></g>)}<rect x={176} y={668 + r * 178} width={728} height={14} fill="#A06A34" /></g>)}
          <g transform="translate(540 496)"><rect x={-250} y={-46} width={500} height={92} rx={18} fill={AZUL} /><text y={21} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={56} fill="#fff">Las vende Meta</text></g>
          {/* tres usuarios sobre un taburete */}
          <g transform={`translate(785 1395)`}><ellipse cy={-6} rx={165} ry={36} fill="#8A5526" /><ellipse cy={-22} rx={165} ry={36} fill="#B27A40" />{[-92, 0, 92].map((x, i) => <g key={x} transform={`translate(${x} -26) scale(${tween(f, i * 3 - 8, i * 3 + 2, 0.4, 1, muelle)})`}><Persona c={COL[i + 1]} pelo={PELO[i]} f={f} /><g transform="translate(0 -204) scale(.105)"><Gafas /></g><path d={`M-50 ${-250 - m * 14} l-12 -20 M0 ${-262 - m * 14} v-24 M50 ${-250 - m * 14} l12 -20`} stroke={ROJO} strokeWidth={9} strokeLinecap="round" opacity={m} /></g>)}</g>
          <g transform={`translate(${590 - (1 - m) * 420 + pun} 1225) rotate(3)`}><Mano manga={AZUL} /></g>
        </svg>
        <Pill t="un número muy pequeño" c={ROJO} s={42} style={{ left: 395, top: 1424, transform: `scale(${golpe(f, t + 4)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. El plano y la valla ──────────────────────────────────────────────────────────────────────────
export const RefPlano: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const td = beats.disenas ?? Math.round(dur * 0.4), ta = beats.anuncias ?? Math.round(dur * 0.7); const s1 = shake(f, td, 7, 14, 14), s2 = shake(f, ta, 7, 14, 14); const v = tween(f, ta - 12, ta, 0, 1, muelle), baja = (1 - tween(f, ta - 18, ta - 2, 0, 1, easeInOutCubic)) * 250; const tr = tween(f, 0, td - 6);
  const sello = (t: number, x: number, y: number, txt: string) => <g transform={`translate(${x} ${y}) rotate(-5) scale(${golpe(f, t)})`}><rect x={-235} y={-62} width={470} height={118} rx={18} fill="rgba(255,255,255,.97)" stroke={ROJO} strokeWidth={12} /><text y={26} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={80} fill={ROJO}>{txt}</text></g>;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: td, scale: 1.02, y: 0 }, { t: ta - 10, scale: 1.0, y: 0 }, { t: dur, scale: 1.04, y: -20 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={1480} width={1600} height={700} fill="#C3CFE3" />
          <g transform={`translate(${s1.x} ${s1.y + baja})`} style={{ filter: 'drop-shadow(0 20px 22px rgba(20,30,60,.3))' }}><rect x={150} y={500} width={780} height={440} rx={10} fill="#1F55B8" />{Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${150 + i * 55} 500 V940`} stroke="#3C70CE" strokeWidth={3} />)}{Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M150 ${500 + i * 58} H930`} stroke="#3C70CE" strokeWidth={3} />)}
            <text x={186} y={560} fontFamily={MONO} fontWeight={700} fontSize={32} fill="#fff">PLANO · gafas con cámara</text><g transform="translate(540 730) scale(.92)"><Gafas linea="#fff" /></g>
            <path d="M279 638 L230 600 M801 638 L850 600" stroke={AMARILLO} strokeWidth={6} /><text x={176} y={600} fontFamily={MONO} fontWeight={700} fontSize={27} fill={AMARILLO}>cámara</text><text x={904} y={600} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={27} fill={AMARILLO}>luz</text><path d="M255 880 H825 M255 866 V894 M825 866 V894" stroke="#fff" strokeWidth={5} /></g>
          {sello(td, 540, 890 + baja, 'DISEÑAS')}{baja > 5 && <g transform={`translate(${290 + tr * 520 + Math.sin(f / 3) * 10} ${1110 + Math.sin(tr * 9) * 60 + (f > td ? (f - td) * 30 : 0)}) rotate(28)`}><path d="M0 0 L-28 70 V430 H28 V70Z" fill="#F2B21D" stroke="#C98A0C" strokeWidth={5} /><path d="M0 0 L-28 70 H28Z" fill={PIEL} /><path d="M0 0 L-10 26 H10Z" fill="#14171F" /><rect x={-28} y={430} width={56} height={26} fill="#AEB9CC" /><rect x={-28} y={456} width={56} height={46} rx={12} fill={ROJO} /></g>}
          {baja > 235 && <g transform="translate(540 600)"><rect x={-300} y={-56} width={600} height={104} rx={52} fill={RC.navy} /><text y={18} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={56} fill="#fff">Tribunal → Meta</text></g>}
          {/* valla publicitaria */}
          <g transform={`translate(${540 + s2.x} ${1480 + s2.y}) scale(1 ${Math.max(0.001, v)})`}><rect x={-260} y={-150} width={26} height={170} fill="#5E6D8E" /><rect x={234} y={-150} width={26} height={170} fill="#5E6D8E" /><rect x={-390} y={-450} width={780} height={320} rx={14} fill="#F2811D" stroke="#fff" strokeWidth={16} />{Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M0 -290 L${Math.cos(i * 0.449) * 560} ${-290 + Math.sin(i * 0.449) * 560}`} stroke="#FFA552" strokeWidth={26} style={{ clipPath: 'none' }} opacity={0} />)}<g transform="translate(0 -318) scale(.82)"><Gafas cristal="rgba(255,255,255,.55)" luz={f % 20 < 10} /></g>{[-300, -100, 100, 300].map((x) => <g key={x} transform={`translate(${x} -462)`}><path d="M0 0 V-26" stroke="#5E6D8E" strokeWidth={8} /><circle cy={-32} r={16} fill={f % 24 < 14 ? AMARILLO : '#fff'} /></g>)}</g>
          {sello(ta, 540, 1280, 'ANUNCIAS')}
        </svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Meta recurre; en España siguen en el escaparate ──────────────────────────────────────────────
export const RefRecurso: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.espana ?? Math.round(dur * 0.5); const e = tween(f, t - 8, t + 6, 0, 1, muelle);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.12, y: 0 }, { t: t - 6, scale: 1.05, y: 0 }, { t: t + 8, scale: 1.0, y: 0 }, { t: dur, scale: 1.05, y: -20 }]}>
        <div style={{ position: 'absolute', left: 230, top: 500 + (1 - tween(f, t - 14, t + 2, 0, 1, easeInOutCubic)) * 260, width: 620, height: 400, background: '#FFFDF4', borderRadius: 10, boxShadow: '0 26px 40px rgba(60,40,10,.4)', padding: '30px 42px', fontFamily: SERIF, color: RC.tinta }}>
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 28, color: AZUL }}>META · 24-12-2026</div><div style={{ fontSize: 84, lineHeight: 1 }}>Recurso</div>
          {[100, 92, 97, 60].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 13, borderRadius: 6, background: '#DDD8C8', marginTop: 20 }} />)}
          <div style={{ position: 'absolute', right: 26, bottom: 30, border: `10px solid ${AZUL}`, color: AZUL, background: 'rgba(255,255,255,.95)', borderRadius: 16, fontFamily: UI, fontWeight: 900, fontSize: 56, padding: '0 18px', transform: `rotate(-6deg) scale(${golpe(f, 14)})` }}>ANUNCIADO</div>
        </div>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(10px 18px 12px rgba(60,40,10,.32))' }}><g transform={`translate(540 ${1470 + (1 - e) * 900})`}>
          <rect x={-390} y={-520} width={780} height={530} rx={12} fill="#F7F0DE" /><rect x={-350} y={-390} width={700} height={350} fill="#CFE2FF" stroke="#7A4B20" strokeWidth={14} />{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-400 + i * 80} -520 H${-320 + i * 80} V-436 Q${-360 + i * 80} -396 ${-400 + i * 80} -436Z`} fill={i % 2 ? '#fff' : ROJO} />)}
          {[-180, 180].map((x) => <g key={x} transform={`translate(${x} -236) scale(.48)`}><Gafas cristal="rgba(255,255,255,.6)" luz={(f + x) % 40 < 22} /></g>)}<rect x={-350} y={-170} width={700} height={16} fill="#A06A34" />
          {[-180, 180].map((x) => <g key={x} transform={`translate(${x} -108)`}><rect x={-118} y={-38} width={236} height={76} rx={12} fill={AMARILLO} /><text y={18} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={48} fill={RC.navy}>A la venta</text></g>)}
          <g transform="translate(-196 -600)"><rect width={392} height={104} rx={20} fill="#fff" stroke={RC.navy} strokeWidth={7} /><g transform="translate(24 20)"><Bandera c={ESP} v={[1, 2, 1]} w={100} /></g><text x={146} y={73} fontFamily={UI} fontWeight={900} fontSize={60} fill={RC.navy}>España</text></g>
        </g></svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. Te mira fijo… y sale la foto ─────────────────────────────────────────────────────────────────
export const RefSonrie: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tf = beats.fijo ?? Math.round(dur * 0.35), t = beats.sonrie ?? Math.round(dur * 0.75); const z = tween(f, tf, t - 4, 0, 1, easeInOutCubic), foto = tween(f, t + 3, t + 16, 0, 1, muelle); const flash = f >= t ? tween(f, t, t + 14, 1, 0) : 0;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: t, scale: 1.05, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><Luces f={f} y={500} />
          <g transform={`translate(540 ${960 - z * 10}) scale(${0.78 + z * 0.2})`}><Cunado f={f < tf ? f : 10} luz={f > tf && f % 36 < 26} sonrisa={f < tf ? 0.4 : f < t ? 0 : 1} /></g>
          <Visor f={f} on={tween(f, tf - 4, tf + 6)} seg={58 - Math.floor(dur / 60)} />
          <g transform={`translate(540 ${1060 + (1 - foto) * 900}) rotate(-4)`} opacity={foto > 0 ? 1 : 0}><rect x={-270} y={-330} width={540} height={650} rx={12} fill="#fff" style={{ filter: 'drop-shadow(0 26px 30px rgba(0,0,20,.5))' }} /><rect x={-234} y={-294} width={468} height={450} fill="#F2B21D" /><circle cy={-60} r={120} fill={PIEL} /><path d="M-124 -60 Q-140 -206 0 -204 Q140 -206 124 -60 Q80 -140 -124 -60Z" fill="#4A2F1D" /><circle cx={-42} cy={-64} r={12} fill="#2A1C12" /><circle cx={42} cy={-64} r={12} fill="#2A1C12" /><path d="M-60 -20 Q0 56 60 -20Z" fill="#fff" stroke="#8E4A32" strokeWidth={8} strokeLinejoin="round" /><path d="M-170 156 Q-150 74 0 74 T170 156Z" fill={AZUL} /><text y={256} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={104} fill={RC.tinta}>tú, hoy</text></g>
        </svg>
      </CameraRig>
      <AbsoluteFill style={{ background: '#fff', opacity: flash * 0.75 }} />
    </AbsoluteFill>
  );
};
