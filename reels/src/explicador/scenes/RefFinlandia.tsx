// Escenas «referencia» para el Reel del misil ruso en Finlandia (noticia de última hora, 29-12-2026). Solo datos atribuidos; la ruta del
// misil es orientativa; personas reales en ilustración y con «Recreación ilustrada».
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import { geoMercator, geoPath } from 'd3-geo';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { tween, rnd, shake, easeInOutCubic } from '../animations/easing';
import { RC } from './RefScenes';
import { golpe, Pill } from './RefFinal';
import { Persona, PERSONAS, Bandera } from '../../biblioteca';
import { paises } from '../../biblioteca/geo';
import type { Ficha } from '../../biblioteca/personajes';

const UI = "'Inter', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const ROJO = '#D6304A', AMARILLO = '#F5E84B', AZUL = '#1F45B8', PAPEL = '#FFFDF4', GRIS = '#B4C2DB', NARANJA = '#FF8A2A';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;
const LLENO: React.CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible' };
const muelle = Easing.out(Easing.back(1.7));
const STUBB: Ficha = { nombre: 'Alexander Stubb', rol: 'Presidente de Finlandia desde 2024', pais: 'fi', piel: '#F3CFB3', cara: 'alargada', pelo: 'corto', peloC: '#B09A78', ojosC: '#5A7A9A', edad: 1, ropa: 'traje', trajeC: '#1C2541', corbata: '#2F5DA8' };
type PP = React.ComponentProps<typeof Persona>;
const Fig: React.FC<PP & { x: number; y: number; s: number }> = ({ x, y, s, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Persona {...p} /></g>;
const T: React.FC<{ x?: number; y: number; s: number; c?: string; w?: number; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({ x = 0, y, s, c = '#fff', w = 900, f = UI, a = 'middle', children }) => <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={w} fontSize={s} fill={c}>{children}</text>;
const Centro: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center' }}>{children}</div>;
const Placa: React.FC<{ t: string; y: number; c?: string; tc?: string; s?: number; e?: number }> = ({ t, y, c, tc, s = 42, e = 1 }) => <Centro y={y}><Pill t={t} c={c} tc={tc} s={s} style={{ position: 'relative', transform: `scale(${e})` }} /></Centro>;
const Recreacion: React.FC = () => <Centro y={1604}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff', background: 'rgba(16,18,24,.72)', borderRadius: 8, padding: '7px 18px' }}>Recreación ilustrada</div></Centro>;
const Fuente: React.FC<{ t: string; y?: number }> = ({ t, y = 1450 }) => <Centro y={y}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#4A5670', whiteSpace: 'nowrap', background: 'rgba(255,253,244,.94)', borderRadius: 10, padding: '4px 18px' }}>{t}</div></Centro>;
const Sello: React.FC<{ t: string; c: string; x: number; y: number; s?: number; k: number; giro?: number }> = ({ t, c, x, y, s = 60, k, giro = -5 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${Math.min(k, 1.5)})`, border: `${s * 0.13}px solid ${c}`, borderRadius: 16, color: c, background: 'rgba(255,253,244,.96)', fontFamily: UI, fontWeight: 900, fontSize: s, padding: '4px 26px', whiteSpace: 'nowrap' }}>{t}</div>;
const pulso = (f: number, t: number, a = 0.12) => 1 + (f >= t ? a * Math.exp(-(f - t) / 9) : 0);


// ── Mapas: Finlandia y la frontera con Rusia (Natural Earth 1:50 m) ─────────────────────────────────
type Caja4 = [number, number, number, number];
const NORTE: Caja4 = [17.5, 59.2, 37.5, 70.4], EUROPA: Caja4 = [-11, 35, 42, 70.5];
const M: [number, number][] = [[140, 540], [940, 1340]];
const UE27 = ['Finland', 'Sweden', 'Estonia', 'Latvia', 'Lithuania', 'Poland', 'Germany', 'Denmark', 'Netherlands', 'Belgium', 'Luxembourg', 'France', 'Spain', 'Portugal', 'Italy', 'Austria', 'Czechia', 'Slovakia', 'Hungary', 'Slovenia', 'Croatia', 'Romania', 'Bulgaria', 'Greece', 'Cyprus', 'Malta', 'Ireland'];
const proy = (c: Caja4) => geoMercator().fitExtent(M as [[number, number], [number, number]], { type: 'MultiPoint', coordinates: [[c[0], c[1]], [c[2], c[1]], [c[2], c[3]], [c[0], c[3]]] } as never);
const memo: Record<string, { d: string; n: string }[]> = {};
const formas = (id: string, c: Caja4) => (memo[id] ??= (() => { const pth = geoPath(proy(c).clipExtent(M as [[number, number], [number, number]])); return paises('50').features.map((ft) => ({ d: pth(ft) ?? '', n: ft.properties.name })).filter((x) => x.d); })());
const crimea = (c: Caja4) => { const ru = paises('50').features.find((x) => x.properties.name === 'Russia')!, co = (ru.geometry as unknown as { coordinates: number[][][][] }).coordinates.filter((q) => q[0].every(([a, b]) => a > 32 && a < 36.8 && b > 44 && b < 46.5)); return geoPath(proy(c))({ type: 'MultiPolygon', coordinates: co } as never) ?? ''; };
const en = (c: Caja4, lon: number, lat: number) => proy(c)([lon, lat]) as [number, number];
// Frontera Finlandia-Rusia, simplificada de norte a sur.
const FRONTERA: [number, number][] = [[28.9, 69.05], [28.45, 68.5], [28.7, 68.2], [29.35, 67.75], [30.0, 67.65], [29.1, 66.9], [30.1, 65.7], [29.75, 65.6], [29.6, 64.95], [30.05, 64.8], [30.0, 64.4], [30.5, 64.25], [30.05, 63.75], [31.25, 63.2], [31.55, 62.9], [31.35, 62.5], [30.6, 61.95], [29.3, 61.3], [27.8, 60.55]];
const trazo = (c: Caja4) => { const p = proy(c); return FRONTERA.map((q, i) => `${i ? 'L' : 'M'}${(p(q) as [number, number]).map((v) => v.toFixed(1)).join(' ')}`).join(' '); };
const Marco: React.FC<{ id: string; mar?: string; children: React.ReactNode }> = ({ id, mar = '#0B2A3E', children }) => <g><clipPath id={id}><rect x={140} y={540} width={800} height={800} rx={28} /></clipPath><rect x={140} y={540} width={800} height={800} rx={28} fill={mar} /><g clipPath={`url(#${id})`}>{children}</g><rect x={140} y={540} width={800} height={800} rx={28} fill="none" stroke="rgba(255,255,255,.4)" strokeWidth={4} /></g>;
const Halo: React.FC<{ x: number; y: number; s: number; c: string; a?: 'start' | 'middle' | 'end'; b?: string; children: React.ReactNode }> = ({ x, y, s, c, a = 'middle', b = RC.navy, children }) => <text x={x} y={y} textAnchor={a} fontFamily={UI} fontWeight={900} fontSize={s} fill={c} stroke={b} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">{children}</text>;
const Pino: React.FC<{ x: number; y: number; s?: number; c?: string; nieve?: boolean }> = ({ x, y, s = 1, c = '#1F5A46', nieve = true }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-7} y={-16} width={14} height={20} fill="#5B4030" />{[0, 1, 2].map((i) => <g key={i}><path d={`M0 ${-120 + i * 26} L${-26 - i * 11} ${-62 + i * 24} H${26 + i * 11} Z`} fill={c} />{nieve && <path d={`M0 ${-120 + i * 26} L${-11 - i * 4} ${-96 + i * 26} L0 ${-90 + i * 26} L${11 + i * 4} ${-96 + i * 26} Z`} fill="#fff" />}</g>)}</g>;
const Nieve: React.FC<{ f: number; n?: number; y0?: number; y1?: number }> = ({ f, n = 34, y0 = 520, y1 = 1420 }) => <g>{Array.from({ length: n }).map((_, i) => { const v = 1.6 + rnd(i) * 2.4, y = y0 + ((rnd(i + 50) * (y1 - y0) + f * v) % (y1 - y0)); return <circle key={i} cx={140 + rnd(i + 9) * 800 + Math.sin(f / 18 + i) * 12} cy={y} r={3 + rnd(i + 30) * 5} fill="#fff" stroke="#C6D6E8" strokeWidth={1} />; })}</g>;
const Misil: React.FC<{ s?: number; f?: number }> = ({ s = 1, f = 0 }) => <g transform={`scale(${s})`}><path d={`M-150 0 L${-205 - 14 * Math.abs(Math.sin(f * 1.3))} -13 L-190 0 L${-215 - 12 * Math.abs(Math.cos(f))} 11 Z`} fill="#FF8A2A" /><path d="M-150 -22 H88 Q150 -20 172 0 Q150 20 88 22 H-150 Z" fill="#C9D0DA" stroke="#5C6675" strokeWidth={4} /><path d="M88 -22 Q150 -20 172 0 Q150 20 88 22 Z" fill={ROJO} /><path d="M-20 14 L-92 66 H-58 L38 14 Z" fill="#8B95A5" stroke="#5C6675" strokeWidth={3} /><path d="M-150 -20 L-186 -62 H-152 L-108 -20 Z" fill="#8B95A5" stroke="#5C6675" strokeWidth={3} /><rect x={-70} y={-22} width={14} height={44} fill="#5C6675" /></g>;
const Caza: React.FC<{ s?: number; f?: number }> = ({ s = 1, f = 0 }) => <g transform={`scale(${s})`}><path d={`M-128 -6 L${-185 - 16 * Math.abs(Math.sin(f * 1.7))} 4 L-128 14 Z`} fill="#4FA8FF" /><path d="M-130 -14 L-168 -78 H-132 L-84 -20 Z" fill="#6F7F95" stroke="#3E4A5C" strokeWidth={3} /><path d="M-134 -16 H40 Q120 -14 178 6 Q120 22 40 22 H-134 Z" fill="#93A2B6" stroke="#3E4A5C" strokeWidth={4} /><path d="M38 -16 Q66 -42 104 -10 Z" fill="#2B4B86" stroke="#3E4A5C" strokeWidth={3} /><path d="M30 10 L-74 62 H-110 L-54 10 Z" fill="#6F7F95" stroke="#3E4A5C" strokeWidth={3} /><g transform="translate(-20 1)"><circle r={13} fill="#fff" /><circle r={6} fill="#1F4FA3" /></g></g>;
const aparece = (f: number, t: number, d = 12) => tween(f, t, t + d, 0, 1, muelle);

// ── 1. Finlandia y su vecina: radar y sello ─────────────────────────────────────────────────────────
export const RefFinMapa: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tf = beats.fin ?? 20, t = beats.nadie ?? Math.round(dur * 0.7), sh = shake(f, t, 8, 12, 12);
  const [cx, cy] = en(NORTE, 26, 64.2), [rx, ry] = en(NORTE, 34.2, 64.6), [hx, hy] = en(NORTE, 24.94, 60.17), a = (f * 5) % 360;
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.14, y: 20 }, { t: tf, scale: 1, y: 0 }, { t: t + 4, scale: 1.06, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.4))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <Marco id="m37a">
            {formas('norte', NORTE).map((p) => <path key={p.n} d={p.d} fill={p.n === 'Finland' ? (f >= tf ? '#F4F8FF' : '#9FB3CF') : p.n === 'Russia' ? '#7A3346' : '#35506B'} stroke="rgba(10,20,40,.5)" strokeWidth={2} />)}
            <g transform={`translate(${cx} ${cy}) rotate(${a})`} opacity={0.5}><path d="M0 0 L520 0 A520 520 0 0 0 450 -260 Z" fill="#59F0A8" opacity={0.35} /><path d="M0 0 L520 0" stroke="#59F0A8" strokeWidth={5} /></g>
            {[130, 260, 390].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#59F0A8" strokeWidth={2} opacity={0.45} />)}
            <path d={trazo(NORTE)} fill="none" stroke={AMARILLO} strokeWidth={8} strokeLinejoin="round" strokeDasharray="20 12" strokeDashoffset={-f} />
          </Marco>
          <Halo x={rx + 16} y={ry} s={46} c="#FFD6DE">RUSIA</Halo>
          <circle cx={hx} cy={hy} r={10} fill={ROJO} stroke="#fff" strokeWidth={4} /><Halo x={hx - 18} y={hy + 40} s={30} c="#fff" a="end">Helsinki</Halo>
          <g transform={`translate(${cx} ${cy + 40}) scale(${aparece(f, tf)})`}><Halo x={0} y={0} s={50} c={RC.navy} b="#fff">FINLANDIA</Halo><g transform="translate(-75 24)"><Bandera pais="fi" w={150} f={f} ondea /></g></g>
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1392, width: 1080 }}><Sello t="Lo que nadie te cuenta" c={ROJO} x={540} y={0} s={56} k={golpe(f, t)} giro={-4} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. El refugio bajo la nieve: casi nueve de cada diez ────────────────────────────────────────────
export const RefRefugio: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tr = beats.ref ?? 15, t = beats.nueve ?? Math.round(dur * 0.6), ab = tween(f, tr - 4, tr + 12, 0, 1, easeInOutCubic);
  const col = ['#D6304A', '#1F45B8', '#0F9D6B', '#F0A81E', '#7A4FC0', '#2F8FBF', '#E8623A', '#3E4A5C', '#C24A86', '#9AA5B5'];
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.12, y: 60 }, { t: tr + 8, scale: 1, y: 0 }, { t, scale: 1.03, y: -10 }, { t: dur, scale: 1.05, y: -10 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 14px 16px rgba(20,30,60,.3))' }}>
          <Pino x={205} y={850} s={1.5} /><Pino x={880} y={850} s={1.6} /><Pino x={800} y={858} s={1.05} c="#2B6E55" />
          <g><rect x={370} y={690} width={340} height={164} fill="#B5432F" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M370 ${716 + i * 30} H710`} stroke="rgba(0,0,0,.14)" strokeWidth={3} />)}<path d="M330 700 L540 556 L750 700 Z" fill="#4A342B" /><path d="M322 700 L540 548 L758 700 L728 700 L540 584 L352 700 Z" fill="#fff" stroke="#C6D6E8" strokeWidth={3} />
            {[410, 600].map((x) => <g key={x}><rect x={x} y={730} width={70} height={64} fill="#FFE08A" stroke="#fff" strokeWidth={7} /><path d={`M${x + 35} 730 V794 M${x} 762 H${x + 70}`} stroke="#fff" strokeWidth={5} /></g>)}<rect x={508} y={748} width={64} height={106} fill="#fff" /><rect x={516} y={756} width={48} height={98} fill="#3E4A5C" /></g>
          <path d="M140 858 Q300 836 540 856 T940 850 V898 H140 Z" fill="#fff" stroke="#C6D6E8" strokeWidth={3} />
          <rect x={140} y={890} width={800} height={530} rx={24} fill="#6B4F3C" />
          {Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={165 + rnd(i) * 750} cy={910 + rnd(i + 40) * 490} rx={10 + rnd(i + 5) * 14} ry={7 + rnd(i + 6) * 7} fill="rgba(0,0,0,.16)" />)}
          <g opacity={ab}><rect x={490} y={880} width={100} height={90} fill="#56616F" /><path d="M500 892 H580 M500 914 H580 M500 936 H580" stroke="#8D99A8" strokeWidth={7} />
            <rect x={176} y={952} width={728} height={430} rx={40} fill="#56616F" /><rect x={200} y={976} width={680} height={382} rx={26} fill="#E9E2CF" /><rect x={200} y={1318} width={680} height={40} fill="#B9AE93" />
            {[330, 750].map((x) => <g key={x}><path d={`M${x} 976 V1000`} stroke="#3E4A5C" strokeWidth={5} /><circle cx={x} cy={1010} r={13} fill="#FFE08A" /><path d={`M${x} 1010 L${x - 90} 1318 H${x + 90} Z`} fill="#FFE08A" opacity={0.22 + 0.05 * Math.sin(f / 5)} /></g>)}
            <g transform="translate(540 1030)"><path d="M0 -40 L46 -22 V10 Q46 44 0 62 Q-46 44 -46 10 V-22 Z" fill="#F08A24" stroke="#fff" strokeWidth={6} /><path d="M0 -20 L28 26 H-28 Z" fill="#1F45B8" /></g></g>
          {col.map((c, i) => { const k = tween(f, tr + i * 1.6, tr + 9 + i * 1.6, 0, 1, muelle), ult = i === 9, g = 1; return <g key={i} transform={`translate(${252 + i * 64} ${1316 - (f > t && !ult ? Math.abs(Math.sin((f - t) / 5 + i)) * 7 * Math.exp(-(f - t) / 40) : 0)}) scale(${0.98 * k * g})`} opacity={ult && f >= t ? 0.35 : 1}><circle cy={-128} r={27} fill="#EBBE9A" /><path d="M-28 -132 Q0 -176 28 -132 Z" fill={['#4A2F1D', '#C9A46E', '#2A2F3A', '#8B5A2B'][i % 4]} /><path d="M-29 -2 V-74 Q-29 -98 0 -98 Q29 -98 29 -74 V-2 Z" fill={c} /></g>; })}
          <Nieve f={f} n={24} y0={520} y1={850} />
        </svg>
        <Placa t="Casi 9 de cada 10 personas" y={1362} c={AZUL} s={50} e={golpe(f, t) ? Math.min(golpe(f, t), 1.3) : 0} />
        <Fuente t="50.500 refugios · Min. del Interior de Finlandia" y={1452} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. La frontera cerrada ──────────────────────────────────────────────────────────────────────────
export const RefBarrera: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.cerr ?? Math.round(dur * 0.5), g = tween(f, t - 12, t, -62, 0, easeInOutCubic), sh = shake(f, t, 9, 12, 10);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 0 }, { t: t - 6, scale: 1, y: 0 }, { t: t + 5, scale: 1.06, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 14px 16px rgba(20,30,60,.3))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          {[170, 262, 812, 906].map((x, i) => <Pino key={x} x={x} y={1090 - (i % 2) * 18} s={1.75 - (i % 2) * 0.35} c={i % 2 ? '#2B6E55' : '#1F5A46'} />)}
          <path d="M140 1090 Q540 1050 940 1090 V1384 Q940 1410 914 1410 H166 Q140 1410 140 1384 Z" fill="#F7FBFF" stroke="#C6D6E8" strokeWidth={3} />
          <path d="M470 1072 H610 L800 1410 H280 Z" fill="#7C8796" />{[0, 1, 2].map((i) => <path key={i} d={`M540 ${1096 + i * 104} V${1140 + i * 118}`} stroke="#fff" strokeWidth={9 + i * 4} />)}
          {[{ x: 250, p: 'fi', n: 'Finlandia' }, { x: 830, p: 'ru', n: 'Rusia' }].map((m) => <g key={m.p} transform={`translate(${m.x} 640)`}><rect x={-6} y={0} width={12} height={440} fill="#5C6675" /><g transform="translate(-105 0)"><Bandera pais={m.p as 'fi'} w={210} f={f} ondea /></g><rect x={-100} y={168} width={200} height={54} rx={12} fill={RC.navy} /><T y={206} s={34}>{m.n}</T></g>)}
          <g transform="translate(540 850)"><circle r={118} fill="#fff" stroke={ROJO} strokeWidth={34} /><path d="M-62 0 H62" stroke={RC.navy} strokeWidth={30} strokeLinecap="round" opacity={f >= t ? 1 : 0.25} /></g>
          <rect x={196} y={1130} width={64} height={170} rx={10} fill="#3E4A5C" /><rect x={824} y={1190} width={40} height={110} rx={8} fill="#3E4A5C" />
          <g transform={`translate(228 1176) rotate(${g})`}><rect x={-46} y={-19} width={664} height={38} rx={8} fill="#fff" stroke="#3E4A5C" strokeWidth={4} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${10 + i * 104} -17 h50 l-14 34 h-50 Z`} fill={ROJO} />)}<circle r={18} fill="#3E4A5C" /></g>
          <Nieve f={f} />
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1326, width: 1080 }}><Sello t="CERRADA DESDE 2023" c={ROJO} x={540} y={0} s={64} k={golpe(f, t)} giro={-3} /></div>
        <Fuente t="1.340 km de frontera · Gobierno de Finlandia" />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 4. El misil en el mapa y el reloj de los 35 minutos ─────────────────────────────────────────────
