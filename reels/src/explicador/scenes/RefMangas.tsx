// Escenas «referencia» para el Reel del ensayo de Araceli Mangas (encargo r12, 31-12-2026): el bloque de la Unión al borde, el libro, el
// escudo roto y el escudo que se rellena, el mismo pacto con dos lecturas, el pájaro que pierde plumas y el faro. La autora no se dibuja.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Aro, Estrella } from './RefFinal';
import { Persona, PERSONAS, FIGURAS, Bandera } from '../../biblioteca';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', AZUL = '#1F45B8', PAPEL = '#FFFDF4', GRIS = '#B4C2DB', NARANJA = '#FF8A2A';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const muelle = Easing.out(Easing.back(1.7));
type PP = React.ComponentProps<typeof Persona>;
const Fig: React.FC<PP & { x: number; y: number; s: number }> = ({ x, y, s, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Persona {...p} /></g>;
const T: React.FC<{ x?: number; y: number; s: number; c?: string; w?: number; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({ x = 0, y, s, c = '#fff', w = 900, f = UI, a = 'middle', children }) => <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={w} fontSize={s} fill={c}>{children}</text>;
const Centro: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center' }}>{children}</div>;
const Placa: React.FC<{ t: string; y: number; c?: string; tc?: string; s?: number; e?: number }> = ({ t, y, c, tc, s = 42, e = 1 }) => <Centro y={y}><Pill t={t} c={c} tc={tc} s={s} style={{ position: 'relative', transform: `scale(${e})` }} /></Centro>;
const Recreacion: React.FC = () => <Centro y={1604}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff', background: 'rgba(16,18,24,.72)', borderRadius: 8, padding: '7px 18px' }}>Recreación ilustrada</div></Centro>;
const Fuente: React.FC<{ t: string; y?: number }> = ({ t, y = 1450 }) => <Centro y={y}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#4A5670', whiteSpace: 'nowrap', background: 'rgba(255,253,244,.94)', borderRadius: 10, padding: '4px 18px' }}>{t}</div></Centro>;
const Sello: React.FC<{ t: string; c: string; x: number; y: number; s?: number; k: number; giro?: number }> = ({ t, c, x, y, s = 60, k, giro = -5 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${Math.min(k, 1.5)})`, border: `${s * 0.13}px solid ${c}`, borderRadius: 16, color: c, background: 'rgba(255,253,244,.96)', fontFamily: UI, fontWeight: 900, fontSize: s, padding: '4px 26px', whiteSpace: 'nowrap' }}>{t}</div>;
const pulso = (f: number, t: number, a = 0.12) => 1 + (f >= t ? a * Math.exp(-(f - t) / 9) : 0);


const aparece = (f: number, t: number, d = 12) => tween(f, t, t + d, 0, 1, muelle);
const e1 = (f: number, t: number) => (golpe(f, t) ? Math.min(golpe(f, t), 1.3) : 0);
const SOMBRA = 'drop-shadow(0 16px 18px rgba(20,30,60,.32))';
const UE = '#1F45B8', ORO = '#FFD617';

/** Bloque de la Unión: un cubo azul con las doce estrellas. Origen en el centro de la base. */
const Bloque: React.FC<{ s?: number; faltan?: number; cara?: 'susto' | 'neutra' }> = ({ s = 1, faltan = 0, cara = 'neutra' }) => <g transform={`scale(${s})`}>
  <path d="M-170 -330 L-110 -384 H230 L170 -330 Z" fill="#5C86F0" /><path d="M170 -330 L230 -384 V-54 L170 0 Z" fill="#12297A" /><rect x={-170} y={-330} width={340} height={330} fill={UE} />
  {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; return i < faltan ? null : <Estrella key={i} x={Math.cos(a) * 118} y={-165 + Math.sin(a) * 118} r={22} c={ORO} />; })}
  {[-34, 34].map((x) => <g key={x}><ellipse cx={x} cy={-182} rx={cara === 'susto' ? 19 : 14} ry={cara === 'susto' ? 25 : 18} fill="#fff" /><circle cx={x + 5} cy={-180} r={9} fill="#0B1740" /></g>)}
  {cara === 'susto' ? <ellipse cy={-126} rx={15} ry={19} fill="#0B1740" /> : <path d="M-24 -130 Q0 -118 24 -130" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />}
</g>;
const Ola: React.FC<{ y: number; f: number; c: string; v?: number }> = ({ y, f, c, v = 1 }) => <path d={`M140 ${y} ${Array.from({ length: 21 }).map((_, i) => `L${140 + i * 40} ${y + Math.sin(i * 0.9 + (f / 9) * v) * 12}`).join(' ')} V1384 Q940 1410 914 1410 H166 Q140 1410 140 1384 Z`} fill={c} />;

// ── 1. La Unión, al borde del acantilado ────────────────────────────────────────────────────────────
export const RefBorde: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.desap ?? Math.round(dur * 0.6), an = 5 + Math.sin(f / 6) * 4 + tween(f, t, t + 10, 0, 11, muelle), sh = shake(f, t, 10, 14, 12);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.14, y: 30 }, { t: t - 4, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.09, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <Ola y={1270} f={f} c="#2F7FC4" />
          <path d="M140 1000 H640 L612 1050 L632 1120 L590 1190 L604 1290 L560 1410 H166 Q140 1410 140 1384 Z" fill="#8A5F43" /><path d="M140 1000 H640 L612 1050 Q560 1030 500 1056 Q420 1030 340 1058 Q240 1034 140 1056 Z" fill="#4FA35B" />
          {[[220, 1130, 60], [330, 1200, 80], [470, 1140, 56], [250, 1300, 74], [420, 1320, 60]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y} h${w} l-14 20 h${-w + 26} Z`} fill="rgba(0,0,0,.16)" />)}
          <g transform="translate(236 1000)"><rect x={-8} y={-130} width={16} height={134} fill="#6B4A33" /><rect x={-92} y={-206} width={184} height={92} rx={12} fill="#F5C518" stroke="#1C2230" strokeWidth={7} /><path d="M-52 -140 H-6 V-184 M-6 -140 L46 -190" stroke="#1C2230" strokeWidth={9} fill="none" /><circle cx={34} cy={-150} r={9} fill="#1C2230" /></g>
          <g transform={`translate(640 1000) rotate(${an}) translate(-30 0)`}><Bloque s={0.9} cara="susto" faltan={f >= t + 3 ? 3 : 0} /></g>
          {[0, 1, 2].map((i) => { const d = Math.max(0, f - t - 3 - i * 3); return d > 0 && d < 40 ? <g key={i} transform={`translate(${690 + i * 50 + d * 2.4} ${780 + d * d * 0.5 - d * 3}) rotate(${d * 11})`} opacity={780 + d * d * 0.5 > 1290 ? 0 : 1}><Estrella x={0} y={0} r={26} c={ORO} /></g> : null; })}
          {[0, 1, 2, 3, 4].map((i) => { const d = (f + i * 13) % 44; return <rect key={i} x={612 + i * 11 + d * 1.2} y={1020 + d * d * 0.16} width={18} height={14} fill="#6B4A33" transform={`rotate(${d * 8} ${620 + i * 11 + d} ${1020 + d * d * 0.16})`} opacity={d > 38 ? 0 : 1} />; })}
          <Ola y={1330} f={f + 30} c="#1F5F9E" v={-1} />
        </g></svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. Quién avisa: el libro ────────────────────────────────────────────────────────────────────────
export const RefAvisoLibro: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), td = beats.def ?? Math.round(dur * 0.35), tq = beats.quien ?? Math.round(dur * 0.55), t = beats.perm ?? Math.round(dur * 0.85), ab = tween(f, 0, 14, 0.2, 1, muelle), sub = tween(f, t, t + 9, 0, 1), ch = Math.round(tween(f, 6, 36, 0, 8));
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 20 }, { t: td, scale: 1, y: 0 }, { t: tq, scale: 1.04, y: 0 }, { t: t + 4, scale: 1.09, y: 0 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 22px 26px rgba(0,0,0,.5))' }}>
          <g transform={`translate(540 0) scale(${ab} 1) translate(-540 0)`}>
            <rect x={148} y={578} width={784} height={604} rx={20} fill="#7A1F33" /><path d="M540 602 Q360 560 172 596 V1156 Q360 1122 540 1164 Z" fill={PAPEL} /><path d="M540 602 Q720 560 908 596 V1156 Q720 1122 540 1164 Z" fill="#F4EEDC" /><path d="M540 602 V1164" stroke="#C9BFA4" strokeWidth={6} />
            <T x={352} y={680} s={27} c="#7A1F33" w={800}>Estudio introductorio</T>
            {['Europa', 'en riesgo', 'existencial'].map((l, i) => <T key={l} x={352} y={768 + i * 74} s={64} f={SERIF} w={400} c={RC.navy}>{l}</T>)}
            <rect x={352 - 158} y={934} width={316 * sub} height={72} fill={AMARILLO} /><T x={352} y={990} s={66} f={SERIF} w={400} c={RC.navy}>permanente</T>
            <T x={352} y={1084} s={26} c="#6B7489" w={700}>Tecnos, 2026</T>
            {f < tq + 6 ? <g><g transform="translate(728 770)"><circle r={96} fill={UE} /><Aro r={66} e={13} giro={f / 90} /></g>
            {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={590} y={910 + i * 28} width={i < ch ? [276, 250, 270, 210, 262, 276, 240, 160][i] : 0} height={11} rx={5} fill="#C9BFA4" />)}</g>
              : <g><T x={728} y={652} s={27} c="#7A1F33" w={800}>30.ª edición</T><g transform={`translate(716 ${990 + Math.sin(f / 7) * 4}) rotate(${Math.sin(f / 5) * (f >= t - 30 ? 7 : 3)})`}><Bloque s={0.6} cara={f >= t - 30 ? 'susto' : 'neutra'} /></g><path d="M590 996 H866" stroke="#C9BFA4" strokeWidth={8} strokeLinecap="round" />
                {f >= t - 30 && [0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -200 V-236" stroke={ROJO} strokeWidth={11} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 4))} transform={`translate(728 900) rotate(${-64 + i * 32}) translate(0 6)`} />)}
                <T x={728} y={1064} s={31} c={RC.navy}>Tratado de la</T><T x={728} y={1102} s={31} c={RC.navy}>Unión Europea</T></g>}
            {f >= tq - 6 && f < tq + 12 && (() => { const k = Math.cos(((f - tq + 6) / 18) * Math.PI); return <path d={`M540 602 Q${540 + 180 * k} ${540} ${540 + 368 * k} 580 V1140 Q${540 + 180 * k} 1104 540 1164 Z`} fill="#FFFDF4" stroke="#C9BFA4" strokeWidth={4} />; })()}
          </g>
          <g opacity={tween(f, tq - 8, tq - 2, 1, 0)} transform={`translate(${tween(f, 0, dur, 850, 800)} ${1130 + Math.sin(f / 5) * 10}) rotate(-38)`}><rect x={-12} y={-190} width={24} height={170} rx={8} fill="#22305F" /><path d="M-12 -20 H12 L0 18 Z" fill="#D9A441" /><rect x={-12} y={-54} width={24} height={9} fill={ORO} /></g>
        </svg>
        <div style={{ position: 'absolute', left: 0, top: 1236, width: 1080, opacity: f >= tq ? 0 : 1 }}><Sello t="DEFIENDE LA UNIÓN" c="#1F45B8" x={540} y={0} s={56} k={golpe(f, td)} giro={-3} /></div>
        {f >= tq && <Centro y={1212}><div style={{ transform: `scale(${aparece(f, tq)})`, background: PAPEL, borderRadius: 20, borderLeft: `14px solid ${ROJO}`, padding: '16px 34px', fontFamily: UI, color: RC.navy, textAlign: 'center' }}><div style={{ fontWeight: 900, fontSize: 52 }}>Araceli Mangas</div><div style={{ fontWeight: 700, fontSize: 31, color: '#4A5670' }}>Catedrática de Derecho Internacional</div></div></Centro>}
        <Fuente t="«Europa en riesgo existencial permanente», 2026" y={1432} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3 y 6. El mismo escudo: con un agujero (Mangas) y rellenándose (Bruselas) ───────────────────────
const ESC = 'M540 560 L830 652 V900 Q830 1150 540 1270 Q250 1150 250 900 V652 Z';
const HUECO = 'M430 760 L520 716 L600 748 L672 730 L700 838 L664 930 L690 1010 L590 1070 L520 1040 L440 1064 L396 960 L428 880 Z';
const Gente: React.FC<{ f: number; y: number; salto?: number }> = ({ f, y, salto = 0 }) => <g>{['#D6304A', '#0F9D6B', '#F0A81E', '#7A4FC0', '#2F8FBF', '#E8623A', '#F4F8FF'].map((c, i) => <g key={i} transform={`translate(${246 + i * 98} ${y - (salto ? Math.abs(Math.sin(f / 5 + i)) * 12 * salto : 0)}) scale(1.12)`}><circle cy={-128} r={27} fill="#EBBE9A" /><path d="M-28 -132 Q0 -176 28 -132 Z" fill={['#4A2F1D', '#C9A46E', '#2A2F3A', '#8B5A2B'][i % 4]} /><path d="M-29 -2 V-74 Q-29 -98 0 -98 Q29 -98 29 -74 V-2 Z" fill={c} /></g>)}</g>;
export const RefEscudoRoto: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.no ?? Math.round(dur * 0.5), roto = f >= t, sh = shake(f, t, 12, 14, 14), d = Math.max(0, f - t);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 0 }, { t: t - 3, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.09, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(0,0,0,.5))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform="translate(540 1010) scale(.93) translate(-540 -980)"><path d={ESC} fill={UE} stroke="#DCE8FF" strokeWidth={20} strokeLinejoin="round" /><g transform="translate(540 890)"><Aro r={222} e={30} /></g>
          {roto && <g><path d={HUECO} fill="#081230" stroke="#DCE8FF" strokeWidth={7} strokeLinejoin="round" />{[[430, 760, 372, 700], [700, 838, 764, 800], [690, 1010, 742, 1062], [396, 960, 330, 990], [520, 1040, 512, 1130]].map((l, i) => <path key={i} d={`M${l[0]} ${l[1]} L${(l[0] + l[2]) / 2 + 12} ${(l[1] + l[3]) / 2} L${l[2]} ${l[3]}`} stroke="#081230" strokeWidth={8} fill="none" />)}
            {Array.from({ length: 10 }).map((_, i) => { const y = 880 + (-6 + rnd(i) * 5) * d + 0.42 * d * d; return y < 1300 ? <path key={i} d="M-24 -16 L22 -24 L28 18 L-14 24 Z" fill={i % 3 ? UE : ORO} stroke="#DCE8FF" strokeWidth={3} transform={`translate(${548 + (rnd(i + 5) - 0.5) * 16 * d} ${y}) rotate(${d * 9 * (i % 2 ? 1 : -1)})`} /> : null; })}</g>}
          </g><Gente f={f} y={1408} salto={roto ? 1 : 0} />
        </g></svg>
        <Placa t="1 · «No puede defender»" y={516} c={ROJO} s={41} e={e1(f, t)} />
        <Fuente t="A. Mangas, apartado 6 · «Europa indefensa»" y={1428} />
      </CameraRig>
    </AbsoluteFill>
  );
};
export const RefEscudoPlan: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tp = beats.plan ?? Math.round(dur * 0.4), t = beats.ocho ?? Math.round(dur * 0.65), sh = shake(f, t, 7, 10, 10);
  const pz: [number, number, number, number][] = [[392, 706, 104, 122], [496, 706, 104, 122], [600, 706, 104, 122], [392, 828, 104, 122], [496, 828, 104, 122], [600, 828, 104, 122], [392, 950, 104, 124], [496, 950, 104, 124], [600, 950, 104, 124]];
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.07, y: 0 }, { t: tp, scale: 1, y: 0 }, { t: t + 5, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(0,0,0,.5))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform="translate(540 1010) scale(.93) translate(-540 -980)"><path d={ESC} fill={UE} stroke="#DCE8FF" strokeWidth={20} strokeLinejoin="round" /><g transform="translate(540 890)"><Aro r={222} e={30} /></g>
          <path d={HUECO} fill="#081230" stroke="#DCE8FF" strokeWidth={7} strokeLinejoin="round" />
          {pz.map(([x, y, w, h], i) => { const k = tween(f, tp - 8 + i * 4, tp + 4 + i * 4, 0, 1, easeInOutCubic), s = i % 2 ? 1 : -1; return k <= 0 ? null : <g key={i} transform={`translate(${(1 - k) * 420 * s} ${(1 - k) * -260}) rotate(${(1 - k) * 60 * s} ${x + w / 2} ${y + h / 2})`}><rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} rx={8} fill={i % 2 ? '#8FA3BF' : '#A9BAD1'} stroke="#5C6E88" strokeWidth={4} />{[[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]].map(([a, b], j) => <circle key={j} cx={x + a} cy={y + b} r={5} fill="#5C6E88" />)}</g>; })}
          <g transform={`translate(540 890) scale(${e1(f, t)})`}><rect x={-300} y={-104} width={600} height={208} rx={26} fill={PAPEL} stroke={ORO} strokeWidth={10} /><T y={4} s={104} c={UE}>800.000</T><T y={74} s={44} c={RC.navy}>millones de euros</T></g>
          </g><Gente f={f} y={1408} />
        </g></svg>
        <Placa t="1 · Hay un plan de defensa" y={516} c={UE} s={41} e={aparece(f, tp)} />
        <Fuente t="Comisión Europea, plan ReArm Europe · 2025" y={1428} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4 y 7. El mismo pacto, con las dos lecturas ─────────────────────────────────────────────────────
