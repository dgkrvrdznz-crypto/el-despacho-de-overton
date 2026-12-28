// Escenas «referencia» para el Reel de Cuba (encargo de Bitan, 28-12-2026): el mapa del estrecho de Florida, el puerto de La Habana de
// noche, las dos versiones del ataque, el sueldo, la farmacia, las dos culpas, la papeleta de un solo partido, la Carta de la ONU, el mapa
// de reacciones y el cierre que vuelve al mapa. Solo datos atribuidos; personas reales en ilustración y con «Recreación ilustrada».
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Easing } from 'remotion';
import { geoMercator, geoEqualEarth, geoPath } from 'd3-geo';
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
const DIAZCANEL: Ficha = { nombre: 'Miguel Díaz-Canel', rol: 'Presidente de Cuba desde 2019', pais: 'cu', piel: '#EEC4A4', cara: 'alargada', pelo: 'atras', peloC: '#D4D4D4', edad: 2, ropa: 'traje', trajeC: '#2A2F3A', corbata: '#6E2233' };
type PP = React.ComponentProps<typeof Persona>;
const Fig: React.FC<PP & { x: number; y: number; s: number }> = ({ x, y, s, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Persona {...p} /></g>;
const T: React.FC<{ x?: number; y: number; s: number; c?: string; w?: number; f?: string; a?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({ x = 0, y, s, c = '#fff', w = 900, f = UI, a = 'middle', children }) => <text x={x} y={y} textAnchor={a} fontFamily={f} fontWeight={w} fontSize={s} fill={c}>{children}</text>;
const Centro: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <div style={{ position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center' }}>{children}</div>;
const Placa: React.FC<{ t: string; y: number; c?: string; tc?: string; s?: number; e?: number }> = ({ t, y, c, tc, s = 42, e = 1 }) => <Centro y={y}><Pill t={t} c={c} tc={tc} s={s} style={{ position: 'relative', transform: `scale(${e})` }} /></Centro>;
const Recreacion: React.FC = () => <Centro y={1604}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#fff', background: 'rgba(16,18,24,.72)', borderRadius: 8, padding: '7px 18px' }}>Recreación ilustrada</div></Centro>;
const Fuente: React.FC<{ t: string; y?: number }> = ({ t, y = 1450 }) => <Centro y={y}><div style={{ fontFamily: UI, fontWeight: 700, fontSize: 28, color: '#4A5670', whiteSpace: 'nowrap', background: 'rgba(255,253,244,.94)', borderRadius: 10, padding: '4px 18px' }}>{t}</div></Centro>;
const Sello: React.FC<{ t: string; c: string; x: number; y: number; s?: number; k: number; giro?: number }> = ({ t, c, x, y, s = 60, k, giro = -5 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${Math.min(k, 1.5)})`, border: `${s * 0.13}px solid ${c}`, borderRadius: 16, color: c, background: 'rgba(255,253,244,.96)', fontFamily: UI, fontWeight: 900, fontSize: s, padding: '4px 26px', whiteSpace: 'nowrap' }}>{t}</div>;
const pulso = (f: number, t: number, a = 0.12) => 1 + (f >= t ? a * Math.exp(-(f - t) / 9) : 0);

// Mapa del estrecho de Florida (Natural Earth 1:50 m), encajado entre x 140-940.
const CARIBE: [number, number, number, number] = [-86.5, 19.4, -73.6, 27.6];
const proyCaribe = () => geoMercator().fitExtent([[140, 560], [940, 1330]], { type: 'MultiPoint', coordinates: [[CARIBE[0], CARIBE[1]], [CARIBE[2], CARIBE[1]], [CARIBE[2], CARIBE[3]], [CARIBE[0], CARIBE[3]]] } as never);
let cacheCaribe: { d: string; n: string }[] | null = null;
const formasCaribe = () => {
  if (!cacheCaribe) { const pth = geoPath(proyCaribe().clipExtent([[140, 560], [940, 1330]])); cacheCaribe = paises('50').features.filter((ft) => ['Cuba', 'United States of America', 'Bahamas', 'Mexico', 'Haiti', 'Jamaica', 'Dominican Rep.', 'Cayman Is.', 'Turks and Caicos Is.'].includes(ft.properties.name)).map((ft) => ({ d: pth(ft) ?? '', n: ft.properties.name })); }
  return cacheCaribe;
};
const MapaCaribe: React.FC<{ cuba: string; resto: string; borde?: string; clip?: boolean }> = ({ cuba, resto, borde = 'rgba(255,255,255,.35)', clip = true }) => (
  <g>{clip && <clipPath id="clipCaribe"><rect x={140} y={560} width={800} height={770} rx={26} /></clipPath>}<g clipPath={clip ? 'url(#clipCaribe)' : undefined}>{formasCaribe().map((p) => <path key={p.n} d={p.d} fill={p.n === 'Cuba' ? cuba : resto} stroke={borde} strokeWidth={2} />)}</g></g>
);
const enCaribe = (lon: number, lat: number) => proyCaribe()([lon, lat]) as [number, number];

// ── 1. El mapa: Cuba, a 150 km de Florida, y el sello de lo que nadie cuenta ────────────────────────
export const RefCubaMapa: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tc = beats.cuba ?? Math.round(dur * 0.3), t = beats.nadie ?? Math.round(dur * 0.7), sh = shake(f, t, 8, 12, 12);
  const [hx, hy] = enCaribe(-82.36, 23.13), [kx, ky] = enCaribe(-81.78, 24.55), lin = tween(f, tc, tc + 18, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.12, y: 30 }, { t: tc, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.06, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.4))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={140} y={560} width={800} height={770} rx={26} fill="#0C1B4A" stroke="rgba(255,255,255,.25)" strokeWidth={3} />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M140 ${600 + i * 86} H940`} stroke="rgba(255,255,255,.06)" strokeWidth={2} />)}
          <MapaCaribe cuba={f >= tc ? AMARILLO : '#E9EDF2'} resto="#3A4A7A" />
          <path d={`M${hx} ${hy} L${hx + (kx - hx) * lin} ${hy + (ky - hy) * lin}`} stroke="#fff" strokeWidth={5} strokeDasharray="12 10" />
          {[0, 1, 2].map((i) => { const k = ((f + i * 20) % 60) / 60; return <circle key={i} cx={hx} cy={hy} r={10 + k * 70} fill="none" stroke={ROJO} strokeWidth={5} opacity={(1 - k) * (f >= tc ? 1 : 0.4)} />; })}
          <circle cx={hx} cy={hy} r={14} fill={ROJO} stroke="#fff" strokeWidth={4} />
          <text x={hx - 24} y={hy + 64} textAnchor="end" fontFamily={UI} fontWeight={900} fontSize={36} fill="#fff" stroke={RC.navy} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">La Habana</text>
          <T x={kx} y={ky - 26} s={32} c="#DCE8FF" w={700}>Cayo Hueso (EE. UU.)</T>
          {lin > 0.9 && <g transform={`translate(${(hx + kx) / 2 + 40} ${(hy + ky) / 2 + 6})`}><rect x={-6} y={-38} width={170} height={56} rx={12} fill={RC.navy} stroke="#fff" strokeWidth={3} /><T x={79} y={2} s={36} f={MONO}>150 km</T></g>}
          <T x={260} y={650} s={34} a="start" c="#BFD0F5" w={800}>FLORIDA</T>
        </g></svg>
        <div style={{ position: 'absolute', left: 540 - 95, top: 1150, transform: `scale(${golpe(f, tc) ? Math.min(golpe(f, tc), 1.2) : 0})` }}><svg width={190} height={110} viewBox="0 0 300 200" style={{ borderRadius: 10, boxShadow: '0 12px 22px rgba(0,0,0,.4)' }}><Bandera pais="cu" w={300} f={f} ondea /></svg></div>
        <div style={{ position: 'absolute', left: 0, top: 1380, width: 1080 }}><Sello t="Lo que nadie te cuenta" c={ROJO} x={540} y={0} s={62} k={golpe(f, t)} giro={-4} /></div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. El puerto de La Habana de madrugada: los aviones y los almacenes ─────────────────────────────
export const RefPuerto: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tb = beats.bomb ?? Math.round(dur * 0.4), t = beats.hab ?? Math.round(dur * 0.75), sh = shake(f, tb + 4, 10, 14, 16);
  const vuelo = tween(f, 0, tb + 6, 0, 1);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#0A1030 0%, #1A2350 60%, #0B1638 60.2%, #06102C 100%)' }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.06, y: -10 }, { t: tb, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={140} y={560} width={800} height={860} rx={28} fill="#0B1540" stroke="rgba(255,255,255,.22)" strokeWidth={3} />
          <clipPath id="clipPuerto"><rect x={143} y={563} width={794} height={854} rx={26} /></clipPath>
          <g clipPath="url(#clipPuerto)">
            {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={150 + rnd(i) * 780} cy={580 + rnd(i + 3) * 300} r={1.5 + rnd(i + 7) * 2} fill="#fff" opacity={0.35 + 0.4 * Math.sin(f / 9 + i)} />)}
            <path d="M140 1010 L210 1010 L210 930 L250 930 L250 1010 L330 1010 L330 960 L360 900 L390 960 L390 1010 L470 1010 L470 880 Q520 800 570 880 L570 1010 L640 1010 L640 940 L700 940 L700 1010 L800 1010 L800 960 L860 960 L860 1010 L940 1010 V1060 H140Z" fill="#26305E" />
            <circle cx={520} cy={812} r={14} fill="#26305E" />
            {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={160 + i * 56} y={1020} width={10} height={14} fill="#F5D37A" opacity={0.4 + 0.5 * rnd(i + 2)} />)}
            <rect x={140} y={1060} width={800} height={360} fill="#0A1A44" />
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${140 + ((i * 130 + f * 1.5) % 900)} ${1090 + (i % 4) * 70} h60`} stroke="rgba(160,190,255,.35)" strokeWidth={4} strokeLinecap="round" />)}
            <rect x={200} y={1250} width={680} height={110} fill="#3A3F52" />
            {[0, 1, 2, 3].map((i) => { const x = 230 + i * 160, te = tb + 4 + i * 5, k = tween(f, te, te + 26, 0, 1), roto = f >= te; return <g key={i}>
              <path d={`M${x} 1250 V1180 L${x + 65} 1150 L${x + 130} 1180 V1250Z`} fill={roto ? '#2A2A30' : '#5C6378'} />
              {roto && <g opacity={1 - k * 0.55}><circle cx={x + 65} cy={1190 - k * 50} r={30 + k * 90} fill={NARANJA} opacity={0.75} /><circle cx={x + 65} cy={1190 - k * 50} r={16 + k * 55} fill={AMARILLO} opacity={0.85} /></g>}
              {roto && <circle cx={x + 65} cy={1080 - k * 160} r={40 + k * 80} fill="#555B6E" opacity={0.5 * (1 - k)} />}
            </g>; })}
            <path d="M160 1250 L160 1080 L250 1080" stroke="#7C8396" strokeWidth={10} fill="none" /><path d="M880 1250 L880 1100 L790 1100" stroke="#7C8396" strokeWidth={10} fill="none" />
            {[0, 1].map((i) => { const x = 980 - vuelo * 1100 - i * 120, y = 640 + i * 60 + vuelo * 30; return <g key={i} transform={`translate(${x} ${y})`} opacity={vuelo < 1 ? 1 : 0}><path d="M-60 0 L40 -10 L60 0 L40 10 Z M-10 -6 L20 -46 L30 -46 L20 -6 Z M-10 6 L20 46 L30 46 L20 6 Z M-50 -3 L-62 -22 L-54 -22 L-40 -3Z" fill="#C9D3E6" /><path d="M60 0 h80" stroke="rgba(255,255,255,.3)" strokeWidth={3} /></g>; })}
          </g>
        </g></svg>
        <Placa t="Lunes 28 · 2:00 en La Habana" y={590} c={RC.navy} s={40} />
        <Placa t="Puerto de La Habana" y={1440} c={ROJO} s={44} e={golpe(f, t) ? Math.min(golpe(f, t), 1.2) : 0} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Las dos versiones: Trump y Díaz-Canel, cada uno con su dato ──────────────────────────────────
export const RefVersiones: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), td = beats.drones ?? Math.round(dur * 0.3), tn = beats.niega ?? Math.round(dur * 0.55), t = beats.herido ?? Math.round(dur * 0.8);
  const ent = (t0: number) => tween(f, t0 - 10, t0 + 4, 0, 1, muelle);
  const lado = (i: number) => { const x = i ? 742 : 338, e = i ? ent(tn) : ent(2), fi = i ? DIAZCANEL : PERSONAS.trump, col = i ? '#0F3A8A' : '#7A1F2B';
    return <g key={i} transform={`translate(${x} 0)`} opacity={i ? 0.35 + 0.65 * Math.min(1, e) : Math.min(1, e)}><rect x={-188} y={560} width={376} height={600} rx={26} fill={col} stroke="#fff" strokeWidth={5} /><clipPath id={`cv${i}`}><rect x={-185} y={563} width={370} height={594} rx={24} /></clipPath>
      <g clipPath={`url(#cv${i})`}><Fig fi={fi} pose="busto" gesto={(i ? f >= tn : f < tn) ? 'habla' : 'serio'} x={0} y={880 + (1 - Math.min(1, e)) * 50} s={0.8} f={f / 2} fase={i * 13} /></g>
      <rect x={-188} y={1060} width={376} height={100} fill="rgba(0,0,0,.45)" /><T y={1104} s={34}>{i ? 'Miguel Díaz-Canel' : 'Donald Trump'}</T><T y={1142} s={26} c="#DCE8FF" w={700}>{i ? 'presidente de Cuba' : 'presidente de EE. UU.'}</T>
      <rect x={-150} y={588} width={300} height={50} rx={25} fill="rgba(255,255,255,.92)" /><T y={624} s={26} c={col}>{i ? 'VERSIÓN DE CUBA' : 'VERSIÓN DE EE. UU.'}</T></g>; };
  const Ficha2: React.FC<{ x: number; y: number; k: number; c: string; children: React.ReactNode }> = ({ x, y, k, c, children }) => k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: 360, transform: `translate(-50%,0) scale(${Math.min(k, 1.25)})`, background: PAPEL, borderRadius: 18, borderTop: `10px solid ${c}`, padding: '14px 16px', textAlign: 'center', fontFamily: UI, fontWeight: 800, color: RC.navy, fontSize: 36, lineHeight: 1.1, boxShadow: '0 16px 30px rgba(0,0,0,.35)', boxSizing: 'border-box' }}>{children}</div>;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.04, y: 0 }, { t: tn, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>{[0, 1].map(lado)}<T x={540} y={880} s={60} c={AMARILLO}>VS</T></svg>
        <Ficha2 x={338} y={1190} k={golpe(f, td)} c={ROJO}>Fábrica de drones de ataque<div style={{ fontSize: 26, color: '#4A5670', marginTop: 6 }}>Sin verificar · 32 bombas, según Trump</div></Ficha2>
        <Ficha2 x={742} y={1190} k={golpe(f, tn + 6)} c={AZUL}>Niega tener armas ofensivas<div style={{ fontSize: 30, color: ROJO, marginTop: 6, transform: `scale(${pulso(f, t, 0.3)})` }}>{f >= t ? '1 herido' : ' '}</div></Ficha2>
      </CameraRig>
      <Recreacion />
    </AbsoluteFill>
  );
};

