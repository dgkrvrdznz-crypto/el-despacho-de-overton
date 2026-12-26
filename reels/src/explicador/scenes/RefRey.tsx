// Escenas «referencia» para el discurso de Nochebuena del Rey (26-12-2026): calendario de un día, cronómetro, asignación, el techo que
// se escapa, el Palacio Real que se apaga, el cartel sin culpable, el buscador del discurso, el milagro, la mentira, las consultas y el art. 99.
// Primer Reel montado con la biblioteca animada (src/biblioteca). Las figuras se mueven a 30 fps: aquí reciben f / 2.
// Felipe VI es una ilustración y toda escena suya lleva «Recreación ilustrada».
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Estrella } from './RefFinal';
import { Persona, PERSONAS, FIGURAS, FONDOS, ESCENAS_ES, PintaSede, Bandera } from '../../biblioteca';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', ORO = '#C8A85A', PAPEL = '#FBFAF6';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const muelle = Easing.out(Easing.back(1.7));
const REY = PERSONAS.felipe_vi;
const REY_2026 = { ...REY, corbata: '#B5202E' }; // corbata roja, como en el mensaje de 2026
type PP = React.ComponentProps<typeof Persona>;
const Fig: React.FC<PP & { x: number; y: number; s: number }> = ({ x, y, s, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Persona {...p} /></g>;
const T: React.FC<{ x?: number; y: number; s: number; c?: string; w?: number; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({ x = 0, y, s, c = '#fff', w = 900, f = UI, a = 'middle', children }) => <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={w} fontSize={s} fill={c}>{children}</text>;
const Centro: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center' }}>{children}</div>;
const Placa: React.FC<{ t: string; y: number; c?: string; tc?: string; s?: number; e?: number }> = ({ t, y, c, tc, s = 42, e = 1 }) => <Centro y={y}><Pill t={t} c={c} tc={tc} s={s} style={{ position: 'relative', transform: `scale(${e})` }} /></Centro>;
/** Rótulo obligatorio cuando sale una persona real en una escena dibujada. */
const Recreacion: React.FC = () => <Centro y={1604}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff', background: 'rgba(16,18,24,.72)', borderRadius: 8, padding: '7px 18px' }}>Recreación ilustrada</div></Centro>;

// ── 1 y 13. Un año entero y un solo día marcado ─────────────────────────────────────────────────────
const DIAS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MES = 'EFMAMJJASOND';
export const RefUnDia: React.FC<EscenaProps> = ({ dur, beats, p }) => {
  const f = useCurrentFrame(), fin = !!p.final, t = beats.dia ?? Math.round(dur * 0.5), sh = shake(f, t, 5, 12, 14);
  const aro = tween(f, t - 2, t + 12, 0, 1, easeInOutCubic), tinta = fin ? '#fff' : RC.navy;
  return (
    <AbsoluteFill style={{ background: fin ? NAVY : RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: t - 4, scale: 1.0, y: 0 }, { t: t + 6, scale: 1.05, y: -10 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={130} y={660} width={820} height={620} rx={26} fill="rgba(10,20,50,.16)" transform="translate(10 18)" />
          <rect x={130} y={660} width={820} height={620} rx={26} fill={PAPEL} stroke={fin ? '#5F7CE0' : '#C9D2E2'} strokeWidth={5} />
          <path d="M156 660 H924 Q950 660 950 686 V726 H130 V686 Q130 660 156 660Z" fill={ROJO} /><T x={540} y={710} s={44}>2026</T>
          {DIAS.map((n, m) => { const x0 = 160 + (m % 4) * 196, y0 = 760 + Math.floor(m / 4) * 172; return <g key={m}><T x={x0} y={y0 + 16} s={26} c="#7C879C" a="start" w={800}>{MES[m]}</T>
            {Array.from({ length: n }).map((_, d) => { const x = x0 + (d % 7) * 24, y = y0 + 28 + Math.floor(d / 7) * 25, es = m === 11 && d === 23; return <rect key={d} x={x} y={y} width={19} height={19} rx={4} fill={es ? ROJO : '#D5DCE8'} transform={es ? `translate(${x + 9.5} ${y + 9.5}) scale(${1 + 0.9 * aro + (f > t ? Math.sin((f - t) / 7) * 0.12 : 0)}) translate(${-x - 9.5} ${-y - 9.5})` : undefined} />; })}</g>; })}
          {fin ? <><Fig fi={FIGURAS.ciudadano} pose="senala" gesto="enfado" giro={0.5} x={330} y={1345} s={0.44} f={f / 2} fase={8} energia={1.4} /><Fig fi={FIGURAS.manifestante} pose="senala" gesto="enfado" giro={-0.5} x={750} y={1345} s={0.44} f={f / 2} fase={27} energia={1.4} /></>
            : <Fig fi={REY_2026} pose="saludo" gesto="sonrisa" x={500} y={1160} s={0.78} f={f / 2} />}
          {aro > 0.01 && <ellipse cx={806} cy={1207} rx={62} ry={52} fill="none" stroke={ROJO} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - aro} transform="rotate(-8 806 1207)" />}
        </g></svg>
        <Centro y={478}><div style={{ fontFamily: UI, fontWeight: 900, fontSize: 116, letterSpacing: '-.04em', color: tinta, lineHeight: 1 }}>1 día al año{fin ? '' : <span style={{ color: ROJO }}>*</span>}</div></Centro>
        {!fin && <Centro y={596}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 36, color: '#4A5670' }}><span style={{ color: ROJO }}>*</span>exageración</div></Centro>}
      </CameraRig>
      {!fin && <Recreacion />}
    </AbsoluteFill>
  );
};

// ── 2. El cronómetro del discurso ───────────────────────────────────────────────────────────────────
export const RefCrono: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tm = beats.min ?? 20, ts = beats.seg ?? Math.round(dur * 0.6);
  const seg = Math.round(tween(f, tm - 6, ts + 10, 0, 528, easeInOutCubic)), txt = `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 34 }, { t: ts, scale: 1.02, y: 34 }, { t: dur, scale: 1.0, y: 34 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <path d="M470 1190 L400 1330 M610 1190 L680 1330" stroke="#0A1230" strokeWidth={26} strokeLinecap="round" />
          <rect x={120} y={490} width={840} height={710} rx={40} fill="#0A1230" stroke="#8FA0C0" strokeWidth={10} />
          <clipPath id="reyTele"><rect x={152} y={522} width={776} height={646} rx={18} /></clipPath>
          <g clipPath="url(#reyTele)">
            <rect x={152} y={522} width={776} height={646} fill="#8C5A3A" /><rect x={152} y={522} width={776} height={420} fill="#B98A55" />
            {[190, 420, 610, 840].map((x) => <g key={x}><rect x={x} y={522} width={54} height={520} fill="#E6D3AE" /><path d={`M${x + 16} 522 V1042 M${x + 36} 522 V1042`} stroke="#C9B183" strokeWidth={5} /></g>)}
            <g transform="translate(180 640) scale(.62)"><Bandera pais="es" w={300} f={f / 2} ondea mastil /></g><g transform="translate(730 640) scale(.62)"><Bandera pais="ue" w={300} f={f / 2} ondea mastil /></g>
            <Fig fi={REY_2026} pose="busto" gesto="habla" x={540} y={820} s={0.86} f={f / 2} />
          </g>
          <circle cx={200} cy={566} r={13} fill={ROJO} opacity={f % 60 < 36 ? 1 : 0.25} />
          <rect x={210} y={1226} width={660} height={214} rx={28} fill="#050B22" stroke={AMARILLO} strokeWidth={7} /><T x={540} y={1398} s={196} c={AMARILLO} f={MONO} w={700}>{txt}</T>
        </svg>
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 3. La asignación ────────────────────────────────────────────────────────────────────────────────
export const RefNomina: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.cifra ?? Math.round(dur * 0.3), n = Math.round(tween(f, t - 4, t + 40, 0, 290000) / 1000) * 1000, sh = shake(f, t + 40, 3, 10, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 20 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 18px 14px rgba(70,40,10,.3))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={500} width={780} height={700} rx={10} fill={PAPEL} /><rect x={150} y={500} width={780} height={118} rx={10} fill={RC.navy} />
          <T x={540} y={576} s={48}>Asignación 2026</T><T x={540} y={704} s={60} c={RC.tinta} f={SERIF} w={400}>Felipe VI</T>
          <path d="M210 744 H870" stroke="#C9D2E2" strokeWidth={4} /><T x={540} y={900} s={128} c={ROJO}>{n.toLocaleString('es-ES', { useGrouping: true })} €</T>
          <T x={540} y={972} s={44} c="#4A5670" w={700}>brutos al año</T>
          {[1030, 1068, 1106].map((y, i) => <rect key={y} x={210} y={y} width={[660, 580, 420][i]} height={14} rx={7} fill="#E1E6EF" />)}
          {Array.from({ length: 9 }).map((_, i) => { const e = tween(f, t + i * 4, t + 22 + i * 4, 0, 1, Easing.out(Easing.bounce)), x = 260 + (i * 7 % 9) * 70; return f >= t + i * 4 && <g key={i} transform={`translate(${x} ${tween(e, 0, 1, 500, 1330 + (i % 3) * 34, Easing.linear)}) rotate(${(rnd(i) - 0.5) * 34})`}><rect x={-120} y={-62} width={240} height={124} rx={8} fill={['#8CC79B', '#F2B872', '#9CC3E8'][i % 3]} stroke="rgba(30,50,40,.4)" strokeWidth={4} /><circle r={34} fill="rgba(255,255,255,.55)" /><T y={18} s={48} c="rgba(30,50,40,.75)">€</T></g>; })}
        </g></svg>
      </CameraRig>
      <Centro y={1604}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff', background: 'rgba(16,18,24,.72)', borderRadius: 8, padding: '7px 18px' }}>Fuente: Casa del Rey, feb. 2026</div></Centro>
    </AbsoluteFill>
  );
};

// ── 4. El techo que se escapa ───────────────────────────────────────────────────────────────────────
export const RefTecho: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.vivienda ?? Math.round(dur * 0.45), sube = tween(f, t - 6, t + 34, 0, 1, easeInOutCubic), y = 860 - sube * 190 + Math.sin(f / 16) * 6;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: -20 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          {[80, 250, 830, 1000].map((x, i) => <g key={x} opacity={0.5}><rect x={x - 90} y={900 - i % 2 * 120} width={190} height={700} fill={['#C5D0E4', '#D3DBEA'][i % 2]} />{Array.from({ length: 12 }).map((_, k) => <rect key={k} x={x - 64 + (k % 3) * 52} y={940 - i % 2 * 120 + Math.floor(k / 3) * 96} width={34} height={52} fill="#EEF2F8" />)}</g>)}
          <rect x={-260} y={1420} width={1600} height={700} fill="#CBD5E6" />
          <path d="M250 1420 V940 M830 1420 V940" stroke={RC.navy} strokeWidth={10} strokeDasharray="22 20" opacity={0.45} />
          <Fig fi={FIGURAS.ciudadano} pose="cuerpo" gesto="duda" giro={0.2} x={410} y={1060} s={0.42} f={f / 2} fase={150} /><Fig fi={FIGURAS.ciudadana} pose="cuerpo" gesto="duda" giro={-0.2} x={670} y={1060} s={0.42} f={f / 2} fase={40} />
          <g transform={`translate(540 ${y})`}><polygon points="-400,90 0,-170 400,90" fill={ROJO} /><polygon points="-400,90 0,-170 0,-130 -330,90" fill="#fff" opacity={0.16} /><rect x={-420} y={78} width={840} height={34} rx={12} fill="#A81F37" /><rect x={180} y={-150} width={70} height={130} fill="#A81F37" /></g>
          {[-1, 0, 1].map((i) => <path key={i} d={`M${540 + i * 210} ${y + 190} v-50 m-22 24 l22 -24 l22 24`} fill="none" stroke={ROJO} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={sube * (0.5 + 0.5 * Math.sin(f / 6 + i))} />)}
        </svg>
        <Centro y={1290}><div style={{ width: 760, background: '#fff', borderRadius: 18, border: `5px solid ${RC.navy}`, padding: '18px 26px', textAlign: 'center', fontFamily: SERIF, fontSize: 45, lineHeight: 1.12, color: RC.tinta, boxShadow: '0 16px 30px rgba(20,30,60,.2)' }}>«…la necesidad básica de un techo donde cobijarse»</div></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. El Palacio Real: 3.418 estancias que se apagan ───────────────────────────────────────────────
export const RefPalacio: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tm = beats.mil ?? 30, tv = beats.vive ?? Infinity, n = Math.round(tween(f, 0, tm + 34, 200, 3418)), sh = shake(f, 0, 4, 12, 16), casa = f < tv ? 0 : tween(f, tv + 6, tv + 24, 0, 1, muelle);
  const VEN = Array.from({ length: 4 }).flatMap((_, r) => Array.from({ length: 13 }).map((__, c) => ({ r, c, x: 104 + c * 67.5, y: 742 + r * 112 })));
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#0C1A48, #1C3488 60%, #13286B)' }}>
      <svg width={1080} height={1920} style={LLENO}><rect y={1200} width={1080} height={720} fill="#0E1D55" />{Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M540 1240 L${-700 + i * 310} 1920`} stroke="#27409C" strokeWidth={4} />)}</svg>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tm + 20, scale: 1.0, y: 0 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <path d="M-260 1240 H1340" stroke="#5F7CE0" strokeWidth={6} />
          <rect x={64} y={700} width={952} height={540} fill="#E9E2D2" /><rect x={64} y={1180} width={952} height={60} fill="#CFC4AC" />
          {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={74 + i * 71} y={724} width={12} height={456} fill="#F8F4EA" />)}
          <rect x={48} y={674} width={984} height={30} fill="#F8F4EA" /><rect x={48} y={700} width={984} height={8} fill="#B8AC92" />{Array.from({ length: 48 }).map((_, i) => <rect key={i} x={58 + i * 20.4} y={650} width={9} height={26} fill="#E9E2D2" />)}<rect x={48} y={642} width={984} height={10} fill="#F8F4EA" />
          <rect x={440} y={574} width={200} height={76} fill="#E9E2D2" /><circle cx={540} cy={612} r={28} fill="#fff" stroke={ORO} strokeWidth={6} /><path d="M540 612 V594 M540 612 L554 618" stroke={RC.navy} strokeWidth={5} /><g transform="translate(540 508)"></g>
          {VEN.map(({ r, c, x, y }) => { const on = f < tv + rnd(r * 13 + c) * 26, entra = f > rnd(r * 7 + c * 3 + 2) * (tm + 10) - 12; return <g key={r + '-' + c}><rect x={x - 5} y={y - 8} width={44} height={82} fill="#F8F4EA" /><rect x={x} y={y} width={34} height={70} fill={on && entra ? '#FFD66B' : '#22305F'} /><path d={`M${x + 17} ${y} V${y + 70} M${x} ${y + 30} H${x + 34}`} stroke="#8E7F5C" strokeWidth={3} /></g>; })}
          <path d="M490 1240 V1150 Q540 1096 590 1150 V1240Z" fill="#3A2E10" />
          {f >= tv && <g transform={`translate(540 1330) scale(${casa})`}><ellipse cy={26} rx={330} ry={150} fill="#fff" opacity={0.1} /><g transform="translate(-324 -430) scale(.72)"><PintaSede id="ZARZUELA" f={f / 2} /></g></g>}
        </g></svg>
        {f < tv ? <Centro y={1262}><div style={{ textAlign: 'center', fontFamily: UI, color: '#fff' }}><div style={{ fontWeight: 900, fontSize: 158, color: AMARILLO, lineHeight: 1, letterSpacing: '-.03em' }}>{n.toLocaleString('es-ES', { useGrouping: true })}</div><div style={{ fontWeight: 800, fontSize: 46 }}>estancias</div></div></Centro>
          : <Placa t="Vive aquí: La Zarzuela" y={1436} c={RC.verde} s={46} e={casa} />}
        <Placa t="Palacio Real de Madrid" y={490} c="#fff" tc={RC.navy} s={40} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. Se busca responsable ─────────────────────────────────────────────────────────────────────────
