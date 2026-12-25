// Escenas «referencia» para la Constitución europea de 2005 (24-12-2026): teatro sin estreno, libro desplegable,
// bloque de vecinos, bolas de demolición, etiqueta despegada, fábrica de Lisboa, parlamentos y papeletas irlandesas.
// Personas sin rasgos; sin logotipos ni personas reales.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { entra, tween, clamp, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Aro, Persona } from './RefFinal';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MANO = "'Caveat', cursive";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', ORO = '#C8A85A', PIEL = '#E8B894', AZUL = '#1F45B8';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const PELO = ['#4A2F1D', '#1C1F26', '#B9803E', '#7A3B1D'], COL = ['#2F6BFF', '#F2811D', '#7A4FD0', '#1E8E3E', '#C8A85A', '#3AA6A0', '#B7472A'];
const muelle = Easing.out(Easing.back(1.7));

// Libro de tapa azul (centro 0,0; 420×540). «titulo» en la etiqueta
const Libro: React.FC<{ l1?: string; l2?: string; c?: string; etiqueta?: boolean; giro?: number }> = ({ l1 = 'Constitución', l2 = 'para Europa', c = '#14307F', etiqueta = true, giro = 0 }) => (
  <g><rect x={-196} y={-256} width={420} height={540} rx={16} fill="#0A1A50" /><rect x={-186} y={-250} width={404} height={528} rx={8} fill="#F4EEDC" /><rect x={-210} y={-270} width={420} height={540} rx={16} fill={c} /><rect x={-210} y={-270} width={36} height={540} rx={12} fill="rgba(0,0,0,.25)" /><rect x={-156} y={-246} width={344} height={492} rx={10} fill="none" stroke={ORO} strokeWidth={5} /><g transform="translate(16 -104)"><Aro r={88} e={18} giro={giro} /></g>
    {etiqueta && <g><rect x={-138} y={44} width={308} height={160} rx={10} fill="#FBF8EF" /><text x={16} y={116} textAnchor="middle" fontFamily={SERIF} fontSize={53} fill={RC.tinta}>{l1}</text><text x={16} y={176} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={RC.tinta}>{l2}</text></g>}</g>
);
const Urna: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-130} y={-10} width={260} height={210} rx={12} fill="rgba(214,232,255,.92)" stroke="#fff" strokeWidth={9} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-112 + rnd(i) * 150} y={90 + rnd(i + 4) * 62} width={78} height={46} rx={4} fill={i % 3 ? '#fff' : '#FFF2C9'} stroke="#B9C6DE" strokeWidth={3} transform={`rotate(${(rnd(i + 8) - 0.5) * 50} ${-70 + rnd(i) * 150} 120)`} />)}<rect x={-150} y={-44} width={300} height={46} rx={12} fill={RC.navy} stroke="#fff" strokeWidth={6} /><rect x={-58} y={-30} width={116} height={14} rx={7} fill="#050B22" /></g>;
const Gramofono: React.FC<{ f: number }> = ({ f }) => <g><rect x={-100} y={-70} width={200} height={90} rx={12} fill="#7A4B20" stroke="#4E2E12" strokeWidth={6} /><rect x={-84} y={-54} width={168} height={12} rx={6} fill={ORO} /><ellipse cy={-78} rx={86} ry={20} fill="#1A1A22" /><ellipse cy={-78} rx={22} ry={6} fill={ROJO} /><g transform={`rotate(${Math.sin(f / 7) * 3})`}><path d="M60 -80 Q120 -190 40 -220 L-96 -330 Q-10 -356 118 -276 Q152 -170 84 -80Z" fill={ORO} stroke="#8D7130" strokeWidth={6} strokeLinejoin="round" /><ellipse cx={-6} cy={-290} rx={122} ry={46} fill="#8D7130" transform="rotate(26 -6 -290)" /></g></g>;
const BanderaUE: React.FC<{ f: number; w?: number }> = ({ f, w = 300 }) => { const o = (k: number) => Math.sin(f / 7 + k) * 13; const h = w * 0.66; return <g><rect x={-9} y={-20} width={18} height={h + 250} rx={9} fill="#B9C2D4" /><circle cy={-26} r={17} fill={ORO} /><path d={`M9 0 C${w * 0.35} ${o(0)} ${w * 0.65} ${-o(1)} ${w} ${o(2)} V${h + o(2)} C${w * 0.65} ${h - o(1)} ${w * 0.35} ${h + o(0)} 9 ${h} Z`} fill={AZUL} stroke="#16348F" strokeWidth={4} /><g transform={`translate(${w / 2} ${h / 2 + o(1) * 0.3})`}><Aro r={h * 0.33} e={h * 0.075} /></g></g>; };