// ── 4. El sueldo: los pesos se convierten en ocho dólares sobre la mesa de la cocina ────────────────
export const RefSueldo: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tl = beats.limite ?? Math.round(dur * 0.25), t = beats.ocho ?? Math.round(dur * 0.7), k = tween(f, t - 8, t + 8, 0, 1, easeInOutCubic), sh = shake(f, t, 6, 10, 10);
  const vela = 0.8 + 0.2 * Math.sin(f / 3) + 0.1 * Math.sin(f / 1.7);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(90% 70% at 50% 45%, #F3E6CC, #DCC9A4 80%)' }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tl, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(8px 14px 10px rgba(60,40,10,.3))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform="translate(290 640)"><path d="M-40 0 Q-40 -60 0 -70 Q40 -60 40 0 Q40 40 0 52 Q-40 40 -40 0Z" fill="#E9EDF2" opacity={0.5} /><path d="M-14 52 H14 V78 H-14Z" fill="#9AA3B5" /><T y={130} s={28} c="#5B4F38" w={800}>{f >= tl ? 'Apagones diarios' : ''}</T></g>
          <g transform="translate(830 660)"><rect x={-22} y={-10} width={44} height={110} rx={6} fill="#FFF8E6" /><path d={`M0 -10 Q-16 -40 0 ${-70 * vela} Q16 -40 0 -10Z`} fill={NARANJA} /><circle cy={-30} r={60} fill={AMARILLO} opacity={0.18 * vela} /></g>
          {Array.from({ length: 6 }).map((_, i) => { const x = 540 + (i - 2.5) * 70 * (1 - k * 0.8), y = 980 + Math.sin(i) * 20 - k * 40, r = -12 + i * 5; return <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} opacity={1 - k}><rect x={-150} y={-70} width={300} height={140} rx={10} fill="#C7B5D9" stroke="#8C77A8" strokeWidth={4} /><circle r={44} fill="#B39BCF" /><T y={14} s={44} c="#4A3A66" f={MONO}>1000</T><T x={-110} y={-36} s={22} c="#4A3A66" a="start">PESOS</T></g>; })}
          {k > 0 && <g transform={`translate(540 960) scale(${0.6 + 0.4 * k})`} opacity={k}><rect x={-200} y={-90} width={400} height={180} rx={12} fill="#A9D3A0" stroke="#4E7F46" strokeWidth={5} /><circle r={56} fill="#7FB574" /><T y={22} s={80} c="#1F4A1A" f={MONO}>$8</T></g>}
        </g></svg>
        <Centro y={1120}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900, color: RC.navy }}><div style={{ fontSize: f >= t ? 130 : 104, lineHeight: 1, letterSpacing: '-.05em', color: f >= t ? '#2F7A28' : RC.navy, whiteSpace: 'nowrap', transform: `scale(${pulso(f, t, 0.25)})` }}>{f >= t ? '≈ 8 dólares' : '7.354 pesos'}</div><div style={{ fontSize: 38, color: '#5B4F38', marginTop: 6 }}>sueldo medio estatal al mes</div></div></Centro>
        <Fuente t="Agosto de 2026 · cambio oficial flotante · Al Jazeera" y={1420} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. La farmacia: tres de cada cuatro estantes vacíos ─────────────────────────────────────────────
