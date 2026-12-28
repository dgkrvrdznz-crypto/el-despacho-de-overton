// Escenas «referencia» para la Ley de IA (29-12-2026, 12:00): el robot gigante, la cita del Parlamento, los robots que se copian, el carné de
// puntos prohibido, el chat que avisa, el marcador de modelos, el calendario aplazado, la nevera con la ley caducada y la ventanilla.
// Personas reales solo en ilustración y con «Recreación ilustrada».
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill } from './RefFinal';
import { Persona, PERSONAS, FIGURAS } from '../../biblioteca';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', VERDE = '#1E8E3E', AMARILLO = '#F5E84B', ORO = '#C8A85A', AZUL = '#1F45B8', PAPEL = '#FFFDF4', GRIS = '#B4C2DB';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const PARED = 'linear-gradient(#F7E7C4 0%, #F3D9A6 73%, #D9B27A 73.2%, #C9A06A 100%)';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const muelle = Easing.out(Easing.back(1.7));
type PP = React.ComponentProps<typeof Persona>;
const Fig: React.FC<PP & { x: number; y: number; s: number }> = ({ x, y, s, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Persona {...p} /></g>;
const T: React.FC<{ x?: number; y: number; s: number; c?: string; w?: number; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({ x = 0, y, s, c = '#fff', w = 900, f = UI, a = 'middle', children }) => <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={w} fontSize={s} fill={c}>{children}</text>;
const Centro: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center' }}>{children}</div>;
const Placa: React.FC<{ t: string; y: number; c?: string; tc?: string; s?: number; e?: number }> = ({ t, y, c, tc, s = 42, e = 1 }) => <Centro y={y}><Pill t={t} c={c} tc={tc} s={s} style={{ position: 'relative', transform: `scale(${e})` }} /></Centro>;
const Recreacion: React.FC = () => <Centro y={1604}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff', background: 'rgba(16,18,24,.72)', borderRadius: 8, padding: '7px 18px' }}>Recreación ilustrada</div></Centro>;
const Sello: React.FC<{ t: string; c: string; x: number; y: number; s?: number; k: number; giro?: number }> = ({ t, c, x, y, s = 60, k, giro = -5 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${Math.min(k, 1.5)})`, border: `${s * 0.13}px solid ${c}`, borderRadius: 16, color: c, background: 'rgba(255,253,244,.95)', fontFamily: UI, fontWeight: 900, fontSize: s, padding: '4px 26px', whiteSpace: 'nowrap' }}>{t}</div>;
const Fuente: React.FC<{ t: string; y?: number; c?: string }> = ({ t, y = 1444, c = '#4A5670' }) => <Centro y={y}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: c, whiteSpace: 'nowrap', background: 'rgba(255,253,244,.92)', borderRadius: 10, padding: '4px 18px' }}>{t}</div></Centro>;
const Cita: React.FC<{ y: number; pie?: string; s?: number; w?: number; children: React.ReactNode }> = ({ y, pie, s = 62, w = 800, children }) => <Centro y={y}><div style={{ position: 'relative', width: w, boxSizing: 'border-box', background: PAPEL, borderRadius: 18, padding: '20px 24px 24px', textAlign: 'center', color: RC.navy, boxShadow: '0 20px 38px rgba(20,20,40,.32)' }}><div style={{ fontFamily: SERIF, fontSize: s, lineHeight: 1.05 }}>{children}</div>{pie && <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30, color: AZUL, marginTop: 10 }}>{pie}</div>}</div></Centro>;
const pulso = (f: number, t: number, a = 0.12) => 1 + (f >= t ? a * Math.exp(-(f - t) / 9) : 0);

const RobotIA: React.FC<{ x: number; y: number; s: number; f: number; c?: string; ojo?: string; furia?: number; habla?: boolean; mira?: number }> = ({ x, y, s, f, c = '#C9D3E6', ojo = '#3BC9F5', furia = 0, habla = false, mira = 0 }) => {
  const parp = f % 70 < 4 ? 0.12 : 1, m = habla ? 10 + Math.abs(Math.sin(f / 2.4)) * 26 : 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -150 V-205" stroke="#7F8CA8" strokeWidth={12} /><circle cy={-216} r={20 + Math.sin(f / 5) * 2} fill={furia > 0.5 ? ROJO : AMARILLO} />
      <rect x={-172} y={-46} width={30} height={86} rx={12} fill="#7F8CA8" /><rect x={142} y={-46} width={30} height={86} rx={12} fill="#7F8CA8" />
      <rect x={-146} y={-152} width={292} height={286} rx={62} fill={c} /><path d="M-146 40 V72 Q-146 134 -84 134 H84 Q146 134 146 72 V40 Q100 104 0 104 T-146 40Z" fill="#000" opacity={0.1} />
      <rect x={-112} y={-98} width={224} height={126} rx={44} fill="#101A38" />
      {[-52, 52].map((e) => <g key={e} transform={`translate(${e + mira} -36) scale(1 ${parp})`}><circle r={27} fill={ojo} /><circle r={11} cx={mira * 0.3} fill="#fff" /></g>)}
      {furia > 0 && <g opacity={furia} fill="#101A38"><path d="M-104 -84 L-20 -52 L-20 -92Z" /><path d="M104 -84 L20 -52 L20 -92Z" /></g>}
      <rect x={-52} y={74 - m / 2} width={104} height={m} rx={Math.min(12, m / 2)} fill="#101A38" />
    </g>
  );
};

// ── 1. El robot gigante sobre la ciudad ─────────────────────────────────────────────────────────────
export const RefGigante: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ti = beats.ia ?? Math.round(dur * 0.35), t = beats.acaba ?? Math.round(dur * 0.65), sube = tween(f, -6, ti + 4, 0.6, 1, easeInOutCubic), fu = tween(f, t - 4, t + 4), sh = shake(f, t, 12, 18, 10);
  const gente = ['ciudadana', 'trabajador', 'abogada', 'ciudadano'] as const;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: ti, scale: 1.02, y: 0 }, { t: t + 4, scale: 1.08, y: 10 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <clipPath id="gg"><rect x={0} y={440} width={1080} height={740} /></clipPath>
          <g transform={`translate(${sh.x} ${sh.y})`}>
            <g clipPath="url(#gg)"><g transform={`translate(0 ${(1 - sube) * 620})`}>
              <circle cx={540} cy={800} r={400} fill={fu > 0.5 ? ROJO : '#4C7DFF'} opacity={0.2 + 0.05 * Math.sin(f / 5)} />
              <path d="M250 1240 Q250 1010 420 990 H660 Q830 1010 830 1240Z" fill="#8E9BB8" /><rect x={470} y={930} width={140} height={90} fill="#7F8CA8" /><circle cx={540} cy={1090} r={44} fill={fu > 0.5 ? ROJO : '#3BC9F5'} opacity={0.7 + 0.3 * Math.sin(f / 4)} />
              <RobotIA x={540} y={836} s={1.18} f={f} ojo={fu > 0.5 ? '#FF3B4E' : '#3BC9F5'} furia={fu} mira={Math.sin(f / 14) * 8} />
            </g></g>
            {[[60, 1010, 130], [170, 940, 110], [270, 1060, 120], [700, 1040, 120], [810, 930, 110], [910, 1000, 120]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={1180 - y} fill={i % 2 ? '#1D2A5C' : '#16214B'} />{Array.from({ length: 8 }).map((_, j) => <rect key={j} x={x + 18 + (j % 2) * (w / 2 - 6)} y={y + 24 + Math.floor(j / 2) * 44} width={24} height={24} rx={3} fill="#FFD866" opacity={rnd(i * 9 + j) > 0.35 ? 0.9 : 0.15} />)}</g>)}
            <rect x={140} y={1150} width={800} height={270} rx={26} fill="#2B4FC2" /><rect x={140} y={1150} width={800} height={270} rx={26} fill="none" stroke="#5F7CE0" strokeWidth={6} />
            <clipPath id="ge"><rect x={143} y={1000} width={794} height={417} rx={24} /></clipPath>
            <g clipPath="url(#ge)">{gente.map((g, i) => <Fig key={g} fi={FIGURAS[g]} pose="busto" gesto={f >= t ? 'habla' : 'serio'} x={242 + i * 199} y={1306 + (f >= t ? Math.abs(Math.sin((f - t) / 3 + i)) * -12 : 0)} s={0.35} f={f / 2} fase={i * 9} energia={1.4} />)}</g>
          </g>
        </svg>
        <Placa t="Reglamento europeo de IA" y={1372} c={AMARILLO} tc={RC.navy} s={40} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. Von der Leyen y la palabra «extinción» ───────────────────────────────────────────────────────
export const RefExtincion: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tn = beats.nadie ?? Math.round(dur * 0.25), tl = beats.lee ?? Math.round(dur * 0.55), t = beats.ext ?? Math.round(dur * 0.85), k = tween(f, tl - 26, tl - 12, 0, 1, muelle), sh = shake(f, t, 7, 12, 12);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tl - 20, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        {k < 1 && <div style={{ opacity: 1 - Math.min(1, k * 1.4) }}><svg width={1080} height={1920} style={LLENO}><g transform={`translate(540 940) rotate(${Math.sin(f / 9) * 5})`}><circle r={250} fill="#5B3BB0" /><circle r={250} fill="none" stroke="#8E6BE8" strokeWidth={12} /><ellipse cx={-80} cy={-120} rx={90} ry={50} fill="#fff" opacity={0.18} /><circle r={140} fill="#1B1446" /><T y={56} s={170} c={f >= tn ? AMARILLO : '#fff'}>?</T></g><path d="M330 1210 H750 L810 1330 H270Z" fill="#7A5635" /><rect x={250} y={1320} width={580} height={50} rx={12} fill="#5C3F25" /></svg><Placa t="Nadie lo sabe" y={1330} c={AMARILLO} tc={RC.navy} s={58} e={golpe(f, tn) ? Math.min(golpe(f, tn), 1.3) : 0} /></div>}
        {k > 0 && <div style={{ opacity: Math.min(1, k) }}>
          <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}><rect x={150} y={800} width={780} height={620} rx={28} fill="#1E3A9E" stroke="#5F7CE0" strokeWidth={6} /><clipPath id="ul"><rect x={153} y={740} width={774} height={677} rx={26} /></clipPath><g clipPath="url(#ul)">{Array.from({ length: 12 }).map((_, i) => { const a = i / 12 * Math.PI * 2 + f / 260; return <polygon key={i} fill="#FFD617" opacity={0.85} points={Array.from({ length: 10 }).map((__, j) => { const b = -Math.PI / 2 + j * Math.PI / 5, q = j % 2 ? 10 : 25; return `${540 + Math.cos(a) * 270 + Math.cos(b) * q},${1090 + Math.sin(a) * 250 + Math.sin(b) * q}`; }).join(' ')} />; })}<Fig fi={PERSONAS.von_der_leyen} pose="atril" gesto="habla" x={540} y={1070 + (1 - k) * 80} s={0.6} f={f / 2} /></g></g></svg>
          <Cita y={498} pie="Cita de expertos leída el 13-9-2023" s={58}>«Mitigar el riesgo de <span style={{ display: 'inline-block', color: f >= t ? '#fff' : RC.navy, background: f >= t ? ROJO : 'transparent', borderRadius: 10, padding: '0 10px', transform: `scale(${pulso(f, t, 0.22)})` }}>extinción</span> derivado de la IA debería ser una prioridad mundial»</Cita>
          <Placa t="Ursula von der Leyen" y={1346} c={RC.navy} s={44} />
        </div>}
      </CameraRig>
      {k > 0.5 && <Recreacion />}
    </AbsoluteFill>
  );
};

// ── 3. Los robots que se copian ─────────────────────────────────────────────────────────────────────
export const RefCopias: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tt = beats.teme ?? Math.round(dur * 0.4), t = beats.copias ?? Math.round(dur * 0.65), paso = Math.max(3, Math.round((dur - t) / 6));
  const n = f < tt ? 1 : f < t ? 1 : f < t + paso ? 2 : f < t + paso * 2 ? 4 : f < t + paso * 3 ? 8 : 16, col = n === 1 ? 1 : n <= 4 ? 2 : 4, fil = Math.ceil(n / col), an = 720 / col, al = 620 / fil, s = Math.min(an / 400, al / 400) * 0.98;
  const nace = n === 1 ? 0 : t + [0, 0, 0, 0, 1, 0, 0, 0, 2][n] * paso || t + paso * 3;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tt, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 22px 26px rgba(40,30,90,.25))' }}>
          <rect x={150} y={500} width={780} height={920} rx={26} fill="#fff" /><rect x={150} y={500} width={780} height={150} rx={26} fill={AZUL} /><rect x={150} y={600} width={780} height={50} fill={AZUL} /><T x={540} y={562} s={42}>Reglamento de IA</T><T x={540} y={616} s={36} c="#CFE0FF" w={700}>Considerando 110</T>
          <rect x={180} y={680} width={720} height={620} rx={18} fill="#EEF0FB" />
          <clipPath id="rc"><rect x={180} y={680} width={720} height={620} rx={18} /></clipPath>
          <g clipPath="url(#rc)">{Array.from({ length: n }).map((_, i) => { const cx = 180 + an * (i % col + 0.5), cy = 680 + al * (Math.floor(i / col) + 0.5), e = n === 1 ? 1 : tween(f, nace - 1, nace + 5, 0.4, 1, muelle); return <RobotIA key={`${n}-${i}`} x={cx} y={cy + s * 34} s={s * e} f={f + i * 7} c={['#C9D3E6', '#F5D37A', '#A9D8C2', '#F2B3BE'][n === 1 ? 0 : i % 4]} mira={n === 1 ? Math.sin(f / 9) * 9 : 0} />; })}</g>
        </svg>
        <Placa t="«copias de sí mismos»" y={1322} c={f >= t ? ROJO : '#8A93AB'} s={48} e={pulso(f, t, 0.2)} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. El carné de puntos, prohibido, y la multa ────────────────────────────────────────────────────
export const RefProhibido: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ta = beats.atar ?? Math.round(dur * 0.25), tp = beats.punt ?? Math.round(dur * 0.45), tm = beats.multa ?? Math.round(dur * 0.68), t = beats.mill ?? Math.round(dur * 0.8), k = tween(f, tm - 8, tm + 6, 0, 1, muelle), c = tween(f, 2, ta + 6, 0, 1, easeInOutCubic), sh = shake(f, tp, 8, 12, 12), v = tween(f, ta + 8, ta + 18, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: ta, scale: 1.0, y: 0 }, { t: tp + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        {v < 1 && <svg width={1080} height={1920} style={{ ...LLENO, opacity: 1 - v }}><ellipse cx={540} cy={1330} rx={330} ry={44} fill="#000" opacity={0.18} /><RobotIA x={540} y={900} s={1.5} f={f} mira={Math.sin(f / 4) * 10 * (1 - c)} /><rect x={390} y={1100} width={300} height={220} rx={50} fill="#8E9BB8" />{[770, 900, 1160, 1250].map((y, i) => { const l = tween(f, 2 + i * 4, 10 + i * 4), rx = i < 2 ? 250 : 170; return <g key={y} opacity={l > 0 ? 1 : 0}><path d={`M${540 - rx} ${y} Q540 ${y + 60} ${540 - rx + 2 * rx * l} ${y}`} fill="none" stroke="#B9812F" strokeWidth={30} strokeLinecap="round" /><path d={`M${540 - rx} ${y} Q540 ${y + 60} ${540 - rx + 2 * rx * l} ${y}`} fill="none" stroke="#E8C98A" strokeWidth={10} strokeDasharray="16 16" strokeLinecap="round" /></g>; })}</svg>}
        {v > 0 && <div style={{ opacity: v }}>
          <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(30,30,60,.28))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
            <rect x={150} y={500} width={780} height={470} rx={34} fill="#fff" /><rect x={150} y={500} width={780} height={96} rx={34} fill={RC.navy} /><rect x={150} y={560} width={780} height={36} fill={RC.navy} /><T x={540} y={566} s={44}>CARNÉ DE CIUDADANO</T>
            <clipPath id="cc"><rect x={186} y={626} width={260} height={310} rx={20} /></clipPath><rect x={186} y={626} width={260} height={310} rx={20} fill="#CFE0EE" /><g clipPath="url(#cc)"><Fig fi={FIGURAS.ciudadana} pose="busto" gesto="serio" x={316} y={800} s={0.42} f={f / 2} /></g>
            <T x={690} y={690} s={38} c="#4A5670" w={700}>Puntuación social</T><T x={690} y={806} s={120} c={RC.navy}>7,2</T>{Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${550 + i * 70} 876)`}><polygon points={Array.from({ length: 10 }).map((__, j) => { const b = -Math.PI / 2 + j * Math.PI / 5, q = j % 2 ? 13 : 30; return `${Math.cos(b) * q},${Math.sin(b) * q}`; }).join(' ')} fill={i < 3 ? '#F2C200' : '#D5DBE8'} /></g>)}
          </g></svg>
          <div style={{ position: 'absolute', left: 0, top: 770, width: 1080 }}><Sello t="PROHIBIDO" c={ROJO} x={540} y={0} s={100} k={Math.min(golpe(f, tp), 1.25)} giro={-8} /></div>
          {k > 0 && <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(30,30,60,.3))' }}><g transform={`translate(540 ${1210 + (1 - k) * 140}) rotate(-2)`} opacity={Math.min(1, k * 1.5)}><rect x={-380} y={-190} width={760} height={380} rx={20} fill="#FFF3C4" stroke="#C8A85A" strokeWidth={6} /><T y={-114} s={52} c="#6B4A2C">MULTA DE HASTA</T><g transform={`scale(${pulso(f, t, 0.18)})`}><T y={20} s={98} c={f >= t ? ROJO : '#C9B98A'}>{f >= t ? '35.000.000 €' : '··· €'}</T></g><T y={112} s={38} c="#6B4A2C" w={700}>o el 7 % de la facturación mundial</T></g></svg>}
        </div>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. El chat que tiene que avisar ─────────────────────────────────────────────────────────────────
export const RefAviso: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tm = beats.maq ?? Math.round(dur * 0.45), t = beats.av ?? Math.round(dur * 0.65), a = tween(f, 0, 8, 0, 1, muelle), b = tween(f, tm - 6, tm + 4, 0, 1, muelle), c = tween(f, t - 3, t + 5, 0, 1, muelle);
  const G = ({ x, y, w, h, k, fill, children }: { x: number; y: number; w: number; h: number; k: number; fill: string; children: React.ReactNode }) => <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${k})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={fill} />{children}</g>;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tm, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 24px 28px rgba(20,60,50,.28))' }}>
          <rect x={180} y={490} width={720} height={950} rx={70} fill="#14204A" /><rect x={204} y={514} width={672} height={902} rx={50} fill="#F3F6FC" /><rect x={204} y={514} width={672} height={130} rx={50} fill={AZUL} /><rect x={204} y={590} width={672} height={54} fill={AZUL} />
          <RobotIA x={284} y={592} s={0.27} f={f} /><T x={350} y={596} s={42} a="start">Atención al cliente</T>
          <G x={420} y={690} w={426} h={130} k={a} fill="#CFE3FF"><T y={14} s={44} c={RC.navy} w={800}>¿Eres humana?</T></G>
          <G x={234} y={860} w={330} h={130} k={b} fill="#fff">{[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={Math.sin(f / 3 + i) * 12} r={16} fill="#8FA0C6" />)}</G>
          {c > 0 && <G x={226} y={860} w={628} h={330} k={c} fill={ROJO}><T y={-70} s={44} w={800}>AVISO</T><T y={22} s={76}>Soy una IA,</T><T y={104} s={60}>no una persona</T></G>}
          <rect x={234} y={1240} width={612} height={110} rx={55} fill="#fff" stroke={GRIS} strokeWidth={5} /><T x={280} y={1308} s={36} c="#8FA0C6" w={700} a="start">Escribe un mensaje…</T><circle cx={790} cy={1295} r={40} fill={AZUL} /><path d="M774 1277 L812 1295 L774 1313Z" fill="#fff" />
        </svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. El marcador de modelos: 59, 35, 2 ────────────────────────────────────────────────────────────