const Contrato: React.FC<{ f: number; y: number }> = ({ f, y }) => <g transform={`translate(540 ${y})`}><rect x={-230} y={0} width={460} height={330} rx={14} fill={PAPEL} stroke="#C9BFA4" strokeWidth={4} /><T y={62} s={36} c={RC.navy}>Pacto de aranceles</T><T y={148} s={96} f={MONO} c={UE}>15 %</T><T y={190} s={23} c="#6B7489" w={700}>a la mayoría de exportaciones de la UE</T>{[0, 1].map((i) => <g key={i} transform={`translate(${i ? 112 : -112} 278)`}><path d="M-76 18 H76" stroke="#B9AE93" strokeWidth={4} /><path d="M-58 8 q16 -38 30 -6 t30 -6 t30 -4" stroke={i ? UE : '#1C2230'} strokeWidth={6} fill="none" strokeDasharray={200} strokeDashoffset={tween(f, 4 + i * 8, 22 + i * 8, 200, 0)} /></g>)}</g>;
const Duo: React.FC<{ f: number; habla?: 'v' | 't' | null }> = ({ f, habla }) => <g>{[{ x: 330, fi: PERSONAS.trump, p: 'us', c: '#8FA9D6', n: 'Donald Trump', k: 't' }, { x: 750, fi: PERSONAS.von_der_leyen, p: 'ue', c: '#5C86F0', n: 'U. von der Leyen', k: 'v' }].map((m) => <g key={m.k}><clipPath id={`m${m.k}`}><rect x={m.x - 190} y={560} width={380} height={400} rx={30} /></clipPath><rect x={m.x - 190} y={560} width={380} height={400} rx={30} fill={m.c} /><g clipPath={`url(#m${m.k})`}><g opacity={0.35} transform={`translate(${m.x - 190} 570)`}><Bandera pais={m.p as 'us'} w={380} f={f} /></g><Fig x={m.x} y={745} s={0.85} fi={m.fi} pose="busto" gesto={habla === m.k ? 'habla' : 'serio'} f={f} /></g><rect x={m.x - 190} y={560} width={380} height={400} rx={30} fill="none" stroke={habla === m.k ? AMARILLO : '#fff'} strokeWidth={8} /><rect x={m.x - 172} y={926} width={344} height={58} rx={14} fill="#fff" stroke="#C6D0E2" strokeWidth={2} /><T x={m.x} y={967} s={36} c={RC.navy}>{m.n}</T></g>)}</g>;
export const RefPactoTrump: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.hum ?? Math.round(dur * 0.8), sh = shake(f, t, 10, 14, 12);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 0 }, { t: t - 4, scale: 1, y: 0 }, { t: t + 5, scale: 1.06, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}><g transform={`translate(${sh.x} ${sh.y + 26})`}><Duo f={f} /><g transform={`translate(0 ${tween(f, 0, 12, 60, 0, muelle)})`}><Contrato f={f} y={1016} /></g></g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1322, width: 1080 }}><Sello t="«Humillante»" c={ROJO} x={540} y={0} s={84} k={golpe(f, t)} giro={-5} /></div>
        <Placa t="2 · El pacto con Trump" y={516} c={ROJO} s={41} e={aparece(f, 2)} />
        <Fuente t="A. Mangas, apartado 8 · Acuerdo de julio de 2025" y={1428} /><Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};