const CARAS = ['ciudadano', 'ciudadana', 'trabajador', 'periodista', 'juez', 'diplomatica', 'policia', 'funcionario', 'manifestante', 'abogada', 'ministro', 'sanitario'];
export const RefCulpa: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), ts = beats.soc ?? 40, tt = beats.todos ?? 80, tn = beats.nadie ?? Math.round(dur * 0.8), sh = shake(f, tt, 6, 12, 14);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={LLENO}>{FONDOS.CORCHO_INVESTIGACION.pinta(f / 4)}</svg><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: ts, scale: 1.0, y: 0 }, { t: tn - 8, scale: 1.08, y: 0 }, { t: tn + 6, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 18px 14px rgba(60,30,5,.4))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={490} width={780} height={930} rx={6} fill="#F6E9C8" /><rect x={174} y={514} width={732} height={882} fill="none" stroke="#5A3E1B" strokeWidth={6} /><circle cx={540} cy={496} r={20} fill={ROJO} />
          <T x={540} y={628} s={100} c="#3A2A14">SE BUSCA</T><T x={540} y={684} s={44} c="#5A3E1B" w={800}>al responsable de la bronca</T>
          <rect x={204} y={716} width={672} height={508} fill="#E5D3A6" />
          {f < ts && <><path d="M400 1224 Q400 1060 540 1060 Q680 1060 680 1224Z" fill="#5A3E1B" /><circle cx={540} cy={944} r={106} fill="#5A3E1B" /><T x={540} y={992} s={138} c="#F6E9C8">?</T></>}
          {f >= ts && f < tn && CARAS.map((k, i) => { const x = 288 + (i % 4) * 168, y = 790 + Math.floor(i / 3.99) * 168; return <g key={k} transform={`translate(${x} ${y}) scale(${tween(f, ts + i * 2.4, ts + 12 + i * 2.4, 0, 1, muelle)})`}><clipPath id={`cara${i}`}><rect x={-74} y={-68} width={148} height={150} rx={8} /></clipPath><rect x={-74} y={-68} width={148} height={150} rx={8} fill={['#C5D0E4', '#F1D9A8', '#CFE3D2'][i % 3]} /><g clipPath={`url(#cara${i})`}><Fig fi={FIGURAS[k]} pose="busto" gesto="sorpresa" x={0} y={-4} s={0.31} f={f / 2} fase={i * 17} energia={0} /></g>{f >= tt && <ellipse rx={78} ry={74} cy={6} fill="none" stroke={ROJO} strokeWidth={10} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tween(f, tt + i, tt + 9 + i)} transform="rotate(-9)" />}</g>; })}
          {f >= tn && <T x={540} y={1016} s={150} c="#5A3E1B" w={900}><tspan opacity={tween(f, tn, tn + 6)}>Nadie</tspan></T>}
          <T x={540} y={1296} s={42} c="#3A2A14" f={SERIF} w={400}>«…en algo estamos fallando</T><T x={540} y={1346} s={42} c="#3A2A14" f={SERIF} w={400}>como sociedad»</T>
        </g></svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Buscar en el discurso ────────────────────────────────────────────────────────────────────────
