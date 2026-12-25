// Escenas «referencia» de la serie «Leyes raras de la UE» (piloto España, 22-12-2026).
// Fichas de leyes con sello, Constitución y línea de sucesión, multa sobre la mesa con reforma que decae,
// colegio electoral de noche con megáfono prohibido, palomas que cambian de tejado, mesa de «¿cuál quitarías?» y mapa de la serie.
// Pensadas para reutilizarse con cualquier país: textos y país por props (ver EXPLICADOR.md §4.2).
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { entra, tween, clamp, rnd, easeInOutCubic, shake } from '../animations/easing';
import { Caja, Arbol, Bandera, Cupula, iso } from '../components/Iso';
import { Hoja } from '../components/Hoja';
import { RC } from './RefScenes';
import puntos from '../data/europa-puntos.json';

const UI = "'Inter', sans-serif";
const SERIF = "'Instrument Serif', serif";
const MANO = "'Caveat', cursive";
const MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', DORADO = '#C8A85A';
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;

const Pill: React.FC<{ t: string; c?: string; s?: number; tc?: string; style?: React.CSSProperties }> = ({ t, c = RC.verde, s = 28, tc = '#fff', style }) => <div style={{ display: 'inline-block', fontFamily: UI, fontWeight: 800, fontSize: s, color: tc, background: c, borderRadius: 999, padding: `${s * 0.18}px ${s * 0.6}px`, whiteSpace: 'nowrap', ...style }}>{t}</div>;
const Sello: React.FC<{ t: string; c?: string; s?: number; rot?: number; k: number; style?: React.CSSProperties }> = ({ t, c = RC.verde, s = 80, rot = -10, k, style }) => k <= 0 ? null : (
  <div style={{ position: 'absolute', border: `${s * 0.12}px solid ${c}`, color: c, fontFamily: UI, fontWeight: 900, fontSize: s, padding: `2px ${s * 0.35}px`, borderRadius: s * 0.16, transform: `rotate(${rot}deg) scale(${k})`, background: 'rgba(255,255,255,.6)', letterSpacing: '.02em', whiteSpace: 'nowrap', ...style }}>{t}</div>
);
const golpe = (f: number, t: number) => (f >= t ? interpolate(f, [t, t + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0);

// Fichas de ley (las cuatro del vídeo). Se pueden cambiar por props: p.leyes = [{n, norma, art, idea}]
type Ley = { n: string; norma: string; art: string; idea: string; c: string };
const LEYES_ES: Ley[] = [
  { n: '1', norma: 'Constitución', art: 'art. 57.1', idea: 'La Corona', c: '#1C3488' },
  { n: '2', norma: 'Código Penal', art: 'art. 525', idea: 'Religión', c: '#D6304A' },
  { n: '3', norma: 'Ley electoral', art: 'arts. 53 y 144', idea: 'Víspera', c: '#E87A1E' },
  { n: '4', norma: 'Código Civil', art: 'art. 613', idea: 'Palomas', c: '#1E8E3E' },
];
const Ficha: React.FC<{ l: Ley; w?: number; style?: React.CSSProperties; tachar?: number }> = ({ l, w = 330, style, tachar = 0 }) => (
  <div style={{ width: w, background: '#fff', borderRadius: 18, boxShadow: '0 3px 3px rgba(0,0,0,.08), 0 18px 36px rgba(20,30,60,.22)', overflow: 'hidden', fontFamily: UI, position: 'relative', ...style }}>
    <div style={{ background: l.c, color: '#fff', padding: `${w * 0.035}px ${w * 0.06}px`, display: 'flex', alignItems: 'center', gap: w * 0.04 }}>
      <div style={{ width: w * 0.15, height: w * 0.15, borderRadius: '50%', background: '#fff', color: l.c, display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: w * 0.1 }}>{l.n}</div>
      <div style={{ fontWeight: 800, fontSize: w * 0.075, lineHeight: 1.1 }}>{l.norma}<div style={{ fontFamily: MONO, fontWeight: 700, fontSize: w * 0.05, opacity: 0.85 }}>{l.art}</div></div>
    </div>
    <div style={{ padding: `${w * 0.05}px ${w * 0.06}px` }}>
      <div style={{ fontFamily: SERIF, fontSize: w * 0.12, color: RC.tinta, lineHeight: 1 }}>{l.idea}</div>
      {[78, 64, 70].map((x, i) => <div key={i} style={{ height: w * 0.025, background: '#D5DAE3', borderRadius: 6, width: `${x}%`, marginTop: w * 0.035 }} />)}
    </div>
    {tachar > 0 && <svg width={w} height={w * 0.9} style={{ position: 'absolute', inset: 0 }}><path d={`M${w * 0.08} ${w * 0.12} L${w * 0.08 + (w * 0.84) * tachar} ${w * 0.12 + w * 0.6 * tachar}`} stroke={ROJO} strokeWidth={12} strokeLinecap="round" /></svg>}
  </div>
);

// Silueta de un país en puntos (de europa-puntos.json), escalada a un rectángulo
const D = puntos.dots as [number, number, number, string][];
const P = puntos.puntos as Record<string, [number, number]>;
const PuntosPais: React.FC<{ id: string; x: number; y: number; w: number; c: string; op?: number; f: number }> = ({ id, x, y, w, c, op = 1, f }) => {
  const ds = D.filter((d) => d[3] === id); if (!ds.length) return null;
  const xs = ds.map((d) => d[0]), ys = ds.map((d) => d[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys);
  const k = w / Math.max(1, x1 - x0);
  return <g opacity={op}>{ds.map((d, i) => { const o = 0.55 + 0.45 * Math.sin(f / 14 + i * 0.7); return <circle key={i} cx={x + (d[0] - x0) * k} cy={y + (d[1] - y0) * k} r={k * 3.6} fill={c} opacity={o} />; })}</g>;
};

// ── 1. Gancho: cuatro fichas de ley sobre la silueta del país y el sello «VIGENTES» ─────────────────
export const RefLeyes: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const leyes: Ley[] = p.leyes || LEYES_ES; const pais = (p.pais as string) || '724';
  const tV = beats.vigente ?? Math.round(dur * 0.6);
  const sello = golpe(f, tV); const sh = shake(f, tV, 2, 9, 10);
  const pos = [{ x: 70, y: 560, r: -6 }, { x: 460, y: 590, r: 5 }, { x: 80, y: 1010, r: 4 }, { x: 470, y: 1040, r: -5 }];
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><PuntosPais id={pais} x={20} y={520} w={1040} c="#B8C3D6" f={f} /></svg>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.35, y: 60, rot: -2 }, { t: Math.round(fps * 0.8), scale: 1.12, y: 30, rot: 0 }, { t: tV, scale: 1.0, y: 0 }, { t: tV + 14, scale: 1.06, y: 10 }, { t: dur, scale: 1.1, y: 0, rot: 1 }]}>
        <div style={{ transform: `translate(${sh.x}px, ${sh.y}px)`, position: 'absolute', inset: 0 }}>
          {leyes.slice(0, 4).map((l, k) => { const e = entra(f + 16, fps, k * 4, 'leve'); const q = pos[k]; return (
            <Ficha key={k} l={l} w={370} style={{ position: 'absolute', left: q.x, top: q.y, transform: `translate(${(k % 2 ? 1 : -1) * (1 - e) * 700}px, ${(1 - e) * 200}px) rotate(${q.r + (1 - e) * 30}deg)` }} />); })}
          <Sello t="VIGENTES" k={sello} s={96} rot={-9} style={{ left: 190, top: 880 }} />
          {f >= tV + 10 && <Pill t="en 2026" c={RC.navy} s={38} style={{ position: 'absolute', left: 560, top: 1330, transform: `scale(${entra(f, fps, tV + 10, 'golpe')}) rotate(4deg)` }} />}
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. Constitución abierta por el art. 57.1 y línea de sucesión que cambia de orden ───────────────
const Silueta: React.FC<{ c: string; s?: number; corona?: number }> = ({ c, s = 120, corona = 0 }) => (
  <svg width={s} height={s * 1.15} viewBox="0 0 100 115">
    {corona > 0 && <path d="M28 22 L34 4 L44 16 L50 0 L56 16 L66 4 L72 22 Z" fill={DORADO} stroke="#8A6D24" strokeWidth={2} transform={`translate(50 22) scale(${corona}) translate(-50 -22)`} />}
    <circle cx={50} cy={44} r={20} fill={c} /><path d="M12 115 C12 80 30 68 50 68 C70 68 88 80 88 115 Z" fill={c} />
  </svg>
);
export const RefCorona: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tA = beats.articulo ?? Math.round(dur * 0.3), tL = beats.leonor ?? Math.round(dur * 0.55), tS = beats.salta ?? Math.round(dur * 0.8);
  const e = entra(f, fps, 0, 'leve');
  const circ = tween(f, 16, 40);
  const libro = 1 - tween(f, tA - 4, tA + 16, 0, 1, easeInOutCubic) * 0.42; // el libro se encoge y deja sitio a la línea
  const linea = entra(f, fps, tA + 4, 'leve');
  const sw = tween(f, tS - 4, tS + 18, 0, 1, Easing.inOut(Easing.back(1.2)));
  const yA = 1060 + sw * 250, yB = 1310 - sw * 250; // hija (arriba) baja, hermano (abajo) sube
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {Array.from({ length: 14 }).map((_, i) => { const a = rnd(i) * Math.PI * 2 + f / 110; const r = 460 + rnd(i + 3) * 180; return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * r - 40, top: 1000 + Math.sin(a) * r * 1.2 - 50, transform: `scale(${0.35 + rnd(i + 2) * 0.3}) rotate(${f * (rnd(i) - 0.5) * 2}deg)`, opacity: 0.5 }}><Hoja w={100} lineas={4} /></div>; })}
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.28, y: 120, rot: 3 }, { t: tA, scale: 1.05, y: 30 }, { t: tS, scale: 1.0, y: -20 }, { t: dur, scale: 1.08, y: -30, rot: -1 }]}>
        {/* palacio al fondo, abajo: quién hereda qué */}
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: 0.9 }}><g transform={`translate(600 ${1820 + (1 - e) * 300}) scale(2.4)`}>
          <Caja x={-130} y={-70} w={260} d={140} h={60} c="#E8E2D2" ventanas={{ filas: 2, cols: 9, color: '#8A7550' }} />
          <Caja x={-40} y={-40} w={80} d={80} h={110} c="#D9CDB4" ventanas={{ filas: 4, cols: 2, color: '#8A7550' }} />
          <Cupula x={0} y={0} z={110} r={34} c={DORADO} />
          <Arbol x={-160} y={90} s={1.2} /><Arbol x={150} y={-110} s={1.1} />
        </g></svg>
        {/* libro abierto */}
        <div style={{ position: 'absolute', left: 110, top: 520, width: 760, transformOrigin: '50% 0%', transform: `translateY(${(1 - e) * 500}px) scale(${libro}) rotate(-2deg)` }}>
          <div style={{ display: 'flex', boxShadow: '0 30px 60px rgba(0,0,0,.45)' }}>
            <div style={{ flex: 1, background: '#F3EBD8', padding: 34, borderRight: '3px solid #D8CBB0', fontFamily: SERIF, color: '#2a2219' }}>
              <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 22, letterSpacing: '.18em', color: '#8A6D24' }}>TÍTULO II</div>
              <div style={{ fontSize: 46, marginTop: 8 }}>De la Corona</div>
              {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ height: 10, background: '#CDBFA2', margin: '16px 0', width: `${55 + ((i * 29) % 40)}%` }} />)}
            </div>
            <div style={{ flex: 1, background: '#F6EFDF', padding: 34, fontFamily: SERIF, color: '#2a2219', position: 'relative' }}>
              <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 30 }}>Artículo 57.1</div>
              {Array.from({ length: 3 }).map((_, i) => <div key={i} style={{ height: 10, background: '#CDBFA2', margin: '16px 0', width: `${70 + i * 8}%` }} />)}
              <div style={{ fontSize: 38, lineHeight: 1.1, margin: '18px 0', position: 'relative' }}>«…el varón<br />a la mujer…»</div>
              {Array.from({ length: 4 }).map((_, i) => <div key={i} style={{ height: 10, background: '#CDBFA2', margin: '16px 0', width: `${60 + ((i * 23) % 35)}%` }} />)}
              <svg width={380} height={420} style={{ position: 'absolute', left: 0, top: 0 }}><ellipse cx={170} cy={202} rx={150} ry={62} fill="none" stroke={ROJO} strokeWidth={7} strokeLinecap="round" strokeDasharray={760} strokeDashoffset={760 * (1 - circ)} transform="rotate(-5 170 202)" /></svg>
            </div>
          </div>
          <div style={{ position: 'absolute', right: -20, top: -30, transform: 'rotate(8deg)' }}><Pill t="1978" c={RC.amarillo} tc={RC.navy} s={34} /></div>
        </div>
        {/* línea de sucesión */}
        {linea > 0.01 && <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: linea }}>
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><path d="M260 990 V1460" stroke="#9DB4FF" strokeWidth={6} strokeDasharray="14 12" /><text x={260} y={925} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={28} fill={RC.amarillo}>TRONO</text></svg>
          {[{ y: yA, t: f >= tL ? 'Leonor' : 'Hija mayor', c: '#F5A524', corona: 1 - sw, sub: 'nace primero' }, { y: yB, t: 'Hermano menor', c: '#7FA0FF', corona: sw, sub: f >= tL ? 'hipotético' : 'nace después' }].map((q, k) => (
            <div key={k} style={{ position: 'absolute', left: 200, top: q.y - 110, display: 'flex', alignItems: 'center', gap: 26, transform: `translateX(${(1 - entra(f, fps, tA + 6 + k * 6, 'leve')) * -500}px)` }}>
              <div style={{ width: 120, height: 120, borderRadius: '50%', background: '#fff', display: 'grid', placeItems: 'center', boxShadow: '0 10px 24px rgba(0,0,0,.3)' }}><Silueta c={q.c} s={96} corona={q.corona} /></div>
              <div style={{ background: '#fff', borderRadius: 16, padding: '14px 24px', fontFamily: UI, boxShadow: '0 12px 28px rgba(0,0,0,.3)' }}>
                <div style={{ fontWeight: 800, fontSize: 40, color: RC.tinta }}>{q.t}</div>
                <div style={{ fontWeight: 600, fontSize: 26, color: RC.gris }}>{q.sub}</div>
              </div>
            </div>))}
          {[0, 1].map((k) => <div key={'n' + k} style={{ position: 'absolute', left: 110, top: (k === 0 ? 1060 : 1310) - 80, width: 64, height: 64, borderRadius: '50%', background: k === 0 ? RC.amarillo : 'rgba(255,255,255,.25)', color: RC.navy, fontFamily: UI, fontWeight: 900, fontSize: 38, display: 'grid', placeItems: 'center' }}>{k + 1}</div>)}
          {f >= tS + 10 && <div style={{ position: 'absolute', left: 560, top: 830, transform: `scale(${entra(f, fps, tS + 10, 'golpe')}) rotate(-4deg)` }}><Pill t="él, primero" c={ROJO} s={46} /></div>}
          {f >= tS && <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><path d={`M780 1290 C 880 1200, 880 1100, 790 1010`} fill="none" stroke={RC.amarillo} strokeWidth={8} strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - tween(f, tS, tS + 16))} /><path d="M770 1030 L790 1005 L812 1030" fill="none" stroke={RC.amarillo} strokeWidth={8} strokeLinecap="round" opacity={tween(f, tS + 12, tS + 16)} /></svg>}
        </div>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Mesa: publicación con burla, sello MULTA; la reforma entra y se queda «decaída» ─────────────
