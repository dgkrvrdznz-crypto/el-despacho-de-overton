// Escenas «referencia» para la remigración (27-12-2026), primer Reel diario de política española: el contador que no se para, la
// entrevista, cien vecinos, las dos palabras, la valla publicitaria, la lista de Vox, el artículo 57, el portal y la barra del bar.
// Personas reales solo en ilustración y con «Recreación ilustrada». Quien no está en la biblioteca no se dibuja: va su nombre rotulado.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill, Persona as Muneco } from './RefFinal';
import { Persona, PERSONAS, FIGURAS, Activo } from '../../biblioteca';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', VERDE = '#1E8E3E', AMARILLO = '#F5E84B', ORO = '#C8A85A', AZUL = '#1F45B8', PAPEL = '#FFFDF4', GRIS = '#B4C2DB';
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
const Recreacion: React.FC = () => <Centro y={1604}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff', background: 'rgba(16,18,24,.72)', borderRadius: 8, padding: '7px 18px' }}>Recreación ilustrada</div></Centro>;
const Pieza: React.FC<{ id: string; x: number; y: number; w: number; f: number }> = ({ id, x, y, w, f }) => <g transform={`translate(${x - w / 2} ${y - w / 2}) scale(${w / 600})`}><Activo id={id} f={f} /></g>;
const Sello: React.FC<{ t: string; c: string; x: number; y: number; s?: number; k: number; giro?: number }> = ({ t, c, x, y, s = 60, k, giro = -5 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${k})`, border: `${s * 0.13}px solid ${c}`, borderRadius: 16, color: c, background: 'rgba(255,253,244,.94)', fontFamily: UI, fontWeight: 900, fontSize: s, padding: '4px 26px', whiteSpace: 'nowrap' }}>{t}</div>;

// ── 1 y 11. El contador que no se para ──────────────────────────────────────────────────────────────
const GENTE = ['ciudadana', 'trabajador', 'ciudadano', 'abogada', 'sanitario'] as const;
export const RefContador: React.FC<EscenaProps> = ({ dur, beats, p }) => {
  const f = useCurrentFrame(), fin = !!p.final, t = beats.echar ?? Math.round(dur * 0.7), para = fin && f >= t, sh = shake(f, t, 7, 12, 12);
  const gira = tween(f, t, t + 5, 0, 1);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 10 }, { t: t - 6, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 8 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={-260} y={1390} width={1600} height={800} fill="#0A1230" />
          {GENTE.map((k, i) => <Fig key={k} fi={FIGURAS[k]} pose="cuerpo" gesto="tension" giro={i < 2 ? 0.35 : i > 2 ? -0.35 : 0} mira={0} x={220 + i * 160} y={1212 + (i % 2) * 8} s={0.25} f={f / 2} fase={i * 17} energia={0.8} />)}
          <g transform={`translate(${sh.x} ${sh.y})`}>
            <rect x={150} y={850} width={780} height={270} rx={34} fill="#0A1230" stroke={ORO} strokeWidth={10} />
            {[0, 1, 2, 3, 4].map((i) => { const v = Math.floor(rnd(Math.floor((f + i * 3) / 4) * 7.3 + i * 31) * 10), k = ((f + i * 3) % 4) / 4; return <g key={i} transform={`translate(${246 + i * 147} 985)`}><rect x={-64} y={-104} width={128} height={208} rx={18} fill="#F4F6FB" /><clipPath id={`dg${i}`}><rect x={-64} y={-104} width={128} height={208} rx={18} /></clipPath><g clipPath={`url(#dg${i})`}>{para ? <T y={58} s={170} f={MONO} c={ROJO}>–</T> : <T y={62 + (0.5 - k) * 46} s={172} f={MONO} c={RC.navy}>{v}</T>}</g><path d="M-64 0 H64" stroke="rgba(10,18,48,.28)" strokeWidth={5} /></g>; })}
          </g>
        </svg>
        <Centro y={500}><div style={{ position: 'relative', width: 800, background: '#fff', borderRadius: 34, padding: '26px 34px 24px', textAlign: 'center', boxShadow: '0 22px 44px rgba(0,0,0,.35)' }}>
          <div style={{ fontFamily: UI, fontWeight: 900, fontSize: fin ? 66 : 70, lineHeight: 1.04, letterSpacing: '-.03em', color: RC.navy }}>{fin ? <>«No tenemos la <span style={{ color: ROJO }}>información</span>»</> : <>«No sé a cuántos hay que <span style={{ color: ROJO, display: 'inline-block', marginLeft: 12, transform: `scale(${1 + 0.12 * gira * Math.exp(-(Math.max(0, f - t)) / 18)})` }}>echar</span>»</>}</div>
          <div style={{ marginTop: 14, fontFamily: UI, fontWeight: 700, fontSize: 31, color: '#4A5670' }}>Rocío de Meer, diputada de Vox</div>
        </div></Centro>
        <Placa t={fin ? 'Sin cifra' : 'En España'} y={786} c={AMARILLO} tc={RC.navy} s={50} e={fin ? golpe(f, t) : 1} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. La entrevista: quién, dónde, cuándo y la frase entera ────────────────────────────────────────
export const RefTele: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), te = beats.espana ?? Math.round(dur * 0.4), t = beats.dias ?? Math.round(dur * 0.7), cae = tween(f, t - 4, t + 10, 0, 1, Easing.bounce);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.07, y: 10 }, { t: te, scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 18px 14px rgba(60,40,10,.4))' }}>
          <path d="M400 1150 L340 1240 M680 1150 L740 1240" stroke="#1B2030" strokeWidth={26} strokeLinecap="round" />
          <rect x={140} y={510} width={800} height={650} rx={38} fill="#1B2030" /><rect x={168} y={538} width={744} height={560} rx={16} fill={RC.navy2} />
          <clipPath id="tl"><rect x={168} y={538} width={744} height={560} rx={16} /></clipPath>
          <g clipPath="url(#tl)">{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={150 + i * 90} y={538} width={44} height={560} fill="#fff" opacity={0.035 + 0.03 * Math.sin(f / 14 + i)} />)}</g>
          <circle cx={212} cy={582} r={11} fill={ROJO} opacity={0.6 + 0.4 * Math.sin(f / 5)} /><T x={236} y={594} s={32} a="start">ENTREVISTA</T>
          <rect x={168} y={1008} width={744} height={90} fill={AMARILLO} /><T x={540} y={1066} s={38} c={RC.navy}>Rocío de Meer · Vox · Antena 3</T>
        </svg>
        <div style={{ position: 'absolute', left: 200, top: 626, width: 680, textAlign: 'center', color: '#fff', fontFamily: SERIF, fontSize: 62, lineHeight: 1.1 }}>«…no sé a cuántos hay que echar porque no tenemos la información, pero hoy son 10,43 millones»</div>
        <Centro y={1190}><div style={{ position: 'relative', transform: `translateY(${(1 - cae) * -1500}px)`, width: 330, background: PAPEL, borderRadius: 18, textAlign: 'center', overflow: 'hidden', boxShadow: '0 22px 34px rgba(60,40,10,.42)' }}><div style={{ background: ROJO, color: '#fff', fontFamily: UI, fontWeight: 900, fontSize: 38, padding: '8px 0' }}>DICIEMBRE</div><div style={{ fontFamily: UI, fontWeight: 900, fontSize: 158, lineHeight: 1.1, color: RC.navy }}>17</div></div></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Cien vecinos: 21 nacieron fuera, 7 de ellos ya son españoles ─────────────────────────────────
