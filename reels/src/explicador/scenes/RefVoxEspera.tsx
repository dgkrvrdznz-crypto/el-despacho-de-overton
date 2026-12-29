// Escenas «referencia» para el Reel de Vox y la investidura de Feijóo (tvox, 29-12-2026): la sala de espera, la propuesta del Rey y los 186
// votos, las tres puertas del 33 %, el pacto que no llegó, el mensaje, la maleta a Bruselas, los 52 votos, los sillones, el programa y el art. 99.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill } from './RefFinal';
import { Persona, PERSONAS, FIGURAS, Activo } from '../../biblioteca';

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
const UEA = '#1F45B8', VERDE = '#2E9E4F', PPA = '#2F6FD0', MADERA2 = '#9A6A3C';
const Lib: React.FC<{ id: string; x: number; y: number; w: number; f: number; v?: number }> = ({ id, x, y, w, f, v = 600 }) => <svg x={x - w / 2} y={y - w / 2} width={w} height={w} viewBox={`0 0 ${v} ${v}`} overflow="visible"><Activo id={id} f={f} /></svg>;
/** Marco con busto y rótulo. */
const Marco: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; fi: PP['fi']; n: string; fondo: string; f: number; gesto?: PP['gesto']; borde?: string; giro?: number }> = ({ id, x, y, w = 380, h = 400, fi, n, fondo, f, gesto = 'serio', borde = '#fff', giro = 0 }) => <g>
  <clipPath id={id}><rect x={x - w / 2} y={y} width={w} height={h} rx={30} /></clipPath><rect x={x - w / 2} y={y} width={w} height={h} rx={30} fill={fondo} />
  <g clipPath={`url(#${id})`}><circle cx={x} cy={y + 170} r={180} fill="#fff" opacity={0.16} /><Fig x={x} y={y + 185} s={0.85} fi={fi} pose="busto" gesto={gesto} giro={giro} f={f} /></g>
  <rect x={x - w / 2} y={y} width={w} height={h} rx={30} fill="none" stroke={borde} strokeWidth={8} /><rect x={x - 172} y={y + h - 34} width={344} height={58} rx={14} fill="#fff" stroke="#C6D0E2" strokeWidth={2} /><T x={x} y={y + h + 7} s={36} c={RC.navy}>{n}</T></g>;