export const RefMulta: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tM = beats.multa ?? Math.round(dur * 0.35), tC = beats.cajon ?? Math.round(dur * 0.5), tD = beats.decae ?? Math.round(dur * 0.85);
  const sello = golpe(f, tM); const sh = shake(f, tM, 4, 8, 10);
  const ticket = tween(f, tM + 6, tM + 40, 0, 1, (x) => x);
  const carpeta = entra(f, fps, tC, 'leve');
  const dec = golpe(f, tD); const sh2 = shake(f, tD, 6, 7, 10);
  const lado = tween(f, tC - 6, tC + 14, 0, 1, easeInOutCubic); // el móvil se aparta a la izquierda
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} />
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.22, y: 90, rot: -2 }, { t: tM, scale: 1.08, y: 30 }, { t: tC + 10, scale: 1.0, y: 0, x: 0 }, { t: dur, scale: 1.06, y: -10, rot: 1 }]}>
        {/* móvil con una publicación de burla (genérica, sin símbolos reales) */}
        <div style={{ position: 'absolute', left: 150 - lado * 70, top: 520, width: 470, height: 860, borderRadius: 60, background: '#14171E', padding: 18, boxShadow: '0 30px 60px rgba(40,20,0,.4)', transform: `rotate(${-5 - lado * 3}deg) translate(${sh.x}px, ${sh.y}px) scale(${1 - lado * 0.12})` }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 44, background: '#fff', overflow: 'hidden', fontFamily: UI, position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '26px 22px 12px' }}><div style={{ width: 52, height: 52, borderRadius: '50%', background: '#F5A524' }} /><div><div style={{ fontWeight: 800, fontSize: 24, color: RC.tinta }}>@usuario</div><div style={{ fontSize: 18, color: RC.gris }}>hace 2 min · público</div></div></div>
            <div style={{ margin: '6px 22px', height: 360, borderRadius: 20, background: 'linear-gradient(135deg,#FFE7A8,#FFC0B0)', display: 'grid', placeItems: 'center', position: 'relative' }}>
              <svg width={220} height={220} viewBox="0 0 100 100"><circle cx={50} cy={50} r={44} fill="#FFD43B" stroke="#C99A00" strokeWidth={3} /><path d="M28 40 q6 -8 12 0 M60 40 q6 -8 12 0" stroke="#5A3A00" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M26 56 Q50 86 74 56 Z" fill="#5A3A00" /><path d="M22 34 q-6 10 2 16 M78 34 q6 10 -2 16" stroke="#4FC3F7" strokeWidth={5} fill="none" strokeLinecap="round" /></svg>
              <div style={{ position: 'absolute', left: 18, bottom: 14, fontFamily: MANO, fontWeight: 700, fontSize: 40, color: '#5A3A00' }}>¿Dogmas? Ja ja</div>
            </div>
            <div style={{ display: 'flex', gap: 26, padding: '14px 26px', fontWeight: 800, fontSize: 24, color: RC.gris }}><span>♥ 12 mil</span><span>↻ 3 mil</span></div>
            {[80, 60].map((x, i) => <div key={i} style={{ height: 14, background: '#E1E5EC', borderRadius: 7, width: `${x}%`, margin: '12px 26px' }} />)}
          </div>
          <Sello t="MULTA" c={ROJO} k={sello} s={96} rot={-14} style={{ left: 60, top: 380 }} />
        </div>
        {/* ticket de la multa que se imprime */}
        <div style={{ position: 'absolute', left: 560 - lado * 40, top: 560, width: 300, overflow: 'hidden', height: 40 + ticket * 420, transform: 'rotate(5deg)', filter: 'drop-shadow(0 16px 20px rgba(60,40,10,.3))' }}>
          <div style={{ background: '#FFFDF6', padding: '22px 22px 30px', fontFamily: MONO, color: '#222', fontSize: 22, lineHeight: 1.5 }}>
            <div style={{ fontWeight: 800, textAlign: 'center', borderBottom: '2px dashed #999', paddingBottom: 8 }}>CÓDIGO PENAL</div>
            <div style={{ marginTop: 10 }}>Art. ........ 525</div><div>Hecho ... escarnio</div><div>Ánimo .... ofender</div>
            <div style={{ borderTop: '2px dashed #999', marginTop: 10, paddingTop: 8, fontWeight: 800, color: ROJO, fontSize: 26 }}>MULTA<br />8 a 12 meses</div>
          </div>
        </div>
        {/* carpeta de la reforma: entra y se queda decaída */}
        {carpeta > 0.01 && <div style={{ position: 'absolute', left: 430, top: 1000, width: 440, transform: `translate(${(1 - carpeta) * 700 + sh2.x}px, ${sh2.y}px) rotate(${-4 + (1 - carpeta) * 20}deg)` }}>
          <div style={{ width: 170, height: 40, background: '#E8B04A', borderRadius: '14px 14px 0 0', marginLeft: 20 }} />
          <div style={{ background: '#F2BE57', borderRadius: '0 16px 16px 16px', padding: '26px 28px', boxShadow: '0 22px 40px rgba(60,40,10,.35)', fontFamily: UI, color: '#3a2a08' }}>
            <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: '.12em' }}>CONGRESO · 2026</div>
            <div style={{ fontWeight: 900, fontSize: 40, lineHeight: 1.05, marginTop: 6 }}>Reforma para quitar el delito</div>
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>{['Junio', 'Septiembre', 'Octubre'].map((m, i) => <div key={m} style={{ fontFamily: MONO, fontWeight: 700, fontSize: 20, background: i === 2 && f >= tD ? ROJO : 'rgba(255,255,255,.6)', color: i === 2 && f >= tD ? '#fff' : '#3a2a08', borderRadius: 8, padding: '4px 10px' }}>{m}</div>)}</div>
          </div>
          <Sello t="DECAÍDA" c={ROJO} k={dec} s={66} rot={-8} style={{ left: 90, top: 175 }} />
          {f >= tD + 10 && <Pill t="adelanto electoral" c={RC.navy} s={30} style={{ position: 'absolute', left: 40, top: 290, transform: `scale(${entra(f, fps, tD + 10, 'golpe')})` }} />}
        </div>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. Víspera electoral de noche: colegio, urna, megáfono prohibido y rejas ───────────────────────