const FUERA = [3, 8, 11, 17, 20, 26, 29, 34, 38, 41, 45, 52, 56, 60, 67, 71, 74, 83, 88, 92, 97], YA = [8, 20, 34, 45, 60, 74, 92];
export const RefMultitud: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.cifra ?? Math.round(dur * 0.25), ty = beats.ya ?? Math.round(dur * 0.55), ts = beats.esp ?? Math.round(dur * 0.85), sh = shake(f, ts, 6, 9, 12);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: t + 10, scale: 1.0, y: 0 }, { t: ts, scale: 1.02, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={140} y={760} width={800} height={628} rx={30} fill="#fff" stroke={GRIS} strokeWidth={6} />
          {Array.from({ length: 100 }).map((_, i) => { const x = 202 + (i % 20) * 35.6 + (Math.floor(i / 20) % 2) * 0, y = 896 + Math.floor(i / 20) * 110; const o = FUERA.indexOf(i), es = YA.indexOf(i); const k = o >= 0 ? tween(f, t - 6 + o, t + 2 + o) : 0, k2 = es >= 0 ? tween(f, ty + es * 3, ty + 8 + es * 3, 0, 1, muelle) : 0; const salto = o >= 0 ? Math.sin(Math.min(1, k) * Math.PI) * 16 : 0; return <g key={i} transform={`translate(${x} ${y - salto + Math.sin(f / 13 + i) * 1.5}) scale(${0.48 + k * 0.05 + k2 * 0.1})`} opacity={0.5 + 0.5 * k}><Muneco c={k2 > 0.5 ? ROJO : k > 0.5 ? '#F2811D' : '#C3CFE3'} pelo={k > 0.5 ? '#4A2F1D' : '#A9B8D3'} />{k2 > 0.05 && <g transform={`translate(0 -58) scale(${k2})`}><rect x={-22} y={-15} width={44} height={30} rx={4} fill={AMARILLO} stroke="#fff" strokeWidth={3} /><rect x={-22} y={-15} width={44} height={8} fill="#C60B1E" /><rect x={-22} y={7} width={44} height={8} fill="#C60B1E" /></g>}</g>; })}
        </g></svg>
        <Centro y={492}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900, color: RC.navy }}>{f < t ? <div style={{ fontSize: 84, lineHeight: 1.15, letterSpacing: '-.03em', marginTop: 44 }}>100 vecinos</div> : <><div style={{ fontSize: 150, lineHeight: 1, letterSpacing: '-.04em', transform: `scale(${golpe(f, t)})` }}>10,43 M</div><div style={{ fontSize: 40, color: '#4A5670', marginTop: 6 }}>nacieron en el extranjero</div></>}</div></Centro>
        <Placa t="21 de cada 100 vecinos" y={724} c="#F2811D" s={42} e={golpe(f, t + 8)} />
        <Placa t="3,44 M ya son españoles" y={1352} c={ROJO} s={50} e={golpe(f, ts)} />
        <Centro y={1444}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#4A5670' }}>INE, 1 de octubre de 2026</div></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. Dos palabras para lo mismo ───────────────────────────────────────────────────────────────────