const Reloj: React.FC<{ x: number; y: number; r: number; h: number; c?: string }> = ({ x, y, r, h, c = RC.navy }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#fff" stroke={c} strokeWidth={r * 0.12} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-r * 0.025} y={-r * 0.84} width={r * 0.05} height={r * (i % 3 ? 0.09 : 0.17)} fill={c} transform={`rotate(${i * 30})`} />)}<rect x={-r * 0.045} y={-r * 0.48} width={r * 0.09} height={r * 0.52} rx={4} fill={c} transform={`rotate(${h * 30})`} /><rect x={-r * 0.03} y={-r * 0.72} width={r * 0.06} height={r * 0.76} rx={3} fill={ROJO} transform={`rotate(${h * 360})`} /><circle r={r * 0.08} fill={c} /></g>;
const PUBLICO = ['trabajador', 'ciudadana', 'sanitario', 'abogada'];
/** Sala de espera: pared, mostrador cerrado, reloj, turno y cuatro personas en el banco. */
const Sala: React.FC<{ f: number; h: number; dormidos?: boolean; cartel: string; sub: string; cc: string; turno: string }> = ({ f, h, dormidos, cartel, sub, cc, turno }) => <g>
  <rect x={140} y={540} width={800} height={870} rx={26} fill="#F3EEDF" /><rect x={140} y={1240} width={800} height={170} fill="#C9B48E" /><path d="M140 1240 H940" stroke="#A8916A" strokeWidth={8} />
  <Reloj x={262} y={668} r={88} h={h} />
  <g><rect x={384} y={574} width={312} height={330} rx={16} fill="#22305F" /><rect x={402} y={592} width={276} height={294} rx={8} fill="#DDE6F4" />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={402} y={592 + i * 33} width={276} height={28} fill={i % 2 ? '#BCC8DC' : '#C9D4E6'} />)}<rect x={360} y={896} width={360} height={34} rx={8} fill={MADERA2} /><g transform={`rotate(${Math.sin(f / 10) * 2.2} 540 640)`}><path d="M470 690 L540 640 L610 690" stroke="#1C2230" strokeWidth={5} fill="none" /><rect x={414} y={690} width={252} height={136} rx={14} fill={cc} stroke="#fff" strokeWidth={7} /><T x={540} y={754} s={52}>{cartel}</T><T x={540} y={798} s={27} w={800}>{sub}</T></g></g>
  <g><rect x={728} y={590} width={180} height={156} rx={16} fill="#141A2E" /><T x={818} y={630} s={28} c="#B4C2DB">TURNO</T><T x={818} y={716} s={76} f={MONO} c="#FF5A4A">{turno}</T></g>
  <rect x={176} y={1160} width={728} height={34} rx={12} fill="#2F5FA8" /><rect x={210} y={1194} width={22} height={150} fill="#56616F" /><rect x={848} y={1194} width={22} height={150} fill="#56616F" />
  {PUBLICO.map((q, i) => <g key={q}><clipPath id={`sl${i}`}><rect x={172 + i * 184} y={890} width={184} height={272} /></clipPath><g clipPath={`url(#sl${i})`}><Fig fi={FIGURAS[q]} pose="busto" gesto={dormidos ? (i % 2 ? 'enfado' : 'tension') : 'serio'} x={264 + i * 184} y={1040 + Math.sin(f / 11 + i * 2) * 5} s={0.4} mira={Math.sin(f / 14 + i) * 0.7} f={f} /></g></g>)}
  <rect x={176} y={1146} width={728} height={30} rx={12} fill="#3D74C6" />
</g>;

// ── 1. La sala de espera ────────────────────────────────────────────────────────────────────────────
export const RefSalaDeEspera: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.esp ?? Math.round(dur * 0.6), sh = shake(f, t, 9, 12, 12);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.14, y: 20 }, { t: t - 4, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.08, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}><g transform={`translate(${sh.x} ${sh.y})`}><Sala f={f} h={9 + f / 26} dormidos={f >= t} cartel="VOX" sub="Aún sin decidir" cc={VERDE} turno="000" /></g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1318, width: 1080 }}><Sello t="ESPERANDO" c={ROJO} x={540} y={0} s={88} k={golpe(f, t)} giro={-4} /></div>
        <Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. El Rey propone y los votos salen: 186 ────────────────────────────────────────────────────────