export const RefBuscar: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t1 = beats.ni ?? 40, t2 = beats.viol ?? 80, t3 = beats.tamp ?? 130, seg = f >= t2 - 3;
  const q = seg ? 'violencia machista' : 'corrupción', a = seg ? t2 - 3 : -14, txt = q.slice(0, Math.max(0, Math.floor((f - a) / (seg ? 2 : 3))));
  const res = (y: number, k: string, t: number) => f >= t && <div style={{ position: 'absolute', left: 170, width: 740, top: y, boxSizing: 'border-box', background: '#fff', border: `5px solid ${ROJO}`, borderRadius: 20, padding: '20px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: UI, transform: `scale(${tween(f, t, t + 8, 0.8, 1, muelle)})`, boxShadow: '0 16px 30px rgba(20,30,60,.18)' }}><span style={{ fontWeight: 800, fontSize: 44, color: RC.tinta }}>{k}</span><span style={{ fontWeight: 900, fontSize: 76, color: ROJO, lineHeight: 1 }}>0</span></div>;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: dur, scale: 1.05, y: 0 }]}>
        <div style={{ position: 'absolute', left: 140, top: 500, width: 800, height: 930, boxSizing: 'border-box', background: '#fff', borderRadius: 24, boxShadow: '0 24px 50px rgba(20,30,60,.2)', overflow: 'hidden' }}>
          <div style={{ background: RC.navy, color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: 38, padding: '24px 30px' }}>Discurso del Rey · 24-12-2026<div style={{ fontWeight: 600, fontSize: 32, color: '#C6D2F7', marginTop: 4 }}>1.173 palabras</div></div>
          <div style={{ padding: '190px 40px 0', transform: `translateY(${-(f * 1.4) % 190}px)` }}>{Array.from({ length: 34 }).map((_, i) => <div key={i} style={{ height: 15, borderRadius: 8, background: '#DDE4EF', marginBottom: i % 5 === 4 ? 42 : 17, width: `${i % 5 === 4 ? 55 : 88 + rnd(i) * 12}%` }} />)}</div>
        </div>
        <div style={{ position: 'absolute', left: 170, width: 740, top: 670, height: 112, boxSizing: 'border-box', border: `7px solid ${RC.navy}`, borderRadius: 56, background: '#fff', display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', boxShadow: '0 14px 30px rgba(20,30,60,.22)' }}>
          <svg width={50} height={50} viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" stroke={RC.navy} strokeWidth="3" fill="none" /><path d="M15 15l6 6" stroke={RC.navy} strokeWidth="3.2" strokeLinecap="round" /></svg>
          <span style={{ fontFamily: UI, fontWeight: 700, fontSize: 52, color: RC.tinta, whiteSpace: 'nowrap' }}>{txt}<span style={{ opacity: f % 30 < 16 ? 1 : 0 }}>|</span></span>
        </div>
        {res(860, 'corrupción', t1)}{res(1030, 'violencia machista', t3)}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7 bis. Defiende la democracia un cargo que no se vota ────────────────────────────────────────────
export const RefNoVotado: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), td = beats.dem ?? 40, t = beats.nadie ?? Math.round(dur * 0.7), sh = shake(f, t, 12, 14, 14), urna = tween(f, t - 8, t + 8, 0, 1, muelle);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: t - 6, scale: 1.06, y: 0 }, { t: t + 6, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={500} width={780} height={900} rx={16} fill={RC.navy} stroke={ORO} strokeWidth={10} /><clipPath id="salaVoto"><rect x={156} y={506} width={768} height={888} rx={12} /></clipPath>
          <g clipPath="url(#salaVoto)">{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 0 L-60 -900 L60 -900Z" fill="#fff" opacity={0.06} transform={`translate(540 900) rotate(${i * 30 + f / 8})`} />)}
            <Fig fi={REY_2026} pose="atril" gesto="habla" x={540} y={850} s={0.8} f={f / 2} atrilC="#8E1C30" /></g>
          <g transform={`translate(540 ${1130 + (1 - urna) * 700})`}>{f >= t - 8 && <><rect x={-250} y={-60} width={500} height={270} rx={18} fill="rgba(226,238,250,.96)" stroke="#8FA0C0" strokeWidth={9} /><rect x={-276} y={-96} width={552} height={52} rx={14} fill="#5F7CE0" /><rect x={-90} y={-80} width={180} height={16} rx={8} fill="#0A1230" /><T y={106} s={150} c={ROJO}>0</T><T y={172} s={50} c={RC.navy}>votos al Rey</T></>}</g>
        </g></svg>
        <Placa t="Democracia de 1978" y={530} c={AMARILLO} tc={RC.navy} s={50} e={tween(f, td, td + 12, 0, 1, muelle)} />
      </CameraRig>
      {f >= t && <Centro y={1420}><div style={{ width: 760, textAlign: 'center', fontFamily: UI, fontWeight: 700, fontSize: 31, lineHeight: 1.2, color: '#fff', background: 'rgba(16,18,24,.86)', borderRadius: 12, padding: '9px 16px' }}>Sí se votó la Constitución, con la Corona dentro</div></Centro>}
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 8. El milagro de Navidad ────────────────────────────────────────────────────────────────────────
const Gorro: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-118 0 Q-90 -150 20 -170 Q110 -170 ${150 + Math.sin(f / 8) * 8} -60 Q90 -100 118 0Z`} fill="#D6304A" /><rect x={-134} y={-22} width={268} height={48} rx={24} fill="#fff" /><circle cx={152 + Math.sin(f / 8) * 8} cy={-52} r={27} fill="#fff" /></g>;
export const RefMilagro: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), td = beats.dos ?? 60, tm = beats.mil ?? Math.round(dur * 0.7), luz = tween(f, tm - 4, tm + 12), junta = tween(f, td - 8, td + 14, 0, 1, easeInOutCubic) * 46;
  const pol = (c: string, k: string) => ({ ...FIGURAS[k], trajeC: RC.navy, corbata: c });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={LLENO}>{FONDOS.NIEVE_CIUDAD.pinta(f / 2)}</svg><AbsoluteFill style={{ background: 'linear-gradient(rgba(10,20,62,.94), rgba(19,40,107,.72) 60%, rgba(12,26,72,.9))' }} />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: td, scale: 1.05, y: 0 }, { t: tm - 4, scale: 1.02, y: 0 }, { t: tm + 8, scale: 1.08, y: 10 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <g opacity={luz}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d="M0 0 L-46 -1100 L46 -1100Z" fill={AMARILLO} opacity={0.16} transform={`translate(540 640) rotate(${i * 22.5 + f / 5})`} />)}</g>
          <Fig fi={pol('#2D8FE0', 'ministro')} pose="aplaude" gesto="sonrisa" giro={0.35} x={300 + junta} y={960} s={0.72} f={f / 2} /><Gorro x={300 + junta} y={862} s={0.72} f={f / 2} />
          <Fig fi={pol('#D6304A', 'diplomatico')} pose="aplaude" gesto="sonrisa" giro={-0.35} x={780 - junta} y={960} s={0.72} f={f / 2} fase={5} /><Gorro x={780 - junta} y={862} s={0.72} f={f / 2 + 9} />
          <g transform={`translate(540 ${640 - luz * 14}) scale(${0.55 + luz * 0.75}) rotate(${Math.sin(f / 14) * 6})`}><Estrella x={0} y={0} r={96} c={luz > 0.2 ? '#FFD617' : '#7F92D8'} /></g>
          {Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={(rnd(i) * 1200 + Math.sin(f / 30 + i) * 30) - 60} cy={(rnd(i + 50) * 1920 + f * (1.6 + rnd(i + 9) * 2.4)) % 1960 - 20} r={3 + rnd(i + 4) * 7} fill="#fff" opacity={0.75} />)}
        </svg>
        <div style={{ position: 'absolute', top: 1310, left: 190 + junta, width: 220, display: 'flex', justifyContent: 'center' }}><Pill t="PP" c="#1F6FC4" s={56} style={{ position: 'relative' }} /></div>
        <div style={{ position: 'absolute', top: 1310, left: 670 - junta, width: 220, display: 'flex', justifyContent: 'center' }}><Pill t="PSOE" c="#C4233B" s={56} style={{ position: 'relative' }} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. Vale, he mentido ─────────────────────────────────────────────────────────────────────────────
export const RefMentira: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.men ?? 24, sh = shake(f, t, 8, 18, 16);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <svg width={1080} height={1920} style={LLENO}><g opacity={0.9}>{Array.from({ length: 18 }).map((_, i) => <path key={i} d="M0 0 L-70 -1200 L70 -1200Z" fill={i % 2 ? '#F5E84B' : '#fff'} opacity={0.55} transform={`translate(540 960) rotate(${i * 20 + f / 6})`} />)}</g></svg>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.1, y: 0 }, { t, scale: 1.02, y: 0 }, { t: dur, scale: 1.06, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <Fig fi={REY_2026} pose="busto" gesto="sorpresa" x={540} y={1130} s={0.86} f={f / 2} />
          <rect x={150} y={500} width={780} height={250} rx={22} fill="#fff" stroke={RC.navy} strokeWidth={8} /><T x={540} y={666} s={112} c={RC.navy}>1 día al año</T>
          {f >= t && <g transform={`translate(540 640) rotate(-8) scale(${Math.min(1.3, golpe(f, t))})`}><rect x={-330} y={-86} width={660} height={172} rx={22} fill="rgba(255,255,255,.93)" stroke={ROJO} strokeWidth={16} /><T y={48} s={136} c={ROJO}>MENTIRA</T></g>}
        </g></svg>
        <Placa t="3.984 actividades en 10 años" y={1350} c={RC.navy} s={46} e={tween(f, t + 4, t + 16, 0, 1, muelle)} />
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 10. La ronda de consultas ───────────────────────────────────────────────────────────────────────
export const RefConsultas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tr = beats.rec ?? 60, tc = beats.cand ?? Math.round(dur * 0.75), E = ESCENAS_ES.CONSULTAS_REY.c;
  const paso = 26, i = f < tr ? 0 : Math.min(8, 1 + Math.floor((f - tr) / paso)), QUIEN = ['ministro', 'diplomatica', 'funcionario', 'abogada', 'ciudadano', 'jueza', 'diplomatico', 'manifestante', 'acusado'];
  const ropa = ['#26406E', '#8A5A1E', '#1F6E6A', '#4A505C', '#6E4A8A', '#2B3A55', '#3A3F4A', '#7A3B1D', '#1B1D22'];
  const b = { ...FIGURAS[QUIEN[i]], ropa: FIGURAS[QUIEN[i]].mujer ? 'traje_mujer' : 'traje', trajeC: ropa[i], gorro: undefined } as typeof REY;
  return (
    <AbsoluteFill>
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: tc, scale: 1.0, y: 0 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><E f={f / 2} a={REY_2026} b={b} /></svg>
        {f < tc ? <Placa t={f < tr ? 'Lunes 28 y martes 29' : `Partido ${i + 1} de 9`} y={560} c={RC.navy} s={48} e={f < tr ? tween(f, 0, 10, 0.6, 1, muelle) : 1} /> : <Placa t="Y el Congreso vota" y={556} c={RC.verde} s={52} e={golpe(f, tc)} />}
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 11. Artículo 99 ─────────────────────────────────────────────────────────────────────────────────
export const RefArticulo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.con ?? Math.round(dur * 0.4), sub = tween(f, t - 4, t + 20);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 34 }, { t: dur, scale: 0.97, y: 34 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 22px 26px rgba(0,0,0,.4))' }}>
          <rect x={120} y={490} width={840} height={930} rx={22} fill="#8E1C30" /><rect x={150} y={512} width={780} height={880} rx={8} fill="#E4DCC6" /><rect x={150} y={506} width={780} height={872} rx={8} fill={PAPEL} />
          <T x={540} y={584} s={40} c="#8E1C30">CONSTITUCIÓN ESPAÑOLA</T><path d="M210 612 H870" stroke={ORO} strokeWidth={5} /><T x={540} y={716} s={92} c={RC.tinta} f={SERIF} w={400}>Artículo 99.1</T>
          <rect x={214} y={1068} width={590 * sub} height={62} fill={AMARILLO} /><rect x={214} y={1134} width={440 * sub} height={62} fill={AMARILLO} /><rect x={214} y={1200} width={360 * sub} height={62} fill={AMARILLO} />
          {['«[…] el Rey, previa consulta', 'con los representantes', 'designados por los Grupos', 'políticos […]'].map((l, i) => <T key={i} x={222} y={820 + i * 64} s={52} c={RC.tinta} f={SERIF} w={400} a="start">{l}</T>)}
          {['propondrá un candidato', 'a la Presidencia', 'del Gobierno».'].map((l, i) => <T key={i} x={222} y={1118 + i * 66} s={56} c={RC.tinta} f={SERIF} w={400} a="start">{l}</T>)}
          <g transform={`translate(780 1290) scale(${golpe(f, t)})`}><circle r={82} fill={RC.verde} /><path d="M-38 2 L-10 32 L42 -30" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>
        </svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── La defensa, 1: seis de las diez mejores democracias son monarquías ──────────────────────────────
// Democracy Index 2025 (Economist Intelligence Unit, 7-04-2026): Luxemburgo y Canadá empatan en el noveno puesto.
const TOP: [string, string, number][] = [['no', 'Noruega', 1], ['nz', 'Nueva Zelanda', 1], ['dk', 'Dinamarca', 1], ['is', 'Islandia', 0], ['fi', 'Finlandia', 0], ['se', 'Suecia', 1], ['ie', 'Irlanda', 0], ['ch', 'Suiza', 0], ['lu', 'Luxemburgo', 1], ['ca', 'Canadá', 1]];
const Corona: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><path d="M-34 22 L-42 -20 L-19 -2 L0 -32 L19 -2 L42 -20 L34 22Z" fill="#FFD617" stroke="#B98F12" strokeWidth={4} strokeLinejoin="round" /><rect x={-34} y={22} width={68} height={11} rx={4} fill="#E8B90E" />{[-42, 0, 42].map((x) => <circle key={x} cx={x} cy={x ? -23 : -35} r={6} fill={ROJO} />)}</g>;
export const RefRanking: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.mon ?? Math.round(dur * 0.7);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.03, y: 24 }, { t: t - 4, scale: 0.98, y: 24 }, { t: t + 8, scale: 1.03, y: 24 }, { t: dur, scale: 1.0, y: 24 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <T x={540} y={536} s={50}>Las 10 mejores democracias</T>
          {TOP.map(([k, n, m], i) => { const e = tween(f, i * 4 - 10, i * 4 + 6, 0, 1, muelle), y = 566 + i * 82, on = m && f >= t + i * 2, gris = f >= t && !m; return <g key={k} transform={`translate(${(1 - e) * -90} 0)`} opacity={Math.min(1, Math.max(0, e)) * (gris ? 0.42 : 1)}>
            <rect x={150} y={y} width={780} height={72} rx={16} fill={on ? AMARILLO : '#fff'} /><T x={206} y={y + 51} s={42} c={RC.navy} f={MONO} w={700}>{i > 7 ? 9 : i + 1}</T>
            <g transform={`translate(256 ${y + 11}) scale(.42)`}><Bandera pais={k} w={176} f={f / 2} /></g><T x={356} y={y + 51} s={44} c={RC.tinta} a="start" w={800}>{n}</T>
            {on && <g transform={`translate(866 ${y + 36}) scale(${tween(f, t + i * 2, t + 10 + i * 2, 0, 0.82, muelle)})`}><Corona /></g>}</g>; })}
        </svg>
      </CameraRig>
      <Centro y={1604}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff', background: 'rgba(16,18,24,.72)', borderRadius: 8, padding: '7px 18px' }}>Fuente: Democracy Index 2025, The Economist (EIU)</div></Centro>
    </AbsoluteFill>
  );
};

// ── La defensa, 2: el árbitro ───────────────────────────────────────────────────────────────────────
export const RefArbitro: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tv = beats.votos ?? 50, tf = beats.fav ?? 90, tn = beats.nadie ?? Math.round(dur * 0.65);
  const Ficha: React.FC<{ x: number; t: number; txt: string; hijo: React.ReactNode }> = ({ x, t, txt, hijo }) => <g transform={`translate(${x} 620)`}><rect x={-160} y={-105} width={320} height={210} rx={22} fill="#fff" stroke={RC.navy} strokeWidth={6} />{hijo}<T y={82} s={44} c={RC.navy}>{txt}</T>{f >= t && <path d="M-120 -70 L120 70 M120 -70 L-120 70" stroke={ROJO} strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - tween(f, t, t + 10)} />}</g>;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: tn, scale: 1.0, y: 0 }, { t: tn + 14, scale: 1.05, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={130} y={960} width={820} height={470} rx={26} fill="#2E9A55" />{[0, 2, 4].map((i) => <rect key={i} x={130 + i * 164} y={960} width={164} height={470} fill="#fff" opacity={0.07} />)}<path d="M540 960 V1430 M160 990 H920 V1400 H160Z" fill="none" stroke="#fff" strokeWidth={7} opacity={0.85} /><circle cx={540} cy={1195} r={120} fill="none" stroke="#fff" strokeWidth={7} opacity={0.85} />
          {[0, 1].map((i) => <React.Fragment key={i}><Fig fi={{ ...FIGURAS[['ministro', 'diplomatica'][i]], trajeC: '#1F6FC4' }} pose="senala" gesto="enfado" giro={0.5} x={218 + i * 108} y={1010 + i * 90} s={0.3} f={f / 2} fase={i * 19} energia={1.4} /><Fig fi={{ ...FIGURAS[['diplomatico', 'funcionario'][i]], ropa: 'traje', trajeC: '#C4233B' }} pose="senala" gesto="enfado" giro={-0.5} x={862 - i * 108} y={1010 + i * 90} s={0.3} f={f / 2} fase={9 + i * 23} energia={1.4} /></React.Fragment>)}
          <Fig fi={REY_2026} pose="brazos" gesto="serio" x={540} y={930} s={0.52} f={f / 2} />
          {f < tn ? <><Ficha x={350} t={tv + 8} txt="Votos" hijo={<><rect x={-56} y={-74} width={112} height={92} rx={8} fill="#D9E1F0" /><path d="M-30 -30 L-8 -8 L34 -54" fill="none" stroke={RC.verde} strokeWidth={13} strokeLinecap="round" /></>} /><Ficha x={730} t={tf + 8} txt="Favores" hijo={<><rect x={-66} y={-72} width={132} height={88} rx={8} fill="#F2D9A8" stroke="#B98F50" strokeWidth={5} /><path d="M-66 -70 L0 -22 L66 -70" fill="none" stroke="#B98F50" strokeWidth={5} /></>} /></>
            : <g transform={`translate(540 625) scale(${tween(f, tn, tn + 12, 0.7, 1, muelle)})`}><rect x={-390} y={-115} width={780} height={230} rx={22} fill="#fff" stroke={RC.navy} strokeWidth={6} /><T y={-38} s={44} c={RC.navy}>Constitución, art. 56</T><T y={64} s={76} c={RC.tinta} f={SERIF} w={400}>«arbitra y modera»</T></g>}
        </svg>
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 12. Mándaselo a los dos ─────────────────────────────────────────────────────────────────────────
export const RefMandaselo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), a = beats.mon ?? 24, b = beats.rep ?? Math.round(dur * 0.65);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.04, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={1430} width={1600} height={700} fill="#CBD5E6" />
          <g transform={`translate(150 ${640 + (1 - tween(f, a - 4, a + 10, 0.2, 1, muelle)) * 300})`}><rect x={-10} y={-10} width={12} height={560} fill="#8792A8" /><Bandera pais="es" w={230} f={f / 2} ondea /></g>
          <g transform={`translate(700 ${640 + (1 - tween(f, b - 4, b + 10, 0.2, 1, muelle)) * 300})`}><rect x={230} y={-10} width={12} height={560} fill="#8792A8" /><Bandera pais="es_rep" w={230} f={f / 2 + 20} ondea /></g>
          <Fig fi={FIGURAS.ciudadano} pose="cuerpo" gesto="serio" giro={0.4} x={290} y={990} s={0.5} f={f / 2} fase={f > a ? 146 : 0} /><Fig fi={FIGURAS.manifestante} pose="cuerpo" gesto="serio" giro={-0.4} x={790} y={990} s={0.5} f={f / 2} fase={f > b ? 120 : 0} />
          <g transform={`translate(${540 + Math.sin(f / 18) * 12} ${1010 + Math.sin(f / 13) * 8})`}><rect x={-128} y={-250} width={256} height={500} rx={36} fill="#101218" /><rect x={-112} y={-232} width={224} height={464} rx={24} fill={RC.navy} /><T y={-150} s={34}>El discurso</T><T y={-108} s={34}>del Rey</T>
            <clipPath id="movilRey"><rect x={-96} y={-84} width={192} height={196} rx={14} /></clipPath><rect x={-96} y={-84} width={192} height={196} rx={14} fill="#C5D0E4" /><g clipPath="url(#movilRey)"><Fig fi={REY_2026} pose="busto" gesto="habla" x={0} y={12} s={0.36} f={f / 2} /></g>
            <rect x={-96} y={136} width={192} height={66} rx={33} fill={RC.verde} /><T y={181} s={34}>Enviar</T></g>
        </svg>
        <div style={{ position: 'absolute', top: 1330, left: 130, width: 340, display: 'flex', justifyContent: 'center' }}><Pill t="Monárquico" c={RC.navy} s={42} style={{ position: 'relative', transform: `scale(${golpe(f, a)})` }} /></div>
        <div style={{ position: 'absolute', top: 1330, left: 610, width: 340, display: 'flex', justifyContent: 'center' }}><Pill t="Republicano" c={RC.navy} s={42} style={{ position: 'relative', transform: `scale(${golpe(f, b)})` }} /></div>
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};