export const RefFarmacia: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t3 = beats.tres ?? Math.round(dur * 0.3), t = beats.med ?? Math.round(dur * 0.65), sh = shake(f, t, 6, 10, 10);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: t3, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 18px 24px rgba(20,30,60,.22))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <rect x={150} y={540} width={780} height={100} rx={18} fill="#1E8E3E" /><path d="M200 590 h40 M220 570 v40" stroke="#fff" strokeWidth={14} strokeLinecap="round" /><T x={560} y={608} s={56}>FARMACIA</T>
          <rect x={150} y={640} width={780} height={640} fill="#F7F9FC" stroke={GRIS} strokeWidth={5} />
          {[0, 1, 2, 3].map((c) => { const x = 170 + c * 190, vacio = c < 3, k = tween(f, t3 + c * 7, t3 + c * 7 + 10, 0, 1); return <g key={c}>
            {[0, 1, 2].map((r) => <g key={r}><rect x={x} y={860 + r * 200} width={170} height={14} fill="#9AA6BC" />
              {Array.from({ length: 3 }).map((_, b) => <rect key={b} x={x + 10 + b * 54} y={760 + r * 200 + (vacio ? k * 40 : 0)} width={46} height={100} rx={6} fill={['#E9F0FF', '#FFE9E9', '#EAF7EA'][b]} stroke="#9AA6BC" strokeWidth={3} opacity={vacio ? 1 - k : 1} />)}</g>)}
            {vacio && k > 0.6 && <g transform={`translate(${x + 85} 1180) rotate(-8)`}><rect x={-78} y={-26} width={156} height={52} rx={8} fill={ROJO} /><T y={13} s={30}>AGOTADO</T></g>}
          </g>; })}
        </g></svg>
        <Centro y={1296}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900 }}><div style={{ fontSize: 128, lineHeight: 1, letterSpacing: '-.05em', color: ROJO, transform: `scale(${golpe(f, t) ? Math.min(golpe(f, t), 1.3) : 0})` }}>76 %</div></div></Centro>
        <Fuente t="medicinas esenciales que faltan · ONU, 15-12-2026" y={1440} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. Las dos culpas: el bloqueo o el Gobierno ─────────────────────────────────────────────────────