export const RefReyPropone: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tv = beats.votos ?? Math.round(dur * 0.45), t = beats.n ?? Math.round(dur * 0.65), k = tween(f, tv - 8, tv + 6, 0, 1, easeInOutCubic);
  const filas = 7, pts: [number, number, number][] = []; for (let r = 0; r < filas; r++) { const R = 178 + r * 32, n = 14 + r * 4; for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI; pts.push([Math.cos(a) * R, Math.sin(a) * R, a]); } } pts.sort((a, b) => a[2] - b[2]);
  const si = Math.round(pts.length * 186 / 350), ll = tween(f, tv, t + 6, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: tv - 6, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(0,0,0,.45))' }}>
          <Marco id="v39a" x={330} y={520} fi={PERSONAS.felipe_vi} n="Felipe VI" fondo="#B08A3C" f={f} gesto={f < tv ? 'habla' : 'serio'} borde={f < tv ? AMARILLO : '#fff'} giro={0.3} />
          <Marco id="v39b" x={750} y={520} fi={PERSONAS.feijoo} n="Alberto N. Feijóo" fondo={PPA} f={f} gesto={f < tv ? 'serio' : 'sonrisa'} borde={f < tv ? '#fff' : AMARILLO} giro={-0.3} />
          <g opacity={1 - k}><g transform={`translate(540 ${1190 + Math.sin(f / 8) * 6}) scale(${aparece(f, 4)})`}><rect x={-330} y={-150} width={660} height={300} rx={20} fill={PAPEL} stroke="#C8A85A" strokeWidth={8} /><T y={-78} s={34} c="#8A6A22" w={800}>Propuesta de candidato</T><T y={12} s={78} f={SERIF} w={400} c={RC.navy}>Núñez Feijóo</T><T y={78} s={30} c="#4A5670" w={700}>a la Presidencia del Gobierno</T></g></g>
          <g opacity={k} transform="translate(540 1386)">{pts.map(([x, y], i) => { const on = i >= pts.length - si && (pts.length - i) / si <= ll; return <circle key={i} cx={x} cy={y} r={11} fill={on ? (pts.length - i < si * 52 / 186 ? '#5BB53A' : PPA) : '#5A4650'} stroke="rgba(255,255,255,.25)" strokeWidth={2} />; })}
            <path d="M0 -176 V-384" stroke="#fff" strokeWidth={4} strokeDasharray="10 8" /><g transform={`translate(0 -40) scale(${e1(f, t)})`}><T y={0} s={132} c={AMARILLO}>186</T></g><T y={36} s={33} w={800}>mayoría absoluta: 176</T></g>
        </svg>
        <Fuente t="PP, UPN y Vox · 350 escaños" y={1440} /><Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Abascal ante tres puertas: 33 % cada una ─────────────────────────────────────────────────────
export const RefTresPuertas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ta = beats.abascal ?? Math.round(dur * 0.5), t = beats.n ?? Math.round(dur * 0.75), sh = shake(f, t, 7, 10, 10);
  const PU = [['Entrar en', 'el Gobierno', PPA], ['Apoyo ley', 'a ley', '#E88A2A'], ['Apoyar los', 'presupuestos', '#7A4FC0']] as const, foco = f < t ? Math.floor(f / 7) % 3 : -1;
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: ta, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <Marco id="v39c" x={540} y={520} w={440} h={376} fi={PERSONAS.abascal} n="Santiago Abascal" fondo="#5BB53A" f={f} gesto={f >= ta ? 'habla' : 'duda'} borde={f >= ta ? AMARILLO : '#fff'} />
          <rect x={140} y={1372} width={800} height={36} rx={10} fill="#8A6A44" />
          {PU.map(([a, b, c], i) => { const x = 276 + i * 264, ab = f >= t ? 0.62 : foco === i ? 0.86 : 1; return <g key={a}><rect x={x - 118} y={916} width={236} height={458} rx={14} fill="#5B3F28" /><rect x={x - 98} y={936} width={196} height={438} fill="#FFF3C4" />
            <g transform={`translate(${x - 98} 0) scale(${ab} 1)`}><rect x={0} y={936} width={196} height={438} fill={c} stroke="rgba(0,0,0,.25)" strokeWidth={5} /><rect x={22} y={1140} width={152} height={210} rx={8} fill="none" stroke="rgba(255,255,255,.4)" strokeWidth={5} /><circle cx={172} cy={1130} r={11} fill="#FFD617" /></g>
            <rect x={x - 112} y={952} width={224} height={92} rx={12} fill="#fff" stroke={c} strokeWidth={5} /><T x={x} y={990} s={31} c={RC.navy}>{a}</T><T x={x} y={1028} s={30} c={RC.navy}>{b}</T>
            <g transform={`translate(${x} 1218) scale(${e1(f, t)})`}><circle r={92} fill={PAPEL} stroke={ROJO} strokeWidth={10} /><T y={22} s={62} c={ROJO}>33 %</T></g></g>; })}
        </g></svg>
        <Fuente t="Abascal, tras ver al Rey · 29-12-2026" y={1436} /><Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. El pacto era para el 23 ──────────────────────────────────────────────────────────────────────