export const RefDosPalabras: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tr = beats.remi ?? Math.round(dur * 0.2), tg = beats.gob ?? Math.round(dur * 0.45), t = beats.limp ?? Math.round(dur * 0.75), sh = shake(f, t, 9, 14, 14), ent = tween(f, tg - 10, tg + 6, 0, 1, muelle);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tg, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: -10 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={720} width={780} height={700} rx={28} fill="#22356F" stroke="#5F7CE0" strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={186 + i * 146} y={756} width={124} height={420} rx={8} fill="#2A4186" />)}
          <clipPath id="sala"><rect x={153} y={640} width={774} height={777} rx={26} /></clipPath>
          <g clipPath="url(#sala)"><Fig fi={PERSONAS.saiz} pose="atril" gesto={f >= tg ? 'habla' : 'serio'} x={540} y={1010 + (1 - ent) * 60} s={0.62} f={(f - tg) / 2 + 12} /></g>
        </g></svg>
        <Centro y={500}><div style={{ position: 'relative', background: '#fff', borderRadius: 24, padding: '16px 40px 20px', fontFamily: UI, fontWeight: 900, fontSize: 96, letterSpacing: '-.04em', color: RC.navy, transform: `scale(${1 + 0.1 * Math.exp(-Math.max(0, f - tr) / 10) * (f >= tr ? 1 : 0)})`, boxShadow: '0 18px 40px rgba(0,0,0,.4)' }}>remigración</div></Centro>
        <div style={{ position: 'absolute', left: 0, top: 1290, width: 1080 }}><Sello t="«limpieza étnica»" c={ROJO} x={540} y={0} s={82} k={golpe(f, t)} giro={-3} /></div>
        <Centro y={1376}><div style={{ position: 'relative', opacity: ent, background: RC.navy, borderRadius: 14, padding: '10px 26px', fontFamily: UI, fontWeight: 700, fontSize: 32, color: '#fff', textAlign: 'center' }}>Elma Saiz, portavoz del Gobierno,<br />citando al canciller alemán Merz</div></Centro>
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 5. La valla publicitaria ────────────────────────────────────────────────────────────────────────
export const RefVallaPub: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tp = beats.palabra ?? Math.round(dur * 0.5), t = beats.pub ?? Math.round(dur * 0.8), pega = tween(f, 4, tp, 0.35, 1, easeInOutCubic), sh = shake(f, t, 4, 10, 12);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ background: 'linear-gradient(#F7E7C4 0%, #F3D9A6 55%, #D9B27A 55.2%, #C9A06A 100%)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tp, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: -6 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 14px 9px rgba(60,40,10,.28))' }}><g transform={`translate(${sh.x} ${sh.y + 34}) `}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-60 + i * 190} y={820 - rnd(i + 2) * 190} width={150} height={420} fill="#E4C48E" />)}
          <rect x={300} y={1000} width={34} height={440} fill="#5B4632" /><rect x={746} y={1000} width={34} height={440} fill="#5B4632" />
          <rect x={140} y={510} width={800} height={500} rx={14} fill="#5B4632" /><rect x={162} y={532} width={756} height={456} fill="#E9E1CC" />
          <clipPath id="cartel"><rect x={162} y={532} width={756 * pega} height={456} /></clipPath>
          <g clipPath="url(#cartel)"><rect x={162} y={532} width={756} height={456} fill={AMARILLO} />{Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M540 770 L${540 + Math.cos((i / 18) * 6.283 + f / 160) * 700} ${770 + Math.sin((i / 18) * 6.283 + f / 160) * 700} L${540 + Math.cos(((i + 0.5) / 18) * 6.283 + f / 160) * 700} ${770 + Math.sin(((i + 0.5) / 18) * 6.283 + f / 160) * 700}Z`} fill="#F2B81D" opacity={0.75} />)}
            <T x={540} y={640} s={48} c={RC.navy}>¡NUEVO!</T><T x={540} y={790} s={110} c={ROJO}>remigración</T><T x={540} y={890} s={40} c={RC.navy} w={800}>Significa lo que usted quiera</T></g>
          {[250, 540, 830].map((x) => <g key={x}><path d={`M${x} 512 V478`} stroke="#5B4632" strokeWidth={10} /><rect x={x - 34} y={462} width={68} height={22} rx={8} fill="#3A2C20" /></g>)}
          <path d={`M${190 + 756 * pega * 0.96} 1440 L${215 + 756 * pega * 0.96} 1000 M${250 + 756 * pega * 0.96} 1440 L${229 + 756 * pega * 0.96} 1000`} stroke="none" />
          <Fig fi={FIGURAS.trabajador} pose="senala" gesto="serio" giro={0.4} x={Math.min(800, 300 + 520 * pega)} y={1175} s={0.29} f={f / 2} energia={1.2} />
          <g transform={`translate(${Math.min(905, 405 + 520 * pega)} 1440)`}><path d="M-46 -84 H46 L36 0 H-36Z" fill="#8FA0C0" /><path d="M-46 -84 Q0 -150 46 -84" fill="none" stroke="#5B72B8" strokeWidth={7} /></g>
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1132, width: 1080 }}><Sello t="«para los publicistas»" c={AZUL} x={540} y={0} s={62} k={golpe(f, t)} giro={-3} /></div>
        <Centro y={1424}><div style={{ position: 'relative', background: RC.navy, borderRadius: 14, padding: '10px 26px', fontFamily: UI, fontWeight: 700, fontSize: 34, color: '#fff' }}>Alma Ezcurra, PP · COPE, 16-12-2026</div></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. La versión de Vox: a quién señala ────────────────────────────────────────────────────────────
const GRUPOS: [string, string, string][] = [['Entrar ilegalmente', 'OBJETO_BARRERA_FRONTERIZA_01', 'uno'], ['Delinquir', 'OBJETO_ESPOSAS_01', 'dos'], ['Vivir de ayudas', 'OBJETO_BILLETES_01', 'tres'], ['Imponer costumbres', 'OBJETO_MEGAFONO_01', 'cuatro']];
export const RefListaVox: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: Math.round(dur * 0.35), scale: 1.0, y: 0 }, { t: dur, scale: 1.03, y: -8 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <clipPath id="tribuna"><rect x={300} y={440} width={480} height={430} rx={30} /></clipPath><rect x={300} y={500} width={480} height={370} rx={30} fill="#C9D6EC" stroke={GRIS} strokeWidth={6} />
          <g clipPath="url(#tribuna)"><Fig fi={PERSONAS.abascal} pose="busto" gesto="habla" x={540} y={706} s={0.56} f={f / 2} /></g>
          <T x={540} y={536} s={26} c="#4A5670" w={800}>Abascal · Onda Cero, precampaña</T>
          {GRUPOS.map(([n, id, b], i) => { const t = beats[b] ?? Math.round(dur * (0.35 + i * 0.16)), k = tween(f, t - 6, t + 6, 0, 1, muelle), x = 338 + (i % 2) * 404, y = 1052 + Math.floor(i / 2) * 252; return <g key={n} transform={`translate(${x} ${y})`}><rect x={-192} y={-112} width={384} height={232} rx={26} fill="#DCE5F3" stroke={GRIS} strokeWidth={4} strokeDasharray="14 12" />{k > 0.01 && <g transform={`scale(${k})`}><rect x={-192} y={-112} width={384} height={232} rx={26} fill="#fff" stroke={VERDE} strokeWidth={8} /><Pieza id={id} x={0} y={-30} w={185} f={f / 2} /><T y={98} s={33} c={RC.navy}>{n}</T></g>}</g>; })}
        </svg>
        <Placa t="«Individualizada, no masiva»" y={846} c={VERDE} s={46} e={golpe(f, beats.cita ?? 20)} />
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 7. Lo que dice la ley ───────────────────────────────────────────────────────────────────────────
export const RefArticulo57: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.legal ?? Math.round(dur * 0.4), ta = beats.ayuda ?? Math.round(dur * 0.7), tn = beats.no ?? Math.round(dur * 0.88), s1 = shake(f, t, 3, 10, 12), s2 = shake(f, tn, 5, 12, 12), k2 = tween(f, ta - 26, ta - 12, 0, 1, muelle);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 12 }, { t: t + 4, scale: 1.02, y: 4 }, { t: ta, scale: 1.0, y: 0 }, { t: tn + 4, scale: 1.04, y: -8 }, { t: dur, scale: 1.0, y: 0 }]}>
        <div style={{ position: 'absolute', left: 150 + s1.x + s2.x, top: 530 + s1.y + s2.y, width: 780, height: 900, background: PAPEL, borderRadius: 16, boxShadow: '0 30px 60px rgba(0,0,0,.45)' }}>
          <div style={{ padding: '34px 48px 0', fontFamily: UI, color: RC.tinta }}><div style={{ fontWeight: 800, fontSize: 32, color: AZUL }}>LEY ORGÁNICA 4/2000</div><div style={{ fontFamily: SERIF, fontSize: 78, whiteSpace: 'nowrap', lineHeight: 1.1 }}>Causas de expulsión</div></div>
          <svg width={780} height={930} style={{ position: 'absolute', left: 0, top: 0 }}>
            <path d="M48 188 H732 M48 556 H732" stroke="#D9D2BC" strokeWidth={5} />
            <Pieza id="OBJETO_ESPOSAS_01" x={150} y={350} w={220} f={f / 2} /><T x={280} y={318} s={50} c={RC.navy} a="start">Delinquir</T><T x={280} y={368} s={29} c="#4A5670" w={700} a="start">pena de más de 1 año · art. 57.2</T>
            <g transform={`translate(0 ${(1 - k2) * 26})`} opacity={Math.min(1, 0.25 + k2)}><Pieza id="OBJETO_BILLETES_01" x={150} y={718} w={220} f={f / 2} /><T x={280} y={686} s={50} c={RC.navy} a="start">Cobrar una ayuda</T><T x={280} y={736} s={29} c="#4A5670" w={700} a="start">no aparece en la lista</T></g>
          </svg>
          <Sello t="YA SE PUEDE" c={VERDE} x={490} y={458} s={66} k={golpe(f, t)} />
          <Sello t="NO" c={ROJO} x={490} y={815} s={80} k={golpe(f, tn)} giro={4} />
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7b. Los votos ───────────────────────────────────────────────────────────────────────────────────
export const RefUrnasVox: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.votos ?? Math.round(dur * 0.7), late = 1 + (f >= t ? 0.14 * Math.exp(-(f - t) / 9) : 0);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: t, scale: 1.0, y: 0 }, { t: t + 5, scale: 1.05, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          {Array.from({ length: 16 }).map((_, i) => { const k = ((f * 0.017 + i / 16) % 1), x0 = 230 + rnd(i + 4) * 620, x = x0 + (540 - x0) * k * k; return <g key={i} transform={`translate(${x} ${760 + k * 300}) rotate(${(rnd(i) - 0.5) * 60 * (1 - k)}) scale(${1 - k * 0.25})`} opacity={k < 0.08 ? k * 12 : 1}><rect x={-62} y={-38} width={124} height={76} rx={6} fill="#fff" stroke="#B4C2DB" strokeWidth={4} /><path d="M-62 -38 L0 12 L62 -38" fill="none" stroke="#B4C2DB" strokeWidth={4} /></g>; })}
          <path d="M250 1040 H830 L800 1430 H280Z" fill="#8FB1E6" opacity={0.55} /><path d="M286 1230 Q400 1190 540 1222 T794 1214 L784 1414 H296Z" fill="#fff" opacity={0.9} />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={316 + (i % 6) * 76} y={1240 + Math.floor(i / 6) * 74} width={92} height={56} rx={5} fill="#F4F6FB" stroke="#B4C2DB" strokeWidth={4} transform={`rotate(${(rnd(i + 9) - 0.5) * 34} ${360 + (i % 6) * 76} ${1268 + Math.floor(i / 6) * 74})`} />)}
          <path d="M250 1040 H830 L800 1430 H280Z" fill="none" stroke="#DCE6FA" strokeWidth={9} strokeLinejoin="round" /><rect x={226} y={1010} width={628} height={48} rx={14} fill="#5F7CE0" /><rect x={420} y={1024} width={240} height={16} rx={8} fill="#0A1230" />
        </svg>
        <Centro y={500}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900, color: '#fff' }}><div style={{ fontSize: 150, lineHeight: 1, letterSpacing: '-.04em', color: AMARILLO, transform: `scale(${late})` }}>4,56 M</div><div style={{ fontSize: 44 }}>de votos a Vox · 16,1 %</div></div></Centro>
        <Centro y={1452}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#C9D6EC' }}>Generales del 29-11-2026, Interior</div></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. El portal: uno de cada cinco ─────────────────────────────────────────────────────────────────
export const RefPortal: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tu = beats.uno ?? Math.round(dur * 0.4), t = beats.fuera ?? Math.round(dur * 0.8), LUZ = [2, 5, 14, 16];
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ background: 'linear-gradient(#FBE3B4 0%, #F4CE95 60%, #C9A06A 60.2%, #B98F58 100%)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.07, y: 0 }, { t: tu, scale: 1.0, y: 0 }, { t: dur, scale: 1.04, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={150} y={540} width={780} height={900} fill="#C97B55" /><rect x={132} y={510} width={816} height={44} rx={8} fill="#8E4F35" /><rect x={150} y={1424} width={780} height={20} fill="#7A4A33" />
          {Array.from({ length: 20 }).map((_, i) => { const c = i % 5, r = Math.floor(i / 5), x = 226 + c * 157, y = 660 + r * 178, o = LUZ.indexOf(i), k = o >= 0 ? tween(f, tu + o * 6, tu + 10 + o * 6, 0, 1, muelle) : 0; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-58} y={-76} width={116} height={142} rx={6} fill="#fff" /><rect x={-50} y={-68} width={100} height={126} fill={k > 0.4 ? AMARILLO : '#7FA0C8'} /><clipPath id={`v${i}`}><rect x={-50} y={-68} width={100} height={126} /></clipPath><g clipPath={`url(#v${i})`}><g transform={`translate(${Math.sin(f / 20 + i * 2) * 5} 150) scale(${0.98 + k * 0.08})`}><Muneco c={k > 0.4 ? '#F2811D' : '#5B72B8'} pelo={['#4A2F1D', '#1C1F26', '#B9803E'][i % 3]} /></g></g><rect x={-70} y={58} width={140} height={18} rx={5} fill="#8E4F35" />{[-54, -27, 0, 27, 54].map((b) => <path key={b} d={`M${b} 30 V60`} stroke="#4A2F2A" strokeWidth={5} />)}<path d="M-62 30 H62" stroke="#4A2F2A" strokeWidth={6} /></g>; })}
          <rect x={470} y={1296} width={140} height={0} fill="#4A2F2A" />
        </svg>
        <Centro y={1284}><div style={{ position: 'relative', transform: `scale(${golpe(f, t)})`, background: RC.navy, color: '#fff', borderRadius: 28, padding: '14px 44px 18px', textAlign: 'center', fontFamily: UI, fontWeight: 900, boxShadow: '0 20px 40px rgba(60,30,10,.4)' }}><div style={{ fontSize: 74, lineHeight: 1.05, color: AMARILLO }}>1 de cada 5</div><div style={{ fontSize: 36 }}>nació fuera de España</div></div></Centro>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. La barra del bar: uno de cada tres, y cotiza ─────────────────────────────────────────────────
export const RefBarra: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.ext ?? Math.round(dur * 0.65), tc = beats.cotiza ?? Math.round(dur * 0.88), luz = tween(f, t - 6, t + 8), sale = tween(f, tc - 6, tc + 14, 0, 1, Easing.out(Easing.quad));
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ background: 'linear-gradient(#FBE3B4 0%, #F4CE95 60%, #C9A06A 60.2%, #B98F58 100%)' }} /><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: t - 6, scale: 1.0, y: 0 }, { t: t + 6, scale: 1.04, y: 0 }, { t: dur, scale: 1.0, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={140} y={510} width={800} height={920} rx={24} fill="#5A3622" /><rect x={164} y={534} width={752} height={420} rx={14} fill="#7A4A2E" />
          {[0, 1].map((r) => <g key={r}><rect x={164} y={690 + r * 130} width={752} height={14} fill="#3F2516" />{Array.from({ length: 11 }).map((_, i) => <g key={i} transform={`translate(${206 + i * 67} ${690 + r * 130})`}><path d="M-15 0 V-58 Q-15 -70 -6 -76 V-104 H6 V-76 Q15 -70 15 -58 V0Z" fill={['#2F7D4F', '#B7472A', '#C8A85A', '#5B72B8'][(i + r) % 4]} /><rect x={-15} y={-44} width={30} height={22} fill="#fff" opacity={0.75} /></g>)}</g>)}
          <clipPath id="bar"><rect x={140} y={510} width={800} height={690} /></clipPath>
          <g clipPath="url(#bar)">{luz > 0 && <><radialGradient id="foco"><stop offset="0" stopColor="#FFE9A8" stopOpacity={0.85} /><stop offset="1" stopColor="#FFE9A8" stopOpacity={0} /></radialGradient><ellipse cx={540} cy={930} rx={240} ry={330} fill="url(#foco)" opacity={luz} /></>}
            {[0, 1, 2].map((i) => <g key={i} opacity={i === 1 ? 1 : 1 - luz * 0.35}><Fig fi={i === 0 ? FIGURAS.ciudadana : i === 1 ? { ...FIGURAS.ciudadano, trajeC: '#F2811D' } : FIGURAS.funcionario} pose="busto" gesto="sonrisa" x={280 + i * 260} y={980 - (i === 1 ? luz * 14 : 0)} s={0.46 + (i === 1 ? luz * 0.03 : 0)} f={f / 2} fase={i * 23} /></g>)}</g>
          <rect x={120} y={1170} width={840} height={46} rx={10} fill="#E9E1CC" /><rect x={140} y={1216} width={800} height={214} fill="#6B4028" />{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={150 + i * 80} y={1230} width={64} height={186} rx={6} fill="#7A4A2E" />)}
          {[[230, 0], [850, 1]].map(([x, b]) => <g key={x} transform={`translate(${x} 1172)`}>{b ? <><path d="M-34 -92 H34 L28 0 H-28Z" fill="#F2B81D" /><rect x={-37} y={-106} width={74} height={24} rx={12} fill="#fff" /></> : <><path d="M-34 -48 H34 V-18 Q34 0 16 0 H-16 Q-34 0 -34 -18Z" fill="#fff" /><path d="M34 -38 Q56 -36 52 -22 Q48 -10 34 -14" stroke="#fff" strokeWidth={8} fill="none" />{[-12, 10].map((d) => <path key={d} d={`M${d} -62 q${8 * Math.sin(f / 9 + d)} -16 0 -34`} stroke="#fff" strokeWidth={5} opacity={0.6} fill="none" />)}</>}</g>)}
        </svg>
        <Placa t={f < t ? 'Hostelería: 1 de cada 3' : '1 de cada 3, extranjero'} y={494} c={RC.navy} s={52} e={f < t ? golpe(f, 6) : 1 + 0.12 * Math.exp(-(f - t) / 8)} />
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 1206, height: 330 * sale, overflow: 'hidden', display: 'flex', justifyContent: 'center' }}><div style={{ position: 'relative', width: 560, height: 236, background: '#fff', textAlign: 'center', fontFamily: MONO, color: RC.navy, padding: '16px 0', borderBottom: `10px dashed ${GRIS}` }}><div style={{ fontWeight: 700, fontSize: 30 }}>SEGURIDAD SOCIAL</div><div style={{ fontFamily: UI, fontWeight: 900, fontSize: 88, lineHeight: 1.1, color: VERDE }}>3,7 M</div><div style={{ fontWeight: 700, fontSize: 32 }}>de extranjeros cotizan</div></div></div>
      </CameraRig>
    </AbsoluteFill>
  );
};
