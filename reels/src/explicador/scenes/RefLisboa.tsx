// Escenas «referencia» para la Estrategia de Lisboa (28-12-2026), Fracasos de la UE 5/5: Europa como museo (cerrado al empezar, abierto al
// acabar), la cartela, el tranvía de Lisboa, el tubo de ensayo, las cajas de «todo», los empleos, el salto del récord y la promesa en la vitrina.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Aro } from './RefFinal';
import { Persona, FIGURAS } from '../../biblioteca';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', VERDE = '#1E8E3E', AMARILLO = '#F5E84B', ORO = '#C8A85A', AZUL = '#1F45B8', PAPEL = '#FFFDF4', GRIS = '#B4C2DB', PIEDRA = '#E9E1CC', PIEDRA2 = '#CFC3A4';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const muelle = Easing.out(Easing.back(1.7));
type PP = React.ComponentProps<typeof Persona>;
const Fig: React.FC<PP & { x: number; y: number; s: number }> = ({ x, y, s, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Persona {...p} /></g>;
const T: React.FC<{ x?: number; y: number; s: number; c?: string; w?: number; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({ x = 0, y, s, c = '#fff', w = 900, f = UI, a = 'middle', children }) => <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={w} fontSize={s} fill={c}>{children}</text>;
const Centro: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center' }}>{children}</div>;
const Placa: React.FC<{ t: string; y: number; c?: string; tc?: string; s?: number; e?: number }> = ({ t, y, c, tc, s = 42, e = 1 }) => <Centro y={y}><Pill t={t} c={c} tc={tc} s={s} style={{ position: 'relative', transform: `scale(${e})` }} /></Centro>;
const Sello: React.FC<{ t: string; c: string; x: number; y: number; s?: number; k: number; giro?: number }> = ({ t, c, x, y, s = 60, k, giro = -5 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${k})`, border: `${s * 0.13}px solid ${c}`, borderRadius: 16, color: c, background: 'rgba(255,253,244,.94)', fontFamily: UI, fontWeight: 900, fontSize: s, padding: '4px 26px', whiteSpace: 'nowrap' }}>{t}</div>;
const Fuente: React.FC<{ t: string; y?: number; c?: string }> = ({ t, y = 1444, c = '#4A5670' }) => <Centro y={y}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: c }}>{t}</div></Centro>;
const pulso = (f: number, t: number, a = 0.12) => 1 + (f >= t ? a * Math.exp(-(f - t) / 9) : 0);

// ── 1 y 10. El museo: agrietado y cerrado al empezar, abierto y con gente al acabar ─────────────────
export const RefMuseo: React.FC<EscenaProps> = ({ dur, beats, p }) => {
  const f = useCurrentFrame(), fin = !!p.final, tm = beats.museo ?? Math.round(dur * 0.4), t = beats.tu ?? Math.round(dur * 0.8);
  const grieta = fin ? 0 : tween(f, 0, 14, 0.25, 1), abre = fin ? tween(f, t - 6, t + 10, 0, 1, easeInOutCubic) : 0, sh = shake(f, fin ? t : 2, 7, 12, 12), luz = fin ? 0.35 + 0.65 * abre : 0.2 + 0.05 * Math.sin(f / 5);
  const kT = fin ? 0 : tween(f, t - 5, t + 7, 0, 1, muelle);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 10 }, { t: tm, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 6 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 22px 22px rgba(0,0,0,.35))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={-260} y={1390} width={1600} height={800} fill="#0A1230" />
          {[0, 1, 2].map((i) => <rect key={i} x={150 + i * 26} y={1360 - i * 30} width={780 - i * 52} height={32} fill={i % 2 ? PIEDRA2 : PIEDRA} />)}
          <rect x={214} y={740} width={652} height={560} fill="#1A2C63" />
          <path d="M540 505 L930 690 H150 Z" fill={PIEDRA} /><path d="M540 540 L850 676 H230 Z" fill={PIEDRA2} /><rect x={150} y={690} width={780} height={62} fill={PIEDRA} />
          <g transform="translate(540 636)"><circle r={42} fill={AZUL} /><Aro r={30} e={6} giro={f / 300} /></g>
          <T x={540} y={738} s={50} c={RC.navy}>MUSEO DE EUROPA</T>
          <rect x={372} y={800} width={336} height={500} fill="#0C1738" /><rect x={372} y={800} width={336} height={500} fill="#F5DF8E" opacity={luz * 0.8} />
          <g transform="translate(540 1040)"><rect x={-92} y={120} width={184} height={140} fill={PIEDRA} /><rect x={-108} y={106} width={216} height={24} rx={6} fill={ORO} /><circle cy={0} r={78} fill={AZUL} /><g transform={`rotate(${f / 3})`}><Aro r={52} e={11} /></g><rect x={-100} y={-104} width={200} height={210} rx={10} fill="rgba(190,220,255,.20)" stroke="#CFE2FF" strokeWidth={5} /><path d="M-76 -82 L-20 -82 L-76 -10Z" fill="#fff" opacity={0.35} /></g>
          <g transform={`translate(${372 - 160 * abre} 0)`} opacity={fin ? 1 - abre : 1}>{fin && <><rect x={0} y={800} width={168} height={500} fill="#5B4632" /><rect x={20} y={830} width={128} height={200} fill="#6E563E" /></>}</g>
          <g transform={`translate(${540 + 160 * abre} 0)`} opacity={fin ? 1 - abre : 1}>{fin && <><rect x={0} y={800} width={168} height={500} fill="#5B4632" /><rect x={20} y={830} width={128} height={200} fill="#6E563E" /></>}</g>
          {[214, 296, 716, 798].map((x) => <g key={x}><rect x={x} y={776} width={68} height={500} fill={PIEDRA} />{[14, 32, 50].map((d) => <rect key={d} x={x + d} y={786} width={6} height={480} fill={PIEDRA2} />)}<rect x={x - 8} y={752} width={84} height={26} fill={PIEDRA2} /><rect x={x - 8} y={1274} width={84} height={26} fill={PIEDRA2} /></g>)}
          {!fin && <><path d="M560 508 L528 566 L572 612 L520 676 L566 742 L534 800" fill="none" stroke="#2A2118" strokeWidth={13} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - grieta} />
            <path d="M812 752 L836 860 L806 960 L842 1080" fill="none" stroke="#2A2118" strokeWidth={9} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - grieta} />
            {[0, 1, 2, 3, 4, 5].map((i) => { const c = Math.max(0, f - i * 3); return <rect key={i} x={470 + i * 34 + rnd(i) * 20} y={Math.min(1366, 700 + c * c * 0.9)} width={18 + rnd(i + 4) * 16} height={16} fill={PIEDRA2} transform={`rotate(0)`} />; })}
            <path d="M250 1290 Q540 1360 830 1290" fill="none" stroke={ROJO} strokeWidth={14} />{[250, 830].map((x) => <g key={x}><rect x={x - 9} y={1240} width={18} height={128} fill={ORO} /><circle cx={x} cy={1236} r={16} fill={ORO} /></g>)}</>}
          {fin && (['ciudadana', 'sanitario', 'trabajador', 'ciudadano'] as const).map((k, i) => { const a = tween(f, 0, dur, 0, 1), dx = i < 2 ? -1 : 1; return <Fig key={k} fi={FIGURAS[k]} pose="camina" gesto="sonrisa" giro={-dx * 0.5} x={540 + dx * (330 - (i % 2) * 120 - a * 40)} y={1160} s={0.25} f={f / 2} fase={i * 13} />; })}
        </g></svg>
        {!fin && <Centro y={1088}><div style={{ position: 'relative', opacity: kT > 0 ? 1 : 0, transform: `translateY(${(1 - kT) * 420}px) rotate(-3deg)`, width: 640, background: AMARILLO, borderRadius: 26, padding: '20px 34px 24px', textAlign: 'center', color: RC.navy, fontFamily: UI, fontWeight: 900, boxShadow: '0 24px 40px rgba(0,0,0,.45)', borderLeft: `18px dotted ${RC.navy}`, borderRight: `18px dotted ${RC.navy}` }}><div style={{ fontSize: 40, letterSpacing: '.18em' }}>ENTRADA</div><div style={{ fontSize: 86, lineHeight: 1.05, letterSpacing: '-.04em' }}>La pagas <span style={{ color: ROJO }}>tú</span></div></div></Centro>}
        {fin && <Placa t={f >= t ? 'ABIERTO' : 'CERRADO'} y={806} c={f >= t ? VERDE : ROJO} s={70} e={pulso(f, t, 0.25)} />}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. La cartela: es una exageración, y lo prometido sale del cajón ────────────────────────────────
export const RefCartela: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.prom ?? Math.round(dur * 0.75), tm = beats.mira ?? Math.round(dur * 0.4), k = tween(f, tm - 4, t + 4, 0, 1, easeInOutCubic), sh = shake(f, 8, 6, 10, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: tm, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <div style={{ position: 'absolute', left: 190, width: 700, top: 1010 + (1 - k) * 520, height: 420, background: PAPEL, borderRadius: 10, boxShadow: '0 26px 44px rgba(60,40,10,.42)', textAlign: 'center', color: RC.navy }}>
          <div style={{ marginTop: 34, fontFamily: UI, fontWeight: 800, fontSize: 32, color: AZUL }}>CONSEJO EUROPEO · MARZO DE 2000</div>
          <div style={{ marginTop: 14, fontFamily: SERIF, fontSize: 92, lineHeight: 1 }}>La promesa<br />de Lisboa</div>
          <div style={{ margin: '26px auto 0', width: 520, height: 8, background: GRIS }} /><div style={{ margin: '18px auto 0', width: 420, height: 8, background: GRIS }} />
        </div>
        <div style={{ position: 'absolute', left: 150, width: 780, top: 510, height: 470, background: '#fff', borderRadius: 14, border: `12px solid ${ORO}`, boxSizing: 'border-box', boxShadow: '0 26px 44px rgba(60,40,10,.42)', padding: '34px 40px', textAlign: 'center', color: RC.navy, transform: `translate(${sh.x}px, ${sh.y}px)` }}>
          <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30, letterSpacing: '.12em', color: '#7A6A45' }}>SALA 1 · PIEZA ÚNICA</div>
          <div style={{ marginTop: 16, fontFamily: SERIF, fontSize: 80, lineHeight: 1.02 }}>Europa ha fracasado.<br />Es un museo.</div>
        </div>
        <Sello t="EXAGERACIÓN" c={ROJO} x={540} y={884} s={88} k={Math.min(golpe(f, 2), 1.5)} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. El tranvía de Lisboa sube a «n.º 1 del mundo» ───────────────────────────────────────────────
export const RefTranvia: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ts = beats.ser ?? Math.round(dur * 0.3), t = beats.mundo ?? Math.round(dur * 0.65), td = beats.diez ?? Math.round(dur * 0.85), k = tween(f, 0, t + 6, 0, 1, easeInOutCubic), sh = shake(f, t, 5, 9, 12);
  const yy = (x: number) => 1392 - ((x - 140) / 800) * 250, x = 250 + k * 330;
  const casas = ['#F2B8A0', '#F6D98B', '#A9D3C4', '#F3C6D3', '#BFD0F0', '#F2B8A0', '#F6D98B'];
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: ts, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.03, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <clipPath id="lis"><rect x={140} y={790} width={800} height={640} rx={34} /></clipPath>
          <g clipPath="url(#lis)"><rect x={140} y={790} width={800} height={640} fill="#CFE4F7" /><circle cx={800} cy={890} r={46} fill="#FFE07A" />
            {casas.map((c, i) => { const cx = 140 + i * 118, h = 170 + rnd(i + 3) * 70, b = yy(cx + 118) + 40; return <g key={i}><rect x={cx} y={b - h - 60} width={112} height={h + 120} fill={c} /><path d={`M${cx - 6} ${b - h - 56} L${cx + 56} ${b - h - 104} L${cx + 118} ${b - h - 56}Z`} fill="#C9563C" />{[0, 1].map((a) => [0, 1].map((q) => <g key={`${a}${q}`}><rect x={cx + 18 + a * 46} y={b - h - 34 + q * 74} width={30} height={46} rx={4} fill="#fff" /><rect x={cx + 22 + a * 46} y={b - h - 30 + q * 74} width={22} height={38} fill="#5F7CE0" /></g>))}</g>; })}
            <path d={`M130 ${yy(130)} L950 ${yy(950)} V1440 H130Z`} fill="#8793AC" /><path d={`M130 ${yy(130) + 14} L950 ${yy(950) + 14}`} stroke="#5A6680" strokeWidth={9} /><path d={`M130 ${yy(130) + 46} L950 ${yy(950) + 46}`} stroke="#5A6680" strokeWidth={9} />
            {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={150 + (i % 8) * 104 + (Math.floor(i / 8) % 2) * 50} y={yy(150 + (i % 8) * 104) + 76 + Math.floor(i / 8) * 50} width={60} height={14} rx={6} fill="#9CA8C0" />)}
            <path d={`M130 ${yy(130) - 250} L950 ${yy(950) - 250}`} stroke="#33415F" strokeWidth={5} />
            <g transform={`translate(${x} ${yy(x)}) rotate(-17.3)`}><path d="M0 -206 L22 -246 M0 -206 L-22 -246" stroke="#33415F" strokeWidth={7} /><rect x={-136} y={-206} width={272} height={24} rx={10} fill="#fff" /><rect x={-128} y={-186} width={256} height={172} rx={16} fill="#F6C21C" /><rect x={-128} y={-78} width={256} height={20} fill="#fff" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-110 + i * 57} y={-168} width={47} height={78} rx={6} fill="#2A4186" />)}{[0, 1, 2, 3].map((i) => <circle key={i} cx={-87 + i * 57} cy={-122} r={14} fill={['#F1C7A3', '#C98F62', '#F1C7A3', '#8A5A3A'][i]} />)}<circle cx={-74} cy={-4} r={20} fill="#33415F" /><circle cx={74} cy={-4} r={20} fill="#33415F" /><circle cx={104} cy={-36} r={10} fill="#fff" /><rect x={-60} y={-54} width={120} height={34} rx={6} fill={AZUL} /><T y={-28} s={26}>UE</T></g>
          </g>
          <rect x={140} y={790} width={800} height={640} rx={34} fill="none" stroke={GRIS} strokeWidth={6} />
          <g transform={`translate(806 ${yy(806)})`}><rect x={-5} y={-190} width={10} height={196} fill="#33415F" /><g transform={`translate(0 -190) scale(${f >= t ? pulso(f, t, 0.3) : 1})`}><rect x={-112} y={-104} width={224} height={112} rx={14} fill={ROJO} /><T y={-46} s={52}>N.º 1</T><T y={-10} s={30}>del mundo</T></g></g>
        </g></svg>
        <Centro y={490}><div style={{ position: 'relative', width: 800, boxSizing: 'border-box', background: '#fff', borderRadius: 26, border: `6px solid ${GRIS}`, padding: '12px 10px 26px', textAlign: 'center', color: RC.navy, fontFamily: SERIF, fontSize: 56, lineHeight: 1.04, whiteSpace: 'normal', opacity: tween(f, ts - 12, ts - 2) }}>«la economía basada en el conocimiento más competitiva y dinámica <span style={{ background: f >= t ? AMARILLO : 'transparent' }}>del mundo</span>»</div></Centro>
        <Placa t="Lisboa, marzo de 2000" y={756} c={RC.navy} s={38} />
        <Placa t="Plazo: 10 años" y={1372} c={ROJO} s={56} e={golpe(f, td)} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. El tubo de ensayo: del 1,82 % al 1,9 % en ocho años, con la meta en el 3 % ───────────────────
export const RefProbeta: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t3 = beats.tres ?? Math.round(dur * 0.35), ta = beats.anos ?? Math.round(dur * 0.55), t = beats.ni ?? Math.round(dur * 0.8);
  const anio = 2000 + Math.round(tween(f, ta - 8, t, 0, 8)), v = 1.82 + 0.08 * tween(f, ta, t, 0, 1), y = (n: number) => 1370 - n * 238, ola = Math.sin(f / 7) * 5, sh = shake(f, t, 6, 10, 12);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: t3, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={1392} width={780} height={34} rx={10} fill={ORO} />
          <clipPath id="tubo"><path d="M430 560 V1290 Q430 1390 540 1390 Q650 1390 650 1290 V560Z" /></clipPath>
          <path d="M430 560 V1290 Q430 1390 540 1390 Q650 1390 650 1290 V560Z" fill="rgba(190,215,255,.16)" />
          <g clipPath="url(#tubo)"><path d={`M420 ${y(v) + ola} Q480 ${y(v) - 12 - ola} 540 ${y(v)} T660 ${y(v) - ola} V1400 H420Z`} fill="#34B36A" />{Array.from({ length: 12 }).map((_, i) => { const h = (f * (1.2 + rnd(i)) + i * 60) % 400; return <circle key={i} cx={450 + rnd(i + 9) * 180} cy={1380 - h} r={5 + rnd(i + 2) * 9} fill="#fff" opacity={1380 - h > y(v) + 16 ? 0.35 : 0} />; })}</g>
          <path d="M430 560 V1290 Q430 1390 540 1390 Q650 1390 650 1290 V560" fill="none" stroke="#DCE8FF" strokeWidth={12} /><rect x={408} y={540} width={264} height={28} rx={14} fill="#DCE8FF" />
          {[1, 2].map((n) => <g key={n}><path d={`M430 ${y(n)} H484`} stroke="#DCE8FF" strokeWidth={7} /><T x={400} y={y(n) + 15} s={42} c="#BFD0F5" a="end">{n} %</T></g>)}
          <g opacity={tween(f, t3 - 8, t3)}><path d={`M330 ${y(3)} H750`} stroke={AMARILLO} strokeWidth={12} strokeDasharray="26 14" strokeDashoffset={-f} /><g transform={`translate(240 ${y(3)}) scale(${pulso(f, t3, 0.3)})`}><rect x={-90} y={-46} width={180} height={92} rx={18} fill={AMARILLO} /><T y={22} s={62} c={RC.navy}>3 %</T></g><T x={850} y={y(3) - 2} s={34} c={AMARILLO}>Meta</T><T x={850} y={y(3) + 36} s={34} c={AMARILLO}>de 2002</T></g>
          <Fig fi={FIGURAS.sanitario} pose="cuerpo" gesto={f >= t ? 'sorpresa' : 'duda'} giro={0.4} mira={0.5} x={250} y={1092} s={0.3} f={f / 2} />
          <Fig fi={FIGURAS.funcionario} pose="cuerpo" gesto={f >= t ? 'tension' : 'serio'} giro={-0.4} mira={-0.5} x={830} y={1092} s={0.3} f={f / 2} fase={20} />
        </g></svg>
        <Centro y={930}><div style={{ position: 'relative', display: 'flex', gap: 330, whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 800, color: '#fff', textAlign: 'center' }}><div style={{ width: 235 }}><div style={{ fontSize: 32, color: '#BFD0F5' }}>Año</div><div style={{ fontSize: 62, lineHeight: 1 }}>{anio}</div></div><div style={{ width: 235 }}><div style={{ fontSize: 32, color: '#BFD0F5' }}>Del PIB</div><div style={{ fontSize: 62, lineHeight: 1 }}>{f >= t ? '1,9 %' : '1,82 %'}</div></div></div></Centro>
        <div style={{ position: 'absolute', left: 0, top: 1262, width: 1080 }}><Sello t="NI UNA DÉCIMA" c={ROJO} x={540} y={0} s={78} k={Math.min(golpe(f, t), 1.6)} giro={-4} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. «Lisboa abarca todo»: la torre de cajas que se cae ───────────────────────────────────────────
const CAJAS = ['Empleo', 'Ciencia', 'Internet', 'Escuelas', 'Empresas', 'Pobreza', 'Medio ambiente'];
export const RefCajas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ti = beats.informe ?? Math.round(dur * 0.2), tt = beats.todo ?? Math.round(dur * 0.45), t = beats.nada ?? Math.round(dur * 0.85), sh = shake(f, t, 9, 14, 14), tb = Math.sin(f / 9) * (f < t ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ background: 'linear-gradient(#F7E7C4 0%, #F3D9A6 73%, #D9B27A 73.2%, #C9A06A 100%)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tt, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 14px 9px rgba(60,40,10,.3))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform="translate(540 1424)"><rect x={-190} y={-44} width={380} height={24} rx={8} fill="#33415F" /><circle cx={-130} cy={-10} r={20} fill="#1B2030" /><circle cx={130} cy={-10} r={20} fill="#1B2030" /></g>
          {CAJAS.map((n, i) => { const e = tween(f, 4 + i * ((tt + 16) / 7) - 8, 4 + i * ((tt + 16) / 7) + 6, 0, 1, muelle), c = Math.max(0, f - t + 3 + i * 0.6), d = i % 2 ? 1 : -1, h = 90, y0 = 1380 - i * h, yc = Math.min(1384 - (i % 3) * 60, y0 + c * c * (0.5 + i * 0.12)), xc = 540 + tb * i * 3 + d * Math.min(c * (5 + i * 1.4), 130 + (i % 4) * 46), g = tb * i * 0.5 + d * Math.min(c * 3, 14 + i * 5); return <g key={n} transform={`translate(${xc} ${yc - (1 - e) * 260}) rotate(${g})`} opacity={e > 0 ? 1 : 0}><rect x={-170} y={-h} width={340} height={h - 4} rx={8} fill={i % 2 ? '#C98F4E' : '#DDA766'} /><rect x={-26} y={-h} width={52} height={h - 4} fill="#EBD0A0" opacity={0.55} /><rect x={-150} y={-h + 20} width={300} height={52} rx={6} fill={PAPEL} /><T y={-h + 59} s={38} c={RC.navy} w={800}>{n}</T></g>; })}
          <Fig fi={FIGURAS.funcionario} pose="cuerpo" gesto={f >= t ? 'sorpresa' : 'tension'} giro={0.4} x={225} y={1088} s={0.34} f={f / 2} energia={1.3} />
          <Fig fi={FIGURAS.diplomatica} pose="cuerpo" gesto={f >= t ? 'sorpresa' : 'duda'} giro={-0.4} x={855} y={1088} s={0.34} f={f / 2} fase={15} />
        </g></svg>
        <Centro y={500}><div style={{ position: 'relative', width: 800, boxSizing: 'border-box', background: PAPEL, borderRadius: 14, padding: '20px 24px 22px', textAlign: 'center', color: RC.navy, boxShadow: '0 20px 36px rgba(60,40,10,.36)' }}><div style={{ fontFamily: SERIF, fontSize: 64, lineHeight: 1.04, minHeight: 134 }}>{f < tt - 8 && <span style={{ display: 'block', paddingTop: 22 }}>{[620, 480].map((w) => <span key={w} style={{ display: 'block', width: w, height: 20, borderRadius: 10, background: GRIS, margin: '0 auto 26px' }} />)}</span>}<span style={{ display: f < tt - 8 ? 'none' : 'inline' }}>«Lisboa abarca todo{f < t - 30 ? '…' : ''}</span> <span style={{ display: f < t - 30 ? 'none' : 'inline' }}>y por tanto no abarca <b style={{ color: ROJO, display: 'inline-block', transform: `scale(${pulso(f, t, 0.3)})` }}>nada</b>»</span></div><div style={{ fontFamily: UI, fontWeight: 800, fontSize: 32, color: AZUL, marginTop: 8, opacity: tween(f, 2, 12) }}>Informe del grupo de Wim Kok, 2004</div></div></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. La defensa: la cola que entra a trabajar ─────────────────────────────────────────────────────
const COLA = ['trabajador', 'ciudadana', 'sanitario', 'abogada', 'ciudadano', 'periodista', 'diplomatica', 'funcionario'] as const;
export const RefEmpleos: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.mill ?? Math.round(dur * 0.65);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: Math.round(t * 0.7), scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <clipPath id="cal"><rect x={140} y={760} width={800} height={660} rx={34} /></clipPath>
          <g clipPath="url(#cal)"><rect x={140} y={760} width={800} height={660} fill="#DCEBFA" /><rect x={140} y={1340} width={800} height={90} fill="#9CA8C0" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={120 + i * 230} y={820 + rnd(i) * 80} width={190} height={600} fill="#C3D3EA" />)}
            <rect x={330} y={800} width={420} height={542} fill={AZUL} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={366 + (i % 4) * 92} y={906 + Math.floor(i / 4) * 74} width={64} height={50} rx={5} fill={f > i * 5 ? '#FFE07A' : '#5F7CE0'} />)}
            <rect x={350} y={822} width={380} height={64} rx={10} fill="#fff" /><T x={540} y={869} s={44} c={AZUL}>SE CONTRATA</T><rect x={460} y={1142} width={160} height={200} fill="#0C1738" /><rect x={466} y={1148} width={148} height={194} fill="#FFE9A8" />
          </g>
          <rect x={140} y={760} width={800} height={660} rx={34} fill="none" stroke={GRIS} strokeWidth={6} />
          <g clipPath="url(#cal)">{COLA.map((k, i) => { const izq = i % 2 === 0, d = ((f * 2.6 + i * 105) % 420) / 420, x = izq ? 120 + d * 420 : 960 - d * 420; return <g key={k} opacity={d > 0.9 ? (1 - d) * 10 : 1}><Fig fi={FIGURAS[k]} pose="camina" gesto="sonrisa" giro={izq ? 0.6 : -0.6} x={x} y={1190} s={0.22} f={f / 2} fase={i * 9} /></g>; })}</g>
        </svg>
        <Centro y={492}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900, color: RC.navy }}>{f < t ? <div style={{ fontSize: 88, lineHeight: 1.1, letterSpacing: '-.03em', marginTop: 50 }}>La defensa</div> : <><div style={{ fontSize: 144, lineHeight: 1.05, letterSpacing: '-.05em', color: VERDE, transform: `scale(${pulso(f, t, 0.3)})` }}>18 millones</div><div style={{ fontSize: 42, color: '#4A5670', marginTop: 4 }}>de empleos antes de la crisis</div></>}</div></Centro>
        <Fuente t="Balance de la Comisión Europea, 2010" />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. El salto del récord ──────────────────────────────────────────────────────────────────────────
export const RefSalto: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.record ?? Math.round(dur * 0.8), k = tween(f, Math.max(0, t - 34), t + 10, 0, 1), sx = 250 + k * 500, sy = 1085 - Math.sin(Math.min(1, k) * Math.PI) * 315;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: Math.max(1, t - 20), scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={140} y={1010} width={800} height={300} rx={20} fill="#22356F" />{Array.from({ length: 33 }).map((_, i) => <circle key={i} cx={180 + (i % 11) * 72 + (Math.floor(i / 11) % 2) * 20} cy={1060 + Math.floor(i / 11) * 80 + Math.sin(f / 5 + i) * (f >= t ? 12 : 4)} r={24} fill={['#5F7CE0', '#F6C21C', '#E58AA0', '#7CC7A8'][i % 4]} opacity={0.75} />)}
          <rect x={140} y={1310} width={800} height={110} fill="#C9563C" />{[0, 1, 2].map((i) => <rect key={i} x={140} y={1334 + i * 30} width={800} height={4} fill="#fff" opacity={0.5} />)}
          <rect x={360} y={1000} width={20} height={400} fill="#DCE8FF" /><rect x={700} y={1000} width={20} height={400} fill="#DCE8FF" /><rect x={352} y={1094} width={376} height={16} rx={8} fill={AMARILLO} />
          <rect x={650} y={1330} width={270} height={84} rx={24} fill="#5F7CE0" />
          <Fig fi={FIGURAS.trabajador} pose={k > 0.05 && k < 0.95 ? 'brazos' : 'cuerpo'} gesto={f >= t - 6 ? 'sonrisa' : 'tension'} x={sx} y={sy} s={0.32} f={f / 2} energia={1.4} />
          {f >= t && Array.from({ length: 34 }).map((_, i) => { const c = f - t; return <rect key={i} x={160 + rnd(i) * 760} y={760 + rnd(i + 40) * 200 + c * (4 + rnd(i + 7) * 5)} width={16} height={24} rx={3} fill={[AMARILLO, '#fff', '#5F7CE0', '#E58AA0'][i % 4]} transform={`rotate(${c * 6 + i * 30} ${160 + rnd(i) * 760} ${760 + rnd(i + 40) * 200 + c * (4 + rnd(i + 7) * 5)})`} opacity={Math.max(0, 1 - c / 60)} />; })}
        </svg>
        <Centro y={496}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900, color: '#fff' }}><div style={{ fontSize: 176, lineHeight: 1, letterSpacing: '-.05em', color: AMARILLO, transform: `scale(${pulso(f, t, 0.16)})` }}>76,1 %</div><div style={{ fontSize: 42, marginTop: 4 }}>de 20 a 64 años trabaja en la UE</div></div></Centro>
        <Placa t="RÉCORD" y={760} c={VERDE} s={64} e={Math.min(golpe(f, t), 1.6)} />
        <Fuente t="Eurostat, 2025 · serie desde 2009" c="#BFD0F5" />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. La promesa, en la vitrina ────────────────────────────────────────────────────────────────────
export const RefVitrina: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), td = beats.dos ?? Math.round(dur * 0.25), tt = beats.tres ?? Math.round(dur * 0.55), t = beats.prom ?? Math.round(dur * 0.85), tapa = tween(f, tt - 6, t, 0, 1, easeInOutCubic), brillo = ((f * 5) % 700) - 100;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ background: 'linear-gradient(#F4EAD6 0%, #EBDCBD 73%, #CDA876 73.2%, #B98F5C 100%)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tt, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(6px 14px 10px rgba(60,40,10,.3))' }}>
          <path d="M540 730 L330 1130 H750Z" fill="#FFF3C4" opacity={0.55} /><rect x={490} y={712} width={100} height={26} rx={10} fill="#33415F" />
          <rect x={360} y={1160} width={360} height={270} fill={PIEDRA} /><rect x={330} y={1130} width={420} height={38} rx={8} fill={ORO} />
          <g transform="translate(540 960)"><rect x={-132} y={-150} width={264} height={310} rx={8} fill={PAPEL} stroke={PIEDRA2} strokeWidth={5} /><T y={-96} s={28} c={AZUL} w={800}>META EN CIENCIA</T><T y={44} s={138} c={RC.navy}>3 %</T><rect x={-86} y={84} width={172} height={8} fill={GRIS} /><rect x={-66} y={108} width={132} height={8} fill={GRIS} /></g>
          <g transform={`translate(0 ${(1 - tapa) * -330})`} opacity={tapa}><rect x={346} y={776} width={388} height={354} rx={12} fill="rgba(190,220,255,.22)" stroke="#9FBCE8" strokeWidth={9} /><clipPath id="vt"><rect x={350} y={780} width={380} height={346} /></clipPath><path clipPath="url(#vt)" d={`M${300 + brillo} 780 l60 0 l-130 350 l-60 0Z`} fill="#fff" opacity={0.45} /></g>
          <path d="M160 1390 Q250 1440 330 1390 M750 1390 Q840 1440 920 1390" fill="none" stroke={ROJO} strokeWidth={13} />{[160, 330, 750, 920].map((x) => <g key={x}><rect x={x - 8} y={1330} width={16} height={100} fill="#A98639" /><circle cx={x} cy={1326} r={14} fill="#A98639" /></g>)}
          <Fig fi={FIGURAS.ciudadana} pose="cuerpo" gesto="duda" giro={0.45} mira={0.6} x={235} y={1108} s={0.32} f={f / 2} /><Fig fi={FIGURAS.sanitario} pose="cuerpo" gesto="serio" giro={-0.45} mira={-0.6} x={845} y={1108} s={0.32} f={f / 2} fase={22} />
        </svg>
        <Centro y={496}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900, color: RC.navy }}><div style={{ fontSize: 150, lineHeight: 1, letterSpacing: '-.05em', color: f >= td ? ROJO : RC.navy, transform: `scale(${pulso(f, td, 0.25)})` }}>{f >= td ? '2,2 %' : 'Ciencia'}</div><div style={{ fontSize: 40, color: '#5B4F38', marginTop: 2 }}>{f >= td ? 'del PIB, en 2025 (Eurostat)' : 'lo que invierte la Unión'}</div></div></Centro>
        <Centro y={1206}><div style={{ position: 'relative', transform: `scale(${Math.min(golpe(f, t), 1.35)})`, background: '#fff', border: `6px solid ${ORO}`, borderRadius: 8, padding: '12px 26px 16px', textAlign: 'center', color: RC.navy }}><div style={{ fontFamily: SERIF, fontSize: 62, lineHeight: 1 }}>Una promesa</div><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, marginTop: 6 }}>UE, 2002 · sin cumplir</div></div></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};