export const RefPactoFecha: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), td = beats.dia ?? Math.round(dur * 0.55), t = beats.no ?? Math.round(dur * 0.8), sh = shake(f, t, 10, 14, 12), hoy = f < td ? Math.min(22, 14 + Math.floor((f / Math.max(1, td)) * 9)) : 23;
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.12, y: 0 }, { t: td, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.08, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={600} width={780} height={790} rx={28} fill="#fff" stroke="#D5CDBB" strokeWidth={4} /><path d="M150 628 Q150 600 178 600 H902 Q930 600 930 628 V730 H150 Z" fill={PPA} /><T x={540} y={686} s={56}>Diciembre 2026</T>{[300, 780].map((x) => <rect key={x} x={x - 12} y={568} width={24} height={64} rx={10} fill="#56616F" />)}
          {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => <T key={d} x={222 + i * 106} y={786} s={32} c="#8C95A5">{d}</T>)}
          {Array.from({ length: 31 }).map((_, i) => { const d = i + 1, q = i + 1, x = 222 + (q % 7) * 106, y = 850 + Math.floor(q / 7) * 112, pas = d < hoy, es = d === 23; return <g key={d}>{es && <circle cx={x} cy={y} r={50} fill={AMARILLO} stroke={f >= td ? ROJO : 'none'} strokeWidth={9} />}<T x={x} y={y + 15} s={42} c={es ? RC.navy : pas ? '#A9B2C2' : '#3E4A5C'}>{d}</T>{pas && d >= 14 && <path d={`M${x - 30} ${y - 26} L${x + 30} ${y + 26}`} stroke={ROJO} strokeWidth={6} strokeLinecap="round" />}</g>; })}
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1000, width: 1080 }}><Sello t="NO LLEGÓ" c={ROJO} x={540} y={0} s={126} k={golpe(f, t)} giro={-7} /></div>
        <Placa t="1 · El pacto, para el día 23" y={500} c={PPA} s={41} e={aparece(f, 6)} />
        <Fuente t="Europa Press, 26-12-2026" y={1424} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. «No sabemos qué van a hacer» ─────────────────────────────────────────────────────────────────
export const RefNoSabemos: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.no ?? Math.round(dur * 0.4);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: t - 3, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.08, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(0,0,0,.5))' }}>
          <g transform={`translate(540 750) scale(${pulso(f, t, 0.1)}) translate(-540 -750)`}><rect x={150} y={600} width={780} height={300} rx={46} fill="#fff" /><path d="M480 890 L540 966 L600 890 Z" fill="#fff" /></g><g transform={`translate(540 0) scale(${aparece(f, t)}) translate(-540 0)`}><T x={540} y={724} s={82} c={RC.navy}>«No sabemos</T><T x={540} y={826} s={82} c={ROJO}>qué van a hacer»</T></g>
          {f < t && <g>{[0, 1, 2].map((i) => <circle key={i} cx={470 + i * 70} cy={770 - Math.abs(Math.sin(f / 5 + i)) * 24} r={22} fill={RC.navy} />)}</g>}
          {['ministro', 'diplomatica', 'funcionario'].map((q, i) => <g key={q}><clipPath id={`n39${i}`}><rect x={148 + i * 262} y={990} width={260} height={280} /></clipPath><g clipPath={`url(#n39${i})`}><g transform={`translate(0 ${f >= t ? -Math.abs(Math.sin((f - t) / 6 + i)) * 8 : 0})`} style={{ filter: 'brightness(0)' }}><Fig fi={FIGURAS[q]} pose="busto" gesto="duda" x={278 + i * 262} y={1132} s={0.52} f={f} /></g><T x={278 + i * 262} y={1150} s={104} c={AMARILLO}>?</T></g></g>)}
          <rect x={140} y={1262} width={800} height={60} rx={14} fill="#8A5F3A" /><path d="M176 1322 H904 V1404 H176 Z" fill="#6B4526" /><rect x={400} y={1276} width={280} height={112} rx={12} fill={PPA} stroke="#fff" strokeWidth={5} /><T x={540} y={1326} s={34}>Fuentes</T><T x={540} y={1368} s={34}>del PP</T>
        </svg>
        <Placa t="2 · Dudas en el PP" y={500} c={PPA} s={41} e={aparece(f, 2)} />
        <Fuente t="El Diario de Madrid, 27-12-2026" y={1430} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. A Bruselas, ya como presidente ───────────────────────────────────────────────────────────────
