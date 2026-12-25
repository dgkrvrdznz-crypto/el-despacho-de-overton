// Escenas del estilo «referencia» (recreación del lenguaje del Reel de prueba con recursos propios):
// mapa de puntos con contador, ciudad isométrica con paneo largo, explosión de papeles, móvil que gira entre papeles,
// mesa de madera con tijeras, panel de filtros, cadena de enlace y cierre (logo + pantalla de búsqueda).
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras, Muro } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { entra, tween, clamp, rnd, easeInOutCubic, shake } from '../animations/easing';
import { Caja, Cilindro, Cupula, Bandera, Arbol, Pajaros, iso } from '../components/Iso';
import { Hoja } from '../components/Hoja';
import { Marco } from '../../Reel';
import puntos from '../data/europa-puntos.json';

export const RC = { navy: '#13286B', navy2: '#1C3488', claro: '#E9EDF2', verde: '#1E8E3E', amarillo: '#F5E84B', tinta: '#1A2342', gris: '#6B7590' };
const UI = "'Inter', sans-serif";
const fmt = (n: number) => n.toLocaleString('es-ES');

// ── A. Mapa de puntos con tarjeta inicial y contador ──────────────────────────────────────────────
export const RefMapa: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const D = puntos.dots as [number, number, number, string][]; const P = puntos.puntos as Record<string, [number, number]>;
  const tP = beats.paises ?? Math.round(dur * 0.35), tH = beats.personas ?? Math.round(dur * 0.6);
  const bx = P.Bruselas;
  const tarjeta = 1 - tween(f, Math.round(fps * 1.1), Math.round(fps * 1.6), 0, 1, easeInOutCubic);
  const enc = (d: [number, number, number, string]) => { if (!d[2]) return 0.18; const r = Math.hypot(d[0] - bx[0], d[1] - bx[1]); return tween(f, tP - 20 + r / 14, tP - 8 + r / 14); };
  const pais = Math.round(interpolate(f, [tP - 10, tP + 26], [0, 27], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const gente = Math.round(interpolate(f, [tH - 4, tH + 40], [0, 450], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const enGente = f >= tH - 4;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(90% 60% at 50% 55%, ${RC.navy2}, ${RC.navy} 70%)` }}>
      <CameraRig centro={450} keys={[{ t: 0, scale: 2.4, x: 540 - bx[0], y: 960 - bx[1] }, { t: Math.round(fps * 1.6), scale: 2.2, x: 540 - bx[0], y: 960 - bx[1] }, { t: tP + 10, scale: 1.0, x: 0, y: -60 }, { t: dur, scale: 1.08, x: 10, y: -80 }]}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          {D.map((d, i) => { const o = enc(d); return <circle key={i} cx={d[0]} cy={d[1]} r={d[2] ? 3.1 + 1.2 * o : 2.4} fill={d[2] ? (o > 0.3 ? '#FFFFFF' : '#7F92C9') : '#4C5FA3'} opacity={d[2] ? 0.35 + 0.65 * o : 0.45} />; })}
          {(['Bruselas', 'Estrasburgo', 'Luxemburgo'] as const).map((n, k) => { const [x, y] = P[n]; const o = tween(f, tP + 14 + k * 4, tP + 22 + k * 4); return <g key={n} opacity={o}><circle cx={x} cy={y} r={7} fill="none" stroke="#fff" strokeWidth={2} /><circle cx={x} cy={y} r={2.5} fill="#fff" /></g>; })}
        </svg>
        {(['Bruselas', 'Estrasburgo', 'Luxemburgo'] as const).map((n, k) => { const [x, y] = P[n]; const o = tween(f, tP + 14 + k * 4, tP + 22 + k * 4); return <div key={n} style={{ position: 'absolute', left: x + (k === 2 ? -150 : 14), top: y - 14 + (k === 1 ? 10 : k === 0 ? -14 : 0), fontFamily: UI, fontWeight: 600, fontSize: 22, color: '#fff', opacity: o, textShadow: '0 2px 6px rgba(0,0,0,.5)' }}>{n}</div>; })}
        {tarjeta > 0.01 && <div style={{ position: 'absolute', left: bx[0] - 120, top: bx[1] - 70, width: 240, transform: `scale(${0.4 + 0.6 * tarjeta}) rotate(${-2 * tarjeta}deg)`, opacity: tarjeta, transformOrigin: '50% 50%' }}>
          <div style={{ background: '#fff', borderRadius: 10, padding: '14px 16px', boxShadow: '0 16px 40px rgba(0,0,0,.4)', fontFamily: UI }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: RC.tinta, lineHeight: 1.25 }}>{p.tarjeta || 'Directiva (UE) 2022/2041 sobre salarios mínimos adecuados en la Unión Europea'}</div>
            <div style={{ fontSize: 11, color: RC.gris, marginTop: 6 }}>{p.tarjetaSub || 'Parlamento Europeo y Consejo · 19-10-2022'}</div>
            <div style={{ display: 'inline-block', marginTop: 8, fontSize: 10, fontWeight: 700, color: RC.verde, background: '#E3F3E8', borderRadius: 10, padding: '2px 8px' }}>● En vigor</div>
          </div>
        </div>}
      </CameraRig>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1450, textAlign: 'center', fontFamily: UI, color: '#fff', opacity: tween(f, tP - 12, tP - 2) }}>
        <div style={{ fontWeight: 800, fontSize: 150, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>{enGente ? `${gente >= 450 ? '+' : ''}${gente} M` : pais}</div>
        <div style={{ fontWeight: 500, fontSize: 34, color: 'rgba(220,228,250,.75)', marginTop: 6 }}>{enGente ? 'de personas' : 'países'}</div>
      </div>
    </AbsoluteFill>
  );
};

// ── B. Ciudad isométrica: paneo por las instituciones, etiquetas, boletines que saltan ─────────────
type Ed = { id: string; x: number; nombre: string; papel: string; hoja?: string; hojaSub?: string; hojaDest?: string };
const EDIFICIOS: Ed[] = [
  { id: 'comision', x: 0, nombre: 'Comisión Europea', papel: 'propone', hoja: 'Propuesta', hojaSub: 'Comisión Europea', hojaDest: 'COM(2026)' },
  { id: 'parlamento', x: 520, nombre: 'Parlamento Europeo', papel: 'aprueba', hoja: 'Nota de prensa', hojaSub: 'Parlamento Europeo', hojaDest: 'Pleno' },
  { id: 'consejo', x: 1000, nombre: 'Consejo de la UE', papel: 'aprueba', hoja: 'Diario Oficial', hojaSub: 'de la Unión Europea', hojaDest: 'Serie L' },
  { id: 'tribunal', x: 1480, nombre: 'Tribunal de Justicia', papel: 'interpreta', hoja: 'Sentencia', hojaSub: 'Tribunal de Justicia', hojaDest: 'Asunto C-' },
];
const Edificio: React.FC<{ id: string; f: number }> = ({ id, f }) => {
  if (id === 'comision') return <g><Caja x={-60} y={-40} w={120} d={80} h={70} c="#D8DCE3" ventanas={{ filas: 3, cols: 4 }} /><Caja x={-30} y={-110} w={60} d={70} h={150} c="#C9D2DE" ventanas={{ filas: 7, cols: 3, color: '#7FA6CF' }} /><Caja x={-30} y={40} w={60} d={70} h={150} c="#C9D2DE" ventanas={{ filas: 7, cols: 3, color: '#7FA6CF' }} /><Bandera x={0} y={0} z={150} f={f} /></g>;
  if (id === 'parlamento') return <g><Caja x={-80} y={-60} w={160} d={120} h={36} c="#E4E1D8" ventanas={{ filas: 1, cols: 6 }} /><Cilindro x={0} y={0} z={36} r={58} h={160} c="#D9DEE6" franjas={6} /><Bandera x={30} y={-30} z={196} f={f} /></g>;
  if (id === 'consejo') return <g><Caja x={-80} y={-70} w={160} d={140} h={110} c="#CFE0D8" ventanas={{ filas: 5, cols: 6, color: '#E9B44C' }} /><Cupula x={0} y={0} z={110} r={36} c="#F2C14E" /><Bandera x={50} y={-50} z={110} f={f} /></g>;
  return <g><Caja x={-90} y={-60} w={180} d={120} h={40} c="#E8E2D2" ventanas={{ filas: 1, cols: 7 }} /><Caja x={-70} y={-40} w={50} d={50} h={190} c="#C8A85A" ventanas={{ filas: 9, cols: 2, color: '#7A6430' }} /><Caja x={20} y={-40} w={50} d={50} h={190} c="#C8A85A" ventanas={{ filas: 9, cols: 2, color: '#7A6430' }} /><Bandera x={0} y={50} z={40} f={f} /></g>;
};
export const RefCiudad: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const t = [beats.comision ?? 30, beats.parlamento ?? 70, beats.consejo ?? (beats.parlamento ?? 70) + 20, beats.tribunal ?? 120];
  const tB = beats.boletines ?? Math.round(dur * 0.7);
  // posición en pantalla de cada edificio (mundo → pantalla): fila diagonal isométrica
  const pos = (k: number): [number, number] => [300 + EDIFICIOS[k].x * 0.92, 1150 + EDIFICIOS[k].x * 0.18];
  const foco = (k: number) => { const [x, y] = pos(k); return { x: 540 - x, y: 960 - y + 110 }; };
  const ov = { scale: 0.62, x: 540 - (pos(0)[0] + pos(3)[0]) / 2, y: 960 - (pos(0)[1] + pos(3)[1]) / 2 + 40 };
  const keys = [
    { t: 0, scale: 1.7, ...foco(0), x: foco(0).x + 160 },
    { t: t[0] + 8, scale: 1.9, ...foco(0) }, { t: t[1] - 12, scale: 1.9, ...foco(0), x: foco(0).x - 60 },
    { t: t[1] + 6, scale: 1.9, ...foco(1) }, { t: Math.max(t[1] + 8, t[2] - 10), scale: 1.9, ...foco(1), x: foco(1).x - 40 },
    { t: t[2] + 6, scale: 1.9, ...foco(2) }, { t: Math.max(t[2] + 8, t[3] - 12), scale: 1.9, ...foco(2), x: foco(2).x - 40 },
    { t: t[3] + 6, scale: 1.9, ...foco(3) }, { t: Math.max(t[3] + 8, tB - 14), scale: 1.95, ...foco(3), x: foco(3).x - 30 },
    { t: tB + 4, ...ov }, { t: dur, ...ov, scale: 0.66, y: ov.y - 10 },
  ];
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <CameraRig centro={450} keys={keys}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          {/* suelo: losas isométricas suaves */}
          {EDIFICIOS.map((e, k) => { const [x, y] = pos(k); const s = [iso(-130, -110), iso(130, -110), iso(130, 110), iso(-130, 110)].map(([a, b]) => `${x + a},${y + b}`).join(' '); return <polygon key={'s' + k} points={s} fill="#DCE2EA" />; })}
          {EDIFICIOS.map((e, k) => { const [x, y] = pos(k); const on = tween(f, t[k] - 30, t[k] - 14); return (
            <g key={e.id} transform={`translate(${x} ${y + (1 - entra(f, fps, t[k] - 34, 'leve')) * 40})`} opacity={Math.max(on, k === 0 ? 1 : 0)}>
              <Arbol x={-120} y={60} /><Arbol x={-100} y={95} s={0.8} /><Arbol x={110} y={-90} s={0.9} />
              <Edificio id={e.id} f={f} />
            </g>); })}
          <Pajaros f={f} x={pos(0)[0] - 260} y={pos(0)[1] - 430} />
          <Pajaros f={f + 40} x={pos(2)[0] - 200} y={pos(2)[1] - 470} />
        </svg>
        {EDIFICIOS.map((e, k) => { const [x, y] = pos(k); const o = entra(f, fps, t[k], 'ui'); return (
          <div key={'l' + e.id} style={{ position: 'absolute', left: x - 140, top: y + 120, width: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o, transform: `translateY(${(1 - o) * 20}px)` }}>
            <div style={{ width: 2, height: 40 * o, background: '#9AA3B5', marginTop: -40 }} />
            <div style={{ background: '#fff', border: '1.5px solid #C9D0DC', borderRadius: 8, padding: '8px 14px', fontFamily: UI, textAlign: 'center', boxShadow: '0 4px 10px rgba(20,30,60,.08)' }}>
              <div style={{ fontWeight: 700, fontSize: 24, color: RC.tinta }}>{e.nombre}</div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#fff', background: RC.verde, borderRadius: 4, padding: '0 8px', display: 'inline-block', marginTop: 4 }}>{e.papel}</div>
            </div>
          </div>); })}
        {EDIFICIOS.map((e, k) => { const [x, y] = pos(k); const s = entra(f, fps, tB + k * 6, 'leve');
          const tPul = [undefined, beats.doc2, beats.doc1, beats.doc3][k]; const pul = tPul !== undefined ? Math.sin(Math.PI * tween(f, tPul, tPul + 16)) * 0.35 : 0;
          return s > 0.01 && (
          <div key={'h' + e.id} style={{ position: 'absolute', left: x - 120, top: y - 520, transform: `translateY(${(1 - s) * 200}px) scale(${s + pul}) rotate(${[-4, 3, -2, 4][k]}deg)`, transformOrigin: '50% 100%', zIndex: pul > 0.05 ? 3 : 1, filter: pul > 0.05 ? 'drop-shadow(0 0 18px rgba(30,142,62,.55))' : 'none' }}>
            <Hoja w={240} titulo={e.hoja} sub={e.hojaSub} destacado={e.hojaDest} lineas={6} />
          </div>); })}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── C. Explosión de papeles ─────────────────────────────────────────────────────────────────────────
export const RefExplosion: React.FC<EscenaProps> = ({ dur, fps }) => {
  const f = useCurrentFrame();
  const N = 130; const sh = shake(f, 4, 7, 16, 20);
  return (
    <AbsoluteFill style={{ background: RC.claro, transform: `translate(${sh.x}px, ${sh.y}px)` }}>
      {Array.from({ length: N }).map((_, i) => {
        const a = rnd(i) * Math.PI * 2, v = 3 + rnd(i + 7) * 12, t0 = Math.floor(rnd(i + 3) * 8); const k = Math.max(0, f - t0);
        const x = 540 + Math.cos(a) * v * k * (1 + k / 90), y = 980 + Math.sin(a) * v * k * 0.9 + k * k * 0.04 - 40;
        const s = 0.4 + k / 45 + rnd(i + 11) * 0.6; const r = (rnd(i + 5) - 0.5) * 360 * k / 30;
        if (f < t0) return null;
        return <div key={i} style={{ position: 'absolute', left: x - 90, top: y - 120, transform: `scale(${s}) rotate(${r}deg)`, opacity: 1 }}><Hoja w={180} titulo={i % 3 === 0 ? 'Diario Oficial' : i % 3 === 1 ? 'Sentencia' : 'Nota de prensa'} lineas={5} /></div>;
      })}
    </AbsoluteFill>
  );
};

// ── D. Móvil que gira entre papeles y muestra nuestra web ───────────────────────────────────────────
export const RefMovil: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const tJ = beats.juntamos ?? Math.round(dur * 0.4);
  const giro = interpolate(f, [0, 34], [78, -14], { ...clamp, easing: Easing.out(Easing.cubic) });
  const vuelta = interpolate(f, [34, dur], [-14, 6], clamp);
  const ry = f < 34 ? giro : vuelta;
  const absorbe = tween(f, tJ, tJ + 40, 0, 1, Easing.in(Easing.cubic));
  const scroll = interpolate(f, [tJ + 10, dur], [0, 1700], { ...clamp, easing: easeInOutCubic });
  const W = 560, H = W * 2.05;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)` }}>
      {Array.from({ length: 26 }).map((_, i) => {
        const ang = rnd(i) * Math.PI * 2 + f / (40 + rnd(i + 2) * 40), rad = (380 + rnd(i + 4) * 260) * (1 - absorbe * (0.7 + rnd(i) * 0.3));
        const x = 540 + Math.cos(ang) * rad, y = 1000 + Math.sin(ang) * rad * 1.25; const s = 0.45 + rnd(i + 9) * 0.5;
        return <div key={i} style={{ position: 'absolute', left: x - 50, top: y - 60, transform: `scale(${s * (1 - absorbe * 0.6)}) rotate(${(f * (rnd(i + 1) - 0.5) * 8)}deg) rotateY(${f * 4 + i * 30}deg)`, opacity: 1 - absorbe * 0.9 }}><Hoja w={100} lineas={4} /></div>;
      })}
      <Detras />
      <div style={{ position: 'absolute', left: 540 - W / 2, top: 1000 - H / 2 + 40, width: W, height: H, perspective: 1800 }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 70, background: '#0B0E15', padding: 14, boxShadow: '0 40px 90px rgba(0,0,0,.5)', transform: `rotateY(${ry}deg) rotateX(4deg)`, border: '2px solid #3A4256' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 58, overflow: 'hidden', background: '#F6F3EC', position: 'relative' }}>
            <Img src={staticFile(`${p.carpeta}/web/home.png`)} style={{ position: 'absolute', width: '100%', opacity: 1 - tween(f, tJ - 4, tJ + 6) }} />
            <Img src={staticFile(`${p.carpeta}/web/lista.png`)} style={{ position: 'absolute', width: '100%', top: -scroll, opacity: tween(f, tJ - 4, tJ + 6) }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── E. Mesa de madera con hoja de temas y tijeras ───────────────────────────────────────────────────
const TEMAS: { t: string; c: string; ic: string }[] = [
  { t: 'Derecho digital', c: '#4F7BEA', ic: 'M4 6h16v10H4zM9 20h6M12 16v4' },
  { t: 'Mercado interior', c: '#E8892B', ic: 'M4 10h16l-1.5 9h-13zM8 10l4-6 4 6' },
  { t: 'Tutela judicial', c: '#1E8E3E', ic: 'M12 3v18M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z' },
  { t: 'Principios y fuentes', c: '#8E5BD6', ic: 'M5 4h10l4 4v12H5zM9 12h6M9 16h6' },
  { t: 'Legislación', c: '#D6455B', ic: 'M6 3h12v18H6zM9 7h6M9 11h6M9 15h4' },
  { t: 'Sentencias', c: '#2A8FA8', ic: 'M14 4l6 6-3 3-6-6zM4 20l8-8M3 21h8' },
];
const Tijeras: React.FC<{ x: number; y: number; a: number; abre: number }> = ({ x, y, a, abre }) => (
  <svg width={160} height={160} viewBox="-80 -80 160 160" style={{ position: 'absolute', left: x - 80, top: y - 80, transform: `rotate(${a}deg)`, filter: 'drop-shadow(4px 8px 6px rgba(0,0,0,.35))' }}>
    <g transform={`rotate(${abre})`}><path d="M0 0 L70 -6 L70 2 Z" fill="#C9CED6" stroke="#8A919C" /><circle cx={-34} cy={-16} r={16} fill="none" stroke="#1C1F26" strokeWidth={9} /></g>
    <g transform={`rotate(${-abre})`}><path d="M0 0 L70 6 L70 -2 Z" fill="#B9BFC8" stroke="#8A919C" /><circle cx={-34} cy={16} r={16} fill="none" stroke="#1C1F26" strokeWidth={9} /></g>
    <circle r={4} fill="#555" />
  </svg>
);
export const RefMesa: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tc = [beats.t1 ?? 20, beats.t2 ?? 45, beats.t3 ?? 70];
  const activo = tc.filter((t) => f >= t).length - 1;
  const celda = (k: number): [number, number] => [300 + (k % 2) * 250, 900 + Math.floor(k / 2) * 190];
  const tij = activo >= 0 ? celda(activo) : [140, 820];
  const cortando = activo >= 0 ? tween(f, tc[activo] - 14, tc[activo]) : 0;
  const tx = activo >= 0 ? interpolate(cortando, [0, 1], [tij[0] - 140, tij[0] + 120]) : 140;
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)' }}>
      <AbsoluteFill style={{ backgroundImage: 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)' }} />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.15, y: 60, rot: -2 }, { t: dur, scale: 1.0, y: 0, rot: 0 }]}>
        <div style={{ position: 'absolute', left: 820, top: 330, width: 210, height: 210, borderRadius: '50%', border: '16px solid rgba(110,70,30,.25)', boxShadow: 'inset 0 0 0 26px #F1E6D1, 0 6px 14px rgba(0,0,0,.2)', background: '#F6EEDD' }} />
        <div style={{ position: 'absolute', left: 150, top: 1480, width: 360, height: 18, background: 'linear-gradient(#F2C14E, #D9A52E)', transform: 'rotate(-24deg)', borderRadius: 4, boxShadow: '0 4px 6px rgba(0,0,0,.2)' }}><div style={{ position: 'absolute', right: -26, top: 0, borderLeft: '26px solid #E8D2A8', borderTop: '9px solid transparent', borderBottom: '9px solid transparent' }} /></div>
        <div style={{ position: 'absolute', left: 170, top: 620, width: 680, height: 880, background: '#FFFDF8', boxShadow: '0 3px 3px rgba(0,0,0,.1), 0 22px 44px rgba(60,40,10,.28)', transform: 'rotate(-1.5deg)', padding: 40, fontFamily: UI }}>
          <div style={{ fontWeight: 800, fontSize: 40, color: RC.tinta }}>Temas</div>
          <div style={{ fontSize: 22, color: RC.gris, marginTop: 4 }}>Análisis de El Despacho de Overton</div>
        </div>
        <div style={{ position: 'absolute', left: 430, top: 600, width: 170, height: 44, background: 'rgba(240,230,200,.75)', transform: 'rotate(-4deg)' }} />
        {TEMAS.map((m, k) => {
          const [x, y] = celda(k); const idx = tc.findIndex((_, j) => j === k);
          const sube = idx >= 0 ? entra(f, fps, tc[idx] + 2, 'leve') : 0;
          const baja = idx >= 0 && idx < activo ? tween(f, tc[idx + 1] - 4, tc[idx + 1] + 8) : 0;
          const s = 1 + sube * 0.9 - baja * 0.9; const dy = -sube * 330 + baja * 330; const dx = (540 - x - 110) * sube * (1 - baja);
          return (
            <div key={m.t} style={{ position: 'absolute', left: x - 110, top: y - 80, width: 220, height: 160, background: '#fff', border: sube > 0.02 ? 'none' : '2px dashed #C9C3B5', borderRadius: 8, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', padding: '0 18px', transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${sube * (k % 2 ? 3 : -3)}deg)`, boxShadow: sube > 0.02 ? '0 18px 36px rgba(60,40,10,.3)' : 'none', zIndex: sube > 0.02 ? 5 : 1 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: m.c + '22', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke={m.c} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={m.ic} /></svg></div>
              <div style={{ fontWeight: 700, fontSize: 24, color: RC.tinta, marginTop: 10, lineHeight: 1.1 }}>{m.t}</div>
            </div>
          );
        })}
        <Tijeras x={tx} y={tij[1] + 82} a={0} abre={activo >= 0 ? 12 * Math.abs(Math.sin(f / 2.2)) * (cortando < 1 ? 1 : 0) + 4 : 14} />
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── F. Panel de noticias con filtros por fuente ─────────────────────────────────────────────────────
const FUENTES = ['Todas', 'Tribunal de Justicia de la UE', 'Parlamento Europeo', 'Politico Europe', 'Euractiv'];
export const RefFiltros: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const sel = f >= (beats.prensa ?? 1e9) ? 3 : f >= (beats.parlamento ?? 1e9) ? 2 : f >= (beats.tribunal ?? 1e9) ? 1 : 0;
  const tEnl = beats.enlace ?? Math.round(dur * 0.8);
  const ap = entra(f, fps, 0);
  const fuenteCard = (k: number) => sel === 0 ? FUENTES[1 + (k % 4)] : FUENTES[sel];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)` }}>
      <CameraRig keys={[{ t: 0, scale: 1.12, y: 80 }, { t: dur, scale: 1.0, y: 0 }]}>
        <div style={{ position: 'absolute', left: 90, right: 90, top: 520, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.18)', borderRadius: 34, padding: 34, transform: `translateY(${(1 - ap) * 120}px)`, opacity: ap, backdropFilter: 'blur(4px)' }}>
          <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 64, color: '#fff' }}>Noticias <i>de la UE</i></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 20 }}>
            {FUENTES.map((t, k) => <div key={t} style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 20, letterSpacing: '.06em', textTransform: 'uppercase', padding: '10px 16px', borderRadius: 999, background: k === sel ? '#fff' : 'transparent', color: k === sel ? RC.navy : '#fff', border: '1.5px solid rgba(255,255,255,.55)', transform: `scale(${k === sel ? 1.06 : 1})` }}>{t}</div>)}
          </div>
        </div>
        {[0, 1, 2].map((k) => { const e = entra(f, fps, 8 + k * 5 + (sel > 0 ? 0 : 0)); return (
          <div key={k + '-' + sel} style={{ position: 'absolute', left: 90, right: 90, top: 860 + k * 190, background: '#fff', borderRadius: 22, padding: '22px 28px', boxShadow: '0 14px 30px rgba(0,0,0,.25)', transform: `translateY(${(1 - e) * 60}px)`, opacity: e, fontFamily: UI }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 18, color: RC.gris, letterSpacing: '.08em', textTransform: 'uppercase' }}>{fuenteCard(k)}</div>
            <div style={{ height: 16, background: '#D5DAE3', borderRadius: 8, width: '88%', marginTop: 14 }} /><div style={{ height: 16, background: '#D5DAE3', borderRadius: 8, width: '62%', marginTop: 10 }} />
            <div style={{ position: 'absolute', right: 24, top: 22, fontWeight: 700, fontSize: 20, color: '#fff', background: RC.verde, borderRadius: 999, padding: '4px 12px', transform: `scale(${entra(f, fps, tEnl + k * 4, 'golpe')})` }}>Fuente original ↗</div>
          </div>); })}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── G. Cadena: tarjeta → buscador → perfil ──────────────────────────────────────────────────────────
export const RefEnlace: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const tG = beats.google ?? 20, tP = beats.perfil ?? Math.round(dur * 0.6);
  const q = 'El Despacho de Overton'; const n = Math.floor(interpolate(f, [tG, tG + q.length * 1.4], [0, q.length], clamp));
  const l1 = tween(f, tG - 14, tG), l2 = tween(f, tP - 10, tP + 6);
  const borde = `5px solid ${RC.navy}`;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Muro op={0.55} />
      <AbsoluteFill style={{ background: 'linear-gradient(#E9EDF2 0 21%, rgba(233,237,242,.25) 27% 100%)' }} />
      {Array.from({ length: 0 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1000, top: 1250 + rnd(i + 3) * 500, transform: `rotate(${(rnd(i + 5) - 0.5) * 60}deg) scale(${0.5 + rnd(i + 2) * 0.3})`, opacity: 0.85 }}><Hoja w={120} lineas={4} /></div>)}
      <CameraRig centro={500} keys={[{ t: 0, scale: 1.15, y: 120 }, { t: tP, scale: 1.0, y: 0 }, { t: dur, scale: 1.0, y: -80 }]}>
        <div style={{ position: 'absolute', left: 110, right: 190, top: 540, background: '#fff', border: borde, borderRadius: 22, padding: '24px 30px', fontFamily: UI, boxShadow: '0 10px 24px rgba(20,30,60,.12)' }}>
          <div style={{ fontWeight: 800, fontSize: 36, color: RC.tinta, lineHeight: 1.15 }}>{p.titulo || 'La directiva de salarios mínimos'}</div>
          <div style={{ fontSize: 24, color: RC.gris, marginTop: 6 }}>{p.sub || 'Análisis · Directiva (UE) 2022/2041'}</div>
          <div style={{ display: 'inline-block', marginTop: 12, border: `4px solid ${RC.navy}`, borderRadius: 999, padding: '2px 14px', fontWeight: 700, fontSize: 22, color: RC.verde }}>● Con sus fuentes</div>
        </div>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          <path d="M150 760 L150 860 Q150 890 180 890 L230 890" stroke={RC.navy} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={400} strokeDashoffset={400 * (1 - l1)} />
          <path d="M170 1010 L170 1090 Q170 1120 200 1120" stroke={RC.navy} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={300} strokeDashoffset={300 * (1 - l2)} />
        </svg>
        <div style={{ position: 'absolute', left: 110, right: 190, top: 900, height: 110, border: borde, borderRadius: 999, background: '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 26px', opacity: tween(f, tG - 6, tG), fontFamily: UI }}>
          <div style={{ width: 62, height: 62, borderRadius: 14, background: RC.navy, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Marco tam={50} tinta="#fff" azul="#9DB4FF" /></div>
          <div style={{ fontWeight: 700, fontSize: 36, color: RC.tinta, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden' }}>{q.slice(0, n)}<span style={{ opacity: f % 30 < 15 ? 1 : 0 }}>|</span></div>
          <svg width={44} height={44} viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" stroke={RC.navy} strokeWidth="2.6" fill="none" /><path d="M15 15l6 6" stroke={RC.navy} strokeWidth="2.8" strokeLinecap="round" /></svg>
        </div>
        <div style={{ position: 'absolute', left: 110, top: 1070, display: 'flex', alignItems: 'center', gap: 18, background: '#fff', borderRadius: 60, padding: '10px 36px 10px 10px', boxShadow: '0 10px 24px rgba(20,30,60,.18)', opacity: l2, fontFamily: UI }}>
          <div style={{ width: 92, height: 92, borderRadius: 46, border: borde, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${entra(f, fps, tP, 'leve')})` }}><Marco tam={60} tinta={RC.navy} azul="#3B63D6" /></div>
          <div><div style={{ fontWeight: 800, fontSize: 32, color: RC.tinta }}>@eldespachodeoverton</div><div style={{ fontSize: 24, color: RC.gris, textDecoration: 'underline' }}>eldespachodeoverton.es</div></div>
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── H. Cierre: el logo se construye, frase con la web en amarillo y pantalla de búsqueda ────────────
export const RefCierre: React.FC<EscenaProps> = ({ dur, fps }) => {
  const f = useCurrentFrame();
  const t2 = Math.max(Math.round(dur - 2.1 * fps), Math.round(dur * 0.55));
  const barras = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => tween(f, 4 + k * 2, 10 + k * 2));
  const txt = tween(f, 18, 28), sub = tween(f, 26, 36), amar = tween(f, 38, 54);
  const fin = tween(f, t2, t2 + 6);
  const q = '@eldespachodeoverton'; const n = Math.floor(interpolate(f, [t2 + 8, t2 + 8 + q.length * 1.3], [0, q.length], clamp));
  return (
    <AbsoluteFill style={{ background: '#F4F1EA' }}>
      <Muro />
      <AbsoluteFill style={{ background: 'linear-gradient(rgba(244,241,234,.35) 0, #F4F1EA 13%, #F4F1EA 25%, rgba(244,241,234,.3) 31%, #F4F1EA 38%, #F4F1EA 60%, rgba(244,241,234,.2) 67%)' }} />
      <div style={{ position: 'absolute', top: 760, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24 }}>
        <div style={{ clipPath: `inset(0 ${100 - Math.max(...barras.map((b, k) => (b > 0 ? (k + 1) * 12.5 : 0)))}% 0 0)` }}><Marco tam={130} tinta={RC.tinta} azul="#2F5BD3" /></div>
        <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 76, color: RC.tinta, opacity: txt, transform: `translateX(${(1 - txt) * -30}px)`, whiteSpace: 'nowrap' }}>El Despacho <i>de Overton</i></div>
      </div>
      <div style={{ position: 'absolute', top: 960, left: 120, right: 120, textAlign: 'center', fontFamily: UI, fontWeight: 700, fontSize: 40, color: RC.tinta, lineHeight: 1.35, opacity: sub }}>
        Más análisis en nuestro perfil<br />o en <span style={{ position: 'relative', whiteSpace: 'nowrap' }}><span style={{ position: 'absolute', left: -6, bottom: 4, height: '48%', width: `calc(${amar * 100}% + 12px)`, background: RC.amarillo, borderRadius: 4 }} /><span style={{ position: 'relative' }}>eldespachodeoverton.es</span></span>
      </div>
      <AbsoluteFill style={{ background: '#101218', opacity: fin }}>
        <Muro oscuro />
        <AbsoluteFill style={{ background: 'linear-gradient(rgba(16,18,24,.45) 0, rgba(16,18,24,.45) 33%, #101218 38%, #101218 53%, rgba(16,18,24,.45) 58%)' }} />
        <div style={{ position: 'absolute', top: 760, width: 1080, textAlign: 'center', fontFamily: UI, fontWeight: 800, fontSize: 64, color: '#fff' }}>Instagram</div>
        <div style={{ position: 'absolute', left: 170, right: 170, top: 880, height: 96, borderRadius: 48, background: '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 30px', boxShadow: '-6px 0 0 #E1306C, 6px 0 0 #F5A524' }}>
          <svg width={38} height={38} viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" stroke="#333" strokeWidth="2.4" fill="none" /><path d="M15 15l6 6" stroke="#333" strokeWidth="2.6" strokeLinecap="round" /></svg>
          <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 36, color: '#111' }}>{q.slice(0, n)}<span style={{ opacity: f % 30 < 15 ? 1 : 0 }}>|</span></div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