export const RefMisilReloj: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tm = beats.misil ?? 30, te = beats.expl ?? 55, t = beats.cielo ?? Math.round(dur * 0.55), sh = shake(f, t + 24, 7, 10, 10);
  const C: Caja4 = [21, 59.6, 35, 67.4], A = en(C, 33.6, 61.4), B = en(C, 30.6, 62), D = en(C, 25.98, 63.68), k = tween(f, tm - 6, t + 20, 0, 1, easeInOutCubic);
  const q = (u: number) => [(1 - u) ** 2 * A[0] + 2 * u * (1 - u) * B[0] + u * u * D[0], (1 - u) ** 2 * A[1] + 2 * u * (1 - u) * B[1] + u * u * D[1]], [mx, my] = q(k), [nx, ny] = q(Math.min(1, k + 0.02)), an = k > 0.97 ? 203 : Math.atan2(ny - my, nx - mx) * 180 / Math.PI;
  const m = tween(f, t, t + 24, 0, 35, easeInOutCubic), R = 120, arco = (g: number) => { const a = (g / 60) * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * R, Math.sin(a) * R]; }, [ax, ay] = arco(m);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.02, y: 0 }, { t: tm, scale: 1.07, y: 0 }, { t: t, scale: 1, y: 0 }, { t: t + 24, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 16px 20px rgba(20,30,60,.35))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <Marco id="m37b" mar="#9CC3DE">{formas('misil', C).map((p) => <path key={p.n} d={p.d} fill={p.n === 'Finland' ? '#F7FBFF' : p.n === 'Russia' ? '#D9A3AE' : '#C3CCD6'} stroke="#6B7C93" strokeWidth={2} />)}
            {Array.from({ length: 34 }).map((_, i) => { const [px, py] = en(C, 23.5 + rnd(i) * 5.6, 61.6 + rnd(i + 20) * 5); return <Pino key={i} x={px} y={py} s={0.28} nieve={false} c="#8FB8A4" />; })}
            <path d={trazo(C)} fill="none" stroke={ROJO} strokeWidth={8} strokeLinejoin="round" />
            <path d={`M${A[0]} ${A[1]} ${Array.from({ length: 24 }).map((_, i) => `L${q((i + 1) / 24 * k).join(' ')}`).join(' ')}`} fill="none" stroke={RC.navy} strokeWidth={6} strokeDasharray="14 10" />
          </Marco>
          <Halo x={en(C, 24.8, 65.3)[0]} y={en(C, 24.8, 65.3)[1]} s={42} c={RC.navy} b="#fff">Finlandia</Halo><Halo x={en(C, 33, 64.6)[0]} y={en(C, 33, 64.6)[1]} s={42} c="#7A1F33" b="#fff">Rusia</Halo>
          {[0, 1].map((i) => { const z = ((f + i * 18) % 36) / 36; return <circle key={i} cx={mx} cy={my} r={26 + z * 70} fill="none" stroke={ROJO} strokeWidth={5} opacity={(1 - z) * (f >= tm ? 1 : 0)} />; })}
          <g transform={`translate(${mx} ${my}) rotate(${an})`}><g transform="scale(1 -1)"><Misil s={0.62} f={f} /></g></g>
          <g transform={`translate(720 740) scale(${aparece(f, t - 4) * pulso(f, t + 24, 0.1)})`}><circle r={156} fill="#fff" stroke={RC.navy} strokeWidth={12} /><path d={`M0 0 L0 ${-R} A${R} ${R} 0 ${m > 30 ? 1 : 0} 1 ${ax} ${ay} Z`} fill={ROJO} opacity={0.85} />{Array.from({ length: 12 }).map((_, i) => <path key={i} d="M0 -140 V-124" stroke={RC.navy} strokeWidth={7} transform={`rotate(${i * 30})`} />)}<path d={`M0 0 L${ax} ${ay}`} stroke={RC.navy} strokeWidth={9} strokeLinecap="round" /><circle r={12} fill={RC.navy} /></g>
        </g></svg>
        {f >= te && f < t - 4 && <Placa t="Con explosivos" y={620} c={ROJO} s={52} e={aparece(f, te, 9)} />}
        <Placa t="35 minutos en su cielo" y={1300} c={RC.navy} s={56} e={f >= t + 18 ? Math.min(golpe(f, t + 18), 1.3) : 0} />
        <Fuente t="23-12-2026 · Guardia de Fronteras · Ruta orientativa" y={1408} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. Los dos cazas y el bosque ────────────────────────────────────────────────────────────────────
