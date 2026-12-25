// Escenas «referencia» para el Reel de prueba de Google Spain (22-12-2026): buscador, recorte en la mesa,
// viaje Madrid → Luxemburgo, sentencia, tijeras sobre los resultados y balanza público/particular.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { Detras } from '../components/Ambiente';
import { CameraRig } from '../animations/CameraRig';
import { entra, tween, clamp, rnd, easeInOutCubic, shake } from '../animations/easing';
import { Caja, Bandera, Arbol, Pajaros, iso } from '../components/Iso';
import { Hoja } from '../components/Hoja';
import { RC } from './RefScenes';

const UI = "'Inter', sans-serif";
const SERIF = "'Instrument Serif', serif";
const MADERA = 'radial-gradient(90% 70% at 50% 45%, #E2C597, #C9A46E 80%)';
const VETAS = 'repeating-linear-gradient(92deg, rgba(120,80,30,.10) 0 2px, transparent 2px 23px), repeating-linear-gradient(88deg, rgba(255,240,210,.12) 0 1px, transparent 1px 41px)';
const NAVY = `radial-gradient(80% 55% at 50% 50%, ${RC.navy2}, ${RC.navy} 75%)`;

const Lupa: React.FC<{ c?: string; s?: number }> = ({ c = RC.navy, s = 44 }) => <svg width={s} height={s} viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" stroke={c} strokeWidth="2.6" fill="none" /><path d="M15 15l6 6" stroke={c} strokeWidth="2.8" strokeLinecap="round" /></svg>;
const Pill: React.FC<{ t: string; c?: string; s?: number; style?: React.CSSProperties }> = ({ t, c = RC.verde, s = 28, style }) => <div style={{ display: 'inline-block', fontFamily: UI, fontWeight: 800, fontSize: s, color: '#fff', background: c, borderRadius: 999, padding: `${s * 0.18}px ${s * 0.6}px`, ...style }}>{t}</div>;
const Resultado: React.FC<{ titulo: string; url: string; on?: number; marca?: boolean; style?: React.CSSProperties }> = ({ titulo, url, on = 1, marca, style }) => (
  <div style={{ background: '#fff', borderRadius: 18, padding: '20px 26px', boxShadow: marca ? '0 0 0 5px #1E8E3E, 0 16px 34px rgba(20,30,60,.22)' : '0 8px 20px rgba(20,30,60,.10)', fontFamily: UI, opacity: on, ...style }}>
    <div style={{ fontSize: 20, color: '#4A6A3A' }}>{url}</div>
    <div style={{ fontWeight: 700, fontSize: 30, color: '#1A3FA8', marginTop: 4, lineHeight: 1.2 }}>{titulo}</div>
    <div style={{ height: 12, background: '#D5DAE3', borderRadius: 6, width: '86%', marginTop: 12 }} /><div style={{ height: 12, background: '#D5DAE3', borderRadius: 6, width: '58%', marginTop: 8 }} />
  </div>
);

