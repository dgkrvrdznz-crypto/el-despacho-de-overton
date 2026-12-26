// Escenas «referencia» para las apuestas sobre medicamentos (26-12-2026): ruleta con una cápsula por bola, penalti a una
// cápsula, estantería de farmacia con etiquetas de apuesta, ensayo (sin chistes), normas de la empresa, matraz que se
// raja, webs bloqueadas, expediente sin licencia y la máquina de «depende». Eje x=540. Sin logotipos ni cuotas inventadas.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Persona, Aro } from './RefFinal';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', VERDE = '#1E8E3E', AMARILLO = '#F5E84B', ORO = '#C8A85A', AZUL = '#1F45B8', PIEL = '#E8B894', CIAN = '#5FC3D6';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const COL = ['#2F6BFF', '#F2811D', '#7A4FD0', '#1E8E3E', '#C8A85A', '#3AA6A0', '#B7472A'], PELO = ['#4A2F1D', '#1C1F26', '#B9803E', '#7A3B1D'];
const muelle = Easing.out(Easing.back(1.7));
const T: React.FC<{ x?: number; y: number; s: number; c?: string; w?: number; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({ x = 0, y, s, c = '#fff', w = 900, f = UI, a = 'middle', children }) => <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={w} fontSize={s} fill={c}>{children}</text>;
// Cápsula centrada en 0,0, tumbada; l = largo
const Capsula: React.FC<{ l?: number; c?: string }> = ({ l = 200, c = ROJO }) => { const h = l * 0.42, r = h / 2; return <g><path d={`M0 ${-r} H${-l / 2 + r} A${r} ${r} 0 0 0 ${-l / 2 + r} ${r} H0Z`} fill={c} /><path d={`M0 ${-r} H${l / 2 - r} A${r} ${r} 0 0 1 ${l / 2 - r} ${r} H0Z`} fill="#fff" /><path d={`M${-l / 2 + r} ${-r * 0.5} H${l / 2 - r}`} stroke="#fff" strokeWidth={r * 0.26} strokeLinecap="round" opacity={0.55} /><rect x={-l / 2} y={-r} width={l} height={h} rx={r} fill="none" stroke="rgba(20,30,60,.35)" strokeWidth={l * 0.02} /></g>; };
const Ficha: React.FC<{ r?: number; c?: string }> = ({ r = 46, c = ROJO }) => <g><circle r={r} fill={c} stroke="rgba(0,0,0,.25)" strokeWidth={3} />{[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={-r * 0.14} y={-r} width={r * 0.28} height={r * 0.24} fill="#fff" transform={`rotate(${a})`} />)}<circle r={r * 0.62} fill="none" stroke="#fff" strokeWidth={r * 0.06} /><text y={r * 0.26} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={r * 0.74} fill="#fff">$</text></g>;
const Frasco: React.FC<{ c: string }> = ({ c }) => <g><rect x={-46} y={-176} width={92} height={36} rx={9} fill="#fff" stroke="#C6D0E2" strokeWidth={4} /><rect x={-62} y={-144} width={124} height={144} rx={20} fill={c} /><rect x={-62} y={-108} width={124} height={70} fill="#fff" /><path d="M0 -98 V-48 M-25 -73 H25" stroke={c} strokeWidth={15} /></g>;
const Centro: React.FC<{ top: number; children: React.ReactNode }> = ({ top, children }) => <div style={{ position: 'absolute', left: 0, width: 1080, top, display: 'flex', justifyContent: 'center' }}>{children}</div>;
const rel: React.CSSProperties = { position: 'relative' };

// ── 1 y 11. La ruleta: la bola es una cápsula ───────────────────────────────────────────────────────
export const RefRuleta: React.FC<EscenaProps> = ({ dur, beats, p }) => {
  const f = useCurrentFrame(); const fin = !!p.final; const tp = beats.pregunta ?? Math.round(dur * 0.4), t = beats.apuestas ?? Math.round(dur * 0.7); const giro = f * 3.1; const R = 330; const ang = (-f * 5.2 * Math.PI) / 180 + 1; const rr = 262; const N = 16;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={fin ? [{ t: 0, scale: 1.0, y: 34 }, { t: dur, scale: 0.98, y: 34 }] : [{ t: 0, scale: 1.05, y: 20 }, { t: t - 6, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 12 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={1250} width={1600} height={870} fill="#0B5A3A" /><rect x={-260} y={1250} width={1600} height={16} fill={ORO} />
          <g transform="translate(540 870)"><circle r={R + 48} fill="#7A4A1E" /><circle r={R + 48} fill="none" stroke={ORO} strokeWidth={12} /><circle r={R + 8} fill="#22120A" />
            <g transform={`rotate(${giro})`}>{Array.from({ length: N }).map((_, i) => { const a0 = (i / N) * 2 * Math.PI, a1 = ((i + 1) / N) * 2 * Math.PI, m = (a0 + a1) / 2; return <g key={i}><path d={`M0 0 L${Math.cos(a0) * R} ${Math.sin(a0) * R} A${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R}Z`} fill={i % 2 ? VERDE : ROJO} stroke={ORO} strokeWidth={4} /><g transform={`rotate(${(m * 180) / Math.PI + 90}) translate(0 ${-R + 56})`}><T y={0} s={42}>{i % 2 ? 'SÍ' : 'NO'}</T></g></g>; })}</g>
            <circle r={196} fill="#3A2010" /><circle r={196} fill="none" stroke={ORO} strokeWidth={8} /><g transform={`rotate(${-f * 1.4}) scale(1.45)`}><Capsula l={210} /></g>
            <g transform={`translate(${Math.cos(ang) * rr} ${Math.sin(ang) * rr}) rotate(${(ang * 180) / Math.PI + 90})`} style={{ filter: 'drop-shadow(0 6px 6px rgba(0,0,0,.4))' }}><Capsula l={92} c={AMARILLO} /></g></g>
          {/* fichas que caen sobre el tapete */}
          {[[230, 1370, ROJO], [340, 1412, AZUL], [450, 1366, ORO], [630, 1366, '#7A4FD0'], [740, 1412, ROJO], [850, 1370, AZUL]].map(([x, y, c], i) => { const k = tween(f, t - 6 + i * 3, t + 6 + i * 3, i < 2 ? 1 : 0, 1, Easing.bounce); return <g key={i} transform={`translate(${x} ${Number(y) - (1 - k) * 1700})`}>{[0, 1, 2].map((j) => <g key={j} transform={`translate(0 ${-j * 15}) scale(1.15 .95)`}><Ficha c={String(c)} /></g>)}</g>; })}
        </svg>
        {!fin && <Centro top={486}><Pill t="Medicamento contra el cáncer" c="#fff" tc={RC.navy} s={46} style={rel} /></Centro>}
        <Centro top={1204}><Pill t={fin ? '¿Aquí también?' : '¿Lo aprobarán?'} c={AMARILLO} tc={RC.navy} s={64} style={{ ...rel, transform: `scale(${f < tp ? 0 : golpe(f, tp)})` }} /></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. El penalti: el balón es una cápsula ──────────────────────────────────────────────────────────
export const RefGol: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.chute ?? Math.round(dur * 0.4), tg = beats.gol ?? Math.round(dur * 0.65); const k = tween(f, t, tg, 0, 1, Easing.out(Easing.quad)); const corre = tween(f, 0, t, 0, 1); const bx = 520 + k * 210, by = 1330 - k * 560 - Math.sin(k * Math.PI) * 60; const pt = f >= t ? tween(f, t - 2, t + 3) * (1 - tween(f, t + 12, t + 24)) : 0; const red = f >= tg ? Math.exp(-(f - tg) / 14) * 34 : 0;
  return (
    <AbsoluteFill style={{ background: '#CFE6B4' }}>
      <AbsoluteFill style={{ background: 'linear-gradient(#DDEFF8 0%, #EAF4DD 42%, #7DB45A 42.2%, #5E9A42 100%)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.03, y: 0 }, { t: tg, scale: 1.0, y: 0 }, { t: tg + 6, scale: 1.05, y: 20 }, { t: dur, scale: 1.02, y: 10 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={520} width={1600} height={290} fill="#B9C6DE" />{Array.from({ length: 66 }).map((_, i) => <g key={i} transform={`translate(${-20 + (i % 22) * 52} ${600 + Math.floor(i / 22) * 78 - Math.abs(Math.sin(f / 7 + i)) * (f > tg ? 26 : 6)})`}><circle r={18} fill={i % 3 ? PIEL : '#A8703F'} /><path d="M-26 50 V34 Q-26 18 0 18 T26 34 V50Z" fill={COL[i % 7]} /></g>)}
          <rect x={-260} y={806} width={1600} height={1400} fill="#6FAA4E" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-260} y={880 + i * 190} width={1600} height={95} fill="#63A043" />)}
          {/* portería */}
          <g stroke="rgba(255,255,255,.75)" strokeWidth={4}>{Array.from({ length: 15 }).map((_, i) => { const x = 170 + i * 53; const d = Math.exp(-(((x - 730) / 130) ** 2)) * red; return <path key={i} d={`M${x} 600 Q${x + d} 770 ${x} 1040`} fill="none" />; })}{Array.from({ length: 8 }).map((_, i) => <path key={'h' + i} d={`M160 ${620 + i * 56} H920`} />)}</g><path d="M150 1056 V590 H930 V1056" fill="none" stroke="#fff" strokeWidth={26} strokeLinejoin="round" />
          {/* portero */}
          <g transform={`translate(${470 - tween(f, t, t + 14) * 50} 1052) rotate(${-tween(f, t, t + 14) * 52}) scale(1.35)`}><Persona c={AMARILLO} pelo={PELO[2]} /><path d="M-34 -140 L-86 -186 M34 -140 L86 -186" stroke={AMARILLO} strokeWidth={17} strokeLinecap="round" /><circle cx={-88} cy={-188} r={15} fill="#fff" /><circle cx={88} cy={-188} r={15} fill="#fff" /></g>
          {/* quien chuta */}
          <g transform={`translate(${270 + corre * 130} 1440) rotate(${pt * -10}) scale(1.75)`}><Persona c={ROJO} pelo={PELO[1]} anda={f < t ? 0.9 : 0} f={f} />{pt > 0 && <path d={`M12 -50 L${20 + pt * 70} ${-10 - pt * 26}`} stroke="#1B2550" strokeWidth={22} strokeLinecap="round" />}</g>
          <ellipse cx={520 + k * 210} cy={1372} rx={90 * (1 - k * 0.7)} ry={16} fill="rgba(30,60,20,.3)" /><g transform={`translate(${bx} ${by}) rotate(${-18 + k * 700}) scale(${1.25 - k * 0.35})`}><Capsula l={190} /></g>
        </svg>
        <Centro top={1424}><Pill t="La apuesta: ¿se aprueba o no?" c={RC.navy} s={40} style={{ ...rel, transform: `scale(${golpe(f, tg)})` }} /></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. La farmacia de las apuestas ──────────────────────────────────────────────────────────────────
export const RefEstanteria: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.cifra ?? Math.round(dur * 0.4), ta = beats.anos ?? Math.round(dur * 0.75); const n = Math.round(250 * tween(f, t - 10, t + 18, 0, 1, Easing.out(Easing.cubic))); const sh = shake(f, t + 18, 6, 12, 12);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 10 }, { t: t + 16, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={500} width={780} height={960} rx={26} fill="#fff" stroke="#B4C2DB" strokeWidth={10} /><rect x={150} y={500} width={780} height={120} rx={26} fill={VERDE} /><rect x={150} y={580} width={780} height={40} fill={VERDE} /><T x={540} y={584} s={62}>FARMACIA</T>{[212, 868].map((x) => <path key={x} d={`M${x} 530 V594 M${x - 32} 562 H${x + 32}`} stroke="#fff" strokeWidth={20} />)}
          {[0, 1, 2].map((r) => <g key={r}><rect x={160} y={850 + r * 256} width={760} height={24} fill="#C3CFE3" />{[0, 1, 2, 3].map((k) => { const i = r * 4 + k; const e = tween(f, i * 2 - 14, i * 2 - 2, 0, 1, muelle); const g = golpe(f, 14 + i * 4); const bal = Math.sin(f / 8 + i) * 7; return <g key={k} transform={`translate(${256 + k * 189} ${850 + r * 256}) scale(${e * 1.1})`}><Frasco c={COL[(i * 3) % 7]} /><g transform={`translate(-46 -30) rotate(${bal}) scale(${g})`}><path d="M0 0 L20 -20 H92 V44 H20Z" fill={AMARILLO} stroke="#B9A92A" strokeWidth={4} /><circle cx={17} cy={12} r={6} fill="#B9A92A" /><T x={56} y={24} s={30} c={RC.navy}>{i % 2 ? 'SÍ' : 'NO'}</T></g></g>; })}</g>)}
        </g></svg>
        <Centro top={920}><div style={{ position: 'relative', opacity: f >= t - 10 ? 1 : 0, transform: `scale(${golpe(f, t - 10)})`, background: ROJO, color: '#fff', borderRadius: 34, padding: '14px 46px 22px', textAlign: 'center', fontFamily: UI, fontWeight: 900, boxShadow: '0 20px 40px rgba(20,30,60,.35)' }}><div style={{ fontFamily: MONO, fontSize: 170, lineHeight: 1 }}>+{n}</div><div style={{ fontSize: 44 }}>apuestas sobre fármacos</div></div></Centro>
        <Centro top={1392}><Pill t="Estudio citado por The New York Times" c={RC.navy} s={34} style={{ ...rel, opacity: tween(f, ta - 8, ta) }} /></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. El ensayo, con pacientes (sin chistes) ───────────────────────────────────────────────────────
export const RefEnsayo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const te = beats.ensayos ?? Math.round(dur * 0.55), t = beats.pacientes ?? Math.round(dur * 0.75); const luz = tween(f, t - 8, t + 10, 0, 1, easeInOutCubic); const gota = (f % 40) / 40; const pan = tween(f, 0, 12, 0, 1, muelle);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.02, y: 0 }, { t: te, scale: 1.0, y: 0 }, { t: dur, scale: 1.07, y: -36 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={150} y={500} width={780} height={960} rx={20} fill="#2A4078" /><rect x={150} y={1330} width={780} height={130} fill="#1A2C60" />
          <ellipse cx={540} cy={1240} rx={400} ry={260} fill="#FFE9B8" opacity={0.08 + luz * 0.24} />
          {/* pantalla de la web, en la pared */}
          <g transform={`translate(540 700) scale(${pan})`} opacity={1 - luz * 0.55}><rect x={-330} y={-160} width={660} height={300} rx={26} fill="#0A1230" stroke="#5B72B8" strokeWidth={9} /><T y={-88} s={42} c="#B9C7F2" w={700}>Ensayo clínico · fase avanzada</T><T y={-22} s={54}>¿Tendrá éxito?</T>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 150} 62)`}><rect x={-130} y={-46} width={260} height={92} rx={20} fill={s < 0 ? VERDE : ROJO} /><T y={18} s={54}>{s < 0 ? 'SÍ' : 'NO'}</T></g>)}</g>
          {/* cama, gotero y paciente */}
          <g transform="translate(0 -10)"><path d="M800 1420 V940 M770 940 H850" stroke="#D9E1F0" strokeWidth={14} strokeLinecap="round" /><rect x={812} y={950} width={76} height={120} rx={18} fill="rgba(210,235,255,.85)" /><rect x={812} y={1000} width={76} height={70} rx={18} fill={CIAN} /><path d="M850 1070 V1120 Q850 1220 640 1236" stroke="#BFE3EE" strokeWidth={7} fill="none" /><circle cx={850} cy={1078 + gota * 40} r={6} fill="#fff" />
            <rect x={196} y={1090} width={26} height={310} rx={12} fill="#D9E1F0" /><rect x={736} y={1210} width={24} height={190} rx={12} fill="#D9E1F0" /><rect x={210} y={1290} width={540} height={60} rx={20} fill="#D9E1F0" />
            <g transform="rotate(-24 330 1220)"><rect x={226} y={1190} width={220} height={80} rx={36} fill="#fff" /></g>
            <circle cx={356} cy={1130} r={62} fill={PIEL} /><path d="M294 1124 Q296 1058 356 1060 Q418 1058 418 1124 Q392 1096 356 1098 Q318 1096 294 1124Z" fill="#7FA6D6" /><path d="M334 1140 q8 7 16 0 M366 1140 q8 7 16 0" stroke="#3A2A20" strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d={`M330 1200 Q420 ${1172 + Math.sin(f / 22) * 5} 540 1204 Q690 1216 744 1262 V1320 H300 Q296 1240 330 1200Z`} fill="#8FB1E6" /><path d="M440 1200 Q560 1208 640 1238" stroke={PIEL} strokeWidth={26} strokeLinecap="round" fill="none" /></g>
        </svg>
        <Centro top={1392}><Pill t="16 de julio de 2026 · con todos ya inscritos" c="#fff" tc={RC.navy} s={34} style={{ ...rel, opacity: tween(f, 4, 14) }} /></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. Lo que dice la empresa ───────────────────────────────────────────────────────────────────────
export const RefNormas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tu = beats.util ?? Math.round(dur * 0.35), tn = beats.nadie ?? Math.round(dur * 0.6), t = beats.jugar ?? Math.round(dur * 0.85); const baja = tween(f, tn - 4, tn + 10, 0, 1, Easing.bounce); const sh = shake(f, t, 6, 12, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 10 }, { t: tn, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <div style={{ position: 'absolute', left: 170, top: 510, width: 740, height: 440, background: '#FFFDF4', borderRadius: 12, boxShadow: '0 26px 40px rgba(60,40,10,.4)', padding: '34px 48px', fontFamily: UI, color: RC.tinta }}>
          <div style={{ fontWeight: 800, fontSize: 32, color: AZUL }}>LA VERSIÓN DE LA EMPRESA</div><div style={{ fontFamily: SERIF, fontSize: 88, lineHeight: 1.1 }}>Información útil</div>
          <svg width={640} height={200} style={{ overflow: 'visible' }}><path d="M0 180 H640 M0 180 V0" stroke="#C9C3B0" strokeWidth={8} />{[60, 100, 82, 130, 118, 160].map((h, i) => <rect key={i} x={40 + i * 100} y={180 - h * tween(f, tu - 8 + i * 3, tu + 6 + i * 3, 0.12, 1, muelle)} width={62} height={h * tween(f, tu - 8 + i * 3, tu + 6 + i * 3, 0.12, 1, muelle)} rx={8} fill={i % 2 ? AZUL : CIAN} />)}</svg>
        </div>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 14px 9px rgba(60,40,10,.3))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          {/* mesa de juego y barrera */}
          <g transform="translate(790 1330)"><ellipse rx={150} ry={64} fill="#0B5A3A" stroke="#7A4A1E" strokeWidth={16} /><rect x={-24} y={50} width={48} height={80} fill="#7A4A1E" /><g transform="translate(-54 -10) scale(.9 .6)"><Ficha /></g><g transform="translate(40 -16) scale(.9 .6)"><Ficha c={AZUL} /></g><g transform="translate(-2 22) scale(.9 .6)"><Ficha c={ORO} /></g></g>
          {[['#fff', 0], ['#7FD0C0', 1], ['#8FB1E6', 3]].map(([c, q], i) => <g key={i} transform={`translate(${220 + i * 125 + tween(f, 0, tn, -40, 0)} ${1446}) scale(1.36)`}><Persona c={String(c)} pelo={PELO[Number(q)]} anda={f < tn ? 0.6 : 0} f={f + i * 9} />{i === 0 && <path d="M-15 -146 V-112 Q0 -96 15 -112 V-146" stroke="#2B3A6E" strokeWidth={6} fill="none" />}{i === 1 && <path d="M-10 -120 H10 M0 -130 V-110" stroke="#fff" strokeWidth={7} />}</g>)}
          <g transform="translate(610 1440)"><rect x={-22} y={-340} width={44} height={350} rx={12} fill="#2B3A6E" /><g transform={`translate(0 -168) rotate(${(1 - baja) * 62})`}><rect x={-470} y={-22} width={480} height={44} rx={20} fill="#fff" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-450 + i * 94} y={-22} width={48} height={44} fill={ROJO} />)}</g></g>
        </g></svg>
        <Centro top={1000}><Pill t="Personal, reguladores y pacientes: fuera" c={ROJO} s={38} style={{ ...rel, transform: `scale(${golpe(f, t)})` }} /></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. El matraz y la moneda ────────────────────────────────────────────────────────────────────────
export const RefMatraz: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tl = beats.llama ?? Math.round(dur * 0.6), t = beats.violacion ?? Math.round(dur * 0.7); const cae = tween(f, tl - 6, t, 0, 1, Easing.in(Easing.quad)); const roto = f >= t; const sh = shake(f, t, 10, 18, 16); const g = tween(f, t, t + 8); const baja = tween(f, t + 2, t + 40); const h = 1 - baja * 0.62; const burb = (i: number) => (f * 2.4 + i * 47) % 260;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 20 }, { t: tl, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 10 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={-260} y={1380} width={1600} height={740} fill="#C3CFE3" /><rect x={-260} y={1380} width={1600} height={14} fill="#A9B8D3" />
          {/* gradilla y microscopio a los lados */}
          <g transform="translate(232 1380)"><rect x={-84} y={-120} width={168} height={26} rx={8} fill="#7A4A1E" /><rect x={-84} y={-24} width={168} height={24} rx={8} fill="#7A4A1E" />{[-52, 0, 52].map((x, i) => <g key={x}><path d={`M${x - 17} -210 V-40 Q${x} -10 ${x + 17} -40 V-210Z`} fill="rgba(255,255,255,.8)" stroke="#9FB0CC" strokeWidth={5} /><path d={`M${x - 13} ${-120 + Math.sin(f / 10 + i) * 6} V-42 Q${x} -18 ${x + 13} -42 V${-120 - Math.sin(f / 10 + i) * 6}Z`} fill={COL[i]} /></g>)}</g>
          <g transform="translate(850 1380)"><rect x={-86} y={-28} width={172} height={28} rx={10} fill="#2B3A6E" /><path d="M30 -28 Q96 -120 34 -222" stroke="#2B3A6E" strokeWidth={30} fill="none" /><g transform="rotate(-20 -10 -200)"><rect x={-40} y={-320} width={62} height={190} rx={16} fill="#5B72B8" /><rect x={-30} y={-352} width={42} height={40} rx={8} fill="#22305F" /><rect x={-26} y={-134} width={34} height={36} rx={6} fill="#C8A85A" /></g><rect x={-80} y={-84} width={110} height={14} fill="#22305F" /></g>
          {/* matraz */}
          <g transform="translate(540 1380)"><clipPath id="mtz"><path d="M-52 -520 V-330 L-204 -56 Q-226 0 -166 0 H166 Q226 0 204 -56 L52 -330 V-520Z" /></clipPath><path d="M-52 -520 V-330 L-204 -56 Q-226 0 -166 0 H166 Q226 0 204 -56 L52 -330 V-520Z" fill="rgba(255,255,255,.78)" />
            <g clipPath="url(#mtz)"><rect x={-240} y={-250 * h} width={480} height={260} fill={roto ? '#8E7AB8' : CIAN} />{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-120 + i * 30} cy={-burb(i) * h} r={8 + (i % 3) * 4} fill="#fff" opacity={0.6} />)}{roto && <g transform="translate(20 -54)"><Ficha r={62} /></g>}</g>
            <path d="M-52 -520 V-330 L-204 -56 Q-226 0 -166 0 H166 Q226 0 204 -56 L52 -330 V-520" fill="none" stroke="#5B72B8" strokeWidth={13} strokeLinejoin="round" /><rect x={-74} y={-546} width={148} height={34} rx={14} fill="#5B72B8" />
            {roto && <path d="M34 -40 L-20 -120 L30 -170 L-34 -250 L10 -310 M-20 -120 L-110 -106 L-150 -40 M30 -170 L110 -150 L150 -70" stroke="#22305F" strokeWidth={9} fill="none" strokeLinejoin="round" strokeDasharray={900} strokeDashoffset={900 * (1 - g)} />}
            {roto && <path d={`M150 -14 Q${200 + baja * 90} -8 ${210 + baja * 110} 16 H${-190 - baja * 90} Q-190 -6 -150 -8Z`} fill="#8E7AB8" />}
            {!roto && <g transform={`translate(${Math.sin(cae * 6) * 8} ${-770 + cae * 520 - (f < tl - 6 ? Math.abs(Math.sin(f / 9)) * 16 : 0)}) scale(${1 - cae * 0.28})`}><Ficha r={72} /></g>}</g>
        </g></svg>
        <div style={{ position: 'absolute', left: 160, top: 522, width: 760, opacity: roto ? 1 : 0, transform: `scale(${golpe(f, t)})`, background: '#fff', borderRadius: 26, padding: '22px 30px 24px', textAlign: 'center', boxShadow: '0 18px 36px rgba(20,30,60,.28)' }}><div style={{ fontFamily: SERIF, fontSize: 66, lineHeight: 1.04, color: ROJO }}>«Una violación de la conducta científica»</div><div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: RC.navy, marginTop: 10 }}>Robert Califf, exdirector de la FDA, al NYT</div></div>
        <Centro top={1424}><Pill t="FDA: agencia del medicamento de EE. UU." c={RC.navy} s={34} style={{ ...rel, opacity: tween(f, 6, 16) }} /></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Las dos webs, bloqueadas ─────────────────────────────────────────────────────────────────────
export const RefBloqueadas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = [beats.bloquear ?? Math.round(dur * 0.5), beats.webs ?? Math.round(dur * 0.75)]; const sh = shake(f, t[0], 9, 14, 14);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 14 }, { t: t[0], scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>{['Kalshi', 'Polymarket'].map((n, i) => { const b = tween(f, t[i] - 4, t[i] + 6, 0, 1, Easing.bounce); const e = tween(f, i * 6 - 10, i * 6 + 4, 0.3, 1, muelle); return <g key={n} transform={`translate(540 ${720 + i * 420}) scale(${e})`}>
          <rect x={-380} y={-180} width={760} height={360} rx={26} fill="#fff" /><path d="M-380 -110 V-154 Q-380 -180 -354 -180 H354 Q380 -180 380 -154 V-110Z" fill="#D9E1F0" />{[ROJO, '#F2C53D', VERDE].map((c, k) => <circle key={k} cx={-344 + k * 38} cy={-145} r={12} fill={c} />)}<rect x={-220} y={-166} width={560} height={42} rx={21} fill="#fff" /><T x={60} y={-134} s={30} c="#6B7590" w={700}>{n}</T>
          <T y={-44} s={52} c={RC.navy}>¿Se aprobará?</T>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 170} 60)`}><rect x={-140} y={-52} width={280} height={104} rx={20} fill={s < 0 ? VERDE : ROJO} opacity={0.9} /><T y={20} s={58}>{s < 0 ? 'SÍ' : 'NO'}</T></g>)}
          <clipPath id={'pers' + i}><rect x={-380} y={-108} width={760} height={288} /></clipPath><g clipPath={`url(#pers${i})`}><g transform={`translate(0 ${-300 * (1 - b)})`}><rect x={-380} y={-110} width={760} height={292} fill="#8792A8" />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M-380 ${-70 + k * 46} H380`} stroke="#6B778F" strokeWidth={7} />)}</g></g>
          {f >= t[i] && <g transform={`translate(0 40) rotate(-4) scale(${golpe(f, t[i])})`}><rect x={-290} y={-76} width={580} height={146} rx={22} fill="#fff" stroke={ROJO} strokeWidth={14} /><T y={30} s={86} c={ROJO}>BLOQUEADA</T></g>}</g>; })}</g></svg>
        <Centro top={1376}><Pill t="Ministerio de Consumo · 26 de mayo de 2026" c={AMARILLO} tc={RC.navy} s={36} style={{ ...rel, opacity: tween(f, 6, 16) }} /></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. El expediente: no es por lo que crees ────────────────────────────────────────────────────────
export const RefLicencia: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tn = beats.no ?? Math.round(dur * 0.45), t = beats.licencia ?? Math.round(dur * 0.8); const x = tween(f, tn, tn + 8); const sh = shake(f, t, 9, 16, 14); const lupa = tween(f, tn + 6, t - 4, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 14 }, { t: tn, scale: 1.0, y: 0 }, { t: dur, scale: 1.04, y: -10 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(10px 18px 12px rgba(60,40,10,.35))' }}>
          <path d="M150 560 H430 L480 500 H930 V1450 H150Z" fill="#D9A441" /><rect x={190} y={590} width={700} height={830} rx={10} fill="#FFFDF4" /><T x={540} y={676} s={60} c={RC.tinta}>EXPEDIENTE</T><T x={540} y={728} s={32} c="#6B7590" w={700}>Motivo del bloqueo</T>
          <g transform="translate(240 860)"><rect y={-60} width={600} height={170} rx={20} fill="#F2EBD8" /><rect x={30} y={-24} width={96} height={96} rx={14} fill="#fff" stroke={RC.tinta} strokeWidth={8} /><T x={160} y={46} s={62} c={RC.tinta} a="start">Los pacientes</T><path d="M150 28 H560" stroke={ROJO} strokeWidth={14} strokeLinecap="round" strokeDasharray={410} strokeDashoffset={410 * (1 - x)} /></g>
          <g transform="translate(240 1080)"><rect y={-60} width={600} height={170} rx={20} fill={f >= t ? '#FBE3E6' : '#F2EBD8'} /><rect x={30} y={-24} width={96} height={96} rx={14} fill="#fff" stroke={RC.tinta} strokeWidth={8} />{f >= t ? <><T x={160} y={46} s={62} c={RC.tinta} a="start">Sin licencia</T><path d="M48 26 L72 52 L116 -14" stroke={ROJO} strokeWidth={18} fill="none" strokeLinecap="round" /></> : [0, 1].map((i) => <rect key={i} x={160} y={-6 + i * 44} width={i ? 260 : 380} height={20} rx={10} fill="#D5CCB2" />)}</g>
          {lupa > 0 && f < t + 30 && <g transform={`translate(${780 - lupa * 120} ${900 + lupa * 210})`} opacity={1 - tween(f, t, t + 14)}><circle r={92} fill="rgba(190,220,255,.35)" stroke="#2B3A6E" strokeWidth={20} /><path d="M66 66 L160 160" stroke="#2B3A6E" strokeWidth={34} strokeLinecap="round" /></g>}
          {f >= t && <g transform={`translate(${540 + sh.x} ${1306 + sh.y}) rotate(-4) scale(${golpe(f, t)})`}><rect x={-300} y={-62} width={600} height={124} rx={18} fill="#fff" stroke={ROJO} strokeWidth={13} /><T y={26} s={72} c={ROJO}>FALTA UN PAPEL</T></g>}
        </svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. Europa: depende de la pregunta ───────────────────────────────────────────────────────────────
export const RefPregunta: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const td = beats.depende ?? Math.round(dur * 0.5), t = beats.pregunta ?? Math.round(dur * 0.75); const bal = f < t ? Math.sin(f / 7) * 26 * tween(f, td - 14, td) : Math.sin(f / 5) * 16 * Math.exp(-(f - t) / 16); const e = (i: number) => tween(f, 2 + i * 6, 16 + i * 6, 0, 1, muelle);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 10 }, { t: td, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={1440} width={1600} height={680} fill="#0C1A48" />
          {/* indicador */}
          <g transform="translate(540 800)"><path d="M-300 120 A300 300 0 0 1 0 -180 L0 -100 A220 220 0 0 0 -220 120Z" fill={ROJO} /><path d="M300 120 A300 300 0 0 0 0 -180 L0 -100 A220 220 0 0 1 220 120Z" fill={ORO} /><g transform={`translate(0 120) rotate(${bal})`}><path d="M-16 0 L0 -250 L16 0Z" fill="#fff" /></g><circle cy={120} r={34} fill="#fff" /><g transform="translate(0 116)"><circle cy={4} r={24} fill={AZUL} /></g></g>
          <g transform="translate(540 1006)"><rect x={-250} y={-46} width={500} height={92} rx={24} fill={AZUL} stroke="#5B72B8" strokeWidth={6} /><g transform="translate(-196 0)"><Aro r={26} e={7} giro={f / 60} /></g><T x={34} y={22} s={60}>DEPENDE</T></g>
          {[[290, ROJO, 'Producto', 'financiero', 'Prohibido', 'a particulares'], [790, ORO, 'Una', 'apuesta', 'Ley de', 'cada país']].map(([x, c, a, b, r1, r2], i) => <g key={i} transform={`translate(${x} 1250) scale(${e(i)})`}><rect x={i ? -226 : -150} y={-170} width={376} height={340} rx={26} fill="#fff" /><g transform={`translate(${i ? -38 : 38} 0)`}><rect x={-188} y={-170} width={376} height={150} rx={26} fill={String(c)} /><T y={-104} s={50}>{a}</T><T y={-48} s={50}>{b}</T>{f >= td + 6 + i * 12 ? <g transform={`translate(0 80) scale(${golpe(f, td + 6 + i * 12)}) translate(0 -80)`}><T y={64} s={48} c={RC.navy}>{r1}</T><T y={122} s={48} c={RC.navy}>{r2}</T></g> : <T y={122} s={130} c="#C3CFE3">…</T>}</g></g>)}
          {f >= t && <g transform={`translate(540 700) scale(${golpe(f, t)})`}><circle r={118} fill={AMARILLO} /><T y={70} s={200} c={RC.navy}>?</T></g>}
        </svg>
        <Centro top={496}><Pill t="ESMA, supervisor europeo · 3 de julio" c="#fff" tc={RC.navy} s={36} style={{ ...rel, opacity: tween(f, 2, 12) }} /></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};