export const RefCazas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.derr ?? Math.round(dur * 0.45), tc = beats.cero ?? Math.round(dur * 0.8), sh = shake(f, t, 16, 16, 16);
  const mx = tween(f, 0, t, 560, 720), my = 690 + Math.sin(f / 7) * 8, ex = Math.max(0, f - t);
  return (
    <AbsoluteFill><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 20 }, { t: t - 4, scale: 1.02, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: tc, scale: 1, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 14px 14px rgba(20,30,60,.25))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${140 + ((i * 330 + 900 - f * 3) % 800)} ${600 + i * 120})`} opacity={0.9}><ellipse rx={78} ry={24} fill="#fff" /><ellipse cx={-26} cy={-18} rx={38} ry={24} fill="#fff" /><ellipse cx={26} cy={-14} rx={34} ry={20} fill="#fff" /></g>)}
          {ex === 0 && <g><path d={`M${mx - 130} ${my} H140`} stroke="#fff" strokeWidth={12} opacity={0.8} /><g transform={`translate(${mx} ${my})`}><Misil s={0.8} f={f} /></g></g>}
          {[0, 1].map((i) => { const x = tween(f, 0, t, 190 + i * 90, 350 + i * 100) + (ex ? 60 * (1 - Math.exp(-ex / 20)) : 0), y = 850 + i * 130 - Math.min(ex, 26) * 2.2 + Math.sin(f / 8 + i * 2) * 7; return <g key={i}><path d={`M${x - 130} ${y + 4} H140`} stroke="#fff" strokeWidth={9} opacity={0.75} /><g transform={`translate(${x + 30} ${y}) rotate(${ex ? -9 : -4})`}><Caza s={0.95} f={f} /></g></g>; })}
          {f >= t - 7 && f < t && <path d={`M480 830 L${480 + (mx - 480) * (f - t + 8) / 8} ${830 + (my - 830) * (f - t + 8) / 8}`} stroke={NARANJA} strokeWidth={9} strokeDasharray="26 12" />}
          {ex > 0 && <g transform="translate(720 690)">{ex < 26 && <g transform={`scale(${tween(f, t, t + 9, 0.3, 1.25)})`} opacity={tween(f, t + 12, t + 26, 1, 0)}>{[{ c: ROJO, e: 1.12, k: 3 }, { c: NARANJA, e: 0.88, k: 11 }, { c: '#FFE36B', e: 0.58, k: 23 }, { c: '#fff', e: 0.3, k: 31 }].map((q) => <path key={q.c} d={Array.from({ length: 26 }).map((_, i) => { const r = q.e * (i % 2 ? 66 + rnd(i + q.k) * 26 : 110 + rnd(i + q.k) * 80), a = (i + rnd(i + q.k + 60) * 0.5) / 26 * Math.PI * 2; return `${i ? 'L' : 'M'}${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join(' ') + 'Z'} fill={q.c} />)}</g>}
            {Array.from({ length: 9 }).map((_, i) => { const vx = (rnd(i) - 0.5) * 9, vy = -5 + rnd(i + 7) * 5, y = vy * ex + 0.3 * ex * ex; return y < 470 ? <rect key={i} x={vx * ex * 0.6} y={y} width={26} height={12} fill="#6F7885" transform={`rotate(${ex * 9 * (i % 2 ? 1 : -1)} ${vx * ex * 0.6} ${y})`} /> : null; })}
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={(rnd(i + 3) - 0.5) * 120} cy={-ex * 1.1 - i * 18} r={24 + ex * 0.7} fill="#7A8494" opacity={Math.max(0, 0.45 - ex / 130)} />)}</g>}
          <path d="M140 1190 Q340 1130 540 1180 T940 1160 V1384 Q940 1410 914 1410 H166 Q140 1410 140 1384 Z" fill="#EAF2FA" stroke="#C6D6E8" strokeWidth={3} />
          {Array.from({ length: 15 }).map((_, i) => <Pino key={i} x={200 + i * 48.5} y={1236 + (i % 3) * 42} s={1.15 + rnd(i) * 0.4} c={i % 2 ? '#1F5A46' : '#2B6E55'} />)}
        </g></svg>
        <div style={{ position: 'absolute', left: 0, top: 1372, width: 1080 }}><Sello t="CERO HERIDOS" c="#0F7A4D" x={540} y={0} s={66} k={golpe(f, tc)} giro={-3} /></div>
        <Fuente t="Pyhäjärvi (Finlandia) · Presidencia y prensa finlandesas" y={1446} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. La llamada: Putin y Stubb ────────────────────────────────────────────────────────────────────
