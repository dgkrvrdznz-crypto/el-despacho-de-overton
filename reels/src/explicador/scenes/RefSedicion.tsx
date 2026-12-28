// Escenas «referencia» para la sedición (28-12-2026, 19:00), política española: el estante del Código Penal con precios, el banquillo, el
// artículo borrado, la votación, el atril de Puigdemont, la caja registradora, el legajo de 1822, la mesa de la política, los carteles y la cena.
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

// ── 1. El estante del Código Penal: a la sedición le ponen la etiqueta de «gratis» ──────────────────
export const RefEstante: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ts = beats.sed ?? Math.round(dur * 0.4), t = beats.gratis ?? Math.round(dur * 0.8), sh = shake(f, t, 7, 12, 12), g = tween(f, t - 5, t + 5, 0, 1, easeInOutCubic);
  const libros = ['Robo', 'Estafa', 'Cohecho', 'Amenazas', 'Fraude', 'Lesiones'];
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 10 }, { t: ts, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 20px rgba(0,0,0,.35))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={500} width={780} height={930} rx={16} fill="#7A5635" /><rect x={176} y={626} width={728} height={780} fill="#4E3521" /><T x={540} y={588} s={62} c="#F4E3B8">CÓDIGO PENAL</T>
          <rect x={176} y={846} width={728} height={24} fill="#8E6741" /><rect x={176} y={1382} width={728} height={24} fill="#8E6741" />
          {libros.map((n, i) => { const x = 196 + i * 117; return <g key={n}><rect x={x} y={656 + rnd(i) * 26} width={104} height={190 - rnd(i) * 26} rx={6} fill={['#2F5BB7', '#A63A4A', '#2E7D5B', '#B9812F', '#5A4A9E', '#33708C'][i]} /><text transform={`translate(${x + 66} ${830}) rotate(-90)`} fontFamily={UI} fontWeight={800} fontSize={34} fill="#fff">{n}</text></g>; })}
          <rect x={290} y={960} width={500} height={422} rx={12} fill={ROJO} /><rect x={290} y={960} width={36} height={422} fill="#A81F37" /><rect x={352} y={1000} width={410} height={4} fill="#fff" opacity={0.5} /><T x={556} y={1106} s={84}>Sedición</T><T x={556} y={1160} s={34} w={700}>Artículo 544</T>
          <path d="M700 960 Q820 900 800 1160" fill="none" stroke="#F4E3B8" strokeWidth={6} />
        </g></svg>
        <div style={{ position: 'absolute', left: 540, top: 1282, transform: `translate(-50%,-50%) translate(${sh.x}px,${sh.y}px) rotate(${-4 + Math.sin(f / 11) * 1.5}deg) scaleX(${Math.max(0.04, Math.abs(1 - 2 * g))}) scale(${pulso(f, t, 0.35)})`, background: g > 0.5 ? AMARILLO : '#fff', borderRadius: 22, border: `8px solid ${RC.navy}`, padding: '10px 40px 16px', textAlign: 'center', color: RC.navy, fontFamily: UI, fontWeight: 900, whiteSpace: 'nowrap', boxShadow: '0 20px 34px rgba(0,0,0,.4)' }}>{g > 0.5 ? <div style={{ fontSize: 124, lineHeight: 1, letterSpacing: '-.04em', color: ROJO }}>GRATIS</div> : <div style={{ fontSize: 74, lineHeight: 1.1 }}>Hasta 15 años</div>}</div>
        <Placa t="En España" y={884} c={AMARILLO} tc={RC.navy} s={50} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. El banquillo: nueve condenados ───────────────────────────────────────────────────────────────