export const RefMaletaBruselas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), td = beats.dia ?? Math.round(dur * 0.55), t = beats.pres ?? Math.round(dur * 0.8);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: td, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(0,0,0,.45))' }}>
          <Marco id="v39d" x={540} y={600} w={460} h={430} fi={PERSONAS.feijoo} n="Alberto N. Feijóo" fondo={PPA} f={f} gesto="habla" borde={AMARILLO} />
          <Lib id="OBJETO_MALETA_01" x={234} y={940} w={240} f={f} /><Lib id="OBJETO_AVION_PRESIDENCIAL_01" x={838} y={800 + Math.sin(f / 9) * 14} w={215} f={f} />
          <g transform={`translate(540 ${tween(f, 4, 18, 1330, 1230, muelle)})`}><path d="M-390 -130 H390 V-34 A34 34 0 0 0 390 34 V130 H-390 V34 A34 34 0 0 0 -390 -34 Z" fill={PAPEL} /><path d="M176 -118 V118" stroke="#C9BFA4" strokeWidth={5} strokeDasharray="12 10" /><T x={-108} y={-74} s={28} c="#8A7B52" w={800}>Consejo Europeo</T><T x={-108} y={6} s={47} c={RC.navy}>Madrid → Bruselas</T>
            <T x={-108} y={84} s={42} c={UEA} w={800}>21 y 22 de enero</T><g transform={`translate(282 0) scale(${pulso(f, td, 0.25)})`}><T y={26} s={104} c={ROJO}>21</T><T y={76} s={32} c={RC.navy}>enero</T></g></g>
        </svg>
        <div style={{ position: 'absolute', left: 0, top: 1392, width: 1080 }}><Sello t="COMO PRESIDENTE" c={UEA} x={540} y={0} s={60} k={golpe(f, t)} giro={-3} /></div>
        <Placa t="3 · La cita de Bruselas" y={510} c={PPA} s={41} e={aparece(f, 2)} /><Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Vox responde: 52 votos seguros ───────────────────────────────────────────────────────────────
