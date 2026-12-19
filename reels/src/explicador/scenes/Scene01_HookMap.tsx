// Mapa institucional con fronteras reales (Natural Earth 1:50m): los países se encienden por grupos, la cámara
// viaja hacia un punto y una tarjeta da la métrica. Modos:
//  'gancho' – foco cerrado en un punto con interrogante;  'red' – la UE se enciende desde el origen + métrica;
//  'eee'    – se suman los países extra (EEE);             'fuera' – los países fuera del sistema se marcan en rojo.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { CameraRig } from '../animations/CameraRig';
import { ImpactFX } from '../components/ImpactFX';
import { C, T, SOMBRA, R } from '../theme/tokens';
import { entra, tween } from '../animations/easing';
import mapa from '../data/europa.json';

type Pais = { id: string; n: string; g: 'ue' | 'eee' | 'fuera' | 'otro'; d: string; c: [number, number] };
const PAISES = mapa.paises as Pais[];
const P = mapa.puntos as Record<string, [number, number]>;
const NOMBRE: Record<string, string> = { '020': 'Andorra', '756': 'Suiza', '826': 'Reino Unido', '578': 'Noruega', '352': 'Islandia', '438': 'Liechtenstein' };
const dist = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const VERDE = '#1E7E48', VERDE_L = '#2EC27E', AZUL = '#4F86F7';