const Megafono: React.FC<{ s?: number }> = ({ s = 260 }) => (
  <svg width={s} height={s} viewBox="0 0 100 100"><path d="M18 40 L52 24 V76 L18 60 Z" fill="#F2F4F8" stroke="#1A2342" strokeWidth={3} /><rect x={8} y={40} width={12} height={20} rx={3} fill="#1A2342" /><path d="M52 24 L70 14 V86 L52 76 Z" fill="#E87A1E" stroke="#1A2342" strokeWidth={3} /><path d="M24 60 L30 78 H38 L34 62" fill="#1A2342" /><path d="M78 36 q8 14 0 28 M86 28 q14 22 0 44" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></svg>
);
export const RefUrna: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tP = beats.prohibido ?? Math.round(dur * 0.4), tC = beats.carcel ?? Math.round(dur * 0.75);
  const cal = entra(f, fps, 4, 'leve');
  const prohib = golpe(f, tP);
  const rejas = tween(f, tC - 4, tC + 10, 0, 1, Easing.out(Easing.bounce));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(80% 50% at 50% 35%, #22397F, #0E1C4D 75%)` }}>
      {Array.from({ length: 40 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1080, top: 480 + rnd(i + 9) * 520, width: 4, height: 4, borderRadius: 2, background: '#fff', opacity: 0.3 + 0.5 * Math.abs(Math.sin(f / 20 + i)) }} />)}
      <div style={{ position: 'absolute', left: 760, top: 520, width: 120, height: 120, borderRadius: '50%', background: '#FFF6D6', boxShadow: '0 0 80px 20px rgba(255,246,214,.35)' }}><div style={{ position: 'absolute', left: 30, top: -8, width: 120, height: 120, borderRadius: '50%', background: '#1A2E6E' }} /></div>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.3, y: 100, x: -40 }, { t: tP, scale: 1.08, y: 20, x: 0 }, { t: tC, scale: 1.12, y: -10 }, { t: dur, scale: 1.04, y: 0 }]}>
        {/* colegio electoral isométrico con calle */}
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <g transform="translate(560 1210)">
            {[[-520, 160], [-380, 300], [360, -260], [480, -120], [-560, -300], [520, 220]].map(([x, y], k) => <g key={k} opacity={0.6}><Caja x={x - 50} y={y - 40} w={100} d={80} h={70 + (k % 3) * 40} c="#3A4F8F" ventanas={{ filas: 3, cols: 3, color: k % 2 ? '#F5D547' : '#5C6FB0' }} /></g>)}
            <polygon points={[iso(-260, -200), iso(260, -200), iso(260, 200), iso(-260, 200)].map((q) => q.join(',')).join(' ')} fill="#2B3F7E" />
            <Caja x={-200} y={-140} w={400} d={200} h={130} c="#D9CDB4" ventanas={{ filas: 3, cols: 8, color: '#F5D547' }} />
            <Caja x={-60} y={60} w={120} d={20} h={70} c="#B79C6B" />
            <Bandera x={180} y={60} z={130} f={f} tipo="es" />
            <Bandera x={150} y={60} z={130} f={f} />
            <Arbol x={-240} y={150} s={1.6} /><Arbol x={230} y={170} s={1.5} />
          </g>
        </svg>
        <div style={{ position: 'absolute', left: 260, top: 1000, fontFamily: UI, fontWeight: 900, fontSize: 30, color: '#1A2342', background: '#fff', padding: '6px 16px', borderRadius: 6, transform: 'rotate(-3deg)' }}>COLEGIO ELECTORAL</div>
        {/* urna */}
        <div style={{ position: 'absolute', left: 120, top: 1180, width: 280, height: 230, background: 'rgba(220,235,255,.55)', border: '6px solid #fff', borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,.35)' }}>
          <div style={{ position: 'absolute', left: 80, top: -8, width: 120, height: 14, background: '#1A2342', borderRadius: 4 }} />
          <div style={{ position: 'absolute', left: 100, top: -90 + Math.abs(Math.sin(f / 18)) * 30, width: 80, height: 100, background: '#fff', borderRadius: 4, boxShadow: '0 6px 10px rgba(0,0,0,.2)' }} />
        </div>
        {/* calendario: sábado de reflexión */}
        <div style={{ position: 'absolute', left: 90, top: 530, width: 330, background: '#fff', borderRadius: 18, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,.35)', transform: `translateX(${(1 - cal) * -500}px) rotate(-4deg)`, fontFamily: UI, textAlign: 'center' }}>
          <div style={{ background: ROJO, color: '#fff', fontWeight: 800, fontSize: 30, padding: 10 }}>SÁBADO</div>
          <div style={{ fontWeight: 900, fontSize: 130, color: RC.tinta, lineHeight: 1.1 }}>D-1</div>
          <div style={{ fontWeight: 700, fontSize: 26, color: RC.gris, paddingBottom: 16 }}>jornada de reflexión</div>
        </div>
        {/* megáfono con señal de prohibido y rejas */}
        <div style={{ position: 'absolute', left: 500, top: 620, width: 340, height: 340 }}>
          <div style={{ position: 'absolute', left: 40, top: 40, transform: `rotate(${-8 + Math.sin(f / 6) * 4}deg)` }}><Megafono /></div>
          <div style={{ position: 'absolute', left: 60, top: 290, fontFamily: UI, fontWeight: 900, fontSize: 44, color: '#fff', opacity: f < tP ? 1 : 0.3, transform: `scale(${1 + 0.1 * Math.sin(f / 4)})` }}>¡VÓTAME!</div>
          {prohib > 0 && <svg width={340} height={340} viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, transform: `scale(${prohib})` }}><circle cx={50} cy={50} r={44} fill="none" stroke={ROJO} strokeWidth={8} /><path d="M19 19 L81 81" stroke={ROJO} strokeWidth={8} /></svg>}
          {rejas > 0 && <div style={{ position: 'absolute', left: -20, top: -30 - (1 - rejas) * 500, width: 380, height: 400, display: 'flex', justifyContent: 'space-between', padding: '0 20px', borderTop: '14px solid #9AA3B5', borderBottom: '14px solid #9AA3B5' }}>{Array.from({ length: 6 }).map((_, i) => <div key={i} style={{ width: 14, background: 'linear-gradient(90deg,#C9CED6,#7D8594)', borderRadius: 7 }} />)}</div>}
        </div>
        {f >= tC + 8 && <div style={{ position: 'absolute', left: 470, top: 1060, transform: `scale(${entra(f, fps, tC + 8, 'golpe')}) rotate(-3deg)` }}><Pill t="hasta 1 año de prisión" c={ROJO} s={38} /></div>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. Palomas que se mudan de tejado: «del vecino» → «tuyas»; trampa con X; Código Civil ─────────
const Paloma: React.FC<{ s?: number; f: number; k: number; c?: string }> = ({ s = 70, f, k, c = '#EEF1F6' }) => { const a = Math.sin(f / 3 + k) * 22; return (
  <svg width={s} height={s} viewBox="-50 -50 100 100" style={{ overflow: 'visible' }}>
    <path d={`M-4 0 L-40 ${-14 - a} L-14 6 Z`} fill="#C9D0DC" stroke="#5B6479" strokeWidth={2} />
    <ellipse cx={0} cy={6} rx={26} ry={14} fill={c} stroke="#5B6479" strokeWidth={2} /><circle cx={24} cy={-4} r={10} fill={c} stroke="#5B6479" strokeWidth={2} /><path d="M33 -4 L42 0 L33 2 Z" fill="#E8A33D" /><circle cx={27} cy={-6} r={2} fill="#222" />
    <path d={`M4 0 L30 ${-18 - a} L14 8 Z`} fill="#DCE1EA" stroke="#5B6479" strokeWidth={2} /><path d="M-26 6 L-40 14 L-24 12 Z" fill="#8F98AA" />
  </svg>); };
const Palomar: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g><Caja x={x - 60} y={y - 50} w={120} d={100} h={150} c={c} ventanas={{ filas: 3, cols: 2, color: '#6B7590' }} /><Caja x={x - 30} y={y - 25} w={60} d={50} h={50} z={150} c="#F2F4F8" ventanas={{ filas: 2, cols: 2, color: '#1A2342' }} /></g>
);
export const RefPalomas: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tT = beats.tuyas ?? Math.round(dur * 0.5), tR = beats.trampa ?? Math.round(dur * 0.65), tCC = beats.codigo ?? Math.round(dur * 0.85);
  const vuelo = tween(f, 6, tT - 4, 0, 1, easeInOutCubic);
  const A: [number, number] = [180, 640], B: [number, number] = [840, 800];
  const trampa = entra(f, fps, tR, 'leve'); const x = golpe(f, tR + 8);
  const cc = entra(f, fps, tCC - 4, 'leve');
  const sube = tween(f, tR - 6, tR + 12, 0, 1, easeInOutCubic) * 0.65; // las casas suben para dejar sitio a la trampa
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#CFE3F5, #E9EDF2 60%)' }}>
      {Array.from({ length: 5 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: ((i * 260 + f * (0.4 + i * 0.1)) % 1400) - 200, top: 520 + i * 60, width: 220, height: 60, borderRadius: 40, background: 'rgba(255,255,255,.8)' }} />)}
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.35, x: 540 - A[0], y: 960 - A[1] + 80 }, { t: Math.round(tT * 0.5), scale: 1.05, x: 0, y: 40 }, { t: tT, scale: 1.15, x: 540 - B[0] + 120, y: 960 - B[1] + 120 }, { t: tR, scale: 1.0, x: 0, y: 0 }, { t: dur, scale: 1.04, x: 0, y: -10 }]}>
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-sube * 180}px)` }}>
          <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
            <g transform="translate(540 1180) scale(1.5)">
              {[[-640, -200], [-560, 260], [560, 300], [640, -160], [0, 420], [-200, 520], [260, 560]].map(([xx, yy], k) => <g key={k} opacity={0.7}><Caja x={xx - 50} y={yy - 40} w={100} d={80} h={60 + (k % 3) * 30} c={['#E6E3DA', '#DDE3EC', '#F0D9C4'][k % 3]} ventanas={{ filas: 2, cols: 3, color: '#AFC0D6' }} /></g>)}
              <g transform="translate(-240 -150)"><Palomar x={0} y={0} c="#E7CDB0" /><Arbol x={-110} y={90} s={1.4} /></g>
              <g transform="translate(200 -40)"><Palomar x={0} y={0} c="#CFE0D8" /><Arbol x={120} y={-60} s={1.3} /></g>
            </g>
            <path d={`M${A[0]} ${A[1] - 30} Q 510 ${A[1] - 300} ${B[0] - 60} ${B[1] - 50}`} stroke="#9AA3B5" strokeWidth={5} strokeDasharray="14 14" fill="none" opacity={1 - tween(f, tT, tT + 20)} />
          </svg>
          {[0, 1, 2, 3, 4, 5].map((k) => { const v = Math.max(0, Math.min(1, vuelo * 1.5 - k * 0.1)); const sx = A[0], sy = A[1] - 40, cx = 510, cy = A[1] - 300, ex = B[0] - 60, ey = B[1] - 60; const px = (1 - v) * (1 - v) * sx + 2 * v * (1 - v) * cx + v * v * ex, py = (1 - v) * (1 - v) * sy + 2 * v * (1 - v) * cy + v * v * ey; const quieta = v <= 0 || v >= 1; return <div key={k} style={{ position: 'absolute', left: px - 60 + ((k % 3) - 1) * 70, top: py - 60 - Math.floor(k / 3) * 60 + (quieta ? Math.sin(f / 7 + k) * 3 : 0), transform: `scale(${0.95 + (k % 2) * 0.2}) scaleX(${quieta && v <= 0 && k % 2 ? -1 : 1})` }}><Paloma f={quieta ? 0 : f} k={k} s={120} /></div>; })}
          {[{ x: A[0] - 60, y: 1010, t: 'Vecino', c: '#E7CDB0' }, { x: B[0] - 120, y: 1170, t: 'Tú', c: '#CFE0D8' }].map((q, k) => (
            <div key={k} style={{ position: 'absolute', left: q.x, top: q.y, background: '#fff', border: '1.5px solid #C9D0DC', borderRadius: 10, padding: '8px 18px', fontFamily: UI, fontWeight: 800, fontSize: 32, color: RC.tinta, boxShadow: '0 6px 14px rgba(20,30,60,.12)', opacity: entra(f, fps, 4 + k * 6) }}>{q.t}</div>))}
          {f < tT && <div style={{ position: 'absolute', left: 70, top: 500, transform: `scale(${entra(f, fps, 14, 'golpe')}) rotate(-5deg)` }}><Pill t="del vecino" c={RC.gris} s={34} /></div>}
          {f >= tT && <div style={{ position: 'absolute', left: 470, top: 560, transform: `scale(${entra(f, fps, tT, 'golpe')}) rotate(5deg)` }}><Pill t="ahora, tuyas" c={RC.verde} s={44} /></div>}
        </div>
        {/* trampa de grano con X roja */}
        {trampa > 0.01 && <div style={{ position: 'absolute', left: 150, top: 1120, width: 380, height: 300, transform: `translateY(${(1 - trampa) * 600}px) rotate(-3deg)` }}>
          <svg width={380} height={300} viewBox="0 0 190 150">
            <path d="M20 140 V60 Q95 0 170 60 V140 Z" fill="rgba(255,255,255,.35)" stroke="#5B6479" strokeWidth={4} />
            {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={30 + i * 19} y1={i === 0 || i === 7 ? 70 : 40} x2={30 + i * 19} y2={140} stroke="#5B6479" strokeWidth={3} />)}
            {Array.from({ length: 22 }).map((_, i) => <ellipse key={'g' + i} cx={60 + rnd(i) * 70} cy={128 + rnd(i + 4) * 10} rx={4} ry={2.4} fill="#D9A441" />)}
            <rect x={10} y={136} width={170} height={10} rx={4} fill="#8A6A45" />
          </svg>
          {x > 0 && <svg width={380} height={300} viewBox="0 0 100 100" style={{ position: 'absolute', inset: 0, transform: `scale(${x})` }}><path d="M18 18 L82 82 M82 18 L18 82" stroke={ROJO} strokeWidth={10} strokeLinecap="round" /></svg>}
          {f >= tR + 12 && <Pill t="con trampa, no vale" c={ROJO} s={30} style={{ position: 'absolute', left: 20, top: -50, transform: `scale(${entra(f, fps, tR + 12, 'golpe')})` }} />}
        </div>}
        {cc > 0.01 && <div style={{ position: 'absolute', left: 560, top: 1080, transform: `translateX(${(1 - cc) * 600}px) rotate(5deg)` }}><Hoja w={300} titulo="Código Civil" sub="1889 · aún vigente" destacado="Art. 613" lineas={6} /></div>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. Mesa: «¿Cuál quitarías?» Las cuatro fichas, un rotulador que duda y notas a mano ────────────
export const RefQuitar: React.FC<EscenaProps> = ({ dur, p, fps }) => {
  const f = useCurrentFrame();
  const leyes: Ley[] = p.leyes || LEYES_ES;
  const pos = [{ x: 90, y: 560, r: -4 }, { x: 480, y: 540, r: 4 }, { x: 100, y: 960, r: 3 }, { x: 490, y: 940, r: -3 }];
  const ruta = (t: number) => { const k = Math.floor(t) % 4, fr = t - Math.floor(t); const a = pos[k], b = pos[(k + 1) % 4]; const e = easeInOutCubic(fr); return [a.x + 170 + (b.x - a.x) * e, a.y + 120 + (b.y - a.y) * e]; };
  const [mx, my] = ruta(f / (fps * 0.5));
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} />
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.15, y: 40, rot: 2 }, { t: dur, scale: 1.02, y: 0, rot: -1 }]}>
        {leyes.slice(0, 4).map((l, k) => { const e = entra(f, fps, k * 3, 'leve'); return <Ficha key={k} l={l} style={{ position: 'absolute', left: pos[k].x, top: pos[k].y, transform: `rotate(${pos[k].r}deg) scale(${0.8 + 0.2 * e})`, opacity: e }} />; })}
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><text x={540} y={1420} textAnchor="middle" fontFamily={MANO} fontWeight={700} fontSize={120} fill={ROJO} opacity={tween(f, 6, 16)} transform={`rotate(-4 540 1400)`}>¿cuál sobra?</text></svg>
        <div style={{ position: 'absolute', left: mx, top: my, transform: 'rotate(35deg)', filter: 'drop-shadow(6px 12px 6px rgba(0,0,0,.35))' }}>
          <svg width={60} height={300} viewBox="0 0 30 150"><path d="M8 0 H22 V20 L15 34 L8 20 Z" fill={ROJO} /><rect x={5} y={20} width={20} height={110} rx={4} fill="#F2F4F8" stroke="#9AA3B5" /><rect x={5} y={120} width={20} height={30} rx={4} fill={ROJO} /></svg>
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Mapa de la serie: el país del capítulo encendido y los 26 que faltan con «?» ────────────────
export const RefSerie: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const pais = (p.pais as string) || '724'; const nombre = (p.nombre as string) || 'España'; const capital = (p.capital as string) || 'Madrid';
  const tQ = beats.quedan ?? Math.round(dur * 0.45);
  const c0 = P[capital] || [540, 1000];
  const enc = (d: [number, number, number, string]) => { if (!d[2] || d[3] === pais) return 0; const r = Math.hypot(d[0] - c0[0], d[1] - c0[1]); return tween(f, tQ - 10 + r / 16, tQ + r / 16); };
  const n = Math.round(interpolate(f, [tQ - 6, tQ + 40], [0, 26], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(90% 60% at 50% 55%, ${RC.navy2}, ${RC.navy} 70%)` }}>
      <CameraRig centro={450} keys={[{ t: 0, scale: 2.6, x: 540 - c0[0], y: 960 - c0[1] }, { t: Math.round(tQ * 0.7), scale: 2.3, x: 540 - c0[0], y: 960 - c0[1] }, { t: tQ + 20, scale: 1.0, x: 0, y: -60 }, { t: dur, scale: 1.06, x: 10, y: -70 }]}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          {D.map((d, i) => { const es = d[3] === pais; const o = enc(d); return <circle key={i} cx={d[0]} cy={d[1]} r={es ? 4.4 : d[2] ? 3.1 + 1.2 * o : 2.4} fill={es ? RC.amarillo : d[2] ? (o > 0.3 ? '#FFFFFF' : '#7F92C9') : '#4C5FA3'} opacity={es ? 1 : d[2] ? 0.35 + 0.65 * o : 0.45} />; })}
          <g transform={`translate(${c0[0]} ${c0[1] - 34}) scale(${entra(f, fps, 6, 'golpe') * 0.5})`}><circle r={40} fill={RC.verde} /><path d="M-18 0 L-5 13 L20 -14" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        </svg>
        <div style={{ position: 'absolute', left: c0[0] - 40, top: c0[1] + 30, fontFamily: UI, fontWeight: 900, fontSize: 26, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,.8)', opacity: 1 - tween(f, tQ, tQ + 20) }}>{nombre}</div>
        {Object.entries(P).filter(([k]) => k !== capital).map(([k, [x, y]], i) => { const o = tween(f, tQ + 12 + Math.hypot(x - c0[0], y - c0[1]) / 16, tQ + 20 + Math.hypot(x - c0[0], y - c0[1]) / 16); return <div key={k} style={{ position: 'absolute', left: x - 9, top: y - 16, fontFamily: UI, fontWeight: 900, fontSize: 24, color: '#fff', opacity: o, transform: `scale(${0.6 + 0.4 * o})`, textShadow: '0 2px 6px rgba(0,0,0,.5)' }}>?</div>; })}
      </CameraRig>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 1170, display: 'flex', alignItems: 'flex-end', gap: 26, fontFamily: UI, color: '#fff' }}>
        <div style={{ background: RC.amarillo, color: RC.navy, borderRadius: 20, padding: '10px 26px', fontWeight: 900, fontSize: 64, opacity: entra(f, fps, 8) }}>1/27</div>
        <div style={{ opacity: tween(f, tQ - 8, tQ + 2) }}><div style={{ fontWeight: 900, fontSize: 110, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{n}</div><div style={{ fontWeight: 600, fontSize: 32, color: 'rgba(220,228,250,.8)' }}>países por contar</div></div>
      </div>
    </AbsoluteFill>
  );
};
