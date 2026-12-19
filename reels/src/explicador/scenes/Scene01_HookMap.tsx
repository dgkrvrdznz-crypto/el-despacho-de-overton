// Apertura / mapa institucional: nodos luminosos de capitales, cámara que se acerca a un punto y métrica principal.
// modos: 'gancho' (foco en un punto con interrogante), 'red' (la red se enciende desde el origen + métrica),
//        'fuera' (los puntos fuera del sistema se marcan en rojo con etiqueta).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { CameraRig, focusRect } from '../animations/CameraRig';
import { ConnectorSvg } from '../components/ConnectorSvg';
import { ImpactFX } from '../components/ImpactFX';
import { C, T, SOMBRA, R } from '../theme/tokens';
import { entra, tween, rnd } from '../animations/easing';

type Nodo = { n: string; lon: number; lat: number; g: 'ue' | 'eee' | 'fuera' };
// Capitales (aprox.): proyección simple centrada en Europa
const NODOS: Nodo[] = ([
  ['Lisboa', -9.14, 38.72], ['Madrid', -3.7, 40.42], ['París', 2.35, 48.86], ['Bruselas', 4.35, 50.85], ['Ámsterdam', 4.9, 52.37], ['Luxemburgo', 6.13, 49.61],
  ['Berlín', 13.4, 52.52], ['Copenhague', 12.57, 55.68], ['Estocolmo', 18.07, 59.33], ['Helsinki', 24.94, 60.17], ['Tallin', 24.75, 59.44], ['Riga', 24.11, 56.95],
  ['Vilna', 25.28, 54.69], ['Varsovia', 21.01, 52.23], ['Praga', 14.42, 50.08], ['Viena', 16.37, 48.21], ['Bratislava', 17.11, 48.15], ['Budapest', 19.04, 47.5],
  ['Liubliana', 14.51, 46.06], ['Zagreb', 15.98, 45.81], ['Roma', 12.5, 41.9], ['La Valeta', 14.51, 35.9], ['Atenas', 23.73, 37.98], ['Nicosia', 33.36, 35.17],
  ['Sofía', 23.32, 42.7], ['Bucarest', 26.1, 44.43], ['Dublín', -6.26, 53.35],
] as [string, number, number][]).map(([n, lon, lat]) => ({ n, lon, lat, g: 'ue' as const }))
  .concat([['Oslo', 10.75, 59.91], ['Reikiavik', -21.94, 64.15], ['Vaduz', 9.52, 47.14]].map(([n, lon, lat]) => ({ n: n as string, lon: lon as number, lat: lat as number, g: 'eee' as const })))
  .concat([['Andorra', 1.52, 42.51], ['Suiza', 7.45, 46.95], ['Reino Unido', -0.13, 51.51]].map(([n, lon, lat]) => ({ n: n as string, lon: lon as number, lat: lat as number, g: 'fuera' as const })));

export const pos = (lon: number, lat: number): [number, number] => [80 + (lon + 23) * 16.4, 1330 - (lat - 34) * 25.5];