const Tarjeta: React.FC<{ y: number; c: string; quien: string; l1: string; l2: string; k: number; k2: number }> = ({ y, c, quien, l1, l2, k, k2 }) => k <= 0 ? null : <g transform={`translate(0 ${y}) scale(${k})`}><rect x={-186} y={0} width={372} height={228} rx={24} fill={PAPEL} stroke={c} strokeWidth={8} /><rect x={-186} y={0} width={372} height={58} rx={24} fill={c} /><T y={41} s={32}>{quien}</T><T y={122} s={42} c={RC.navy}>{l1}</T><g transform={`translate(0 184) scale(${k2})`}><T y={6} s={42} c={c}>{l2}</T></g></g>;
export const RefLlamada: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t1 = beats.fallo ?? 40, t2 = beats.sin ?? 60, t3 = beats.fin ?? Math.round(dur * 0.55), t4 = beats.informe ?? Math.round(dur * 0.85), der = f >= t3 - 3;
  const sh = shake(f, t4, 6, 10, 10);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: t1, scale: 1.02, x: 26, y: 0 }, { t: t3 - 8, scale: 1.04, x: 26, y: 0 }, { t: t3 + 6, scale: 1.02, x: -26, y: 0 }, { t: t4 + 5, scale: 1.05, x: -20, y: 0 }, { t: dur, scale: 1, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <path d={`M330 640 ${Array.from({ length: 30 }).map((_, i) => `L${330 + i * 14.5} ${600 - Math.sin(i / 29 * Math.PI) * 60 + Math.sin(f / 3 + i) * 9}`).join(' ')} L750 640`} fill="none" stroke={AMARILLO} strokeWidth={6} />
          {[{ x: 335, fi: PERSONAS.putin, a: !der, c: '#8E2A40', n: 'Vladímir Putin', p: 'ru' }, { x: 745, fi: STUBB, a: der, c: '#2F5DA8', n: 'Alexander Stubb', p: 'fi' }].map((m) => <g key={m.p} opacity={m.a ? 1 : 0.62}>
            <clipPath id={`c${m.p}`}><rect x={m.x - 190} y={620} width={380} height={450} rx={30} /></clipPath><rect x={m.x - 190} y={620} width={380} height={450} rx={30} fill={m.c} /><g clipPath={`url(#c${m.p})`}><g opacity={0.28} transform={`translate(${m.x - 190} 640)`}><Bandera pais={m.p as 'fi'} w={380} f={f} /></g><Fig x={m.x} y={805} s={0.85} fi={m.fi} pose="busto" gesto={m.a ? 'habla' : 'serio'} f={f} />
              <g transform={`translate(${m.x + (m.p === 'ru' ? 108 : -108)} 815) rotate(${m.p === 'ru' ? 10 : -10})`}><rect x={-20} y={-64} width={40} height={128} rx={18} fill="#1C2230" stroke="#fff" strokeWidth={3} /><circle cy={-44} r={9} fill="#5C6675" /><circle cy={44} r={9} fill="#5C6675" /></g></g>
            <rect x={m.x - 190} y={620} width={380} height={450} rx={30} fill="none" stroke={m.a ? AMARILLO : '#fff'} strokeWidth={m.a ? 9 : 4} /><rect x={m.x - 176} y={1034} width={352} height={58} rx={14} fill="#fff" /><T x={m.x} y={1075} s={36} c={RC.navy}>{m.n}</T></g>)}
          <g transform="translate(335 0)"><Tarjeta y={1124} c="#8E2A40" quien="Rusia dice" l1="Fallo técnico" l2="Sin intención" k={aparece(f, t1)} k2={aparece(f, t2)} /></g>
          <g transform="translate(745 0)"><Tarjeta y={1124} c="#2F5DA8" quien="Finlandia dice" l1="No ve intención" l2="Quiere informe" k={aparece(f, t3)} k2={aparece(f, t4)} /></g>
        </g></svg>
        <Placa t="Llamada del 28 de diciembre" y={510} c="#fff" tc={RC.navy} s={40} />
        <Fuente t="Presidencia de Finlandia · AFP · EFE" y={1390} />
        <Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Su cielo: una columna de aire con dueño ──────────────────────────────────────────────────────
export const RefSuCielo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.cielo ?? Math.round(dur * 0.6), k = tween(f, 4, Math.max(16, t - 4), 0, 1, easeInOutCubic), h = 260 * k;
  const C: Caja4 = [19, 59.5, 33, 70.2], g = formas('cielo', C).find((x) => x.n === 'Finland')!.d;
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.07, y: 0 }, { t, scale: 1, y: 0 }, { t: dur, scale: 1.05, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <g transform="translate(540 1170) scale(1.35 .62) translate(-540 -940)"><path d={g} fill="#0E3C78" transform="translate(0 60)" /><path d={g} fill="#F4F8FF" stroke="#59B8FF" strokeWidth={6} /></g>
          {Array.from({ length: 22 }).map((_, i) => <g key={i} transform={`translate(540 ${1170 - h * (i + 1) / 22}) scale(1.35 .62) translate(-540 -940)`}><path d={g} fill="#7CC4FF" opacity={i === 21 ? 0.55 : 0.07} stroke="#E4F4FF" strokeWidth={i === 21 ? 6 : 0} /></g>)}
          <g transform={`translate(${540 + Math.sin(f / 16) * 90} ${1200 - h * 0.5}) scale(.8)`} opacity={k}><Caza f={f} /></g>
          <g transform={`translate(540 ${1170 - h - 40}) scale(${aparece(f, t)})`}><rect x={-5} y={-130} width={10} height={140} fill="#fff" /><g transform="translate(5 -130)"><Bandera pais="fi" w={170} f={f} ondea /></g></g>
        </svg>
        <Placa t="Su cielo es suyo" y={1310} c={AMARILLO} tc={RC.navy} s={60} e={golpe(f, t) ? Math.min(golpe(f, t), 1.3) : 0} />
        <Fuente t="Convenio de Chicago, art. 1" y={1424} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. El artículo 5: el escudo y la condición ──────────────────────────────────────────────────────
export const RefArticulo5: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), to = beats.otan ?? 20, t = beats.ataque ?? Math.round(dur * 0.7), sub = tween(f, t, t + 10, 0, 1), sh = shake(f, t, 6, 10, 10);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 0 }, { t: to, scale: 1, y: 0 }, { t: t + 4, scale: 1.07, y: -10 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 20px 24px rgba(0,0,0,.45))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          {Array.from({ length: 12 }).map((_, i) => { const a = i / 12 * Math.PI * 2 - Math.PI / 2, k = tween(f, to + i * 1.2, to + 9 + i * 1.2, 0, 1, muelle), ps = ['fi', 'se', 'no', 'dk', 'ee', 'lv', 'lt', 'pl', 'de', 'fr', 'es', 'it'] as const; return <g key={i} transform={`translate(${540 + Math.cos(a) * 345} ${950 + Math.sin(a) * 372}) scale(${k})`}><rect x={-49} y={-33} width={98} height={66} rx={8} fill="#fff" /><g transform="translate(-44 -28)"><Bandera pais={ps[i]} w={88} f={f} /></g></g>; })}
          <path d="M540 640 L790 720 V950 Q790 1180 540 1290 Q290 1180 290 950 V720 Z" fill="#DCE8FF" /><path d="M540 672 L762 742 V948 Q762 1156 540 1256 Q318 1156 318 948 V742 Z" fill="#1F45B8" />
          <T x={540} y={800} s={44} c="#DCE8FF">Artículo</T><T x={540} y={940} s={170} f={SERIF} w={400} c={AMARILLO}>5</T>
          <g transform="translate(540 1000)"><rect x={-196} y={-14} width={392} height={104} rx={12} fill={PAPEL} /><rect x={-180} y={2} width={360 * sub} height={72} fill={AMARILLO} /><T y={54} s={43} c={RC.navy}>«ataque armado»</T></g>
        </g></svg>
        <Placa t="Tiene que ser un ataque" y={1336} c={ROJO} s={48} e={f >= t + 5 ? Math.min(golpe(f, t + 5), 1.3) : 0} />
        <Fuente t="Tratado del Atlántico Norte, art. 5" y={1434} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. Las dos palabras, a la misma altura ──────────────────────────────────────────────────────────