export const RefBanquillo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t9 = beats.nueve ?? Math.round(dur * 0.45), t = beats.trece ?? Math.round(dur * 0.75), sh = shake(f, t, 8, 12, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ background: PARED }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: t9, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 14px 9px rgba(60,40,10,.3))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={500} width={780} height={330} rx={16} fill="#6B4A2C" /><rect x={172} y={522} width={736} height={286} fill="#7F5A37" />
          {[330, 540, 750].map((x, i) => <Fig key={x} fi={FIGURAS[i === 1 ? 'jueza' : 'juez']} pose="busto" gesto="serio" x={x} y={640} s={0.27} f={f / 2} fase={i * 11} />)}
          <rect x={150} y={780} width={780} height={92} rx={8} fill="#8E6741" /><T x={540} y={842} s={46} c="#F4E3B8">TRIBUNAL SUPREMO · 2019</T>
          {Array.from({ length: 9 }).map((_, i) => { const e = tween(f, 2 + i * (t9 / 10), 8 + i * (t9 / 10), 0, 1, muelle), x = 540 + (i - 4) * 84, fila = i % 2; return <g key={i} transform={`translate(${x} ${1310 - fila * 40}) scale(${e})`}><path d="M-46 90 Q-46 -10 0 -10 Q46 -10 46 90Z" fill={['#33415F', '#4A5670'][fila]} /><circle cy={-44} r={34} fill="#D9B28E" /><path d="M-34 -48 Q-30 -84 0 -82 Q30 -84 34 -48 Q0 -66 -34 -48Z" fill={['#4A2F1D', '#2B2B2B', '#8A6A4A'][i % 3]} /></g>; })}
          <rect x={140} y={1340} width={800} height={92} rx={10} fill="#8E6741" /><rect x={140} y={1340} width={800} height={16} fill="#A67C50" />
        </g></svg>
        <Centro y={910}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900, color: RC.navy }}><div style={{ fontSize: f >= t ? 140 : 112, lineHeight: 1, letterSpacing: '-.05em', color: f >= t ? ROJO : RC.navy, whiteSpace: 'nowrap', transform: `scale(${f >= t ? pulso(f, t, 0.25) : pulso(f, t9, 0.2)})` }}>{f >= t ? '13 años' : '9 condenados'}</div><div style={{ fontSize: 38, color: '#5B4F38', marginTop: 4 }}>{f >= t ? 'la pena más alta, con malversación' : 'por sedición'}</div></div></Centro>
        <Placa t="Indultados en 2021" y={1364} c={RC.navy} s={40} e={golpe(f, t + 14) ? Math.min(golpe(f, t + 14), 1.25) : 0} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. El artículo que se borra ─────────────────────────────────────────────────────────────────────
export const RefBorra544: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), td = beats.delito ?? Math.round(dur * 0.45), t = beats.fuera ?? Math.round(dur * 0.75), k = tween(f, td, t + 8, 0, 1), fila = Math.min(3, Math.floor(k * 4)), kk = k >= 1 ? 1 : (k * 4) % 1, gx = 230 + kk * 620, gy = 960 + fila * 92;
  const lineas = ['Son reos de sedición los que, sin', 'estar comprendidos en el delito', 'de rebelión, se alcen pública y', 'tumultuariamente…'];
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: td, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.03, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <div style={{ position: 'absolute', left: 150, top: 510, width: 780, height: 910, background: '#fff', borderRadius: 18, border: `5px solid ${GRIS}`, boxSizing: 'border-box', boxShadow: '0 26px 50px rgba(20,30,60,.22)' }} />
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={150} y={510} width={780} height={96} rx={18} fill={AZUL} /><T x={540} y={574} s={44}>BOE · Ley Orgánica 14/2022</T>
          <T x={540} y={736} s={56} c={RC.navy}>Artículo 544</T><T x={540} y={840} s={92} c={ROJO} f={SERIF} w={400}>Sedición</T>
          {lineas.map((l, i) => <g key={l}><T x={540} y={980 + i * 92} s={48} c={RC.navy} f={SERIF} w={400}>{l}</T><rect x={185} y={930 + i * 92} width={i < fila ? 710 : i === fila ? Math.max(0, gx - 185) : 0} height={76} fill="#fff" />{i < fila && <path d={`M200 ${970 + i * 92} H880`} stroke={GRIS} strokeWidth={3} strokeDasharray="8 16" />}</g>)}
          {f >= t && <rect x={185} y={668} width={710} height={210} fill="#fff" opacity={tween(f, t, t + 8)} />}
          {k > 0 && k < 1 && <g transform={`translate(${gx} ${gy}) rotate(${-18 + Math.sin(f * 1.4) * 7})`}><rect x={-60} y={-40} width={120} height={80} rx={14} fill="#F29AAE" /><rect x={-60} y={-40} width={52} height={80} rx={14} fill="#5F7CE0" /></g>}
          {k > 0 && Array.from({ length: 16 }).map((_, i) => <rect key={i} x={200 + rnd(i) * 660} y={Math.min(1396, 1000 + rnd(i + 5) * 200 + (f - td) * (3 + rnd(i + 9) * 4))} width={18} height={8} rx={4} fill="#F29AAE" opacity={0.8} />)}
        </svg>
        <div style={{ position: 'absolute', left: 0, top: 800, width: 1080 }}><Sello t="SUPRIMIDO" c={ROJO} x={540} y={0} s={108} k={golpe(f, t)} giro={-6} /></div>
        <Placa t="Diciembre de 2022" y={1330} c={RC.navy} s={48} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. La votación: Sánchez la anuncia, Esquerra la vota ────────────────────────────────────────────