export const Scene01_HookMap: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const modo: 'gancho' | 'red' | 'fuera' = p.modo || 'red';
  const foco = NODOS.find((x) => x.n === (p.foco || 'Andorra'))!; const [fx, fy] = pos(foco.lon, foco.lat);
  const origen = pos(-3.7, 40.42);
  const incluyeEEE = modo !== 'gancho' && (p.eee ?? true);
  const keys = modo === 'gancho'
    ? [focusRect({ x: fx - 90, y: fy - 160, w: 180, h: 320 }, 0, 1.0), { t: Math.round(dur * 0.55), scale: 1.5, x: 540 - fx, y: 960 - fy - 40 }, { t: dur, scale: 1.28, x: 540 - fx + 60, y: 960 - fy - 20 }]
    : modo === 'fuera'
      ? [{ t: 0, scale: 1.05, x: 0, y: 0 }, { t: Math.round(dur * 0.35), scale: 1.85, x: 540 - pos(3, 46.5)[0], y: 960 - pos(3, 46.5)[1] }, { t: dur, scale: 1.95, x: 540 - pos(3, 46.5)[0], y: 960 - pos(3, 46.5)[1] }]
      : [{ t: 0, scale: 1.25, x: 540 - origen[0], y: 960 - origen[1] }, { t: Math.round(dur * 0.4), scale: 1.0, x: 0, y: 0 }, { t: dur, scale: 1.06, x: 0, y: -20 }];
  const ueOn = (k: number) => (modo === 'gancho' ? 0.35 : tween(f, 6 + k * 1.4, 14 + k * 1.4));
  const eeeT = beats.eee ?? Math.round(dur * 0.7);
  const metric = modo === 'red' ? entra(f, fps, beats.metrica ?? 20, 'leve') : 0;
  return (
    <AbsoluteFill>
      <CameraRig keys={keys}>
        {/* retícula geográfica */}
        <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: 8 }).map((_, i) => { const y = pos(0, 36 + i * 4)[1]; return <line key={'a' + i} x1={0} x2={1080} y1={y} y2={y} stroke="rgba(255,255,255,.06)" />; })}
          {Array.from({ length: 12 }).map((_, i) => { const x = pos(-20 + i * 5, 0)[0]; return <line key={'b' + i} y1={300} y2={1600} x1={x} x2={x} stroke="rgba(255,255,255,.06)" />; })}
        </svg>
        {modo === 'red' && NODOS.filter((n) => n.g === 'ue' && n.n !== 'Madrid').map((n, k) => <ConnectorSvg key={n.n} de={origen} a={pos(n.lon, n.lat)} p={tween(f, 4 + k * 1.4, 18 + k * 1.4)} color="rgba(46,194,126,.35)" ancho={2.5} flecha={false} curva={0.12} />)}
        {modo === 'red' && incluyeEEE && NODOS.filter((n) => n.g === 'eee').map((n, k) => <ConnectorSvg key={n.n} de={origen} a={pos(n.lon, n.lat)} p={tween(f, eeeT + k * 4, eeeT + 16 + k * 4)} color="rgba(120,170,255,.55)" ancho={3} flecha={false} curva={0.15} discontinua />)}
        {NODOS.map((n, k) => {
          const [x, y] = pos(n.lon, n.lat);
          let col = '#2EC27E', on = ueOn(k), r = 9, etiqueta = false;
          if (n.g === 'eee') { col = '#78AAFF'; on = modo === 'red' ? tween(f, eeeT + (k - 27) * 4, eeeT + 10 + (k - 27) * 4) : 0.25; etiqueta = modo === 'red' && on > 0.5; }
          if (n.g === 'fuera') { col = modo === 'fuera' ? C.rojo : '#9AA6BD'; on = modo === 'fuera' ? tween(f, 18 + (k - 30) * 8, 26 + (k - 30) * 8) : n === foco ? 1 : 0.3; r = 12; etiqueta = modo === 'fuera' || (modo === 'gancho' && n === foco); }
          const pulso = 1 + 0.25 * Math.sin((f + rnd(k) * 60) / 8);
          return (
            <React.Fragment key={n.n}>
              <div style={{ position: 'absolute', left: x - r * 3, top: y - r * 3, width: r * 6, height: r * 6, borderRadius: '50%', background: `radial-gradient(circle, ${col}88, transparent 65%)`, opacity: on, transform: `scale(${pulso})` }} />
              <div style={{ position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: col, opacity: 0.25 + 0.75 * on, boxShadow: `0 0 14px ${col}` }} />
              {etiqueta && <div style={{ position: 'absolute', left: x + 18, top: y - 20, fontFamily: T.ui, fontWeight: 700, fontSize: modo === 'gancho' ? 30 : 24, color: C.tintaClara, opacity: on, whiteSpace: 'nowrap', textShadow: '0 2px 8px #000' }}>{n.n}</div>}
            </React.Fragment>
          );
        })}
        {modo === 'gancho' && (
          <div style={{ position: 'absolute', left: fx - 70, top: fy - 230, width: 140, height: 140, borderRadius: 70, background: C.ambar2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.ui, fontWeight: 800, fontSize: 96, color: C.tinta, transform: `scale(${entra(f, fps, 8, 'golpe')})`, boxShadow: SOMBRA.flotante }}>?</div>
        )}
        {modo === 'fuera' && NODOS.filter((n) => n.g === 'fuera').map((n, k) => { const [x, y] = pos(n.lon, n.lat); return <ImpactFX key={n.n} en={18 + k * 8} x={x} y={y} color={C.rojo} tam={60} />; })}
      </CameraRig>
      {modo === 'gancho' && <ImpactFX en={8} x={540} y={760} color={C.ambar2} />}
      {modo === 'red' && (
        <div style={{ position: 'absolute', left: 90, right: 90 + 140, top: 1400, background: C.tarjeta, borderRadius: R.l, padding: '26px 34px', boxShadow: SOMBRA.flotante, transform: `translateY(${(1 - metric) * 200}px)`, opacity: metric, display: 'flex', alignItems: 'center', gap: 26 }}>
          <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 88, color: C.verde, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>+0 €</div>
          <div style={{ fontFamily: T.ui, fontWeight: 600, fontSize: 32, color: C.tinta2, lineHeight: 1.2 }}>de recargo<br />por usar el móvil<br />en otro país de la UE</div>
        </div>
      )}
      {modo === 'fuera' && (
        <div style={{ position: 'absolute', left: 70, right: 200, top: 1380, background: C.rojo, color: '#fff', borderRadius: R.pill, padding: '18px 34px', fontFamily: T.ui, fontWeight: 800, fontSize: 33, textAlign: 'center', whiteSpace: 'nowrap', transform: `scale(${entra(f, fps, beats.etiqueta ?? 40, 'leve')})`, boxShadow: SOMBRA.flotante }}>Fuera de la UE · depende de tu compañía</div>
      )}
    </AbsoluteFill>
  );
};