// ── 1. Teatro: el libro en escena y el telón que se cierra ──────────────────────────────────────────
export const RefEstreno: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.nunca ?? Math.round(dur * 0.6);
  const cie = tween(f, t - 10, t + 10, 0, 1, easeInOutCubic); const an = 205 + cie * 292; const sh = shake(f, t + 9, 5, 14, 14);
  const cae = tween(f, t - 2, t + 14, 0, 1, muelle), osc = Math.sin((f - t) / 7) * 5 * Math.exp(-Math.max(0, f - t) / 45);
  const telon = (izq: boolean) => { const n = 7, w = an / n; return <g>{Array.from({ length: n }).map((_, i) => { const x = izq ? -50 + i * w : 950 - (i + 1) * w; const y = 1405 + Math.sin(f / 13 + i) * 6; return <path key={i} d={`M${x} 640 H${x + w + 2} V${y} Q${x + w / 2} ${y + 26} ${x} ${y} Z`} fill={i % 2 ? '#A81E36' : '#CB2F48'} />; })}</g>; };
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, y: 10 }, { t: t - 6, scale: 1.02, y: 0 }, { t: t + 12, scale: 1.1, y: 10 }, { t: dur, scale: 1.06, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={-60} y={640} width={1020} height={780} fill="#0B1746" /><polygon points="450,560 90,1420 810,1420" fill="rgba(255,240,170,.20)" /><polygon points="450,560 230,1420 670,1420" fill="rgba(255,240,170,.18)" />
          <rect x={-60} y={1330} width={1020} height={100} fill="#8A5A2B" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${i * 150} 1330 L${i * 180 - 90} 1430`} stroke="#6B4420" strokeWidth={5} />)}
          <ellipse cx={450} cy={1352} rx={270} ry={36} fill="rgba(0,0,0,.35)" /><g transform={`translate(436 ${1050 + Math.sin(f / 14) * 8}) rotate(${Math.sin(f / 25) * 2})`}><Libro giro={f / 120} /></g>
          {telon(true)}{telon(false)}
          <path d={Array.from({ length: 6 }).map((_, i) => `M${-60 + i * 172} 630 h172 q-10 130 -86 130 t-86 -130Z`).join(' ')} fill="#B32540" stroke={ORO} strokeWidth={7} />
          {/* marquesina */}
          <rect x={-70} y={500} width={1040} height={148} rx={20} fill="#122466" stroke={ORO} strokeWidth={10} /><text x={470} y={598} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={66} fill="#fff">GRAN ESTRENO 2005</text>
          {Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={-40 + i * 52} cy={i % 2 ? 640 : 508} r={11} fill={(Math.floor(f / 6) + i) % 3 && cie < 0.8 ? '#FFE27A' : '#7D6A2D'} />)}
          <rect x={-60} y={1428} width={1040} height={34} fill={ORO} />
          {/* público */}
          {Array.from({ length: 18 }).map((_, i) => { const r = Math.floor(i / 6); const p = r === 1 && (i === 8 || i === 9); const x = 20 + (i % 6) * 168 + (r % 2) * 60, y = 1600 + r * 135 + Math.sin(f / 10 + i * 2) * 5; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-72} y={26} width={144} height={190} rx={30} fill="#7A1628" /><path d="M-58 90 Q-58 8 0 8 T58 90Z" fill={p ? AMARILLO : '#3E5DBB'} /><circle cy={-24} r={38} fill={PELO[i % 4]} />{p && i === 9 && <circle cy={-62} r={19} fill={PELO[i % 4]} />}</g>; })}
        </g></svg>
        <div style={{ position: 'absolute', left: 90, top: 760 + (cae - 1) * 560, width: 720, height: 370, transform: `rotate(${osc}deg)`, transformOrigin: '50% -300px', opacity: cae > 0.02 ? 1 : 0 }}><div style={{ position: 'absolute', left: 120, top: -160, width: 10, height: 170, background: ORO }} /><div style={{ position: 'absolute', right: 120, top: -160, width: 10, height: 170, background: ORO }} /><div style={{ position: 'absolute', inset: 0, background: '#fff', border: `14px solid ${ROJO}`, borderRadius: 26, display: 'grid', placeItems: 'center', textAlign: 'center', color: ROJO, fontFamily: UI, fontWeight: 900, fontSize: 118, lineHeight: 1, boxShadow: '0 30px 50px rgba(0,0,0,.4)' }}><div>NUNCA SE<br />ESTRENÓ</div></div></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. Libro desplegable: bandera, himno y ministro ─────────────────────────────────────────────────
export const RefDesplegable: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tb = beats.bandera ?? Math.round(dur * 0.3), th = beats.himno ?? Math.round(dur * 0.5), tm = beats.ministro ?? Math.round(dur * 0.7);
  const k = (t: number) => (f < t - 5 ? 0 : tween(f, t - 5, t + 9, 0.02, 1, muelle));
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.18, y: -40, rot: -1 }, { t: tb, scale: 1.06, y: 0 }, { t: dur, scale: 1.1, y: 10, rot: 0.8 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(18px 28px 18px rgba(60,40,10,.35))' }}>
          <polygon points="-10,1270 440,1210 890,1270 960,1740 440,1690 -80,1740" fill="#14307F" /><polygon points="14,1262 440,1204 440,1664 -48,1712" fill="#FBF6E6" /><polygon points="866,1262 440,1204 440,1664 928,1712" fill="#F3ECD6" /><path d="M440 1204 V1664" stroke="#CDBF97" strokeWidth={9} />
          {[0, 1].map((s) => [0, 1, 2, 3, 4, 5, 6].map((i) => <path key={`${s}${i}`} d={s ? `M${490 + i * 2} ${1330 + i * 48} L${840 + i * 9} ${1372 + i * 48}` : `M${40 - i * 9} ${1372 + i * 48} L${390 - i * 2} ${1330 + i * 48}`} stroke="#C9BD9C" strokeWidth={10} strokeLinecap="round" />))}
          <g transform={`translate(430 1330) scale(1 ${tween(f, tb - 6, tb + 5, 1, 0, Easing.in(Easing.quad))}) translate(0 ${-335 + Math.sin(f / 6) * 7}) rotate(${Math.sin(f / 9) * 2}) scale(1.2)`} opacity={f < tb + 5 ? 1 : 0}><Libro giro={f / 40} /></g>
          <g transform={`translate(110 1330) scale(1 ${k(tb)}) translate(0 -640)`}><BanderaUE f={f} w={360} /></g>
          <g transform={`translate(680 1300) scale(${1.1} ${1.1 * k(th)})`}><Gramofono f={f} /></g>
          {f > th && [0, 1, 2, 3].map((i) => { const u = ((f - th) / 50 + i / 4) % 1; return <g key={i} opacity={1 - u} transform={`translate(${560 + Math.sin(u * 5 + i) * 70 + i * 60} ${960 - u * 260}) scale(1.5)`}><ellipse cx={-10} cy={20} rx={15} ry={11} fill={i % 2 ? ROJO : RC.navy} transform="rotate(-20 -10 20)" /><path d="M4 16 V-36 Q26 -26 24 -4" stroke={i % 2 ? ROJO : RC.navy} strokeWidth={7} fill="none" /></g>; })}
          <g transform={`translate(436 1500) scale(1 ${k(tm)})`}><g transform="translate(0 -150)"><Persona c="#22305F" s={1.75} pelo="#4A2F1D" /><path d="M-10 -285 L10 -285 L6 -190 L0 -178 L-6 -190Z" fill={ROJO} /></g><path d="M-200 -210 H200 L160 60 H-160Z" fill="#8A5A2B" stroke="#5E3B19" strokeWidth={7} /><rect x={-216} y={-236} width={432} height={38} rx={10} fill="#A06A34" /><rect x={-172} y={-170} width={344} height={132} rx={12} fill="#fff" stroke={ORO} strokeWidth={7} /><text y={-112} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={50} fill={RC.navy}>MINISTRO</text><text y={-62} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={36} fill={RC.navy}>de Exteriores</text></g>
        </svg>
        <Pill t="Bandera" c={AZUL} s={46} style={{ left: 170, top: 560, transform: `rotate(-4deg) scale(${golpe(f, tb)})` }} />
        <Pill t="Himno" c={ROJO} s={46} style={{ left: 640, top: 780, transform: `rotate(4deg) scale(${golpe(f, th)})` }} />
        <Pill t="Tratado firmado en Roma · 29-10-2004" c={RC.navy} s={29} style={{ left: 330, top: 1630, transform: 'rotate(1deg)' }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Bloque de vecinos: diez ventanas, cuatro van a votar ─────────────────────────────────────────
export const RefBloque: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame(); const t = beats.casa ?? Math.round(dur * 0.55); const n = Math.round(tween(f, 0, 26, 7200000, 11057563, Easing.out(Easing.cubic))); const vota = [1, 3, 5, 8];
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 30 }, { t: t, scale: 1.02, y: 0 }, { t: dur, scale: 1.09, y: -20 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          {[[-90, 900, 230, '#B9C7E2'], [820, 980, 330, '#AEBEDD']].map(([x, y, w, c], k) => <g key={k}><rect x={x as number} y={y as number} width={w as number} height={1200} fill={c as string} />{Array.from({ length: 18 }).map((_, i) => <rect key={i} x={(x as number) + 26 + (i % 3) * 70} y={(y as number) + 40 + Math.floor(i / 3) * 105} width={42} height={60} fill="#DCE6F6" />)}</g>)}
          <rect x={52} y={808} width={796} height={870} fill="#C06A48" /><rect x={30} y={786} width={840} height={40} rx={8} fill="#8E4730" />{Array.from({ length: 40 }).map((_, i) => <rect key={i} x={64 + (i % 8) * 98 + (Math.floor(i / 8) % 2) * 30} y={840 + Math.floor(i / 8) * 165} width={46} height={12} fill="rgba(255,220,190,.35)" />)}
          {Array.from({ length: 10 }).map((_, i) => { const x = 82 + (i % 5) * 150, y = 880 + Math.floor(i / 5) * 290; const v = vota.includes(i); const o = tween(f, t - 6 + (i % 5) * 2, t + 5 + (i % 5) * 2); return <g key={i}><rect x={x} y={y} width={134} height={200} rx={8} fill={v ? '#FFF0B8' : o > 0.5 ? '#26386F' : '#FFF0B8'} stroke="#fff" strokeWidth={9} /><clipPath id={`v${i}`}><rect x={x + 4} y={y + 4} width={126} height={192} /></clipPath><g clipPath={`url(#v${i})`}>{v ? <g transform={`translate(${x + 60} ${y + 262 + Math.sin(f / 9 + i) * 4})`}><Persona c={COL[i % 7]} s={0.95} pelo={PELO[i % 4]} /><g transform={`translate(42 ${-150 - Math.abs(Math.sin(f / 8 + i)) * 14}) rotate(-8)`}><rect x={-26} y={-20} width={56} height={40} rx={3} fill="#fff" stroke={RC.navy} strokeWidth={4} /><path d="M-26 -20 L2 4 L30 -20" fill="none" stroke={RC.navy} strokeWidth={4} /></g></g> : <g transform={`translate(${x + 67} ${y + 150})`}><rect x={-62} y={0} width={124} height={52} rx={14} fill="#5C76C4" /><rect x={-62} y={-26} width={30} height={76} rx={12} fill="#4A63AE" /><rect x={-34} y={-10} width={90} height={26} rx={13} fill={COL[i % 7]} /><circle cx={-32} cy={-10} r={18} fill={PIEL} />{o > 0.5 && [0, 1].map((k) => { const u = ((f / 44) + k / 2 + i * 0.13) % 1; return <text key={k} x={-6 + u * 40} y={-36 - u * 80} fontFamily={UI} fontWeight={900} fontSize={26 + u * 18} fill="#fff" opacity={1 - u}>z</text>; })}</g>}</g><rect x={x - 8} y={y + 200} width={150} height={16} rx={4} fill="#8E4730" /></g>; })}
          <rect x={360} y={1478} width={180} height={200} rx={10} fill="#5E3B19" /><rect x={376} y={1494} width={148} height={184} fill="#FFE9A8" /><rect x={-260} y={1670} width={1600} height={300} fill="#8FA4C9" /><rect x={-260} y={1662} width={1600} height={20} fill="#6E84AE" />
          {vota.map((_, i) => { const u = tween(f, i * 9, i * 9 + 70, 0, 1, Easing.linear); return <g key={i} transform={`translate(${440 + (1 - Math.pow(1 - u, 1.4)) * (210 - i * 90)} ${1700 + u * 90 + i * 22})`}><Persona c={COL[(i * 2) % 7]} s={1.05} f={f + i * 5} anda={u < 1 ? 1 : 0} pelo={PELO[i % 4]} /></g>; })}
          <g transform="translate(770 1590)"><Urna s={0.92} /></g>
        </svg>
        <div style={{ position: 'absolute', left: 78, top: 512, width: 750, background: '#fff', borderRadius: 30, padding: '12px 20px 20px', textAlign: 'center', fontFamily: UI, boxShadow: '0 22px 44px rgba(20,30,60,.25)', transform: 'rotate(-1.4deg)' }}><div style={{ fontWeight: 900, fontSize: 128, lineHeight: 1.05, color: RC.verde, fontVariantNumeric: 'tabular-nums', letterSpacing: '-.03em' }}>{String(n).replace(/\B(?=(\d{3})+$)/g, '.')}</div><div style={{ fontWeight: 800, fontSize: 38, color: RC.tinta }}>síes · España, 20-02-2005</div></div>
        <Pill t="Abstención: 58,2 %" c={ROJO} s={58} style={{ left: 170, top: 1085, border: '7px solid #fff', transform: `rotate(-4deg) scale(${golpe(f, t + 2)})` }} />
        <div style={{ opacity: 0 }}>{fps}</div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. Dos bolas de demolición: Francia y Países Bajos ──────────────────────────────────────────────
export const RefBolas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t1 = beats.francia ?? Math.round(dur * 0.3), t2 = beats.pb ?? Math.round(dur * 0.75);
  const s1 = shake(f, t1, 8, 20, 20), s2 = shake(f, t2, 8, 26, 26); const roto = f >= t2; const u = tween(f, t2, t2 + 34, 0, 1, Easing.in(Easing.quad));
  const a1 = f < t1 ? interpolate(f, [t1 - 20, t1], [46, -4], { ...clamp, easing: Easing.in(Easing.quad) }) : 7 + 13 * Math.sin((f - t1) / 9) * Math.exp(-(f - t1) / 34);
  const a2 = f < t2 ? interpolate(f, [t2 - 20, t2], [-46, 5], { ...clamp, easing: Easing.in(Easing.quad) }) : 5 - 12 * Math.sin((f - t2) / 9) * Math.exp(-(f - t2) / 34);
  const pieza = (i: number, x: number, y: number, el: React.ReactNode) => { const cae = i === 0 ? tween(f, t1, t1 + 30, 0, 1, Easing.in(Easing.quad)) : u; const d = i === 0 ? -1 : rnd(i) > 0.5 ? 1 : -1; return <g key={i} transform={`translate(${x + d * cae * (60 + rnd(i + 3) * 130)} ${y + cae * Math.max(60, 1520 - y - rnd(i + 5) * 110)}) rotate(${d * cae * (40 + rnd(i + 7) * 70)})`}>{el}</g>; };
  const Bola: React.FC<{ x: number; a: number; fr?: boolean }> = ({ x, a, fr }) => <g transform={`translate(${x} -300) rotate(${a})`}><path d="M0 0 V1160" stroke="#9FB2E6" strokeWidth={14} strokeDasharray="26 10" /><g transform={`translate(0 1280) rotate(${-a})`}><clipPath id={fr ? 'bf' : 'bn'}><circle r={132} /></clipPath><g clipPath={`url(#${fr ? 'bf' : 'bn'})`}>{fr ? <><rect x={-132} y={-132} width={88} height={264} fill="#1F3FA8" /><rect x={-44} y={-132} width={88} height={264} fill="#fff" /><rect x={44} y={-132} width={90} height={264} fill="#D8283F" /></> : <><rect x={-132} y={-132} width={264} height={88} fill="#B3202F" /><rect x={-132} y={-44} width={264} height={88} fill="#fff" /><rect x={-132} y={44} width={264} height={90} fill="#1F3FA8" /></>}<circle cx={46} cy={50} r={150} fill="none" stroke="rgba(0,0,20,.28)" strokeWidth={60} /><circle cx={-46} cy={-52} r={30} fill="rgba(255,255,255,.6)" /></g><circle r={132} fill="none" stroke="#fff" strokeWidth={9} /></g></g>;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 10 }, { t: t1, scale: 1.02, x: 20 }, { t: t2 - 6, scale: 1.05 }, { t: t2 + 6, scale: 1.12, x: -20 }, { t: dur, scale: 1.06 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${s1.x + s2.x} ${s1.y + s2.y})`}>
          <path d="M-60 1560 H1140 V2000 H-60Z" fill="#1F3C93" /><path d="M-60 1560 H1140" stroke="#4F7BEA" strokeWidth={9} />{Array.from({ length: 26 }).map((_, i) => <polygon key={i} points="0,-26 34,6 14,30 -26,22" fill={i % 3 ? '#D9DEEA' : '#AAB6D2'} transform={`translate(${20 + rnd(i) * 1000} ${1620 + rnd(i + 2) * 240}) rotate(${rnd(i + 4) * 360}) scale(${0.7 + rnd(i + 6)})`} opacity={i < 6 ? 1 : i < 12 ? (f > t1 + 20 ? 1 : 0) : f > t2 + 20 ? 1 : 0} />)}
          {/* templo */}
          <rect x={110} y={1500} width={680} height={64} fill="#C5CDE0" /><rect x={140} y={1450} width={620} height={54} fill="#E4E9F4" />
          {[0, 1, 2, 3, 4].map((i) => pieza(i, 210 + i * 120, 1255, <g><rect x={-38} y={-195} width={76} height={390} fill="#F2F5FB" /><path d="M-18 -180 V180 M0 -180 V180 M18 -180 V180" stroke="#C5CDE0" strokeWidth={6} /><rect x={-50} y={-210} width={100} height={28} fill="#D3DAEA" /><rect x={-50} y={182} width={100} height={28} fill="#D3DAEA" /></g>))}
          {pieza(5, 450, 985, <g transform={`rotate(${f > t1 ? tween(f, t1, t1 + 14, 0, -4) : 0})`}><rect x={-345} y={-60} width={690} height={120} fill="#E4E9F4" stroke="#C5CDE0" strokeWidth={6} /><text y={26} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={76} fill={RC.navy}>CONSTITUCIÓN</text></g>)}
          {pieza(6, 450, 850, <g transform={`rotate(${f > t1 ? tween(f, t1, t1 + 14, 0, -4) : 0})`}><polygon points="-380,74 0,-110 380,74" fill="#F2F5FB" stroke="#C5CDE0" strokeWidth={7} /><g transform="translate(0 14)"><circle r={54} fill={AZUL} /><Aro r={38} e={8} giro={f / 60} /></g></g>)}
          {f >= t1 && !roto && <path d="M170 930 L230 985 L200 1040 M320 850 L360 920 L330 960 L380 1010" stroke="#33477F" strokeWidth={9} fill="none" />}
          {[[t1, 190], [t2, 730]].map(([t, x]) => f >= t && f < t + 26 && Array.from({ length: 14 }).map((_, i) => { const k = tween(f, t, t + 26), a = rnd(i + x) * 6.28; return <circle key={`${t}${i}`} cx={x + Math.cos(a) * k * 280} cy={1130 + Math.sin(a) * k * 220} r={(1 - k) * 60 + 6} fill="#DDE4F3" opacity={(1 - k) * 0.85} />; }))}
          <Bola x={205} a={a1} fr /><Bola x={800} a={a2} />
        </g></svg>
        <div style={{ position: 'absolute', left: 60, top: 520, background: '#fff', borderRadius: 24, padding: '8px 30px 14px', fontFamily: UI, transform: `rotate(-3deg) scale(${golpe(f, t1)})`, boxShadow: '0 18px 34px rgba(0,0,0,.35)' }}><div style={{ fontWeight: 900, fontSize: 76, lineHeight: 1.05, color: ROJO }}>54,7 % NO</div><div style={{ fontWeight: 800, fontSize: 31, color: RC.tinta }}>Francia · 29-05-2005</div></div>
        <div style={{ position: 'absolute', left: 330, top: 690, background: '#fff', borderRadius: 24, padding: '8px 30px 14px', fontFamily: UI, transform: `rotate(3deg) scale(${golpe(f, t2)})`, boxShadow: '0 18px 34px rgba(0,0,0,.35)' }}><div style={{ fontWeight: 900, fontSize: 88, lineHeight: 1.05, color: ROJO }}>61,5 % NO</div><div style={{ fontWeight: 800, fontSize: 31, color: RC.tinta }}>Países Bajos · 01-06-2005</div></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. Se despega la etiqueta y la bandera y el himno van a la caja ─────────────────────────────────
export const RefEtiqueta: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tn = beats.nombre ?? Math.round(dur * 0.35), tf = beats.fuera ?? Math.round(dur * 0.65);
  const p = tween(f, tn, tn + 20, 0, 1, easeInOutCubic); const c1 = tween(f, tf - 2, tf + 14, 0, 1, Easing.in(Easing.quad)), c2 = tween(f, tf + 14, tf + 30, 0, 1, Easing.in(Easing.quad)); const sh = shake(f, tf + 14, 5, 10, 10);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.12, y: 20, rot: 1 }, { t: tn + 10, scale: 1.1, y: 30 }, { t: tf + 6, scale: 1.0, y: -10, rot: -0.6 }, { t: dur, scale: 1.05, y: -10, rot: -1 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <g style={{ filter: 'drop-shadow(18px 26px 16px rgba(60,40,10,.4))' }}><g transform="translate(400 920) rotate(-5) scale(1.42)"><Libro etiqueta={false} giro={f / 140} /><rect x={-138} y={44} width={308} height={160} rx={10} fill="#0E2468" stroke="#5C78D6" strokeWidth={4} strokeDasharray="14 10" /><text x={16} y={156} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={84} fill={AMARILLO} opacity={p}>¿?</text>
            <g transform={`translate(${p * 260} ${-p * 170}) rotate(${p * 34} -138 44)`}><rect x={-138} y={44} width={308} height={160} rx={10} fill="#FBF8EF" stroke="#D9CFAF" strokeWidth={3} /><text x={16} y={116} textAnchor="middle" fontFamily={SERIF} fontSize={53} fill={RC.tinta}>Constitución</text><text x={16} y={176} textAnchor="middle" fontFamily={SERIF} fontSize={46} fill={RC.tinta}>para Europa</text><path d={`M170 204 L${170 - 70 * Math.max(0.35, p)} 204 L170 ${204 - 70 * Math.max(0.35, p)}Z`} fill="#D9CFAF" /></g></g></g>
          {/* mano que tira de la etiqueta */}
          <g transform={`translate(${690 + p * 330} ${1220 - p * 120}) rotate(-52) scale(.95)`} opacity={f > tf + 6 ? 1 - tween(f, tf + 6, tf + 14) : 1}><rect x={-16} y={150} width={190} height={420} rx={30} fill="#22305F" /><rect x={-24} y={128} width={206} height={52} rx={18} fill="#fff" /><path d="M0 130 Q-20 60 0 20 L10 -76 Q14 -104 38 -102 Q60 -100 58 -72 L54 0 Q84 -22 98 6 Q128 -10 136 20 Q166 12 168 48 Q170 100 150 130 Z" fill={PIEL} stroke="#C08A62" strokeWidth={5} strokeLinejoin="round" /></g>
          {/* caja */}
          <g transform={`translate(${560 + sh.x} ${1640 + sh.y - tween(f, tf - 16, tf - 4, -500, 0) * 0})`} opacity={tween(f, tf - 14, tf - 6)}>
            <polygon points="-330,-160 330,-160 280,-250 -280,-250" fill="#7D5A30" />
            <g transform={`translate(-150 ${-900 + c1 * 560}) rotate(${-20 + c1 * 8}) scale(.95)`} opacity={f > tf - 4 ? 1 : 0}><BanderaUE f={f} w={270} /></g>
            <g transform={`translate(150 ${-1100 + c2 * 900}) rotate(${18 - c2 * 8}) scale(.95)`} opacity={f > tf + 10 ? 1 : 0}><Gramofono f={f} /></g>
            <polygon points="-330,-160 330,-160 300,200 -300,200" fill="#C99A5B" stroke="#8A6433" strokeWidth={7} /><polygon points="-330,-160 -430,-90 -400,-60 -326,-110" fill="#B78749" /><polygon points="330,-160 430,-90 400,-60 326,-110" fill="#B78749" /><rect x={-40} y={-160} width={80} height={360} fill="rgba(255,240,200,.35)" />
            <g transform="rotate(-3) translate(20 104)"><rect x={-262} y={-120} width={524} height={130} rx={14} fill="#fff" stroke={ROJO} strokeWidth={10} /><text y={-28} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={68} fill={ROJO}>FUERA</text></g>
          </g>
        </svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. Fábrica: las novedades de 2004 pasan por la cinta al Tratado de Lisboa ───────────────────────
export const RefCinta: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t = beats.lisboa ?? Math.round(dur * 0.75); const sh = shake(f, t + 1, 6, 12, 14);
  const H = ['Presidente del Consejo Europeo', 'Iniciativa ciudadana', 'Voto por doble mayoría', 'Personalidad jurídica', 'Más poder al Parlamento'];
  const cinta = (y: number, d: number) => <g><rect x={-80} y={y} width={1240} height={62} rx={31} fill="#2A3A6C" />{Array.from({ length: 17 }).map((_, i) => <g key={i} transform={`translate(${-50 + i * 74} ${y + 31}) rotate(${f * 6 * d})`}><circle r={22} fill="#8E9BB6" /><path d="M-22 0 H22" stroke="#42578F" strokeWidth={6} /></g>)}</g>;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.13, x: 30, y: 60 }, { t: t - 8, scale: 1.02, y: -10 }, { t: t + 5, scale: 1.1, y: -60 }, { t: dur, scale: 1.06, y: -50 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${70 + i * 330} 500)`} opacity={0.55}><rect width={250} height={300} fill="#C9D6EC" /><polygon points="0,0 125,-70 125,0 250,-70 250,0" fill="#B4C4E0" />{[0, 1, 2, 3].map((k) => <rect key={k} x={26 + (k % 2) * 110} y={40 + Math.floor(k / 2) * 110} width={86} height={80} fill="#EAF1FB" />)}</g>)}
          {cinta(905, 1)}
          {[0, 1, 2, 3, 4].map((i) => { const x = -160 + ((f * 7 + i * 262 + 420) % 1310); return <g key={i} transform={`translate(${x} ${790 + Math.sin(f / 5 + i) * 3})`}><rect x={-108} y={-128} width={216} height={240} rx={8} fill="#fff" stroke="#B9C6DE" strokeWidth={5} /><rect x={-108} y={-128} width={216} height={46} rx={8} fill={[AZUL, RC.verde, '#F2811D', '#7A4FD0', ROJO][i]} /><foreignObject x={-98} y={-72} width={196} height={176}><div style={{ fontFamily: UI, fontWeight: 800, fontSize: 30, lineHeight: 1.12, color: RC.tinta, textAlign: 'center' }}>{H[i]}</div></foreignObject></g>; })}
          {/* sale el libro sin nombre y entra el nuevo, por detrás de la máquina */}
          <g transform={`translate(${interpolate(f, [t - 34, t - 6], [310, -420], clamp)} 1212) scale(.98)`}><Libro etiqueta={false} giro={f / 90} /><text x={16} y={170} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={120} fill={AMARILLO}>¿?</text></g>
          <g transform={`translate(${interpolate(f, [t - 30, t - 2], [860, 350], { ...clamp, easing: Easing.out(Easing.cubic) })} 1205) scale(1.04)`}><Libro l1="Tratado" l2="de Lisboa" c={RC.verde} giro={f / 90} /></g>
          {/* máquina */}
          <rect x={590} y={640} width={460} height={846} rx={36} fill="#42578F" stroke="#26376B" strokeWidth={10} /><rect x={572} y={740} width={60} height={210} rx={12} fill="#0E1838" /><rect x={650} y={700} width={250} height={150} rx={18} fill="#0E1838" /><polyline points={Array.from({ length: 22 }).map((_, i) => `${664 + i * 10.5},${775 + Math.sin(f / 3 + i * 0.9) * 42}`).join(' ')} fill="none" stroke="#54E08A" strokeWidth={7} />
          {[0, 1, 2].map((i) => <circle key={i} cx={690 + i * 80} cy={910} r={25} fill={(Math.floor(f / 7) + i) % 3 ? '#7D8BB0' : [AMARILLO, '#54E08A', ROJO][i]} stroke="#fff" strokeWidth={5} />)}
          <g transform={`translate(775 1090) rotate(${f * 3})`}>{[0, 45, 90, 135].map((a) => <rect key={a} x={-112} y={-17} width={224} height={34} rx={8} fill={ORO} transform={`rotate(${a})`} />)}<circle r={82} fill={ORO} /><circle r={34} fill="#42578F" /></g>
          <rect x={760} y={560} width={70} height={100} fill="#26376B" />{[0, 1, 2, 3].map((i) => { const u = (f / 50 + i / 4) % 1; return <circle key={i} cx={795 + Math.sin(u * 6 + i) * 30} cy={550 - u * 200} r={24 + u * 40} fill="#fff" opacity={(1 - u) * 0.75} />; })}
          {cinta(1490, -1)}
          <path d="M-60 1552 H1140 V2000 H-60Z" fill="#B4C4E0" />{[60, 480, 900].map((x) => <rect key={x} x={x} y={1550} width={46} height={410} fill="#6E84AE" />)}{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${40 + i * 215} ${1770 + (i % 2) * 40}) rotate(${(rnd(i) - 0.5) * 8})`}><rect width={180} height={170} fill="#C99A5B" stroke="#8A6433" strokeWidth={6} /><rect x={74} width={32} height={170} fill="rgba(255,240,200,.45)" /></g>)}
        </g></svg>
        <Pill t="Firmado el 13-12-2007" c={AMARILLO} tc={RC.navy} s={46} style={{ left: 130, top: 1610, transform: `rotate(-3deg) scale(${golpe(f, t + 2)})` }} />
        <Pill t="Novedades de 2004" c={RC.navy} s={38} style={{ left: 70, top: 560 }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Dos parlamentos aprueban; la urna, encadenada ────────────────────────────────────────────────
export const RefParlamentos: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const t1 = beats.francia ?? Math.round(dur * 0.2), ts = beats.sin ?? Math.round(dur * 0.5), t2 = beats.pb ?? Math.round(dur * 0.75); const sh = shake(f, ts, 7, 14, 16);
  const Parl: React.FC<{ x: number; fr?: boolean; k: number; nombre: string }> = ({ x, fr, k, nombre }) => <g transform={`translate(${x} 1000)`} opacity={0.35 + 0.65 * k}><rect x={-200} y={-30} width={400} height={40} fill="#C5CDE0" /><rect x={-185} y={-62} width={370} height={34} fill="#E4E9F4" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-170 + i * 74} y={-222} width={44} height={162} fill="#F2F5FB" stroke="#C5CDE0" strokeWidth={4} />)}<rect x={-190} y={-256} width={380} height={38} fill="#E4E9F4" />{fr ? <polygon points="-200,-256 0,-350 200,-256" fill="#F2F5FB" stroke="#C5CDE0" strokeWidth={5} /> : <g>{[-150, 150].map((q) => <g key={q}><rect x={q - 34} y={-330} width={68} height={78} fill="#C98F6B" /><polygon points={`${q - 44},-330 ${q},-410 ${q + 44},-330`} fill="#5C76C4" /></g>)}<rect x={-110} y={-306} width={220} height={52} fill="#C98F6B" /></g>}
    <g transform="translate(0 -352)"><rect x={-5} y={-110} width={10} height={fr ? 112 : 160} fill="#B9C2D4" />{(fr ? ['#1F3FA8', '#fff', '#D8283F'] : ['#B3202F', '#fff', '#1F3FA8']).map((c, i) => fr ? <rect key={i} x={5 + i * 38} y={-108 + Math.sin(f / 7 + i) * 4} width={39} height={74} fill={c} /> : <rect key={i} x={5} y={-108 + i * 25 + Math.sin(f / 7) * 3} width={114} height={25} fill={c} />)}</g>
    <text y={58} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={44} fill="#fff">{nombre}</text></g>;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, x: 40, y: 20 }, { t: ts - 4, scale: 1.02 }, { t: ts + 6, scale: 1.1, y: -50 }, { t: t2 + 6, scale: 1.02, y: 0 }, { t: dur, scale: 1.06 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <path d="M-60 1000 H1140 V2000 H-60Z" fill="#1F3C93" /><path d="M-60 1002 H1140" stroke="#4F7BEA" strokeWidth={8} />
          <Parl x={232} fr k={tween(f, 0, 6, 0.8, 1)} nombre="Francia" /><Parl x={664} k={tween(f, t2 - 6, t2 + 4, 0.25, 1)} nombre="Países Bajos" />
          <g transform={`translate(${440 + sh.x} ${1210 + sh.y}) scale(1.25)`}><Urna />
            {f >= ts - 2 && <g opacity={tween(f, ts - 2, ts + 3)}>{[-1, 1].map((d) => <g key={d} transform={`translate(0 90) rotate(${d * 34}) scale(${tween(f, ts - 2, ts + 7, 1.7, 1)} 1)`}>{Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={-160 + i * 40} rx={26} ry={i % 2 ? 9 : 17} fill="none" stroke="#D7DEEC" strokeWidth={9} />)}</g>)}<g transform="translate(0 92)"><path d="M-30 -24 V-54 A30 30 0 0 1 30 -54 V-24" stroke="#D7DEEC" strokeWidth={13} fill="none" /><rect x={-50} y={-28} width={100} height={84} rx={14} fill={AMARILLO} stroke="#A89A18" strokeWidth={5} /><circle cy={8} r={12} fill={RC.navy} /><rect x={-5} y={10} width={10} height={26} fill={RC.navy} /></g></g>}
          </g>
          {Array.from({ length: 12 }).map((_, i) => { const r = Math.floor(i / 6); return <g key={i} transform={`translate(${70 + (i % 6) * 165 + r * 50} ${1830 + r * 130 + Math.sin(f / 10 + i) * 6})`}><Persona c={['#4A68C8', '#3E5DBB', '#5B79D8'][i % 3]} s={1.3} pelo={PELO[i % 4]} /><g transform={`translate(44 ${-170 - Math.abs(Math.sin(f / 9 + i * 2)) * 24}) rotate(-10)`}><rect x={-30} y={-22} width={62} height={44} rx={3} fill="#fff" /><path d="M-30 -22 L1 4 L32 -22" fill="none" stroke={RC.navy} strokeWidth={4} /></g></g>; })}
        </svg>
        {[[t1, 60], [t2, 492]].map(([t, x]) => <div key={x} style={{ position: 'absolute', left: x, top: 800, background: '#fff', border: `9px solid ${RC.verde}`, color: RC.verde, borderRadius: 16, fontFamily: UI, fontWeight: 900, fontSize: 48, padding: '0 16px', transform: `rotate(-7deg) scale(${golpe(f, t + 2)})`, whiteSpace: 'nowrap' }}>APROBADO</div>)}
        <Pill t="Sin referéndum" c={ROJO} s={64} style={{ left: 165, top: 1392, border: '7px solid #fff', transform: `rotate(-3deg) scale(${golpe(f, ts)})` }} />
        <Pill t="Votan los parlamentos · 2008" c="#fff" tc={RC.navy} s={32} style={{ left: 205, top: 1072 }} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. Irlanda vota dos veces ───────────────────────────────────────────────────────────────────────
export const RefIrlanda: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(); const tn = beats.no ?? Math.round(dur * 0.35), to = beats.otra ?? Math.round(dur * 0.6), ts = beats.si ?? Math.round(dur * 0.8);
  const e2 = tween(f, to - 6, to + 10, 0, 1, Easing.out(Easing.cubic)); const seg = f > to - 6; const tm = seg ? ts : tn; const mx = seg ? 650 : 590, my = seg ? 1075 : 985;
  const cerca = tween(f, tm - 12, tm - 2, 0, 1, easeInOutCubic); const lx = mx + (1 - cerca) * 170 + (f > tm && f < tm + 10 ? Math.sin(f * 1.3) * 26 : 0) + tween(f, tm + 14, tm + 26) * 110, ly = my + (1 - cerca) * 260 + tween(f, tm + 14, tm + 26) * 240;
  const Papeleta: React.FC<{ fecha: string; si: boolean; pct: string; t: number }> = ({ fecha, si, pct, t }) => <div style={{ width: 620, height: 790, background: '#FFFDF6', borderRadius: 12, boxShadow: '0 28px 46px rgba(60,40,10,.42)', padding: '30px 40px', fontFamily: UI, color: RC.tinta, position: 'relative' }}><div style={{ display: 'flex', alignItems: 'center', gap: 18 }}><div style={{ display: 'flex', width: 96, height: 62, boxShadow: '0 0 0 3px #D6DCE8' }}><div style={{ flex: 1, background: '#169B62' }} /><div style={{ flex: 1, background: '#fff' }} /><div style={{ flex: 1, background: '#FF883E' }} /></div><div style={{ fontWeight: 900, fontSize: 50 }}>Irlanda</div><div style={{ marginLeft: 'auto', fontWeight: 800, fontSize: 34, color: '#6B7590' }}>{fecha}</div></div><div style={{ fontFamily: SERIF, fontSize: 62, lineHeight: 1.05, margin: '26px 0 24px', borderTop: '4px solid #D6DCE8', paddingTop: 22 }}>Tratado de Lisboa</div>{['Sí', 'No'].map((o) => { const m = (o === 'Sí') === si; const g = m ? tween(f, t, t + 7) : 0; return <div key={o} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: `6px solid ${RC.navy}`, borderRadius: 14, height: 142, marginBottom: 22, padding: '0 22px 0 30px', background: m && f > t + 4 ? (si ? '#DDF4E3' : '#FBE1E5') : '#fff' }}><div style={{ fontWeight: 900, fontSize: 78 }}>{o}</div>{m && <div style={{ fontWeight: 900, fontSize: 66, color: si ? RC.verde : ROJO, transform: `scale(${golpe(f, t + 6)})` }}>{pct}</div>}<svg width={100} height={100} viewBox="0 0 100 100"><rect x={5} y={5} width={90} height={90} rx={8} fill="#fff" stroke={RC.navy} strokeWidth={6} /><path d="M20 20 L80 80" pathLength={1} strokeDasharray={`${Math.min(1, g * 2)} 1`} stroke={RC.tinta} strokeWidth={g ? 13 : 0} strokeLinecap="round" /><path d="M80 20 L20 80" pathLength={1} strokeDasharray={`${Math.max(0, g * 2 - 1)} 1`} stroke={RC.tinta} strokeWidth={g > 0.5 ? 13 : 0} strokeLinecap="round" /></svg></div>; })}</div>;
  const Trebol: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f / 18 + x) * 7})`}><path d="M0 0 Q8 50 -14 90" stroke="#137A3A" strokeWidth={11} fill="none" />{[0, 120, 240].map((a) => <path key={a} d="M0 0 C-60 -30 -46 -88 0 -62 C46 -88 60 -30 0 0Z" fill="#1E9A4B" stroke="#137A3A" strokeWidth={4} transform={`rotate(${a})`} />)}</g>;
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.14, y: 10, rot: 1 }, { t: tn, scale: 1.06, y: 0 }, { t: to + 6, scale: 1.0, y: 0, rot: -0.5 }, { t: ts + 4, scale: 1.08, y: 0 }, { t: dur, scale: 1.05, rot: -0.8 }]}>
        <svg width={1080} height={1920} style={LLENO}><Trebol x={90} y={1600} s={1.5} /><Trebol x={900} y={690} s={1.25} /><Trebol x={300} y={1790} s={1.1} /><g transform="translate(760 1690)"><circle r={135} fill="rgba(60,40,10,.25)" cx={14} cy={18} /><circle r={130} fill="#fff" /><circle r={102} fill="#B9713A" /><path d="M118 -40 Q210 -30 190 40 Q170 90 108 68" stroke="#fff" strokeWidth={26} fill="none" />{[0, 1].map((i) => <path key={i} d={`M${-30 + i * 60} -20 q ${20 * Math.sin(f / 10 + i)} -50 0 -100`} stroke="rgba(255,255,255,.75)" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g></svg>
        <div style={{ position: 'absolute', left: 78 - e2 * 50, top: 560 - e2 * 40, transform: `rotate(${-2 - e2 * 6}deg)` }}><Papeleta fecha="12-06-2008" si={false} pct="53,4 %" t={tn} /></div>
        <div style={{ position: 'absolute', left: 170 + (1 - e2) * 1100, top: 690, transform: `rotate(${3 + (1 - e2) * 20}deg)` }}><Papeleta fecha="02-10-2009" si pct="67,1 %" t={ts} /></div>
        <div style={{ position: 'absolute', left: 215, top: 1262, width: 300, height: 200, background: '#FFE867', padding: '22px 24px', fontFamily: MANO, fontWeight: 700, fontSize: 52, lineHeight: 1, color: RC.tinta, boxShadow: '0 16px 24px rgba(60,40,10,.35)', transform: `rotate(-5deg) scale(${golpe(f, to + 8)})` }}>con garantías<br />nuevas de<br />la UE</div>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${lx} ${ly}) rotate(-36)`}><polygon points="0,0 -20,56 20,56" fill="#F0D2A8" /><polygon points="0,0 -8,22 8,22" fill={RC.tinta} /><rect x={-20} y={54} width={40} height={420} fill={RC.verde} /><rect x={-7} y={54} width={14} height={420} fill="#54B96F" /><rect x={-20} y={470} width={40} height={26} fill={ORO} /><rect x={-20} y={494} width={40} height={36} rx={9} fill="#F08A9A" /></g></svg>
      </CameraRig>
    </AbsoluteFill>
  );
};