export const RefVotos184: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tv = beats.vota ?? Math.round(dur * 0.4), t = beats.cond ?? Math.round(dur * 0.8), k = tween(f, tv - 8, tv + 6, 0, 1, muelle), sh = shake(f, t, 7, 12, 12);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tv, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={500} width={780} height={250} rx={24} fill="#0A1230" stroke={ORO} strokeWidth={8} /><T x={540} y={570} s={38} c="#BFD0F5">CONGRESO · 15-12-2022</T><T x={400} y={706} s={132} c="#4BD07A">SÍ</T><T x={660} y={706} s={132} f={MONO}>184</T>
          {[0, 1].map((i) => { const x = i ? 742 : 338, on = i ? k : 1; return <g key={i} transform={`translate(${x} 0)`} opacity={i ? 0.35 + 0.65 * Math.min(1, k) : 1}><rect x={-188} y={800} width={376} height={600} rx={26} fill={i ? '#6B5317' : '#22356F'} stroke={i ? AMARILLO : '#5F7CE0'} strokeWidth={6} /><clipPath id={`v${i}`}><rect x={-185} y={700} width={370} height={697} rx={24} /></clipPath><g clipPath={`url(#v${i})`}><Fig fi={i ? PERSONAS.junqueras : PERSONAS.sanchez} pose="busto" gesto={i ? 'serio' : 'habla'} x={0} y={1050 + (1 - Math.min(1, on)) * 40} s={0.82} f={f / 2} fase={i * 14} /></g><rect x={-188} y={1290} width={376} height={110} fill={i ? '#4A390F' : RC.navy} /><T y={1338} s={36}>{i ? 'Oriol Junqueras' : 'Pedro Sánchez'}</T><T y={1380} s={29} c="#DCE8FF" w={700}>{i ? 'presidente de ERC' : 'lo anunció el 10-11'}</T></g>; })}
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 858, width: 1080 }}><Sello t="Condenado en 2019" c={ROJO} x={742} y={0} s={33} k={golpe(f, t)} giro={-5} /></div>
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 5. Puigdemont, de vuelta ────────────────────────────────────────────────────────────────────────
export const RefVuelta: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tp = beats.pide ?? Math.round(dur * 0.45), t = beats.conf ?? Math.round(dur * 0.75), sh = shake(f, t, 7, 12, 12), ent = tween(f, 0, 14, 0, 1, muelle);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ background: PARED }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tp, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={760} width={780} height={660} rx={28} fill="#CFE0EE" stroke="#8FA9C6" strokeWidth={6} /><clipPath id="vu"><rect x={153} y={700} width={774} height={717} rx={26} /></clipPath>
          <g clipPath="url(#vu)"><path d="M150 1160 Q300 960 470 1080 T800 1010 T960 1080 V1430 H150Z" fill="#8DB08C" />{[230, 330, 780, 870].map((x, i) => <g key={x} transform={`translate(${x} ${1130 + (i % 2) * 24})`}><path d="M0 -170 Q42 -60 26 40 H-26 Q-42 -60 0 -170Z" fill="#3F6E4C" /></g>)}
            <Fig fi={PERSONAS.puigdemont} pose="atril" gesto={f >= tp ? 'habla' : 'serio'} x={540} y={1020 + (1 - ent) * 90} s={0.62} f={f / 2} energia={1.2} /></g>
        </g></svg>
        <Cita y={498} pie="Carles Puigdemont, 25-12-2026" s={66}>«espíritu combativo, de <span style={{ display: 'inline-block', color: f >= t ? '#fff' : RC.navy, background: f >= t ? ROJO : 'transparent', borderRadius: 10, padding: '0 10px', transform: `scale(${pulso(f, t, 0.2)})` }}>confrontación</span>»</Cita>
        <Placa t="Amnistiado y de vuelta" y={1340} c={RC.navy} s={46} />
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 6. La caja registradora: gratis, no ─────────────────────────────────────────────────────────────
export const RefCaja557: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), to = beats.otros ?? Math.round(dur * 0.15), tn = beats.no ?? Math.round(dur * 0.3), t = beats.cinco ?? Math.round(dur * 0.85), sale = tween(f, tn, t - 4, 0, 1), sh = shake(f, t, 7, 12, 12);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tn, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 20px rgba(0,0,0,.35))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <clipPath id="tk"><rect x={250} y={480} width={580} height={572} /></clipPath>
          <g clipPath="url(#tk)"><g transform={`translate(0 ${(1 - sale) * 560})`}><path d={`M290 500 ${Array.from({ length: 20 }).map((_, i) => `L${302.5 + i * 25} ${i % 2 ? 500 : 516}`).join(' ')} L790 500 V1070 H290Z`} fill={PAPEL} /><T x={540} y={586} s={38} c={RC.navy} f={MONO} w={800}>DESÓRDENES PÚBLICOS</T><T x={540} y={634} s={38} c={RC.navy} f={MONO} w={800}>AGRAVADOS</T><path d="M330 664 H750" stroke={RC.navy} strokeWidth={4} strokeDasharray="12 10" /><T x={330} y={716} s={32} c={RC.navy} f={MONO} w={700} a="start">Multitud organizada</T><T x={330} y={764} s={32} c={RC.navy} f={MONO} w={700} a="start">Orden público grave</T><T x={330} y={812} s={32} c={RC.navy} f={MONO} w={700} a="start">Art. 557</T><path d="M330 842 H750" stroke={RC.navy} strokeWidth={4} strokeDasharray="12 10" /><T x={540} y={956} s={92} c={f >= t ? ROJO : RC.navy}>3 a 5 años</T></g></g>
          <rect x={236} y={1036} width={608} height={36} rx={14} fill="#0A1230" />
          <path d="M210 1060 H870 L930 1420 H150Z" fill="#5F7CE0" /><path d="M210 1060 H870 L878 1106 H202Z" fill="#7F98EC" /><rect x={300} y={1124} width={480} height={104} rx={12} fill="#0A1230" />
          {Array.from({ length: 10 }).map((_, i) => { const on = Math.floor(f / 6) % 10 === i && f < t; return <rect key={i} x={290 + (i % 5) * 104} y={1252 + Math.floor(i / 5) * 70 + (on ? 5 : 0)} width={84} height={52} rx={10} fill={on ? AMARILLO : '#E9EDF7'} />; })}
        </g></svg>
        <Centro y={1132}><div style={{ position: 'relative', fontFamily: MONO, fontWeight: 800, fontSize: 68, color: f >= tn ? '#FF6B7E' : '#4BD07A', whiteSpace: 'nowrap' }}>{f >= t ? '5 AÑOS' : f >= tn ? 'GRATIS, NO' : 'GRATIS'}</div></Centro>
        {f < tn + 8 && <Centro y={600}><div style={{ position: 'relative', opacity: 1 - tween(f, tn - 4, tn + 6), textAlign: 'center', fontFamily: UI, fontWeight: 900, fontSize: 104, lineHeight: 1.05, letterSpacing: '-.04em', color: '#fff' }}>{f >= to - 4 ? <span style={{ color: AMARILLO }}>Los otros<br />dicen…</span> : <>Eso dicen<br />unos</>}</div></Centro>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. El legajo de 1822 ────────────────────────────────────────────────────────────────────────────
export const RefLegajo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.mil ?? Math.round(dur * 0.25), ta = beats.ale ?? Math.round(dur * 0.6), k = tween(f, ta - 6, ta + 8, 0, 1, muelle), sh = shake(f, t, 5, 10, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: t, scale: 1.0, y: 0 }, { t: ta, scale: 1.02, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 18px 14px rgba(60,40,10,.4))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <path d="M170 520 Q350 500 540 520 T910 520 L916 1010 Q730 1026 540 1008 T164 1012Z" fill="#E8D3A2" /><path d="M170 520 Q350 500 540 520 T910 520 L916 1010 Q730 1026 540 1008 T164 1012Z" fill="none" stroke="#B9935A" strokeWidth={8} />
          <T x={540} y={610} s={44} c="#6B4A2C" f={SERIF} w={400}>Primer Código Penal español</T><T x={540} y={810} s={210} c="#5A2A1A" f={SERIF} w={400}>1822</T>
          {[0, 1, 2].map((i) => <path key={i} d={`M260 ${868 + i * 36} q70 -14 140 0 t140 0 t140 0 t140 0`} fill="none" stroke="#A67C50" strokeWidth={5} />)}
          <circle cx={826} cy={940} r={48} fill="#A81F37" /><circle cx={826} cy={940} r={32} fill="none" stroke="#D6566B" strokeWidth={5} />
          <g transform={`translate(${810 + Math.sin(f / 6) * 10} ${690 + Math.cos(f / 6) * 6}) rotate(24)`}><path d="M0 120 Q-34 0 0 -170 Q44 -20 0 120Z" fill="#F4F6FB" stroke="#9CA8C0" strokeWidth={4} /><path d="M0 150 V-150" stroke="#9CA8C0" strokeWidth={5} /></g>
        </g>
          <g transform={`translate(540 ${1240 + (1 - k) * 120})`} opacity={Math.max(0, Math.min(1, k * 2))}><rect x={-390} y={-170} width={780} height={330} rx={22} fill="#fff" /><g transform="translate(-240 -10)"><rect x={-110} y={-84} width={220} height={56} fill="#1B1B1B" /><rect x={-110} y={-28} width={220} height={56} fill="#C8102E" /><rect x={-110} y={28} width={220} height={56} fill="#F2C200" /></g><T x={130} y={-62} s={52} c={RC.navy}>Alemania</T><T x={130} y={4} s={40} c="#4A5670" w={700}>derogó el suyo hace</T><T x={130} y={86} s={70} c={VERDE}>+50 años</T></g>
        </svg>
        <Fuente t="Sánchez en La Moncloa y Maldita.es, 2022" c="#4A3A1E" y={1436} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. Del juzgado a la mesa ────────────────────────────────────────────────────────────────────────
export const RefPolitica: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tp = beats.prob ?? Math.round(dur * 0.4), t = beats.pol ?? Math.round(dur * 0.75), a = tween(f, tp, t, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tp, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.03, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={140} y={790} width={800} height={630} rx={30} fill="#D5E1F3" stroke={GRIS} strokeWidth={6} /><clipPath id="po"><rect x={143} y={720} width={794} height={697} rx={28} /></clipPath>
          <g clipPath="url(#po)">{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={160 + i * 158} y={810} width={130} height={420} rx={8} fill="#C3D3EA" />)}
            <Fig fi={PERSONAS.sanchez} pose="atril" gesto="habla" x={540} y={1060} s={0.62} f={f / 2} /></g>
          {[0, 1].map((i) => { const x = i ? 836 : 244, on = i ? a : 1 - a; return <g key={i} transform={`translate(${x} 1000) scale(${0.85 + 0.2 * on})`} opacity={0.35 + 0.65 * on}><circle r={84} fill={i ? VERDE : ROJO} />{i ? <><rect x={-46} y={-6} width={92} height={14} rx={6} fill="#fff" /><path d="M-32 8 V40 M32 8 V40" stroke="#fff" strokeWidth={9} /><circle cx={-24} cy={-30} r={13} fill="#fff" /><circle cx={24} cy={-30} r={13} fill="#fff" /></> : <><g transform="rotate(-30)"><rect x={-40} y={-34} width={64} height={36} rx={6} fill="#fff" /><rect x={-14} y={0} width={12} height={56} rx={5} fill="#fff" /></g></>}<T y={128} s={34} c={RC.navy}>{i ? 'Política' : 'Juzgado'}</T></g>; })}
        </svg>
        <Cita y={496} pie="Pedro Sánchez, 6-10-2026" s={60}>«Era un problema político que había que resolver <span style={{ background: f >= t ? AMARILLO : 'transparent' }}>desde la política</span>»</Cita>
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 9. Los dos carteles ─────────────────────────────────────────────────────────────────────────────
export const RefCarteles: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tv = beats.otro ?? Math.round(dur * 0.5);
  const lados = [{ fi: PERSONAS.feijoo, n: 'Alberto Núñez Feijóo', a: 'Recuperar la', d: 'SEDICIÓN', z: 64, s: 'programa del PP', t: beats.sed ?? Math.round(dur * 0.25), c: '#2D7FD3', x: 338 }, { fi: PERSONAS.sanchez, n: 'Pedro Sánchez', a: '¿Arrepentido?', d: '«EN ABSOLUTO»', z: 41, s: 'indultos, 6-10-2026', t: beats.resp ?? Math.round(dur * 0.85), c: '#E0483E', x: 742 }];
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tv, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          {lados.map((l, i) => { const e = i ? tween(f, tv - 8, tv + 6, 0, 1, muelle) : 1, k = tween(f, l.t - 6, l.t + 6, 0, 1, muelle); return <g key={l.d} transform={`translate(${l.x} 0)`} opacity={0.35 + 0.65 * Math.min(1, e)}><rect x={-188} y={760} width={376} height={650} rx={26} fill="#22356F" stroke={l.c} strokeWidth={7} /><clipPath id={`ca${i}`}><rect x={-184} y={700} width={368} height={706} rx={24} /></clipPath><g clipPath={`url(#ca${i})`}><Fig fi={l.fi} pose="busto" gesto={f >= l.t - 12 ? 'habla' : 'serio'} x={0} y={1040} s={0.82} f={f / 2} fase={i * 12} /></g><rect x={-188} y={1310} width={376} height={100} fill={RC.navy} /><T y={1374} s={32}>{l.n}</T>
            <g transform={`translate(0 ${650 + (1 - k) * 90}) scale(${k})`}><rect x={-10} y={60} width={20} height={90} fill="#8E6741" /><rect x={-188} y={-130} width={376} height={200} rx={18} fill={PAPEL} stroke={l.c} strokeWidth={10} /><T y={-62} s={29} c="#4A5670" w={800}>{l.a}</T><T y={4} s={l.z} c={RC.navy}>{l.d}</T><T y={48} s={28} c={l.c} w={800}>{l.s}</T></g></g>; })}
        </svg>
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 10. La cena ─────────────────────────────────────────────────────────────────────────────────────
const MESA = ['ciudadana', 'trabajador', 'abogada', 'ciudadano'] as const;
export const RefCena: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tc = beats.cod ?? Math.round(dur * 0.4), t = beats.cena ?? Math.round(dur * 0.8), sh = shake(f, t, 6, 12, 12);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: tc, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={140} y={500} width={800} height={920} rx={34} fill="#7C2F3B" /><rect x={140} y={1220} width={800} height={200} fill="#5A2029" /><rect x={140} y={500} width={800} height={920} rx={34} fill="none" stroke={ORO} strokeWidth={8} />
          <path d="M150 540 Q290 610 410 545 T670 545 T930 540" fill="none" stroke="#2E7D5B" strokeWidth={18} />{Array.from({ length: 13 }).map((_, i) => <circle key={i} cx={180 + i * 60} cy={572 + Math.sin(i * 1.3) * 18} r={11} fill={['#F6C21C', '#fff', '#E58AA0'][(i + Math.floor(f / 12)) % 3]} />)}
          {MESA.map((k, i) => <Fig key={k} fi={FIGURAS[k]} pose="busto" gesto={(Math.floor(f / 14) + i) % 2 ? 'enfado' : 'habla'} giro={i < 2 ? 0.45 : -0.45} x={258 + i * 188} y={1040} s={0.3} f={f / 2} fase={i * 15} energia={1.6} />)}
          <path d="M140 1180 H940 V1290 H140Z" fill="#FBF6EA" /><path d="M140 1290 L170 1330 L200 1290 L230 1330 L260 1290 L290 1330 L320 1290 L350 1330 L380 1290 L410 1330 L440 1290 L470 1330 L500 1290 L530 1330 L560 1290 L590 1330 L620 1290 L650 1330 L680 1290 L710 1330 L740 1290 L770 1330 L800 1290 L830 1330 L860 1290 L890 1330 L920 1290 L940 1316 V1280 H140Z" fill="#FBF6EA" />
          <ellipse cx={540} cy={1206} rx={120} ry={26} fill="#C9D6EC" /><path d="M450 1200 Q470 1120 560 1128 Q640 1136 632 1200Z" fill="#B5672E" /><path d="M620 1150 l44 -30" stroke="#F4E3B8" strokeWidth={14} strokeLinecap="round" />{[250, 380, 710, 830].map((x) => <g key={x}><path d={`M${x - 16} 1130 H${x + 16} L${x + 8} 1170 H${x - 8}Z`} fill="#A81F37" /><path d={`M${x} 1170 V1204 M${x - 14} 1206 H${x + 14}`} stroke="#DCE8FF" strokeWidth={5} /></g>)}
          {MESA.map((k, i) => { const h = Math.max(0, golpe(f, Math.round(6 + i * ((t - 6) / 4)))); return h > 0 && <g key={k} transform={`translate(${258 + i * 188} ${726 + (i % 2) * 74}) scale(${Math.min(1.2, h)})`}><path d="M-88 -52 H88 Q104 -52 104 -36 V22 Q104 38 88 38 H18 L0 70 L-14 38 H-88 Q-104 38 -104 22 V-36 Q-104 -52 -88 -52Z" fill={i % 2 ? AMARILLO : '#fff'} /><T y={10} s={i === 1 || i === 2 ? 38 : 44} c={i % 2 ? RC.navy : ROJO}>{['¡Golpe!', '¡Votar!', '¡Cárcel!', '¡Diálogo!'][i]}</T></g>; })}
        </g></svg>
        <Placa t={f >= t ? 'En la cena, sigue vigente' : 'Fuera del Código Penal'} y={1346} c={f >= t ? ROJO : AZUL} s={50} e={f >= t ? pulso(f, t, 0.12) : 1} />
      </CameraRig>
    </AbsoluteFill>
  );
};