export const RefVotosFijos: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tn = beats.n ?? Math.round(dur * 0.35), t = beats.pase ?? Math.round(dur * 0.75), n = Math.round(tween(f, tn - 6, tn + 22, 0, 52));
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: tn, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(0,0,0,.45))' }}>
          <Marco id="v39e" x={540} y={600} w={460} h={350} fi={PERSONAS.abascal} n="Santiago Abascal" fondo="#5BB53A" f={f} gesto="habla" borde={AMARILLO} />
          <rect x={150} y={1010} width={780} height={376} rx={26} fill="#0B1740" stroke="#5BB53A" strokeWidth={6} />
          {Array.from({ length: 52 }).map((_, i) => { const x = 201 + (i % 13) * 56.5, y = 1056 + Math.floor(i / 13) * 58, on = i < n; return <g key={i} transform={`translate(${x} ${y}) scale(${on ? 1 + 0.35 * Math.exp(-Math.max(0, n - i) / 3) * (n < 52 ? 1 : 0) : 1})`}><rect x={-23} y={-23} width={46} height={46} rx={9} fill={on ? '#5BB53A' : '#26345F'} />{on && <path d="M-11 1 L-3 10 L12 -10" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>; })}
          <g transform={`translate(540 1336) scale(${e1(f, tn)})`}><T y={18} s={62} c={AMARILLO}>52 votos a favor</T></g>
        </svg>
        <div style={{ position: 'absolute', left: 0, top: 1404, width: 1080 }}><Sello t="«En cualquier circunstancia»" c={VERDE} x={540} y={0} s={44} k={golpe(f, t)} giro={-2} /></div>
        <Placa t="1 · El sí está garantizado" y={510} c={VERDE} s={41} e={aparece(f, 6)} /><Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. No por sillones ──────────────────────────────────────────────────────────────────────────────
const Sillon: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = '#A32638' }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-74} y={-240} width={148} height={190} rx={34} fill={c} stroke="#7A5A1E" strokeWidth={9} /><rect x={-92} y={-92} width={184} height={62} rx={20} fill={c} stroke="#7A5A1E" strokeWidth={7} /><path d="M-86 -120 V-34 M86 -120 V-34" stroke="#C8A85A" strokeWidth={18} strokeLinecap="round" /><path d="M-70 -28 V8 M70 -28 V8" stroke="#7A5A1E" strokeWidth={14} strokeLinecap="round" />{[-30, 0, 30].map((a) => <circle key={a} cx={a} cy={-150 + Math.abs(a) * 0.4} r={6} fill="#FFD617" />)}</g>;
export const RefSillones: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.sill ?? Math.round(dur * 0.4), tc = beats.cambio ?? Math.round(dur * 0.7), sh = shake(f, t, 8, 10, 10);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.09, y: 0 }, { t: t - 3, scale: 1.02, y: 0 }, { t: tc + 5, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={140} y={600} width={800} height={430} rx={26} fill="#F7F1E1" stroke="#D9CBA6" strokeWidth={4} /><rect x={140} y={970} width={800} height={60} fill="#B98C54" />
          {[0, 1, 2, 3, 4].map((i) => <Sillon key={i} x={232 + i * 154} y={984 - Math.abs(Math.sin(f / 9 + i)) * 5} s={0.74 * aparece(f, i * 2 + 1, 9)} c={['#A32638', '#1F45B8', '#0F7F5B', '#7A4FC0', '#B5651D'][i]} />)}
          {f >= t && <path d="M190 660 L890 990 M890 660 L190 990" stroke={ROJO} strokeWidth={30} strokeLinecap="round" strokeDasharray={800} strokeDashoffset={tween(f, t, t + 9, 800, 0)} />}
          <g transform={`translate(540 1216) scale(${aparece(f, 4) * pulso(f, tc, 0.09)})`}><rect x={-390} y={-136} width={780} height={272} rx={26} fill={VERDE} stroke="#fff" strokeWidth={8} /><T y={-48} s={42} w={800} c="#E6FFE9">Lo que dicen buscar</T>{f < tc - 3 ? <T y={62} s={76}>…</T> : <g><T y={34} s={76}>«Un cambio</T><T y={106} s={76}>profundo»</T></g>}</g>
        </g></svg>
        <Placa t="2 · No es por los sillones" y={510} c={VERDE} s={41} e={aparece(f, 2)} />
        <Fuente t="Abascal, 29-12-2026" y={1400} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. Mejor bien que a toda prisa: el programa, punto por punto ────────────────────────────────────
export const RefSinPrisa: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tb = beats.bien ?? Math.round(dur * 0.3), t = beats.prisa ?? Math.round(dur * 0.8);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: tb + 4, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.07, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}>
          <rect x={250} y={600} width={580} height={540} rx={20} fill={PAPEL} stroke="#C9BFA4" strokeWidth={5} /><rect x={420} y={574} width={240} height={56} rx={14} fill="#56616F" /><T x={540} y={700} s={48} c={RC.navy}>Paso a paso</T>
          {[0, 1, 2, 3].map((i) => { const k = tween(f, tb - 4 + i * 5, tb + 3 + i * 5, 0, 1); return <g key={i} transform={`translate(306 ${766 + i * 92})`}><rect x={0} y={-30} width={60} height={60} rx={12} fill="#fff" stroke={VERDE} strokeWidth={7} />{k > 0 && <path d="M12 0 L26 16 L62 -28" stroke={VERDE} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={90} strokeDashoffset={90 - 90 * k} />}<rect x={92} y={-17} width={[372, 330, 360, 290][i]} height={13} rx={6} fill="#B9B29B" /><rect x={92} y={8} width={[300, 360, 250, 340][i]} height={13} rx={6} fill="#D8D0BA" /></g>; })}
          <g transform={`translate(540 1286) scale(${aparece(f, tb + 4)})`}><rect x={-380} y={-104} width={760} height={208} rx={26} fill={VERDE} stroke="#fff" strokeWidth={8} /><T y={-20} s={62}>«Mejor hacer las</T><T y={58} s={62}>cosas bien…</T></g>
          <g transform={`translate(540 1286) scale(${e1(f, t)})`}><rect x={-380} y={-104} width={760} height={208} rx={26} fill={VERDE} stroke="#fff" strokeWidth={8} /><T y={-20} s={62}>…que hacerlas</T><T y={58} s={62} c={AMARILLO}>a toda prisa»</T></g>
        </svg>
        <Placa t="3 · Sin correr" y={496} c={VERDE} s={41} e={aparece(f, 2)} />
        <Fuente t="Abascal, 29-12-2026" y={1412} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 10. El artículo 99 no pone fecha ────────────────────────────────────────────────────────────────