export const RefEstable: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.est ?? Math.round(dur * 0.45), sh = shake(f, t, 10, 14, 12);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 0 }, { t: t - 4, scale: 1, y: 0 }, { t: t + 5, scale: 1.06, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 18px 20px rgba(0,0,0,.4))' }}><g transform={`translate(${sh.x} ${sh.y + 26})`}><Duo f={f} habla="v" /><g transform={`translate(0 ${tween(f, 0, 12, 60, 0, muelle)})`}><Contrato f={f + 40} y={1016} /></g></g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1322, width: 1080 }}><Sello t="«Estabilidad»" c={UE} x={540} y={0} s={84} k={golpe(f, t)} giro={-5} /></div>
        <Placa t="2 · El mismo pacto" y={516} c={UE} s={41} e={aparece(f, 2)} />
        <Fuente t="Von der Leyen, 27-7-2025 · Comisión Europea" y={1428} /><Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. El pájaro que pierde plumas en cada crisis ───────────────────────────────────────────────────
const Pluma: React.FC<{ s?: number; c?: string }> = ({ s = 1, c = ORO }) => <g transform={`scale(${s})`}><path d="M0 -74 Q36 -30 20 38 Q8 62 0 74 Q-8 62 -20 38 Q-36 -30 0 -74 Z" fill={c} stroke="#B98A10" strokeWidth={4} /><path d="M0 -60 V92 M0 -20 L16 -36 M0 10 L18 -8 M0 -4 L-17 -20 M0 30 L-16 14" stroke="#B98A10" strokeWidth={4} fill="none" /></g>;
export const RefPlumas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.plumas ?? Math.round(dur * 0.8), q = [6, Math.round(6 + (t - 6) * 0.36), Math.round(6 + (t - 6) * 0.72)], hop = Math.max(...q.map((x) => (f >= x ? 26 * Math.exp(-(f - x) / 5) * Math.abs(Math.sin((f - x) / 2)) : 0)));
  const fuera = q.filter((x) => f >= x).length;
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 0 }, { t: q[1], scale: 1.02, y: 0 }, { t: t + 4, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}>
          <path d="M170 1190 Q540 1150 910 1190" stroke="#8A5F43" strokeWidth={34} strokeLinecap="round" fill="none" /><path d="M770 1172 q40 -50 90 -40 q-20 50 -90 40 Z M250 1178 q-20 -54 -72 -54 q10 52 72 54 Z" fill="#4FA35B" />
          <g transform={`translate(540 ${920 - hop})`}>
            {[-52, -26, 0, 26, 52, 78].map((a, i) => i >= 6 - fuera * 1.4 ? null : <g key={a} transform={`translate(-150 60) rotate(${-120 + a * 0.75}) translate(0 -150)`}><Pluma s={1.25} c={i % 2 ? '#FFE36B' : ORO} /></g>)}
            <path d="M-60 210 V262 M60 210 V262 M-92 266 H-30 M28 266 H92" stroke="#F08A24" strokeWidth={14} strokeLinecap="round" />
            <ellipse rx={196} ry={220} fill={UE} /><ellipse cx={26} cy={56} rx={128} ry={140} fill="#5C86F0" /><g transform="translate(26 60)"><Aro r={86} e={16} /></g>
            <path d="M-176 -30 Q-250 60 -150 150 Q-88 90 -96 -10 Z" fill="#12297A" transform={`rotate(${hop * 1.6} -150 -20)`} />
            {[-46, 62].map((x) => <g key={x}><circle cx={x} cy={-116} r={40} fill="#fff" /><circle cx={x + 7} cy={-110} r={18} fill="#0B1740" /><path d={`M${x - 40} ${-160 + (x > 0 ? -8 : 8)} L${x + 34} ${-164 + (x > 0 ? 12 : -8)}`} stroke="#0B1740" strokeWidth={11} strokeLinecap="round" /></g>)}
            <path d="M-20 -78 H40 L10 -30 Z" fill="#F08A24" />
          </g>
          {q.map((x, i) => { const d = f - x; if (d < 0) return null; const px = [250, 540, 830][i], y = Math.min(1290, 760 + d * 13); return <g key={i} transform={`translate(${540 + (px - 540) * Math.min(1, d / 16) + Math.sin(d / 5) * (y < 1290 ? 26 : 0)} ${y}) rotate(${y < 1290 ? Math.sin(d / 5) * 30 : 84})`}><Pluma s={0.95} /></g>; })}
          {q.map((x, i) => <g key={i} transform={`translate(${[250, 540, 830][i]} 1368) scale(${f >= x ? pulso(f, x + 3, 0.18) : 0.92})`} opacity={f >= x ? 1 : 0.4}><rect x={-108} y={-34} width={216} height={64} rx={32} fill={RC.navy} /><T y={12} s={36}>{['Brexit', 'Pandemia', 'Ucrania'][i]}</T></g>)}
        </svg>
        <Placa t="3 · «Demasiadas plumas»" y={516} c={ROJO} s={41} e={e1(f, t)} />
        <Fuente t="A. Mangas, apartado 11" y={1428} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. El faro: siete de cada diez ven un lugar seguro ──────────────────────────────────────────────