export const Scene01_HookMap: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const modo: 'gancho' | 'red' | 'eee' | 'fuera' = p.modo || 'red';
  const origen = P[p.origen || 'Madrid']; const foco = P[p.foco || 'Andorra'];
  const zona = [(P.Andorra[0] + P.Suiza[0] + P['Reino Unido'][0]) / 3, (P.Andorra[1] + P.Suiza[1] + P['Reino Unido'][1]) / 3];
  const keys = modo === 'gancho'
    ? [{ t: 0, scale: 5.2, x: 540 - foco[0], y: 960 - foco[1] }, { t: Math.round(dur * 0.6), scale: 3.4, x: 540 - foco[0], y: 960 - foco[1] + 20 }, { t: dur, scale: 3.0, x: 540 - foco[0] + 10, y: 960 - foco[1] + 30 }]
    : modo === 'red' ? [{ t: 0, scale: 2.6, x: 540 - origen[0], y: 960 - origen[1] }, { t: Math.round(dur * 0.55), scale: 1.08, x: -20, y: 20 }, { t: dur, scale: 1.12, x: -20, y: 10 }]
      : modo === 'eee' ? [{ t: 0, scale: 1.1, x: -20, y: 10 }, { t: dur, scale: 1.35, x: 540 - P.Oslo[0] + 30, y: 960 - P.Oslo[1] + 200 }]
        : [{ t: 0, scale: 1.3, x: 0, y: 0 }, { t: Math.round(dur * 0.4), scale: 2.5, x: 540 - zona[0], y: 960 - zona[1] }, { t: dur, scale: 2.7, x: 540 - zona[0], y: 960 - zona[1] }];
  const tEee = 4, tFuera = 6;
  const relleno = (q: Pais, k: number) => {
    if (q.g === 'ue') {
      if (modo === 'gancho') return { c: '#22345F', o: 1 };
      const orden = dist(q.c, origen) / 900; const on = modo === 'red' ? tween(f, 4 + orden * 34, 12 + orden * 34) : 1;
      return { c: on > 0.5 ? VERDE : '#22345F', o: 0.55 + 0.45 * on, glow: on };
    }
    if (q.g === 'eee') { const on = modo === 'eee' ? tween(f, tEee + k % 3 * 6, tEee + 10 + k % 3 * 6) : modo === 'fuera' ? 1 : 0; return { c: on > 0.5 ? AZUL : '#22345F', o: 0.55 + 0.45 * on, glow: on }; }
    if (q.g === 'fuera') { const on = modo === 'fuera' ? tween(f, tFuera, tFuera + 10) : 0; return { c: on > 0.5 ? C.rojo : modo === 'gancho' && q.id === '020' ? '#9AA6BD' : '#22345F', o: 1, glow: on }; }
    return { c: '#18264A', o: 1 };
  };
  const metric = modo === 'red' ? entra(f, fps, beats.metrica ?? Math.round(dur * 0.5), 'leve') : 0;
  // Andorra es diminuta: un halo la hace visible a cualquier escala
  const halo = (n: string, col: string, on: number) => { const [x, y] = P[n]; return <circle key={n} cx={x} cy={y} r={7 + 3 * Math.sin(f / 7)} fill={col} opacity={on} stroke="#fff" strokeWidth={1.5} />; };
  return (
    <AbsoluteFill>
      <CameraRig keys={keys}>
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          <defs><filter id="brillo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter></defs>
          {PAISES.map((q, k) => { const r = relleno(q, k); return r.glow ? <path key={'g' + q.id + k} d={q.d} fill={r.c} opacity={0.5 * r.glow} filter="url(#brillo)" /> : null; })}
          {PAISES.map((q, k) => { const r = relleno(q, k); return <path key={q.id + k} d={q.d} fill={r.c} fillOpacity={r.o} stroke="#0B1530" strokeWidth={0.8} strokeLinejoin="round" />; })}
          {modo === 'gancho' && halo('Andorra', C.ambar2, 1)}
          {modo === 'eee' && halo('Vaduz', AZUL, tween(f, tEee + 6, tEee + 14))}
          {modo === 'fuera' && ['Andorra', 'Suiza'].map((n) => halo(n, C.rojo, tween(f, tFuera, tFuera + 10)))}
        </svg>
        {modo === 'gancho' && (
          <>
            <div style={{ position: 'absolute', left: foco[0] - 52, top: foco[1] - 50, width: 36, height: 36, borderRadius: 18, background: C.ambar2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.ui, fontWeight: 800, fontSize: 28, color: C.tinta, transform: `scale(${entra(f, fps, 6, 'golpe')})`, boxShadow: '0 4px 10px rgba(0,0,0,.5)' }}>?</div>
            <div style={{ position: 'absolute', left: foco[0] + 12, top: foco[1] - 4, fontFamily: T.ui, fontWeight: 800, fontSize: 12, color: '#fff', opacity: tween(f, 10, 18), textShadow: '0 1px 4px #000' }}>Andorra</div>
            <div style={{ position: 'absolute', left: foco[0] - 70, top: foco[1] + 16, fontFamily: T.ui, fontWeight: 700, fontSize: 9, color: '#9fb0d6', opacity: tween(f, 14, 22) }}>ESPAÑA</div>
            <div style={{ position: 'absolute', left: foco[0] + 14, top: foco[1] - 34, fontFamily: T.ui, fontWeight: 700, fontSize: 9, color: '#9fb0d6', opacity: tween(f, 14, 22) }}>FRANCIA</div>
          </>
        )}
        {(modo === 'eee' || modo === 'fuera') && PAISES.filter((q) => (modo === 'eee' ? q.g === 'eee' : q.g === 'fuera')).map((q, k) => {
          const pt = q.id === '020' ? P.Andorra : q.id === '756' ? P.Suiza : q.id === '438' ? P.Vaduz : q.c;
          const on = tween(f, (modo === 'eee' ? tEee : tFuera) + 6 + k * 5, (modo === 'eee' ? tEee : tFuera) + 14 + k * 5);
          const fs = modo === 'fuera' ? 13 : 20;
          return <div key={q.id} style={{ position: 'absolute', left: pt[0] + 8, top: pt[1] - fs, fontFamily: T.ui, fontWeight: 800, fontSize: fs, color: '#fff', background: modo === 'fuera' ? C.rojo : AZUL, padding: '1px 6px', borderRadius: 5, opacity: on, transform: `scale(${0.6 + 0.4 * on})`, transformOrigin: 'left center', whiteSpace: 'nowrap' }}>{NOMBRE[q.id] || q.n}</div>;
        })}
      </CameraRig>
      {modo === 'gancho' && <ImpactFX en={6} x={540} y={960} color={C.ambar2} />}
      {modo === 'red' && (
        <div style={{ position: 'absolute', left: 70, right: 200, top: 1360, background: C.tarjeta, borderRadius: R.l, padding: '24px 32px', boxShadow: SOMBRA.flotante, transform: `translateY(${(1 - metric) * 220}px)`, opacity: metric, display: 'flex', alignItems: 'center', gap: 26 }}>
          <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 92, color: VERDE, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>+0 €</div>
          <div style={{ fontFamily: T.ui, fontWeight: 600, fontSize: 32, color: C.tinta2, lineHeight: 1.2 }}>de recargo por usar el móvil en otro país de la UE</div>
        </div>
      )}
      {modo === 'eee' && <div style={{ position: 'absolute', left: 70, right: 200, top: 1380, display: 'flex', justifyContent: 'center' }}><div style={{ background: AZUL, color: '#fff', fontFamily: T.ui, fontWeight: 800, fontSize: 38, padding: '16px 32px', borderRadius: R.pill, boxShadow: SOMBRA.flotante, transform: `scale(${entra(f, fps, tEee + 18, 'leve')})` }}>+ Noruega, Islandia y Liechtenstein</div></div>}
      {modo === 'fuera' && (
        <div style={{ position: 'absolute', left: 70, right: 200, top: 1380, display: 'flex', justifyContent: 'center' }}><div style={{ background: C.rojo, color: '#fff', borderRadius: R.pill, padding: '16px 32px', fontFamily: T.ui, fontWeight: 800, fontSize: 38, whiteSpace: 'nowrap', transform: `scale(${entra(f, fps, beats.etiqueta ?? 30, 'leve')})`, boxShadow: SOMBRA.flotante }}>No están en la UE</div></div>
      )}
      {modo === 'fuera' && <ImpactFX en={tFuera + 4} x={540} y={960} color={C.rojo} tam={260} />}
    </AbsoluteFill>
  );
};