// ── 1. Buscador: se teclea «Tu nombre» y aparecen resultados; uno es de 1998 ───────────────────────
export const RefBuscador: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const q = (p.q as string) || 'Tu nombre'; const n = Math.floor(interpolate(f, [6, 6 + q.length * 2.2], [0, q.length], clamp));
  const tR = beats.resultado ?? Math.round(dur * 0.55);
  const res = [{ t: 'Perfil profesional', u: 'red-social.example' }, { t: 'Subasta de inmuebles por deudas', u: 'hemeroteca · enero de 1998' }, { t: 'Fotos del colegio', u: 'antiguos-alumnos.example' }, { t: 'Lista de admitidos', u: 'convocatorias.example' }];
  const foco = tween(f, tR, tR + 18, 0, 1, easeInOutCubic);
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 960, top: 1500 + rnd(i + 3) * 300, transform: `rotate(${(rnd(i + 5) - 0.5) * 60}deg) scale(${0.45 + rnd(i + 2) * 0.3})`, opacity: 0.7 }}><Hoja w={120} lineas={4} /></div>)}
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.3, y: 95 }, { t: Math.round(fps * 1.2), scale: 1.2, y: 75 }, { t: tR, scale: 1.0, y: 0 }, { t: tR + 18, scale: 1.1, y: 20 }, { t: dur, scale: 1.14, y: 10 }]}>
        <div style={{ position: 'absolute', left: 90, right: 230, top: 520, height: 110, borderRadius: 999, background: '#fff', border: `5px solid ${RC.navy}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 28px', fontFamily: UI, transform: `scale(${0.94 + 0.06 * entra(f, fps, 0, 'leve')})` }}>
          <Lupa />
          <div style={{ fontWeight: 700, fontSize: 40, color: RC.tinta, flex: 1 }}>{q.slice(0, n)}<span style={{ opacity: f % 30 < 15 ? 1 : 0 }}>|</span></div>
        </div>
        {res.map((r, k) => { const e = entra(f + 14, fps, k * 5); const dim = k === 1 ? 1 : 1 - foco * 0.7; return (
          <Resultado key={k} titulo={r.t} url={r.u} marca={k === 1 && f >= tR} on={e * dim} style={{ position: 'absolute', left: 90, right: 230, top: 680 + k * 200, transform: `translateY(${(1 - e) * 60}px) scale(${k === 1 ? 1 + foco * 0.06 : 1})` }} />); })}
        {f >= tR && <Pill t="1998" c={RC.verde} s={34} style={{ position: 'absolute', left: 640, top: 855, transform: `scale(${entra(f, fps, tR, 'golpe')}) rotate(6deg)` }} />}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 2. Recorte de periódico en la mesa: anuncio de 1998, sello «resuelto», y vuelve a salir ─────────
export const RefRecorte: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tRes = beats.resuelto ?? Math.round(dur * 0.55), tG = beats.google ?? Math.round(dur * 0.8);
  const sello = f >= tRes ? interpolate(f, [tRes, tRes + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0;
  const circ = tween(f, 18, 40);
  const g = entra(f, fps, tG, 'leve');
  const sh = shake(f, tRes, 3, 8, 10);
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} />
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.25, y: 120, rot: -3 }, { t: tRes, scale: 1.05, y: 20, rot: -1 }, { t: dur, scale: 0.98, y: -10, rot: 0 }]}>
        <div style={{ position: 'absolute', left: 780, top: 1250, width: 200, height: 200, borderRadius: '50%', boxShadow: 'inset 0 0 0 24px #F1E6D1, 0 6px 14px rgba(0,0,0,.2)', background: '#F6EEDD', border: '14px solid rgba(110,70,30,.25)' }} />
        <div style={{ position: 'absolute', left: 120, top: 520, width: 640, height: 820, background: '#F3EBD8', boxShadow: '0 3px 3px rgba(0,0,0,.1), 0 22px 44px rgba(60,40,10,.3)', transform: `rotate(-2deg) translate(${sh.x}px, ${sh.y}px)`, padding: 40, fontFamily: SERIF, color: '#2a2219' }}>
          <div style={{ fontSize: 30, letterSpacing: '.2em', textAlign: 'center', borderBottom: '3px double #2a2219', paddingBottom: 10 }}>ANUNCIOS OFICIALES</div>
          <div style={{ fontFamily: UI, fontSize: 22, color: '#6b5d48', textAlign: 'center', marginTop: 8 }}>Enero de 1998</div>
          <div style={{ fontSize: 66, lineHeight: 1.05, marginTop: 34, textAlign: 'center' }}>Subasta de inmuebles</div>
          <div style={{ fontSize: 30, textAlign: 'center', marginTop: 10, fontStyle: 'italic' }}>por deudas con la Seguridad Social</div>
          {Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ height: 12, background: '#C9BEA6', margin: '18px 0', width: `${60 + ((i * 37) % 38)}%` }} />)}
        </div>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          <ellipse cx={440} cy={765} rx={310} ry={100} fill="none" stroke="#D6304A" strokeWidth={9} strokeLinecap="round" strokeDasharray={1500} strokeDashoffset={1500 * (1 - circ)} transform="rotate(-4 440 765)" />
        </svg>
        <div style={{ position: 'absolute', left: 560, top: 470, width: 230, height: 50, background: 'rgba(240,230,200,.8)', transform: 'rotate(8deg)' }} />
        {sello > 0 && <div style={{ position: 'absolute', left: 250, top: 960, border: '10px solid #1E8E3E', color: '#1E8E3E', fontFamily: UI, fontWeight: 900, fontSize: 84, padding: '4px 30px', borderRadius: 14, transform: `rotate(-10deg) scale(${sello})`, background: 'rgba(255,255,255,.55)' }}>RESUELTO</div>}
        {g > 0.01 && <Resultado titulo="Subasta de inmuebles por deudas" url="hemeroteca · enero de 1998" marca style={{ position: 'absolute', left: 140, right: 250, top: 1160, transform: `translateY(${(1 - g) * 300}px) rotate(${-3 + g * 2}deg)` }} />}
        {g > 0.01 && <Pill t="Sigue saliendo" c="#D6304A" s={30} style={{ position: 'absolute', left: 520, top: 1120, transform: `scale(${entra(f, fps, tG + 8, 'golpe')})` }} />}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 3. Viaje: Madrid → Luxemburgo, con un expediente que recorre la línea ───────────────────────────
const SEDES = [
  { x: 0, nombre: 'Agencia de Protección de Datos', lugar: 'Madrid', tipo: 'agencia' },
  { x: 460, nombre: 'Audiencia Nacional', lugar: 'Madrid', tipo: 'audiencia' },
  { x: 1180, nombre: 'Tribunal de Justicia', lugar: 'Luxemburgo', tipo: 'tribunal' },
];
export const Sede: React.FC<{ tipo: string; f: number }> = ({ tipo, f }) => {
  if (tipo === 'agencia') return <g><Caja x={-60} y={-50} w={120} d={100} h={120} c="#D8DCE3" ventanas={{ filas: 5, cols: 4, color: '#7FA6CF' }} /><Bandera x={40} y={-30} z={120} f={f} tipo="es" /></g>;
  if (tipo === 'audiencia') return <g><Caja x={-80} y={-60} w={160} d={120} h={40} c="#E8E2D2" ventanas={{ filas: 1, cols: 6 }} /><Caja x={-50} y={-40} w={100} d={80} h={130} c="#D9CDB4" ventanas={{ filas: 5, cols: 3, color: '#8A7550' }} /><Bandera x={0} y={40} z={40} f={f} tipo="es" /></g>;
  return <g><Caja x={-90} y={-60} w={180} d={120} h={40} c="#E8E2D2" ventanas={{ filas: 1, cols: 7 }} /><Caja x={-70} y={-40} w={50} d={50} h={190} c="#C8A85A" ventanas={{ filas: 9, cols: 2, color: '#7A6430' }} /><Caja x={20} y={-40} w={50} d={50} h={190} c="#C8A85A" ventanas={{ filas: 9, cols: 2, color: '#7A6430' }} /><Bandera x={0} y={50} z={40} f={f} /></g>;
};
// Barrio de relleno alrededor de la ruta (edificios neutros y árboles), sin pisar las tres sedes
const CIUDAD = (() => {
  const out: { x: number; y: number; h: number; c: string; arbol: boolean }[] = [];
  for (let i = -7; i <= 9; i++) for (let j = -8; j <= 8; j++) {
    const x = i * 170, y = j * 170, [a, c] = iso(x, y), px = 840 + a, py = 1170 + c;
    const cerca = SEDES.some((s) => Math.abs(px - (300 + s.x * 0.92)) < 235 && py - (1150 + s.x * 0.18) > -190 && py - (1150 + s.x * 0.18) < 330);
    const ruta = Math.abs(py - (1150 + ((px - 300) / 0.92) * 0.18)) < 70;
    if (cerca || ruta || px < -500 || px > 2200 || rnd(i * 31 + j * 7 + 400) < 0.12) continue;
    out.push({ x, y, h: 45 + rnd(i * 13 + j * 5 + 90) * 110, c: ['#DDE3EC', '#D3DBE7', '#E6E3DA', '#CBD6E6'][Math.floor(rnd(i * 3 + j * 11 + 50) * 4)], arbol: rnd(i * 17 + j * 3 + 200) < 0.25 });
  }
  return out.sort((a, b) => a.x + a.y - (b.x + b.y));
})();
export const RefViaje: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tL = beats.luxemburgo ?? Math.round(dur * 0.6);
  const pos = (k: number): [number, number] => [300 + SEDES[k].x * 0.92, 1150 + SEDES[k].x * 0.18];
  const foco = (k: number) => { const [x, y] = pos(k); return { x: 540 - x, y: 960 - y + 100 }; };
  const mid = { scale: 0.6, x: 540 - (pos(0)[0] + pos(2)[0]) / 2, y: 960 - (pos(0)[1] + pos(2)[1]) / 2 + 60 };
  const keys = [{ t: 0, scale: 1.55, ...foco(0) }, { t: Math.round(tL * 0.45), scale: 1.5, ...foco(1) }, { t: tL, scale: 1.6, ...foco(2) }, { t: tL + 20, ...foco(2), scale: 1.65 }, { t: dur, ...mid }];
  const viaje = tween(f, 4, tL, 0, 1, easeInOutCubic);
  const seg = viaje < 0.45 ? viaje / 0.45 : 1 + (viaje - 0.45) / 0.55;
  const k0 = Math.min(1, Math.floor(seg)); const fr = seg - k0;
  const [ax, ay] = pos(k0), [bx, by] = pos(Math.min(2, k0 + 1));
  const dx = ax + (bx - ax) * fr, dy = ay + (by - ay) * fr - 260 - Math.sin(fr * Math.PI) * 120;
  return (
    <AbsoluteFill style={{ background: RC.claro }}>
      <Detras />
      <CameraRig centro={450} keys={keys}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          <path d={`M${pos(0)[0]} ${pos(0)[1]} L${pos(1)[0]} ${pos(1)[1]} L${pos(2)[0]} ${pos(2)[1]}`} stroke="#9AA3B5" strokeWidth={6} strokeDasharray="18 16" fill="none" />
          {CIUDAD.map((b, k) => { const [a, c] = iso(b.x, b.y); return <g key={'c' + k} transform={`translate(${840 + a} ${1170 + c})`} opacity={0.75}>{b.arbol ? <Arbol x={0} y={0} s={1.1} /> : <Caja x={-45} y={-40} w={90} d={80} h={b.h} c={b.c} ventanas={{ filas: Math.max(1, Math.round(b.h / 28)), cols: 3, color: '#AFC0D6' }} />}</g>; })}
          {SEDES.map((s, k) => { const [x, y] = pos(k); const sl = [iso(-130, -110), iso(130, -110), iso(130, 110), iso(-130, 110)].map(([a, b]) => `${x + a},${y + b}`).join(' '); return <polygon key={'s' + k} points={sl} fill="#DCE2EA" />; })}
          {SEDES.map((s, k) => { const [x, y] = pos(k); return <g key={k} transform={`translate(${x} ${y})`}><Arbol x={-120} y={60} /><Arbol x={110} y={-90} s={0.9} /><Sede tipo={s.tipo} f={f} /></g>; })}
          <Pajaros f={f} x={pos(1)[0] - 200} y={pos(1)[1] - 460} />
        </svg>
        {SEDES.map((s, k) => { const [x, y] = pos(k); const o = entra(f, fps, k === 2 ? tL - 6 : 4 + k * Math.round(tL * 0.4), 'ui'); return (
          <div key={'l' + k} style={{ position: 'absolute', left: x - 170, top: y + 120, width: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o }}>
            <div style={{ background: '#fff', border: '1.5px solid #C9D0DC', borderRadius: 8, padding: '8px 14px', fontFamily: UI, textAlign: 'center', boxShadow: '0 4px 10px rgba(20,30,60,.08)' }}>
              <div style={{ fontWeight: 700, fontSize: 24, color: RC.tinta }}>{s.nombre}</div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#fff', background: RC.verde, borderRadius: 4, padding: '0 8px', display: 'inline-block', marginTop: 4 }}>{s.lugar}</div>
            </div>
          </div>); })}
        <div style={{ position: 'absolute', left: dx - 90, top: dy - 110, transform: `rotate(${Math.sin(f / 9) * 6}deg)` }}><Hoja w={180} titulo="Expediente" sub="Costeja" lineas={4} /></div>
      </CameraRig>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 560, background: 'linear-gradient(rgba(233,237,242,.96) 0 72%, rgba(233,237,242,0))' }} />
    </AbsoluteFill>
  );
};

// ── 4. Sentencia: hoja grande, sello «el buscador responde» ─────────────────────────────────────────
export const RefSentencia: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tR = beats.responde ?? Math.round(dur * 0.5);
  const e = entra(f, fps, 0, 'leve');
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      {Array.from({ length: 16 }).map((_, i) => { const a = rnd(i) * Math.PI * 2 + f / 90; const r = 430 + rnd(i + 3) * 200; return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * r - 50, top: 980 + Math.sin(a) * r * 1.2 - 60, transform: `scale(${0.4 + rnd(i + 2) * 0.3}) rotate(${f * (rnd(i) - 0.5) * 3}deg)`, opacity: 0.55 }}><Hoja w={100} lineas={4} /></div>; })}
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.3, y: 140, rot: 4 }, { t: tR, scale: 1.05, y: 20, rot: 0 }, { t: dur, scale: 1.12, y: 0, rot: -1 }]}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}><g transform={`translate(560 ${1640 + (1 - e) * 300}) scale(3.1)`}><Sede tipo="tribunal" f={f} /></g></svg>
        {[-13, 11, -6].map((g, k) => <div key={k} style={{ position: 'absolute', left: 210 + g * 9, top: 535, transformOrigin: '50% 90%', transform: `rotate(${g * tween(f, 6 + k * 4, 24 + k * 4, 0, 1, Easing.out(Easing.back(1.4)))}deg)`, filter: 'brightness(.86)' }}><Hoja w={560} titulo=" " lineas={17} /></div>)}
        <div style={{ position: 'absolute', left: 210, top: 520, transform: `translateY(${(1 - e) * 400}px) rotate(${-2 + e * 1}deg)` }}><Hoja w={560} titulo="Sentencia" sub="Tribunal de Justicia de la UE · 13 de mayo de 2014" destacado="Asunto C-131/12" lineas={11} /></div>
        {f >= tR - 2 && <div style={{ position: 'absolute', left: 150, top: 1180, transform: `scale(${entra(f, fps, tR - 2, 'golpe')}) rotate(-4deg)` }}><Pill t="El buscador responde" s={46} /></div>}
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 5. Tijeras sobre la página de resultados: se recorta el enlace, la noticia sigue ────────────────
export const RefTijeras: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tC = beats.corta ?? Math.round(dur * 0.25), tS = beats.sigue ?? Math.round(dur * 0.6);
  const corte = tween(f, tC - 16, tC, 0, 1, (x) => x);
  const sube = tween(f, tC + 2, tC + 22, 0, 1, easeInOutCubic);
  const abre = corte < 1 && corte > 0 ? 12 * Math.abs(Math.sin(f / 2.2)) + 4 : 14;
  const sigue = entra(f, fps, tS, 'leve');
  return (
    <AbsoluteFill style={{ background: MADERA }}>
      <AbsoluteFill style={{ backgroundImage: VETAS }} />
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.2, y: 70, rot: -2 }, { t: tS, scale: 1.12, y: 30, rot: 0 }, { t: dur, scale: 1.06, y: 10, rot: 1 }]}>
        {/* solicitud de retirada: se marca sola */}
        <div style={{ position: 'absolute', left: 190, top: 1115, width: 600, background: '#fff', padding: '26px 32px', boxShadow: '0 22px 44px rgba(60,40,10,.3)', fontFamily: UI, color: RC.tinta, transform: `rotate(3deg) translateY(${(1 - entra(f, fps, 6, 'leve')) * 500}px)` }}>
          <div style={{ fontWeight: 800, fontSize: 32, borderBottom: `5px solid ${RC.navy}`, paddingBottom: 10 }}>Solicitud de retirada</div>
          {['Enlace que sale con mi nombre', 'Por qué ya no es pertinente'].map((t, k) => { const m = entra(f, fps, tC + 8 + k * 16, 'golpe'); return (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, fontWeight: 700, fontSize: 28 }}>
              <div style={{ width: 42, height: 42, border: `4px solid ${RC.navy}`, borderRadius: 8, display: 'grid', placeItems: 'center' }}><svg width={34} height={34} viewBox="0 0 24 24" style={{ transform: `scale(${m})` }}><path d="M4 12 L10 18 L21 5" stroke={RC.verde} strokeWidth={5} fill="none" strokeLinecap="round" /></svg></div>{t}</div>); })}
        </div>
        <div style={{ position: 'absolute', left: 470, top: 560, width: 340, zIndex: 3, opacity: sigue > 0.01 ? 1 : 0, transform: `rotate(5deg) translateX(${(1 - sigue) * 900}px)` }}>
          <div style={{ background: '#F3EBD8', padding: 26, boxShadow: '0 18px 36px rgba(60,40,10,.3)', fontFamily: SERIF, color: '#2a2219' }}>
            <div style={{ fontSize: 20, letterSpacing: '.18em', textAlign: 'center', borderBottom: '2px double #2a2219', paddingBottom: 6 }}>ANUNCIOS OFICIALES</div>
            <div style={{ fontSize: 40, textAlign: 'center', marginTop: 14, lineHeight: 1.05 }}>Subasta de inmuebles</div>
            {Array.from({ length: 7 }).map((_, i) => <div key={i} style={{ height: 9, background: '#C9BEA6', margin: '12px 0', width: `${60 + ((i * 37) % 38)}%` }} />)}
          </div>
          <Pill t="Sigue publicada" s={30} style={{ marginTop: 16 }} />
        </div>
        <div style={{ position: 'absolute', left: 260, top: 640, width: 560, background: '#fff', padding: 28, boxShadow: '0 22px 44px rgba(60,40,10,.28)', transform: `rotate(-2deg) translateX(${-sigue * 170}px)`, fontFamily: UI }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, border: `3px solid ${RC.navy}`, borderRadius: 999, padding: '8px 16px' }}><Lupa s={30} /><span style={{ fontWeight: 700, fontSize: 26, color: RC.tinta }}>Tu nombre</span></div>
          {['Perfil profesional', 'Subasta de inmuebles por deudas', 'Fotos del colegio'].map((t, k) => (
            <div key={t} style={{ marginTop: 24, padding: '14px 16px', border: k === 1 ? '3px dashed #9AA3B5' : 'none', transform: k === 1 ? `translate(${sube * 220}px, ${-sube * 380}px) rotate(${sube * 14}deg)` : `translateY(${k === 2 ? -sube * 110 : 0}px)`, opacity: k === 1 ? 1 - sube * 0.85 : 1, background: '#fff' }}>
              <div style={{ fontWeight: 700, fontSize: 26, color: '#1A3FA8' }}>{t}</div>
              <div style={{ height: 10, background: '#D5DAE3', borderRadius: 5, width: '80%', marginTop: 10 }} />
            </div>))}
        </div>
        <svg width={170} height={170} viewBox="-80 -80 160 160" style={{ position: 'absolute', left: interpolate(corte, [0, 1], [180, 760]) - 85, top: 905 - 85, filter: 'drop-shadow(4px 8px 6px rgba(0,0,0,.35))', opacity: 1 - sube }}>
          <g transform={`rotate(${abre})`}><path d="M0 0 L70 -6 L70 2 Z" fill="#C9CED6" stroke="#8A919C" /><circle cx={-34} cy={-16} r={16} fill="none" stroke="#1C1F26" strokeWidth={9} /></g>
          <g transform={`rotate(${-abre})`}><path d="M0 0 L70 6 L70 -2 Z" fill="#B9BFC8" stroke="#8A919C" /><circle cx={-34} cy={16} r={16} fill="none" stroke="#1C1F26" strokeWidth={9} /></g>
          <circle r={4} fill="#555" />
        </svg>
      </CameraRig>
    </AbsoluteFill>
  );
};

// ── 6. Balanza: particular frente a papel público ───────────────────────────────────────────────────
export const RefBalanza: React.FC<EscenaProps> = ({ dur, beats, fps }) => {
  const f = useCurrentFrame();
  const tP = beats.publico ?? Math.round(dur * 0.4);
  const inc = tween(f, tP, tP + 20, 0, -12, Easing.out(Easing.back(1.4)));
  const Tarjeta = ({ x, titulo, nivel, c, on }: any) => <div style={{ position: 'absolute', left: x, top: 0, width: 300, background: '#fff', borderRadius: 22, padding: '22px 20px', textAlign: 'center', fontFamily: UI, boxShadow: '0 14px 30px rgba(0,0,0,.25)', opacity: on }}>
    <svg width={110} height={130} viewBox="0 0 60 70"><path d="M30 4 L54 14 L54 34 C54 52 30 64 30 64 C30 64 6 52 6 34 L6 14Z" fill={c} opacity={nivel} /><path d="M30 4 L54 14 L54 34 C54 52 30 64 30 64 C30 64 6 52 6 34 L6 14Z" fill="none" stroke={c} strokeWidth={3} /></svg>
    <div style={{ fontWeight: 800, fontSize: 32, color: RC.tinta, marginTop: 8 }}>{titulo}</div></div>;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Detras />
      <CameraRig centro={450} keys={[{ t: 0, scale: 1.2, y: 100 }, { t: tP, scale: 1.05, y: 20 }, { t: dur, scale: 1.12, y: 0 }]}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          <rect x={520} y={700} width={20} height={600} fill="#9DB4FF" /><rect x={400} y={1290} width={260} height={30} rx={10} fill="#9DB4FF" />
          <g transform={`rotate(${inc} 530 700)`}><rect x={160} y={690} width={740} height={18} rx={9} fill="#fff" /><circle cx={530} cy={700} r={20} fill="#fff" /></g>
        </svg>
        <div style={{ position: 'absolute', left: 0, top: 760 + Math.sin((inc * Math.PI) / 180) * -370, width: 1080, transform: 'translateX(0)' }}><Tarjeta x={90} titulo="Particular" nivel={1} c={RC.verde} on={entra(f, fps, 4)} /></div>
        <div style={{ position: 'absolute', left: 0, top: 760 + Math.sin((inc * Math.PI) / 180) * 370, width: 1080 }}><Tarjeta x={560} titulo="Papel público" nivel={0.3} c="#F5A524" on={entra(f, fps, tP - 6)} /></div>
        {f >= tP + 10 && <div style={{ position: 'absolute', left: 560, top: 1210 + Math.sin((inc * Math.PI) / 180) * 370, transform: `scale(${entra(f, fps, tP + 10, 'golpe')})` }}><Pill t="menos protección" c="#D6304A" s={30} /></div>}
      </CameraRig>
    </AbsoluteFill>
  );
};