export const RefFaro: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ts = beats.siete ?? 15, t = beats.seg ?? Math.round(dur * 0.75), g = Math.sin(f / 16) * 16;
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.09, y: 0 }, { t: ts, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}>
          <g transform="translate(540 1330) scale(.94) translate(-540 -1330)"><g transform={`translate(540 640) rotate(${g})`} opacity={0.75}><path d="M0 0 L-400 -84 V84 Z M0 0 L400 -84 V84 Z" fill="#FFE98A" /></g>
          <path d="M462 730 H618 L650 1110 H430 Z" fill="#fff" /><path d="M455 812 H625 L632 892 H448 Z M441 974 H639 L646 1054 H434 Z" fill={UE} /><rect x={440} y={704} width={200} height={30} rx={8} fill="#22305F" /><rect x={482} y={590} width={116} height={116} fill="#FFE36B" stroke="#22305F" strokeWidth={10} /><path d="M462 594 L540 524 L618 594 Z" fill={ROJO} /><rect x={512} y={1040} width={56} height={72} rx={28} fill="#22305F" />
          <Ola y={1160} f={f} c="#2F7FC4" />
          <path d="M150 1300 Q170 1110 420 1096 H660 Q910 1110 930 1300 Z" fill="#4FA35B" /><path d="M150 1300 Q540 1250 930 1300 V1330 H150 Z" fill="#D9B77A" />
          {Array.from({ length: 10 }).map((_, i) => { const si = i < 7, on = si && f >= ts + i * 2, k = tween(f, i, i + 10, 0, 1, muelle); return <g key={i} transform={`translate(${207 + i * 74} ${1302 - (on ? Math.abs(Math.sin((f - ts) / 6 + i)) * 9 : 0)}) scale(${1.06 * k})`}><circle cy={-128} r={27} fill={on ? '#EBBE9A' : '#B4BCC9'} /><path d="M-28 -132 Q0 -176 28 -132 Z" fill={on ? ['#4A2F1D', '#C9A46E', '#2A2F3A', '#8B5A2B'][i % 4] : '#8C95A5'} /><path d="M-29 -2 V-74 Q-29 -98 0 -98 Q29 -98 29 -74 V-2 Z" fill={on ? UE : '#A3ACBB'} /></g>; })}
          <Ola y={1332} f={f + 20} c="#1F5F9E" v={-1} /></g>
        </svg>
        <Placa t="3 · El 72 % la ve estable" y={516} c={UE} s={41} e={e1(f, t)} />
        <Fuente t="Eurobarómetro del Parlamento Europeo, otoño de 2026" y={1428} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 10. En la cima: al borde o aguantando ───────────────────────────────────────────────────────────