export const RefDosVersiones37: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t1 = beats.querer ?? 25, tb = beats.bru ?? Math.round(dur * 0.5), t2 = beats.prov ?? Math.round(dur * 0.75);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: 0 }, { t: t1 + 4, scale: 1.02, x: 22, y: 0 }, { t: tb, scale: 1.02, x: -22, y: 0 }, { t: t2 + 8, scale: 1.02, x: -10, y: 0 }, { t: dur, scale: 1, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 16px 18px rgba(0,0,0,.4))' }}>
          {[{ x: 335, fi: PERSONAS.putin, c: '#8E2A40', n: 'Moscú', p: 'ru', w: ['Sin', 'querer'], t: t1, a: f < tb - 3 }, { x: 745, fi: PERSONAS.kallas, c: '#1F45B8', n: 'Bruselas', p: 'ue', w: ['Una', 'provocación'], t: t2, a: f >= tb - 3 }].map((m) => { const g = golpe(f, m.t), k = g ? Math.min(g, 1.35) : 0; return <g key={m.n}>
            <g transform={`translate(${m.x} 0)`}><g transform={`translate(0 740) scale(${k})`}><path d="M-180 -170 H180 Q196 -170 196 -154 V54 Q196 70 180 70 H34 L0 112 L-34 70 H-180 Q-196 70 -196 54 V-154 Q-196 -170 -180 -170 Z" fill={PAPEL} stroke={m.c} strokeWidth={8} /><T y={-66} s={46} c={RC.navy}>{m.w[0]}</T><T y={12} s={56} c={m.c}>{m.w[1]}</T></g></g>
            <clipPath id={`d${m.p}`}><rect x={m.x - 190} y={870} width={380} height={440} rx={30} /></clipPath><rect x={m.x - 190} y={870} width={380} height={440} rx={30} fill={m.c} /><g clipPath={`url(#d${m.p})`}><g opacity={0.3} transform={`translate(${m.x - 190} 890)`}><Bandera pais={m.p as 'fi'} w={380} f={f} /></g><Fig x={m.x} y={1055} s={0.85} fi={m.fi} pose="busto" gesto={m.a ? 'habla' : 'serio'} f={f} /></g>
            <rect x={m.x - 190} y={870} width={380} height={440} rx={30} fill="none" stroke={m.a ? AMARILLO : '#fff'} strokeWidth={m.a ? 9 : 4} /><rect x={m.x - 150} y={1276} width={300} height={62} rx={14} fill="#fff" /><T x={m.x} y={1320} s={42} c={RC.navy}>{m.n}</T></g>; })}
        </svg>
        <Centro y={1372}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, lineHeight: 1.3, textAlign: 'center', color: '#4A5670', background: 'rgba(255,253,244,.94)', borderRadius: 10, padding: '6px 18px' }}>Resumen, no citas · Kallas y Von der Leyen, 25-12,<br />antes de la llamada de Putin (28-12)</div></Centro>
        <Recreacion />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 11. Esa frontera también es la de la UE ─────────────────────────────────────────────────────────