export const RefArticulo99: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.no ?? Math.round(dur * 0.6), sh = shake(f, t, 8, 12, 12);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t: t - 3, scale: 1.02, y: 0 }, { t: t + 5, scale: 1.08, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={170} y={540} width={740} height={850} rx={26} fill="#7A1F33" /><rect x={194} y={560} width={692} height={810} rx={14} fill={PAPEL} /><T x={540} y={630} s={34} c="#7A1F33" w={800}>Constitución Española</T><T x={540} y={736} s={104} f={SERIF} w={400} c={RC.navy}>Artículo 99</T><path d="M300 772 H780" stroke="#C8A85A" strokeWidth={5} />
          {[['El Rey propone candidato', VERDE, '✓', 852], ['Debate y votación', ROJO, 'sin fecha', 994], ['Si nadie sale: elecciones', PPA, '2 meses*', 1136]].map(([a, c, b, y], i) => <g key={i} transform={`translate(0 ${y}) scale(1)`}><rect x={226} y={-58} width={628} height={118} rx={18} fill={i === 1 && f >= t ? '#FFE3E6' : '#EEF2F8'} stroke={i === 1 && f >= t ? ROJO : '#D3DBE8'} strokeWidth={i === 1 && f >= t ? 7 : 3} /><T x={540} y={-8} s={37} c={RC.navy}>{a as string}</T><T x={540} y={42} s={40} c={c as string}>{i === 1 && f < t ? '…' : b as string}</T></g>)}
          <T x={540} y={1226} s={27} c="#6B7489" w={700}>* desde la primera votación</T>
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1306, width: 1080 }}><Sello t="NO PONE FECHA" c={ROJO} x={540} y={0} s={72} k={golpe(f, t)} giro={-4} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 12. Dos lecturas de la misma espera ─────────────────────────────────────────────────────────────
export const RefSalaFinal: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tb = beats.bien ?? Math.round(dur * 0.4), t = beats.tu ?? Math.round(dur * 0.7);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.09, y: 0 }, { t: tb, scale: 1.02, y: 0 }, { t: t + 4, scale: 1.06, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: SOMBRA }}>
          <Sala f={f} h={3 + f / 26} cartel="VOX" sub="Aún sin decidir" cc={VERDE} turno="000" />
          {[{ x: 335, l: 'Hacerse', l2: 'de rogar', c: PPA, k: 2 }, { x: 745, l: 'Hacerlo', l2: 'bien', c: VERDE, k: tb }].map((m) => <g key={m.l} transform={`translate(${m.x} 1268) scale(${aparece(f, m.k)})`}><rect x={-190} y={-72} width={380} height={144} rx={22} fill={m.c} stroke="#fff" strokeWidth={7} /><T y={-8} s={50}>{m.l}</T><T y={46} s={50}>{m.l2}</T></g>)}
        </svg>
        <Placa t="Decides tú" y={1362} c={AMARILLO} tc={RC.navy} s={60} e={e1(f, t)} />
      </CameraRig>
    </AbsoluteFill>
  );
};