export const RefModelos: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ts = beats.solos ?? Math.round(dur * 0.25), tu = beats.usa ?? Math.round(dur * 0.6), te = beats.eur ?? Math.round(dur * 0.8), t = beats.dos ?? Math.round(dur * 0.9), sh = shake(f, t, 6, 12, 12);
  const v = tween(f, tu - 50, tu - 40, 0, 1, easeInOutCubic), cuerda = tween(f, 4, ts + 4, 0, 1, easeInOutCubic);
  const filas = [{ n: 'Estados Unidos', v: 59, t: tu, c: '#4C7DFF' }, { n: 'China', v: 35, t: tu + 10, c: '#E0483E' }, { n: 'Europa', v: 2, t, c: '#FFD617' }];
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: ts, scale: 1.0, y: 0 }, { t: te, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: -10 }, { t: dur, scale: 1.02, y: 0 }]}>
        {v < 1 && <div style={{ opacity: 1 - v }}><svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 22px rgba(0,0,0,.4))' }}>
          <rect x={140} y={500} width={800} height={920} rx={30} fill="#7C3A2E" stroke="#E8C98A" strokeWidth={6} />{[806, 1110].map((y) => <path key={y} d={`M150 ${y} H930`} stroke="#F4E3B8" strokeWidth={6} />)}
          {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={850 + (i % 2) * 32} y={506 + Math.floor(i / 2) * 114} width={32} height={57} fill="#fff" />)}{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={882 - (i % 2) * 32} y={563 + Math.floor(i / 2) * 114} width={32} height={57} fill="#1B1B1B" />)}
          {[['Estados Unidos', '#C9D3E6', 520], ['China', '#F2B3BE', 420]].map(([t, c, d], i) => <g key={t as string}><RobotIA x={250 + tween(f, 0, tu - 50) * (d as number)} y={672 + i * 304 - Math.abs(Math.sin(f / 3 + i)) * 18} s={0.52} f={f + i * 9} c={c as string} mira={8} /><T x={168} y={790 + i * 304} s={36} a="start">{t}</T></g>)}
          <g transform={`translate(${Math.sin(f / 2) * 5 * cuerda} 0)`}><RobotIA x={280} y={1280} s={0.62} f={f} c="#4C7DFF" ojo={AMARILLO} mira={8} />{[1216, 1268, 1322].map((y, i) => { const l = Math.max(0, Math.min(1, cuerda * 3 - i)); return l > 0 && <g key={y}><path d={`M172 ${y} Q280 ${y + 26} ${172 + 216 * l} ${y}`} fill="none" stroke="#B9812F" strokeWidth={18} strokeLinecap="round" /><path d={`M172 ${y} Q280 ${y + 26} ${172 + 216 * l} ${y}`} fill="none" stroke="#E8C98A" strokeWidth={6} strokeDasharray="10 10" strokeLinecap="round" /></g>; })}</g><T x={420} y={1398} s={36} a="start" c={AMARILLO}>Europa</T>
        </svg></div>}
        <svg width={1080} height={1920} style={{ ...LLENO, opacity: v, filter: 'drop-shadow(0 20px 22px rgba(0,0,0,.4))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={140} y={500} width={800} height={920} rx={30} fill="#0A1230" stroke="#5F7CE0" strokeWidth={6} /><T x={540} y={580} s={46}>Modelos de IA destacados</T><T x={540} y={630} s={34} c="#BFD0F5" w={700}>año 2025</T>
          {filas.map((r, i) => { const y = 670 + i * 244, on = f >= r.t; return <g key={r.n}><rect x={170} y={y} width={740} height={222} rx={20} fill={i === 2 && f >= te ? '#22356F' : '#142048'} stroke={i === 2 && f >= te ? r.c : 'none'} strokeWidth={6} /><T x={200} y={y + 56} s={42} a="start">{r.n}</T>
            {Array.from({ length: r.v }).map((_, j) => { const e = tween(f, r.t - 4 + j * 0.25, r.t + 2 + j * 0.25, 0, 1, muelle), g = i === 2 ? 0 : 1; return <g key={j} transform={`translate(${212 + (j % 20) * (g ? 26 : 54) + (g ? 0 : 12)} ${y + 96 + Math.floor(j / 20) * 38 + (g ? 0 : 10)}) scale(${e * (g ? 1 : 1.9)})`}><rect x={-10} y={-13} width={20} height={26} rx={4} fill={r.c} /><rect x={-4} y={-6} width={8} height={12} rx={2} fill="#0A1230" opacity={0.6} /></g>; })}
            <g transform={`translate(818 ${y + 148}) scale(${on ? pulso(f, r.t, 0.35) : 1})`}><T s={122} y={12} c={on ? r.c : '#33457F'}>{on ? r.v : '·'}</T></g></g>; })}
        </g></svg>
        {v > 0.5 && <Fuente t="Stanford, AI Index 2026 · Europa incluye Reino Unido" y={1436} />}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. El calendario que salta a 2027 ───────────────────────────────────────────────────────────────
export const RefAplazada: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tf = beats.fren ?? Math.round(dur * 0.25), t = beats.fin ?? Math.round(dur * 0.6), k = tween(f, tf, t, 0, 1, easeInOutCubic), hoja = (k * 5) % 1, sh = shake(f, t, 7, 12, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tf, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 24px 26px rgba(70,30,20,.35))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={190} y={530} width={700} height={660} rx={34} fill="#fff" /><rect x={190} y={530} width={700} height={180} rx={34} fill={f >= t ? ROJO : AZUL} /><rect x={190} y={650} width={700} height={60} fill={f >= t ? ROJO : AZUL} />
          {[330, 540, 750].map((x) => <g key={x}><rect x={x - 14} y={490} width={28} height={90} rx={14} fill="#C6CFDF" /><circle cx={x} cy={584} r={20} fill="#16214B" /></g>)}
          <T x={540} y={678} s={72}>{f >= t ? 'DICIEMBRE' : 'AGOSTO'}</T><T x={540} y={980} s={260} c={RC.navy}>2</T><T x={540} y={1130} s={110} c={f >= t ? ROJO : '#4A5670'}>{f >= t ? '2027' : '2026'}</T>
          {k > 0 && k < 1 && <g transform={`translate(${hoja * 420} ${-hoja * 90}) rotate(${hoja * 38} 540 720)`} opacity={1 - hoja * 0.8}><rect x={190} y={712} width={700} height={478} rx={20} fill="#F4F6FB" stroke={GRIS} strokeWidth={4} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M250 ${800 + i * 90} H830`} stroke={GRIS} strokeWidth={8} strokeDasharray="60 26" />)}</g>}
          <g><rect x={150} y={1254} width={780} height={166} rx={24} fill={RC.navy} /><T x={540} y={1322} s={50}>IA de «alto riesgo»</T><T x={540} y={1382} s={38} c="#CFE0FF" w={700}>empleo, crédito, educación…</T></g>
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1184, width: 1080 }}><Sello t="APLAZADO" c={ROJO} x={540} y={0} s={70} k={golpe(f, t + 8)} giro={-9} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. La nevera: la ley española, caducada ─────────────────────────────────────────────────────────
export const RefNevera: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tl = beats.ley ?? Math.round(dur * 0.25), t = beats.cad ?? Math.round(dur * 0.75), ab = tween(f, 0, 10, 0, 1, easeInOutCubic), z = tween(f, tl - 4, tl + 10, 0, 1, easeInOutCubic), sh = shake(f, t, 6, 12, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.04, y: 0 }, { t: tl, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 24px 26px rgba(20,40,60,.35))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={490} width={780} height={940} rx={46} fill="#DDE6F2" /><rect x={182} y={522} width={716} height={876} rx={30} fill="#F6FAFF" /><rect x={182} y={522} width={716} height={30} rx={15} fill="#FFF7C9" opacity={0.9} />
          {[760, 1206].map((y) => <rect key={y} x={182} y={y} width={716} height={16} fill="#B7C8DE" />)}
          <g>{[230, 300].map((x) => <g key={x}><path d={`M${x} 760 V660 Q${x} 640 ${x + 14} 620 V590 H${x + 40} V620 Q${x + 54} 640 ${x + 54} 660 V760Z`} fill="#2E7D5B" /><rect x={x} y={690} width={54} height={36} fill="#FFFDF4" /></g>)}<rect x={390} y={680} width={150} height={80} rx={12} fill="#F2C200" /><circle cx={432} cy={716} r={12} fill="#D9A400" /><circle cx={486} cy={734} r={16} fill="#D9A400" /><path d="M580 760 Q580 670 640 670 Q700 670 700 760Z" fill="#D6304A" /><path d="M640 672 q8 -26 26 -30" stroke="#2E7D5B" strokeWidth={8} fill="none" /><rect x={740} y={640} width={110} height={120} rx={14} fill="#5F7CE0" /><rect x={740} y={626} width={110} height={26} rx={10} fill="#33459E" /></g>
          <g>{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={262 + i * 58} cy={1330} rx={27} ry={34} fill={i % 2 ? '#F3D9BB' : '#EBC59B'} />)}<rect x={216} y={1338} width={380} height={54} rx={14} fill="#9CA8C0" /><path d="M660 1392 Q650 1270 740 1270 Q850 1270 850 1392Z" fill="#8DB08C" /></g>
          <g transform={`translate(540 ${1000 + (1 - z) * 6}) scale(${0.86 + z * 0.2})`}>
            <path d="M-170 -110 L-120 -200 H120 L170 -110Z" fill="#E9EDF7" /><rect x={-120} y={-236} width={240} height={44} rx={8} fill="#C6CFDF" /><rect x={-170} y={-112} width={340} height={306} fill="#fff" /><rect x={-170} y={-112} width={340} height={26} fill="#C60B1E" /><rect x={-170} y={-86} width={340} height={26} fill="#FFC400" /><rect x={-170} y={-60} width={340} height={26} fill="#C60B1E" />
            <T y={18} s={50} c={RC.navy}>LEY DE IA</T><T y={64} s={36} c="#4A5670" w={700}>Hecha en España</T><rect x={-142} y={88} width={284} height={84} rx={10} fill="#EEF2FA" /><T y={122} s={26} c="#4A5670" w={800}>CONSUMIR ANTES DE</T><T y={160} s={36} c={f >= t ? ROJO : RC.navy} f={MONO} w={800}>5-10-2026</T>
            {f >= t && [0, 1, 2].map((i) => <path key={i} d={`M${-70 + i * 70} -250 q${22 * Math.sin(f / 6 + i)} -26 0 -52 t0 -46`} fill="none" stroke="#7FA05A" strokeWidth={10} strokeLinecap="round" opacity={0.75} />)}
          </g>
          <g transform={`translate(930 0) scale(${1 - ab} 1) translate(-930 0)`}>{ab < 1 && <g><rect x={150} y={490} width={780} height={940} rx={46} fill="#EDF2F9" /><rect x={190} y={800} width={26} height={250} rx={13} fill="#9CA8C0" /><rect x={420} y={640} width={240} height={150} rx={12} fill={AMARILLO} /></g>}</g>
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 850, width: 1080 }}><Sello t="CADUCADA" c={ROJO} x={540} y={0} s={92} k={golpe(f, t)} giro={-8} /></div>
        <Placa t="Cayó al disolverse las Cortes" y={1352} c={RC.navy} s={42} e={golpe(f, t + 10) ? Math.min(golpe(f, t + 10), 1.25) : 0} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. La ventanilla: el robot con los papeles en regla ─────────────────────────────────────────────
export const RefVentanilla: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ta = beats.acaba ?? Math.round(dur * 0.3), t = beats.reg ?? Math.round(dur * 0.7), k = tween(f, ta - 4, t - 6, 0, 1, easeInOutCubic), b = f >= t - 6 && f < t + 4 ? 50 : 0, sh = shake(f, t, 6, 12, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: ta, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 22px 24px rgba(30,40,60,.32))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={140} y={500} width={800} height={110} rx={20} fill={AZUL} /><T x={540} y={574} s={50}>VENTANILLA 27 · IA</T>
          <rect x={140} y={620} width={800} height={480} fill="#CFE0EE" /><rect x={140} y={620} width={800} height={480} fill="none" stroke="#7F98C0" strokeWidth={12} /><path d="M200 640 L330 640 L200 860Z" fill="#fff" opacity={0.35} />
          <clipPath id="ve"><rect x={146} y={600} width={788} height={494} /></clipPath>
          <g clipPath="url(#ve)"><Fig fi={FIGURAS.funcionario} pose="busto" gesto="serio" x={330} y={900} s={0.6} f={f / 2} /><g transform={`translate(0 ${Math.sin(f / 8) * 5})`}><rect x={620} y={1030} width={220} height={120} rx={40} fill="#8E9BB8" /><RobotIA x={730} y={890} s={0.98} f={f} ojo="#FF6B7E" mira={-10} habla={f > ta && f < t} /></g></g>
          <rect x={140} y={1090} width={800} height={60} rx={8} fill="#8E6741" /><rect x={170} y={1150} width={740} height={270} fill="#7A5635" />
          <g transform={`translate(${760 - k * 220} 1232) rotate(${4 - k * 6})`}><rect x={-210} y={-120} width={420} height={270} rx={12} fill={PAPEL} stroke={GRIS} strokeWidth={4} /><T y={-62} s={36} c={RC.navy}>Fin de la humanidad</T><T y={-18} s={28} c="#4A5670" w={700}>Formulario por triplicado</T>{[0, 1, 2].map((i) => <path key={i} d={`M-170 ${24 + i * 34} H170`} stroke={GRIS} strokeWidth={6} />)}</g>
          <g transform={`translate(540 ${1010 + b})`} opacity={f >= t - 14 && f < t + 8 ? 1 : 0}><rect x={-22} y={-90} width={44} height={90} rx={18} fill="#5C3F25" /><rect x={-84} y={0} width={168} height={44} rx={10} fill="#3B2817" /></g>
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1262, width: 1080 }}><Sello t="EN REGLA" c={VERDE} x={540} y={0} s={92} k={golpe(f, t)} giro={-6} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};