export const RefFronteraUE: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tt = beats.tamb ?? Math.round(dur * 0.4), t = beats.ue ?? Math.round(dur * 0.7), on = tween(f, t - 6, t + 8, 0, 1), pd = trazo(EUROPA), sh = shake(f, t, 7, 12, 12);
  return (
    <AbsoluteFill style={{ background: NAVY }}><Detras />
      <CameraRig keys={[{ t: 0, scale: 1.16, y: 150 }, { t: tt, scale: 1.1, y: 90 }, { t, scale: 1, y: 0 }, { t: dur, scale: 1.03, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.4))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <Marco id="m37c" mar="#0C1B4A">{formas('europa', EUROPA).map((p) => { const ue = UE27.includes(p.n); return <path key={p.n} d={p.d} fill={p.n === 'Finland' ? '#F4F8FF' : ue ? '#2F62E0' : p.n === 'Russia' ? '#7A3346' : '#33446F'} stroke={ue && on > 0.5 ? AMARILLO : 'rgba(255,255,255,.28)'} strokeWidth={ue ? 1.5 + on * 1.5 : 1.5} opacity={ue && p.n !== 'Finland' ? 0.45 + 0.55 * on : 1} />; })}
            <path d={crimea(EUROPA)} fill="#33446F" stroke="rgba(255,255,255,.28)" strokeWidth={1.5} /><path d={pd} fill="none" stroke={ROJO} strokeWidth={16} strokeLinejoin="round" opacity={0.35 + 0.25 * Math.sin(f / 4)} /><path d={pd} fill="none" stroke={AMARILLO} strokeWidth={8} strokeLinejoin="round" /></Marco>
        </g></svg>
        <Placa t="También es frontera de la UE" y={1366} c={AMARILLO} tc={RC.navy} s={48} e={golpe(f, t) ? Math.min(golpe(f, t), 1.3) : 0} />
      </CameraRig>
    </AbsoluteFill>
  );
};
