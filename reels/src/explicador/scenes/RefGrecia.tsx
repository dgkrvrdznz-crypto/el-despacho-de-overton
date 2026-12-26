// Escenas «referencia» para Grecia y el euro (26-12-2026): cajero de 60 €, cola ante el banco, limbo del déficit, la fiesta
// del euro, cien monedas, paro (sin chistes), referéndum, ocho días de calendario y la cuota de 2060.
// Dibujadas en el eje x=540. Billetes esquemáticos; la ironía va contra las cuentas y las instituciones, no contra la gente.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic, clamp } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Persona, Aro } from './RefFinal';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', ORO = '#C8A85A', AZUL = '#1F45B8', GRIEGO = '#1D5FAE', PIEL = '#E8B894';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const COL = ['#2F6BFF', '#F2811D', '#7A4FD0', '#1E8E3E', '#C8A85A', '#3AA6A0', '#B7472A'], PELO = ['#4A2F1D', '#1C1F26', '#B9803E', '#7A3B1D'];
const muelle = Easing.out(Easing.back(1.7));
const T: React.FC<{ x?: number; y: number; s: number; c?: string; w?: number; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({ x = 0, y, s, c = '#fff', w = 900, f = UI, a = 'middle', children }) => <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={w} fontSize={s} fill={c}>{children}</text>;
const Grecia: React.FC<{ w: number }> = ({ w }) => { const h = w * 0.66, b = h / 9; return <g><rect width={w} height={h} fill="#fff" />{[0, 2, 4, 6, 8].map((i) => <rect key={i} y={i * b} width={w} height={b + 0.4} fill={GRIEGO} />)}<rect width={b * 5} height={b * 5} fill={GRIEGO} /><rect x={b * 2} width={b} height={b * 5} fill="#fff" /><rect y={b * 2} width={b * 5} height={b} fill="#fff" /><rect width={w} height={h} fill="none" stroke="rgba(20,30,60,.35)" strokeWidth={4} /></g>; };
const Billete: React.FC<{ w?: number }> = ({ w = 420 }) => <g><rect x={-w / 2} width={w} height={w * 0.54} rx={12} fill="#9CC3E8" stroke="#4E7FB4" strokeWidth={6} /><rect x={-w / 2 + 18} y={18} width={w - 36} height={w * 0.54 - 36} rx={8} fill="none" stroke="#C9E0F4" strokeWidth={5} /><path d={`M${w * 0.1} ${w * 0.46} V${w * 0.24} Q${w * 0.21} ${w * 0.08} ${w * 0.32} ${w * 0.24} V${w * 0.46}`} fill="none" stroke="#4E7FB4" strokeWidth={14} /><text x={-w * 0.43} y={w * 0.36} fontFamily={UI} fontWeight={900} fontSize={w * 0.27} fill="#24507F">20 €</text></g>;
const Candado: React.FC<{ c?: string }> = ({ c = ORO }) => <g><path d="M-62 -40 V-104 Q-62 -176 0 -176 T62 -104 V-40" fill="none" stroke="#8792A8" strokeWidth={28} /><rect x={-104} y={-52} width={208} height={168} rx={26} fill={c} stroke="#8E7430" strokeWidth={7} /><circle cy={20} r={23} fill="#3A2E10" /><rect x={-9} y={24} width={18} height={50} rx={8} fill="#3A2E10" /></g>;
const Moneda: React.FC<{ r?: number }> = ({ r = 32 }) => <g><circle r={r} fill="#F2C53D" stroke="#C99A1E" strokeWidth={r * 0.14} /><text y={r * 0.42} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={r * 1.2} fill="#9C7A22">€</text></g>;

// ── 1 y 11. El cajero ───────────────────────────────────────────────────────────────────────────────
export const RefCajero: React.FC<EscenaProps> = ({ dur, beats, p }) => {
  const f = useCurrentFrame(); const tm = beats.maximo ?? Math.round(dur * 0.4), t = beats.banco ?? Math.round(dur * 0.8); const fin = !!p.final; const sh = shake(f, t, 9, 14, 14);
  const cad = fin ? 1 : tween(f, t - 5, t + 3, 0, 1, Easing.in(Easing.quad)); const sale = (i: number) => fin ? 1 : tween(f, i * 7 - 8, i * 7 + 8, 0.25, 1);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={fin ? [{ t: 0, scale: 1.0, y: 24 }, { t: t - 6, scale: 1.02, y: 40 }, { t: t + 8, scale: 0.98, y: 34 }, { t: dur, scale: 1.0, y: 34 }] : [{ t: 0, scale: 1.04, y: 24 }, { t: tm + 10, scale: 1.02, y: 0 }, { t: t - 6, scale: 1.08, y: 60 }, { t: t + 6, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={-260} y={1480} width={1600} height={640} fill="#0C1A48" /><rect x={-260} y={1480} width={1600} height={14} fill="#3350A8" />
          <rect x={150} y={500} width={780} height={990} rx={46} fill="#D9E1F0" /><rect x={150} y={500} width={780} height={100} rx={46} fill={GRIEGO} /><rect x={150} y={556} width={780} height={46} fill={GRIEGO} /><T x={540} y={572} s={54}>CAJERO</T><g transform="translate(200 526)"><Grecia w={84} /></g>
          <rect x={210} y={634} width={660} height={330} rx={24} fill="#0A1230" stroke="#8FA0C0" strokeWidth={12} /><T x={540} y={706} s={44} c="#B9C7F2" w={700}>Máximo por día</T><T x={540} y={890} s={196} c={AMARILLO} f={MONO} w={800}>60 €</T>
          {/* ranura y billetes */}
          <rect x={250} y={1000} width={580} height={46} rx={20} fill="#050B22" />
          <clipPath id={fin ? 'ranB' : 'ranA'}><rect x={100} y={1024} width={880} height={700} /></clipPath><g clipPath={`url(#${fin ? 'ranB' : 'ranA'})`}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${540 + (fin ? (i - 1) * 150 * tween(f, tm, tm + 14, 0, 1, muelle) : (i - 1) * 26)} ${800 + sale(i) * (250 + i * 58)}) rotate(${fin ? (i - 1) * 9 * tween(f, tm, tm + 14) : (i - 1) * 2} 0 110)`}><Billete /></g>)}</g>
          {/* cadena y candado sobre la pantalla */}
          {!fin && f > t - 6 && <g transform={`translate(540 ${820 - (1 - cad) * 900})`}>{[-1, 1].map((s) => Array.from({ length: 8 }).map((_, i) => <ellipse key={s + '-' + i} cx={s * (70 + i * 46)} cy={-10 - i * 24} rx={32} ry={17} transform={`rotate(${s * -28} ${s * (70 + i * 46)} ${-10 - i * 24})`} fill="none" stroke="#9AA7BF" strokeWidth={13} />))}<g transform="translate(0 20) scale(1.15)"><Candado /></g></g>}
          {fin && [[290, 1370, 'compra'], [540, 1420, 'luz'], [790, 1370, 'gasolina']].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${tween(f, tm + 8 + i * 7, tm + 20 + i * 7, 0, 1, muelle)})`}><rect x={-126} y={-42} width={252} height={84} rx={42} fill="#fff" stroke={RC.navy} strokeWidth={6} /><T y={14} s={41} c={RC.navy}>¿{s}?</T></g>)}
        </g></svg>
        {!fin && <div style={{ position: 'absolute', left: 0, width: 1080, top: 1390, display: 'flex', justifyContent: 'center' }}><Pill t="El resto de tu dinero, bloqueado" c={ROJO} s={42} style={{ position: 'relative', transform: `scale(${golpe(f, t + 3)})` }} /></div>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. La cola ante el banco cerrado ────────────────────────────────────────────────────────────────
export const RefCola: React.FC<EscenaProps> = ({ dur }) => {
  const f = useCurrentFrame(); const cierre = tween(f, -6, 26, 0.35, 1, Easing.in(Easing.quad)); const sh = shake(f, 26, 4, 10, 12);
  return (
    <AbsoluteFill style={{ background: '#F3DFB4' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(70% 45% at 50% 25%, #FFF3CF, transparent)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.12, y: 30 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 16px 12px rgba(90,60,10,.25))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={-260} y={1360} width={1600} height={760} fill="#D8B77E" /><rect x={-260} y={1360} width={1600} height={16} fill="#B98F50" />
          <polygon points="140,690 540,500 940,690" fill="#fff" stroke="#CDBB8C" strokeWidth={8} /><T x={540} y={660} s={84} c={GRIEGO} f={SERIF} w={400}>BANCO</T><rect x={150} y={690} width={780} height={56} fill="#F1E7CF" stroke="#CDBB8C" strokeWidth={6} /><rect x={170} y={746} width={740} height={600} fill="#E9DCBC" />
          {[190, 320, 700, 830].map((x) => <g key={x}><rect x={x} y={746} width={62} height={600} fill="#fff" stroke="#D8C698" strokeWidth={5} /><path d={`M${x + 18} 760 V1336 M${x + 42} 760 V1336`} stroke="#E4D6B2" strokeWidth={6} /></g>)}
          <rect x={400} y={820} width={282} height={526} fill="#22305F" /><rect x={400} y={820} width={282} height={526 * cierre} fill="#8792A8" />{Array.from({ length: 13 }).map((_, i) => i * 40 < 526 * cierre && <path key={i} d={`M400 ${840 + i * 40} H682`} stroke="#6B778F" strokeWidth={6} />)}
          <g transform={`translate(541 1010) rotate(-5) scale(${golpe(f, 28)})`}><rect x={-190} y={-62} width={380} height={118} rx={18} fill="#fff" stroke={ROJO} strokeWidth={12} /><T y={24} s={72} c={ROJO}>CERRADO</T></g>
          {Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${60 + i * 120} ${1450 + (i % 2) * 26 + Math.sin(f / 9 + i * 2) * 5}) scale(1.28)`}><Persona c={COL[i % 7]} pelo={PELO[i % 4]} /></g>)}
        </g></svg>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 762, display: 'flex', justifyContent: 'center' }}><Pill t="Grecia · 29 de junio de 2015" c={GRIEGO} s={40} style={{ position: 'relative' }} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. El limbo del déficit: pasar por debajo del 3 % ───────────────────────────────────────────────
export const RefLimbo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t3 = beats.tres ?? Math.round(dur * 0.35), td = beats.declaro ?? Math.round(dur * 0.45), t2 = beats.dos ?? Math.round(dur * 0.65), te = beats.eran ?? Math.round(dur * 0.8);
  const Y = (v: number) => 1420 - v * 200; const baja = tween(f, t3 - 48, t3 - 26, 0, 1, Easing.out(Easing.bounce)); const yb = Y(3) - (1 - baja) * 230; const calienta = f < td - 14 ? Math.abs(Math.sin(f / 6)) * 26 : 0; const premio = tween(f, -4, 8, 0.4, 1, muelle) * (1 - tween(f, td - 14, td - 2)); const pasa = tween(f, td - 10, t2 + 6, 0, 1, easeInOutCubic); const rompe = tween(f, te, te + 16, 0, 1, Easing.out(Easing.cubic)); const roto = f >= te; const sh = shake(f, te, 8, 16, 16); const alza = roto ? tween(f, te - 2, te + 8, 0, 1, muelle) : 0; const x = 330 + pasa * 210; const incl = roto ? 0 : 58 * tween(f, td - 14, td + 4);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: td, scale: 1.0, y: 0 }, { t: te - 4, scale: 1.06, y: -20 }, { t: te + 8, scale: 1.0, y: 0 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={-260} y={1420} width={1600} height={700} fill="#C3CFE3" /><ellipse cx={540} cy={1440} rx={420} ry={46} fill="#AFBED8" />
          {/* regla de porcentajes */}
          {[0, 1, 2, 3, 4].map((v) => <g key={v}><path d={`M215 ${Y(v)} H865`} stroke="#B4C2DB" strokeWidth={5} strokeDasharray="16 14" /><T x={168} y={Y(v) + 14} s={40} c="#6B7590" w={800}>{v} %</T></g>)}
          {[232, 848].map((px) => <g key={px}><rect x={px - 15} y={560} width={30} height={870} rx={14} fill="#2B3A6E" /><rect x={px - 60} y={1418} width={120} height={26} rx={12} fill="#2B3A6E" /></g>)}
          {/* barra */}
          {!roto ? <g transform={`translate(0 ${yb - Y(3)})`}><rect x={226} y={Y(3) - 15} width={628} height={30} rx={15} fill={ROJO} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={262 + i * 100} y={Y(3) - 15} width={46} height={30} fill="#fff" />)}</g> : [-1, 1].map((s) => <g key={s} transform={`translate(${540 + s * (170 + rompe * 150)} ${Y(3) - Math.sin(rompe * Math.PI) * 120 + rompe * rompe * 480}) rotate(${s * rompe * 130})`}><rect x={-150} y={-15} width={300} height={30} rx={15} fill={ROJO} /><rect x={-90} y={-15} width={46} height={30} fill="#fff" /><rect x={30} y={-15} width={46} height={30} fill="#fff" /></g>)}
          {/* guirnalda y quien da el visto bueno */}
          <path d="M232 580 Q540 690 848 580" fill="none" stroke="#2B3A6E" strokeWidth={5} />{Array.from({ length: 9 }).map((_, i) => { const u = (i + 0.5) / 9; return <circle key={i} cx={232 + 616 * u} cy={592 + 4 * 55 * u * (1 - u)} r={14 + Math.sin(f / 5 + i) * 2} fill={COL[i % 7]} />; })}
          <g transform="translate(752 1425) scale(1.34)"><Persona c="#101A3E" pelo={PELO[1]} /><g transform="translate(-18 -138) scale(.8)"><rect width={42} height={28} rx={4} fill={AZUL} stroke="#fff" strokeWidth={2} /><g transform="translate(21 14)"><Aro r={9} e={2.6} /></g></g></g>
          <g transform={`translate(540 ${1010 + Math.sin(f / 10) * 14}) scale(${premio * 3.1})`}><Moneda r={42} /></g>
          {/* quien pasa por debajo */}
          <g transform={`translate(${x} ${1425 - calienta}) rotate(${-incl})`}><g transform={`scale(${1.5 + alza * 1.02})`}><Persona c={GRIEGO} anda={roto ? 0 : 0.6} f={f} />{!roto && <path d="M34 -140 Q70 -128 82 -100" stroke={PIEL} strokeWidth={15} fill="none" strokeLinecap="round" />}</g></g>
          <g transform={`translate(${roto ? 540 : 660} ${roto ? Y(3.4) - 40 : Y(1.8) - 96}) scale(${tween(f, td, td + 10, 0, 1, muelle)})`}><rect x={-178} y={-74} width={356} height={148} rx={24} fill={roto ? ROJO : '#fff'} stroke={roto ? '#fff' : GRIEGO} strokeWidth={8} /><T y={-24} s={34} c={roto ? '#fff' : '#6B7590'} w={700}>{roto ? 'Era' : 'Declaró'}</T><T y={52} s={80} c={roto ? '#fff' : GRIEGO} f={MONO}>{roto ? '3,4 %' : '1,8 %'}</T></g>
        </g></svg>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: f > td - 10 ? 1446 : 712, display: 'flex', justifyContent: 'center' }}><Pill t={f > td - 10 ? 'Déficit de Grecia en 1999' : 'Límite para entrar: 3 %'} c={f > td - 10 ? RC.navy : ROJO} s={f > td - 10 ? 32 : 50} style={{ position: 'relative', opacity: f > td - 10 ? 1 : tween(f, t3 - 30, t3 - 22) }} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. La fiesta del euro: el portero llega tarde ───────────────────────────────────────────────────
export const RefDentro: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t1 = beats.entero ?? Math.round(dur * 0.35), t = beats.dentro ?? Math.round(dur * 0.8); const ab = tween(f, t - 6, t + 6, 0, 1, easeInOutCubic); const baila = Math.sin(f / 4) * 14;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: -20 }, { t: t - 8, scale: 1.0, y: 0 }, { t: t + 8, scale: 1.08, y: 60 }, { t: dur, scale: 1.05, y: 60 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={1440} width={1600} height={680} fill="#0C1A48" />
          <rect x={150} y={500} width={780} height={950} rx={20} fill="#22367A" stroke="#5B72B8" strokeWidth={10} />{Array.from({ length: 11 }).map((_, r) => <path key={r} d={`M150 ${580 + r * 80} H930`} stroke="#2C4390" strokeWidth={6} />)}
          <g transform="translate(540 590)"><rect x={-300} y={-70} width={600} height={132} rx={30} fill="#0A1230" stroke={AMARILLO} strokeWidth={9} style={{ filter: `drop-shadow(0 0 ${f % 30 < 22 ? 22 : 6}px ${AMARILLO})` }} /><T y={30} s={92} c={AMARILLO}>CLUB EURO</T></g>
          {/* ventanal con la fiesta */}
          <clipPath id="ventana"><rect x={220} y={700} width={640} height={470} rx={16} /></clipPath><rect x={220} y={700} width={640} height={470} rx={16} fill="#FFD977" /><g clipPath="url(#ventana)">{Array.from({ length: 30 }).map((_, i) => <rect key={i} x={230 + rnd(i) * 620} y={690 + ((rnd(i + 40) * 480 + f * (2 + rnd(i + 9) * 3)) % 490)} width={15} height={24} fill={COL[i % 7]} transform={`rotate(${f * 5 + i * 40} ${230 + rnd(i) * 620} 900)`} opacity={0.9} />)}
            <g transform="translate(330 1180) scale(1.25)"><Persona c={COL[1]} pelo={PELO[1]} anda={0.4} f={f} /></g><g transform="translate(750 1180) scale(1.25)"><Persona c={COL[2]} pelo={PELO[2]} anda={0.4} f={f + 9} /></g>
            <g transform={`translate(540 1185) rotate(${baila * 0.6}) scale(1.7)`}><path d="M-34 -146 L-78 -200 M34 -146 L78 -200" stroke={PIEL} strokeWidth={16} strokeLinecap="round" /><Persona c={GRIEGO} pelo={PELO[0]} anda={0.5} f={f} /><g transform="translate(-26 -132) scale(.62)"><Grecia w={84} /></g><path d="M-24 -228 L0 -286 L24 -228Z" fill={ROJO} /></g>
            {[0, 1].map((s) => <g key={s} transform={`translate(${s ? 860 : 220} 690) scale(${(s ? -1 : 1) * (1 - ab * 0.86)} 1)`}><rect width={326} height={500} fill="#7A1530" />{[40, 110, 180, 250].map((x) => <rect key={x} x={x} width={26} height={500} fill="#5E0F24" />)}</g>)}</g><rect x={220} y={700} width={640} height={470} rx={16} fill="none" stroke="#0A1230" strokeWidth={16} />
          {/* portero con lista y lupa */}
          <g transform={`translate(390 1570) scale(1.75)`}><Persona c="#101A3E" pelo="#1C1F26" /><rect x={-27} y={-211} width={24} height={13} rx={4} fill="#050B22" /><rect x={3} y={-211} width={24} height={13} rx={4} fill="#050B22" /><path d="M-30 -207 H30" stroke="#050B22" strokeWidth={5} /><g transform="translate(-18 -138) scale(.8)"><rect width={42} height={28} rx={4} fill={AZUL} /><g transform="translate(21 14)"><Aro r={9} e={2.6} /></g></g></g>
          <g transform={`translate(690 1370) scale(.92)`}><rect x={-120} y={-150} width={240} height={330} rx={12} fill="#FFFDF4" /><T y={-94} s={40} c={RC.tinta}>LISTA</T>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-92} y={-62 + i * 54} width={136} height={14} rx={7} fill="#C9C3B0" /><path d={`M66 ${-56 + i * 54} l12 14 l24 -30`} stroke={RC.verde} strokeWidth={9} fill="none" /></g>)}</g>
          <g transform={`translate(${620 + Math.sin(f / 14) * 60 * (1 - ab)} ${1375 + Math.cos(f / 11) * 30 * (1 - ab)})`}><circle r={66} fill="rgba(190,220,255,.4)" stroke="#E6EBF5" strokeWidth={15} /><path d="M-46 48 L-120 118" stroke="#E6EBF5" strokeWidth={26} strokeLinecap="round" /></g>
        </svg>
        <Pill t="Entra: 2001" c={RC.verde} s={44} style={{ left: 190, top: 1072, opacity: ab, transform: `scale(${golpe(f, t)})` }} />
        <Pill t="Revisión: 2004" c={ROJO} s={44} style={{ left: 545, top: 1072, transform: `scale(${golpe(f, t1)})` }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. De cada cien euros ───────────────────────────────────────────────────────────────────────────
export const RefRescates: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tc = beats.cien ?? Math.round(dur * 0.25), t5 = beats.cinco ?? Math.round(dur * 0.45), tr = beats.resto ?? Math.round(dur * 0.7), tb = beats.bancos ?? Math.round(dur * 0.8); const sh = shake(f, tb, 7, 14, 14);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 60 }, { t: tc, scale: 1.04, y: 40 }, { t: t5, scale: 1.0, y: 0 }, { t: tb + 6, scale: 1.05, y: -30 }, { t: dur, scale: 1.02, y: -20 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 14px 9px rgba(60,40,10,.32))' }}>
          {/* dos salvavidas */}
          {[0, 1].map((i) => { const e = tween(f, i * 9 - 4, i * 9 + 8, 0, 1, muelle); const s = 1 - tween(f, tc - 10, tc + 6, 0, 1, easeInOutCubic); return <g key={i} transform={`translate(${340 + i * 400} ${800 - (1 - e) * 500}) scale(${s})`}><circle r={128} fill="none" stroke="#fff" strokeWidth={72} />{[0, 90, 180, 270].map((a) => <path key={a} d="M-26 -160 L-20 -94 H20 L26 -160Z" fill={ROJO} transform={`rotate(${a + 45})`} />)}<T y={34} s={96} c={RC.navy}>{i + 1}.º</T></g>; })}
          {/* hucha griega y caja fuerte */}
          <g transform="translate(300 1285)"><path d="M-110 -120 H110 L128 -70 V110 Q128 140 98 140 H-98 Q-128 140 -128 110 V-70Z" fill="rgba(220,238,255,.75)" stroke="#fff" strokeWidth={10} /><rect x={-118} y={-150} width={236} height={36} rx={12} fill={GRIEGO} /><g transform="translate(-48 -30)"><Grecia w={96} /></g></g>
          <g transform={`translate(${710 + sh.x} ${1245 + sh.y})`}><rect x={-220} y={-180} width={440} height={370} rx={26} fill="#5E6D8E" stroke="#33405F" strokeWidth={14} /><rect x={-180} y={-142} width={360} height={294} rx={14} fill="#7C8BAE" /><circle r={76} fill="#33405F" /><g transform={`rotate(${f * 3})`}>{[0, 60, 120].map((a) => <rect key={a} x={-70} y={-8} width={140} height={16} rx={8} fill="#D9E1F0" transform={`rotate(${a})`} />)}</g><circle r={20} fill="#D9E1F0" /></g>
          {/* cien monedas */}
          {Array.from({ length: 100 }).map((_, i) => { const x0 = 216 + (i % 10) * 72, y0 = 520 + Math.floor(i / 10) * 54; const ap = tween(f, tc - 8 + Math.floor(i / 10) * 1.5, tc + Math.floor(i / 10) * 1.5, 0, 1, muelle); const g = i >= 90 && i < 95; const s = i - 90; const k = g ? tween(f, t5 - 8 + s * 3, t5 + 8 + s * 3, 0, 1, easeInOutCubic) : tween(f, tr - 6 + rnd(i) * 10, tb + rnd(i + 7) * 14, 0, 1, Easing.in(Easing.quad)); const x1 = g ? 240 + (s % 3) * 58 : 710 + (rnd(i) - 0.5) * 120, y1 = g ? 1391 - Math.floor(s / 3) * 44 : 1245; const o = g ? 1 : k > 0.96 ? 0 : 1; return ap > 0 && o > 0 ? <g key={i} transform={`translate(${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * (g ? 60 : 90)}) scale(${ap})`}><Moneda r={27} /></g> : null; })}
        </svg>
        <Pill t="Presupuesto griego" c={GRIEGO} s={32} style={{ left: 142, top: 1436 }} />
        <Pill t="Acreedores y bancos" c={ROJO} s={44} style={{ left: 500, top: 1375, transform: `scale(${golpe(f, tb)})` }} />
        <div style={{ position: 'absolute', left: 176, top: 1044, opacity: tween(f, t5 + 4, t5 + 10), fontFamily: UI, fontWeight: 900, fontSize: 74, color: GRIEGO, background: '#fff', borderRadius: 20, padding: '0 20px' }}>{'< 5 €'}</div>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 700, display: 'flex', justifyContent: 'center' }}><Pill t="Más de 95 €" c={RC.navy} s={84} style={{ position: 'relative', transform: `scale(${golpe(f, tb + 4)})` }} /></div>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 836, display: 'flex', justifyContent: 'center' }}><Pill t="Estudio de ESMT Berlín · 2010-2015" c="#fff" tc={RC.navy} s={32} style={{ position: 'relative', opacity: tween(f, tb + 6, tb + 14) }} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. El paro (sin chistes) ────────────────────────────────────────────────────────────────────────
export const RefParo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.pct ?? Math.round(dur * 0.45); const n = 27.5 * tween(f, t - 22, t + 14, 0, 1, Easing.out(Easing.cubic));
  const orden = React.useMemo(() => Array.from({ length: 100 }).map((_, i) => i).sort((a, b) => rnd(a * 3 + 1) - rnd(b * 3 + 1)), []);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={150} y={490} width={780} height={250} rx={30} fill="#fff" /><T x={540} y={560} s={40} c="#6B7590" w={700}>Paro en Grecia · julio de 2013</T><T x={540} y={706} s={150} c={ROJO} f={MONO}>{n.toFixed(1).replace('.', ',')} %</T>
          {Array.from({ length: 100 }).map((_, i) => { const k = orden.indexOf(i) < Math.floor(n + 0.01); return <g key={i} transform={`translate(${185 + (i % 10) * 79} ${822 + Math.floor(i / 10) * 70}) scale(1.02)`} opacity={k ? 1 : 0.42}><circle cy={-20} r={13} fill={k ? ROJO : '#5B72B8'} /><path d="M-19 30 V8 Q-19 -6 0 -6 T19 8 V30Z" fill={k ? ROJO : '#5B72B8'} /></g>; })}
        </svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. El referéndum ────────────────────────────────────────────────────────────────────────────────
export const RefUrnaGriega: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const ta = beats.aceptais ?? Math.round(dur * 0.3), t = beats.no ?? Math.round(dur * 0.6), tp = beats.pct ?? Math.round(dur * 0.8); const sh = shake(f, t, 9, 18, 16); const cae = tween(f, -6, 14, 0, 1, muelle); const preg = golpe(f, ta - 2); const b = tween(f, tp - 4, tp + 16, 0, 1, Easing.out(Easing.cubic)); const mete = tween(f, tp - 14, tp + 2, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: t - 4, scale: 1.16, y: 100 }, { t: t + 5, scale: 1.02, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          {/* papeleta */}
          <g transform={`translate(540 ${520 - (1 - cae) * 700 + mete * 330}) scale(${1 - mete * 0.3})`} opacity={1 - tween(f, tp - 4, tp + 3)}><rect x={-370} width={740} height={620} rx={14} fill="#FFFDF4" /><g transform="translate(-330 36)"><Grecia w={110} /></g><T x={-196} y={90} s={44} c={RC.tinta} a="start">Referéndum</T><T x={330} y={90} s={32} c="#6B7590" w={700} a="end">5-07-2015</T>{f >= ta - 2 ? <g transform={`translate(0 264) scale(${preg}) translate(0 -264)`}><T y={222} s={86} c={RC.tinta} f={SERIF} w={400}>¿Aceptáis</T><T y={306} s={86} c={RC.tinta} f={SERIF} w={400}>las condiciones?</T></g> : <T y={300} s={190} c="#C9C3B0">?</T>}
            {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 170} 430)`}><rect x={-60} y={-60} width={120} height={120} rx={16} fill="#fff" stroke={RC.tinta} strokeWidth={8} /><T y={128} s={56} c={RC.tinta}>{s < 0 ? 'SÍ' : 'NO'}</T>{s > 0 && f >= t && <path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke={ROJO} strokeWidth={20} strokeLinecap="round" />}</g>)}</g>
          {f >= t && <g transform={`translate(540 ${700 - mete * 60}) rotate(-6) scale(${golpe(f, t)})`}><rect x={-290} y={-160} width={580} height={300} rx={36} fill="#fff" stroke={ROJO} strokeWidth={26} /><T y={84} s={270} c={ROJO}>NO</T></g>}
          {/* urna */}
          <g transform="translate(540 1200)"><rect x={-330} y={-20} width={660} height={280} rx={20} fill="rgba(200,220,255,.28)" stroke="#B9C7F2" strokeWidth={12} /><rect x={-360} y={-54} width={720} height={52} rx={16} fill="#5B72B8" /><rect x={-190} y={-40} width={380} height={16} rx={8} fill="#050B22" />{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-300 + rnd(i) * 500} y={150 + rnd(i + 4) * 60} width={110} height={34} rx={4} fill="#fff" transform={`rotate(${(rnd(i + 8) - 0.5) * 34} ${-250 + rnd(i) * 500} 180)`} />)}</g>
          {/* barras */}
          <g opacity={tween(f, tp - 8, tp)} transform="translate(160 920)"><rect width={760} height={104} rx={20} fill="#0A1230" /><rect width={760 * 0.6131 * b} height={104} rx={20} fill={ROJO} /><T x={26} y={74} s={64} a="start">NO 61,3 %</T><T x={736} y={74} s={52} c="#B9C7F2" a="end">SÍ 38,7 %</T></g>
        </g></svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. Ocho días de calendario ──────────────────────────────────────────────────────────────────────
export const RefOchoDias: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const ta = beats.acepto ?? Math.round(dur * 0.6), t = beats.otro ?? Math.round(dur * 0.8); const d = interpolate(f, [4, ta - 8], [5, 13], clamp); const n = Math.floor(d), fr = d - n; const doc = tween(f, ta - 6, ta + 10, 0, 1, muelle); const sh = shake(f, t, 9, 16, 14);
  const hoja = (k: number) => <g><rect x={-250} y={-150} width={500} height={430} rx={14} fill="#FFFDF4" stroke="#DDD3BC" strokeWidth={4} /><rect x={-250} y={-150} width={500} height={106} rx={14} fill={ROJO} /><T y={-74} s={60}>JULIO 2015</T><T y={222} s={290} c={RC.tinta}>{k}</T></g>;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: ta - 6, scale: 1.0, y: 0 }, { t: ta + 8, scale: 1.0, y: 0 }, { t: dur, scale: 1.04, y: -10 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(10px 18px 12px rgba(60,40,10,.35))' }}>
          <g transform={`translate(540 ${670 + 270 * (1 - doc)}) scale(${1.42 - 0.42 * doc})`}>{hoja(Math.min(13, n + 1))}{n < 13 && <g transform={`translate(${fr * 60} ${fr * fr * 900}) rotate(${fr * 20})`} opacity={1 - Math.max(0, fr - 0.7) * 3}>{hoja(n)}</g>}{[-150, 150].map((x) => <g key={x}><circle cx={x} cy={-150} r={18} fill="#5E3514" /><path d={`M${x} -150 V-196`} stroke="#8792A8" strokeWidth={15} strokeLinecap="round" /></g>)}</g>
        </svg>
        <div style={{ position: 'absolute', left: 170, top: 1000 + (1 - doc) * 1000, width: 740, height: 460, background: '#FFFDF4', borderRadius: 12, boxShadow: '0 26px 40px rgba(60,40,10,.42)', padding: '30px 44px', fontFamily: SERIF, color: RC.tinta }}>
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 28, color: AZUL }}>CUMBRE DEL EURO · 13-07-2015</div><div style={{ fontSize: 78, lineHeight: 1.05 }}>Tercer programa</div>
          {[100, 92, 97, 70].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 13, borderRadius: 6, background: '#DDD8C8', marginTop: 20 }} />)}
          <div style={{ position: 'absolute', left: 40, right: 40, bottom: 44, display: 'flex', justifyContent: 'center', transform: `translate(${sh.x}px,${sh.y}px)` }}><div style={{ border: `12px solid ${ROJO}`, color: ROJO, background: 'rgba(255,255,255,.96)', borderRadius: 20, fontFamily: UI, fontWeight: 900, fontSize: 82, padding: '0 24px', transform: `rotate(-5deg) scale(${golpe(f, t)})`, whiteSpace: 'nowrap' }}>OTRO RESCATE</div></div>
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. De 2015 a 2060: quien nació entonces tendrá 45 años ──────────────────────────────────────────
export const RefSesentaAnos: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const ta = beats.anio ?? Math.round(dur * 0.2), t = beats.pagando ?? Math.round(dur * 0.65); const k = tween(f, 0, ta + 10, 0, 1, easeInOutCubic); const a = Math.round(2015 + 45 * k), ed = a - 2015; const gris = Math.max(0, (ed - 30) / 25); const mix = (x: number[], y: number[]) => `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * gris)).join(',')})`; const esc = 1 + Math.min(1, ed / 20) * 1.28;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 0 }, { t: ta, scale: 1.03, y: 0 }, { t: t, scale: 1.0, y: 0 }, { t: dur, scale: 1.05, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={1400} width={1600} height={720} fill="#0C1A48" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={((i * 160 - f * 7) % 1920 + 1920) % 1920 - 400} y={1440} width={90} height={14} rx={7} fill="#3350A8" />)}
          <g transform="translate(540 630)"><rect x={-330} y={-130} width={660} height={240} rx={34} fill="#0A1230" stroke="#5B72B8" strokeWidth={10} />{String(a).split('').map((c, i) => <g key={i} transform={`translate(${-228 + i * 152} 0)`}><rect x={-66} y={-100} width={132} height={180} rx={18} fill="#22367A" /><T y={56} s={170} c={AMARILLO} f={MONO} w={800}>{c}</T></g>)}</g>
          <g fill="#1D3480">{[0].map((k) => <g key={k} transform="translate(80 0)"><polygon points="60,1010 460,890 860,1010" /><rect x={70} y={1018} width={780} height={40} />{[0, 1, 2, 3, 4, 5, 6].map((c) => <rect key={c} x={90 + c * 114} y={1064} width={56} height={300} />)}<rect x={40} y={1366} width={840} height={36} /></g>)}</g>
          {/* quien nació en 2015 */}
          <g transform={`translate(585 1405) scale(${esc})`}><Persona c={GRIEGO} pelo={mix([74, 47, 29], [205, 210, 220])} anda={f < t ? 1 : 0} f={f} /></g>
          <g transform={`translate(${585 + 60 * esc} ${1405 - 90 * esc}) scale(${0.45 + 0.75 * k})`}><path d="M-70 -70 Q-150 60 -96 110 H96 Q150 60 70 -70Z" fill="#B8863B" stroke="#7A5520" strokeWidth={8} /><path d="M-76 -76 H76 L60 -112 H-60Z" fill="#8E6425" /><T y={74} s={130} c="#FFE9A8">€</T></g>
          <g transform={`translate(300 ${1100}) scale(${tween(f, 0, 8, 0.6, 1, muelle)})`}><rect x={-124} y={-70} width={248} height={140} rx={26} fill="#fff" /><T y={14} s={76} c={RC.navy}>{ed}</T><T y={52} s={32} c="#6B7590" w={700}>{ed === 1 ? 'año' : 'años'}</T></g>
        </svg>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 768, display: 'flex', justifyContent: 'center' }}><Pill t="Quien nació el año del referéndum" c="#fff" tc={RC.navy} s={36} style={{ position: 'relative' }} /></div>
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 1434, display: 'flex', justifyContent: 'center' }}><Pill t="según el calendario de los préstamos" c={ROJO} s={36} style={{ position: 'relative', opacity: tween(f, ta, ta + 8) }} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};