export const RefCulpas: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tb = beats.bloqueo ?? Math.round(dur * 0.75), t = beats.corr ?? Math.round(dur * 0.3), osc = Math.sin(f / 14) * 4;
  const tarjeta = (i: number) => { const e = golpe(f, i ? t : tb), x = i ? 338 : 742; return e <= 0 ? null : <div key={i} style={{ position: 'absolute', left: x, top: 1000, width: 370, transform: `translate(-50%,0) scale(${Math.min(e, 1.2)})`, background: PAPEL, borderRadius: 20, overflow: 'hidden', boxShadow: '0 18px 34px rgba(0,0,0,.4)', fontFamily: UI, textAlign: 'center', color: RC.navy }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, background: i ? '#0E1F4D' : '#7A1F2B', color: '#fff', fontWeight: 900, fontSize: 30, padding: '12px 0' }}><svg width={66} height={44} viewBox="0 0 300 200"><Bandera pais={i ? 'us' : 'cu'} w={300} f={f} /></svg>{i ? 'EE. UU. culpa a…' : 'Cuba culpa a…'}</div>
    <div style={{ fontWeight: 900, fontSize: 50, lineHeight: 1.05, padding: '16px 14px 6px' }}>{i ? 'la corrupción del régimen' : 'el bloqueo de EE. UU.'}</div>
    <div style={{ fontWeight: 700, fontSize: 25, color: '#4A5670', padding: '0 14px 16px' }}>{i ? 'Su embajador en la ONU, 28-10' : 'Aranceles a quien le venda petróleo, 29-1'}</div></div>; };
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tb, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <g transform={`translate(540 600)`}><rect x={-10} y={0} width={20} height={300} fill="#C8A85A" /><path d="M-120 330 H120 L80 300 H-80Z" fill="#C8A85A" />
            <g transform={`rotate(${osc})`}><rect x={-300} y={-8} width={600} height={16} rx={8} fill="#E8C877" /><circle r={22} fill="#C8A85A" />
              {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 280} 0) rotate(${-osc})`}><path d="M0 0 L-70 150 M0 0 L70 150" stroke="#E8C877" strokeWidth={4} /><path d="M-90 150 Q0 210 90 150Z" fill="#E8C877" />
                {s > 0 && f >= tb && <g transform="translate(0 120)"><rect x={-30} y={-50} width={60} height={70} rx={8} fill="#2B2B2B" /><path d="M-30 -30 H30 M-30 0 H30" stroke="#555" strokeWidth={5} /><path d="M-44 -64 L44 30" stroke={ROJO} strokeWidth={10} strokeLinecap="round" /></g>}
                {s < 0 && f >= t && <g transform="translate(0 116)"><rect x={-46} y={-40} width={92} height={60} rx={8} fill="#5A6B88" /><T y={2} s={34}>$</T></g>}
              </g>)}</g></g>
          <T x={540} y={1400} s={34} c="#DCE8FF" w={700}>La ONU: «el año más difícil» de su historia reciente</T>
        </svg>
        {[0, 1].map(tarjeta)}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 7. Un solo partido: la papeleta con una casilla y el marcador de Freedom House ──────────────────
export const RefPartido: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tu = beats.uno ?? Math.round(dur * 0.25), t = beats.nueve ?? Math.round(dur * 0.55), td = beats.demo ?? Math.round(dur * 0.85), ag = tween(f, t - 14, t + 6, 0, 9 / 100, easeInOutCubic), sh = shake(f, t, 6, 10, 10);
  const a = Math.PI * (1 - ag), nx = 540 + Math.cos(a) * 250, ny = 1300 - Math.sin(a) * 250;
  return (
    <AbsoluteFill style={{ background: '#F6E9EC' }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: tu, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 16px 22px rgba(60,20,40,.22))' }}><g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={`translate(540 760) rotate(${-2 + Math.sin(f / 20)})`}><rect x={-330} y={-220} width={660} height={400} rx={14} fill="#fff" stroke={GRIS} strokeWidth={4} />
            <T y={-150} s={34} c="#4A5670" w={800}>PARTIDOS LEGALES</T>
            <rect x={-280} y={-100} width={70} height={70} rx={8} fill="none" stroke={RC.navy} strokeWidth={6} />
            {f >= tu && <path d="M-268 -66 L-248 -42 L-216 -94" stroke={ROJO} strokeWidth={12} fill="none" strokeLinecap="round" />}
            <T x={-180} y={-48} s={40} c={RC.navy} a="start">Partido Comunista de Cuba</T>
            {[0, 1].map((r) => <g key={r} opacity={0.35}><rect x={-280} y={10 + r * 80} width={70} height={60} rx={8} fill="#E9EDF2" /><rect x={-180} y={28 + r * 80} width={420} height={24} rx={12} fill="#E9EDF2" /></g>)}
            {f >= tu && <path d="M-200 40 L240 160 M-200 160 L240 40" stroke="#B4C2DB" strokeWidth={6} />}
          </g>
          <path d="M290 1300 A250 250 0 0 1 790 1300" fill="none" stroke="#E2D3DA" strokeWidth={50} />
          <path d={`M290 1300 A250 250 0 0 1 ${nx} ${ny}`} fill="none" stroke={ROJO} strokeWidth={50} />
          <path d={`M540 1300 L${540 + Math.cos(a) * 210} ${1300 - Math.sin(a) * 210}`} stroke={RC.navy} strokeWidth={10} strokeLinecap="round" /><circle cx={540} cy={1300} r={18} fill={RC.navy} />
          <T x={290} y={1360} s={30} c="#4A5670">0</T><T x={790} y={1360} s={30} c="#4A5670">100</T>
        </g></svg>
        <Centro y={1050}><div style={{ textAlign: 'center', fontFamily: UI, fontWeight: 900, color: RC.navy }}><div style={{ fontSize: 112, lineHeight: 1, letterSpacing: '-.04em', color: ROJO, transform: `scale(${pulso(f, t, 0.3)})` }}>{Math.round(ag * 100)}/100</div><div style={{ fontSize: 34, color: '#5B4F38' }}>en libertades · «No libre»</div></div></Centro>
        <Placa t="Su Constitución: «Estado… democrático»" y={1386} c={RC.navy} s={38} e={golpe(f, td) ? Math.min(golpe(f, td), 1.2) : 0} />
        <Fuente t="Constitución de Cuba, arts. 1 y 5 · Freedom House 2026" y={968} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 8. La Carta de la ONU: Cuba, miembro desde 1945, y el artículo 2.4 ──────────────────────────────
export const RefCarta: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), to = beats.onu ?? Math.round(dur * 0.25), tf = beats.fuerza ?? Math.round(dur * 0.55), t = beats.estado ?? Math.round(dur * 0.8), ab = tween(f, to - 6, to + 14, 0, 1, easeInOutCubic);
  const sub = (txt: string, on: boolean) => <span style={{ background: on ? AMARILLO : 'transparent', borderRadius: 6, padding: '0 4px' }}>{txt}</span>;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.05, y: 0 }, { t: to, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.05, y: 0 }, { t: dur, scale: 1.02, y: 0 }]}>
        <div style={{ position: 'absolute', left: 150, top: 560, width: 780, height: 760, background: '#5B92E5', borderRadius: 20, boxShadow: '0 26px 50px rgba(0,0,0,.4)' }} />
        <div style={{ position: 'absolute', left: 170, top: 580, width: 740, height: 720, background: PAPEL, borderRadius: 12, transform: `perspective(1400px) rotateY(${(1 - ab) * -70}deg)`, transformOrigin: 'left center', padding: '40px 46px', boxSizing: 'border-box', fontFamily: SERIF, color: RC.navy }}>
          <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 34, color: '#2E6BC9', letterSpacing: '.04em' }}>CARTA DE LAS NACIONES UNIDAS</div>
          <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 62, marginTop: 14 }}>Artículo 2.4</div>
          <div style={{ fontSize: 50, lineHeight: 1.18, marginTop: 18 }}>Los Miembros… se abstendrán de recurrir a la amenaza o {sub('al uso de la fuerza', f >= tf)} contra la integridad territorial o la independencia política {sub('de cualquier Estado', f >= t)}…</div>
        </div>
        <div style={{ position: 'absolute', left: 540, top: 1350, transform: `translate(-50%,0) scale(${golpe(f, to) ? Math.min(golpe(f, to), 1.2) : 0})`, display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 999, padding: '10px 26px 10px 12px', boxShadow: '0 14px 26px rgba(0,0,0,.35)', fontFamily: UI, fontWeight: 900, fontSize: 40, color: RC.navy, whiteSpace: 'nowrap' }}><svg width={78} height={52} viewBox="0 0 300 200" style={{ borderRadius: 6 }}><Bandera pais="cu" w={300} f={f} /></svg>Miembro de la ONU desde 1945</div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 9. El mapa de las reacciones: quién dice que viola el derecho y qué responde EE. UU. ────────────
const PROY_MUNDO = () => geoEqualEarth().fitExtent([[120, 600], [960, 1160]], { type: 'Sphere' } as never);
let cacheMundo: { d: string; n: string }[] | null = null;
const formasMundo = () => { if (!cacheMundo) { const p = geoPath(PROY_MUNDO()); cacheMundo = paises('110').features.filter((ft) => ft.properties.name !== 'Antarctica').map((ft) => ({ d: p(ft) ?? '', n: ft.properties.name })); } return cacheMundo; };
export const RefDerecho: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), tv = beats.viola ?? Math.round(dur * 0.25), t = beats.peligro ?? Math.round(dur * 0.55), tr = beats.rubio ?? Math.round(dur * 0.8), proy = PROY_MUNDO();
  const criticos: [string, string, number, number][] = [['France', 'Francia', 2.3, 46.6], ['China', 'China', 104, 35]];
  const color = (n: string) => { const i = criticos.findIndex((c) => c[0] === n); if (i >= 0 && f >= 6 + i * 8) return ROJO; if (n === 'United States of America' && f >= t - 6) return '#3B63D6'; if (n === 'Cuba') return AMARILLO; return '#34437A'; };
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.04, y: 0 }, { t: tv, scale: 1.0, y: 0 }, { t: t + 4, scale: 1.04, y: 0 }, { t: dur, scale: 1.01, y: 0 }]}>
        <svg width={1080} height={1920} style={LLENO}>
          <rect x={120} y={570} width={840} height={620} rx={26} fill="rgba(8,16,48,.75)" stroke="rgba(255,255,255,.2)" strokeWidth={3} />
          {formasMundo().map((p) => <path key={p.n} d={p.d} fill={color(p.n)} stroke="rgba(255,255,255,.18)" strokeWidth={1} />)}
          {criticos.map(([, nom, lon, lat], i) => { const [x, y] = proy([lon, lat]) as [number, number], e = tween(f, 6 + i * 8, 14 + i * 8, 0, 1, muelle); return <g key={nom} transform={`translate(${x} ${y - 30}) scale(${e})`}><rect x={-80} y={-34} width={160} height={46} rx={23} fill="#fff" /><T y={0} s={28} c={ROJO}>{nom}</T></g>; })}
        </svg>
        <Placa t="«Viola el derecho internacional»" y={1200} c={ROJO} s={44} e={golpe(f, tv) ? Math.min(golpe(f, tv), 1.2) : 0} />
        <Placa t="Casa Blanca: «peligro claro y presente»" y={1288} c="#3B63D6" s={38} e={golpe(f, t) ? Math.min(golpe(f, t), 1.2) : 0} />
        <Placa t="Rubio: «el pueblo cubano merece libertad»" y={1374} c="#3B63D6" s={38} e={golpe(f, tr) ? Math.min(golpe(f, tr), 1.2) : 0} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 10. Vuelta al mapa: todo lo que se ha contado, alrededor de la isla ─────────────────────────────
export const RefCubaFinal: React.FC<EscenaProps> = ({ dur, beats }) => {
  const f = useCurrentFrame(), t = beats.cuba ?? Math.round(dur * 0.7);
  const datos = ['Ataque: 28-12', '≈ 8 $ al mes', '76 % sin medicinas', '9/100 en libertades', 'Miembro de la ONU'];
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig keys={[{ t: 0, scale: 1.0, y: 0 }, { t: t, scale: 1.08, y: 0 }, { t: dur, scale: 1.1, y: 0 }]}>
        <svg width={1080} height={1920} style={{ ...LLENO, filter: 'drop-shadow(0 18px 22px rgba(0,0,0,.4))' }}>
          <rect x={140} y={560} width={800} height={770} rx={26} fill="#0C1B4A" stroke="rgba(255,255,255,.25)" strokeWidth={3} />
          <MapaCaribe cuba={AMARILLO} resto="#3A4A7A" />
        </svg>
        {datos.map((d, i) => { const e = tween(f, 2 + i * 7, 10 + i * 7, 0, 1, muelle), x = [340, 740, 340, 740, 540][i], y = [700, 760, 1040, 1120, 1240][i]; return <div key={d} style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${e})`, background: i === 0 ? ROJO : PAPEL, color: i === 0 ? '#fff' : RC.navy, fontFamily: UI, fontWeight: 900, fontSize: 36, borderRadius: 999, padding: '8px 22px', whiteSpace: 'nowrap', boxShadow: '0 12px 24px rgba(0,0,0,.35)' }}>{d}</div>; })}
        <Placa t="Cuba" y={1380} c={AMARILLO} tc={RC.navy} s={64} e={golpe(f, t) ? Math.min(golpe(f, t), 1.2) : 0} />
      </CameraRig>
    </AbsoluteFill>
  );
};