export const RefBordeFinal: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ta = beats.aguan ?? Math.round(dur * 0.4), t = beats.tu ?? Math.round(dur * 0.7), an = Math.sin(f / 9) * 9;
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: ta, scale: 1.02, y: 0 }, { t: t + 4, scale: 1.06, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}>
          <path d="M540 1000 L940 1384 Q940 1410 914 1410 H166 Q140 1410 140 1384 Z" fill="#6B4A56" /><path d="M540 1000 L940 1384 Q940 1410 914 1410 H620 Z" fill="#533744" /><path d="M540 1000 L640 1096 L596 1086 L560 1130 L524 1092 L470 1118 L440 1096 Z" fill="#fff" />
          <g transform={`translate(540 1000) rotate(${an})`}><Bloque s={1.05} cara="neutra" /></g>
          {[{ x: 265, l: 'Al borde', c: ROJO, k: 2 }, { x: 815, l: 'Aguantando', c: UE, k: ta }].map((m) => <g key={m.l} transform={`translate(${m.x} 1262) scale(${aparece(f, m.k)})`}><rect x={-125} y={-46} width={250} height={92} rx={18} fill={m.c} stroke="#fff" strokeWidth={6} /><T y={14} s={39}>{m.l}</T></g>)}
        </svg>
        <Placa t="Decides tú" y={1330} c={AMARILLO} tc={RC.navy} s={66} e={e1(f, t)} />
      </CameraRig>
    </AbsoluteFill>
  );
};
