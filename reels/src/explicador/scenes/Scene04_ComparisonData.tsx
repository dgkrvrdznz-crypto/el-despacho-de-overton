// Datos: medidor en arco (uso razonable) y contador de euros con cascada de monedas que acaba en un interruptor de corte.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { CameraRig } from '../animations/CameraRig';
import { C, T, SOMBRA, R, ACENTO } from '../theme/tokens';
import { entra, tween, clamp, rnd, shake, easeInOutCubic } from '../animations/easing';
import { ImpactFX } from '../components/ImpactFX';

export const Scene04_ComparisonData: React.FC<EscenaProps> = ({ dur, beats, p, fps, preset }) => {
  const f = useCurrentFrame(); const ac = ACENTO[preset];
  const parte: 'ambas' | 'medidor' | 'contador' = p.parte || 'ambas';
  const t2 = parte === 'contador' ? -10 : parte === 'medidor' ? dur + 100 : beats.contador ?? Math.round(dur * 0.45);
  const tope = p.tope ?? 50;
  // Parte 1: medidor
  const g = entra(f, fps, 0); const aguja = interpolate(f, [8, 34, 44], [-80, 52, 44], { ...clamp, easing: easeInOutCubic });
  const sale = tween(f, t2 - 8, t2 + 6, 0, 1, easeInOutCubic);
  // Parte 2: contador
  const tLlega = beats.llega ?? t2 + Math.round(1.6 * fps); const tFin = beats.corte ?? tLlega;
  const eur = Math.round(interpolate(f, [Math.max(0, t2 + 4), tLlega], [0, tope], { ...clamp, easing: Easing2 }));
  const corte = f >= tFin; const sh = shake(f, tFin, 9, 12);
  const sw = tween(f, tFin, tFin + 8);
  return (
    <AbsoluteFill>
      <CameraRig keys={parte === 'ambas' ? [{ t: 0, scale: 1.1, y: 40 }, { t: t2 - 8, scale: 1.0, y: 0 }, { t: t2 + 10, scale: 1.0, y: 0 }, { t: dur, scale: 1.08, y: -40 }] : [{ t: 0, scale: 1.14, y: 50 }, { t: dur, scale: 1.0, y: -10 }]}>
        {/* Medidor */}
        <div style={{ position: 'absolute', left: 0, width: 1080, top: 560, height: 700, opacity: 1 - sale, transform: `translateY(${-sale * 300}px) scale(${g})` }}>
          <svg width={1080} height={700} viewBox="0 0 1080 700">
            <path d="M190 560 A350 350 0 0 1 890 560" stroke={C.borde} strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d="M190 560 A350 350 0 0 1 774 313" stroke={C.verde} strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.85} />
            <path d="M774 313 A350 350 0 0 1 890 560" stroke={ac} strokeWidth={46} fill="none" strokeLinecap="round" strokeDasharray="2 18" />
            {Array.from({ length: 11 }).map((_, i) => { const a = Math.PI * (1 - i / 10); return <line key={i} x1={540 + Math.cos(a) * 300} y1={560 - Math.sin(a) * 300} x2={540 + Math.cos(a) * 270} y2={560 - Math.sin(a) * 270} stroke={C.tinta2} strokeWidth={4} />; })}
            <g transform={`rotate(${aguja} 540 560)`}><path d="M532 560 L540 250 L548 560 Z" fill={C.tinta} /></g>
            <circle cx={540} cy={560} r={26} fill={C.tinta} />
          </svg>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 610, textAlign: 'center', fontFamily: T.ui, fontWeight: 800, fontSize: 52, color: C.tinta }}>{p.medidor || 'Tarifa ilimitada'}</div>
          <div style={{ position: 'absolute', left: 700, top: 150, fontFamily: T.mono, fontWeight: 700, fontSize: 28, color: ac, background: C.tarjeta, padding: '8px 16px', borderRadius: R.s, boxShadow: SOMBRA.tarjeta, opacity: tween(f, 30, 40) }}>{p.zona || 'USO RAZONABLE'}</div>
        </div>
        {/* Contador + monedas */}
        {f >= t2 - 4 && (
          <div style={{ position: 'absolute', inset: 0, transform: `translate(${sh.x}px, ${sh.y}px)` }}>
            {Array.from({ length: 14 }).map((_, i) => {
              const t = Math.max(0, t2 + 4) + i * 3; const k = f - t; if (k < 0) return null;
              const y = Math.min(1180 - (i % 7) * 22, 420 + k * k * 1.6); const x = 130 + (i >= 7 ? 170 : 0) + (rnd(i) - 0.5) * 16;
              return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 150, height: 40, borderRadius: '50%', background: `linear-gradient(${C.ambar2}, #c9a227)`, border: '3px solid #a88516', boxShadow: '0 4px 6px rgba(0,0,0,.2)' }} />;
            })}
            <div style={{ position: 'absolute', left: 90, right: 230, top: 600, textAlign: 'center', fontFamily: T.mono, fontWeight: 700, fontSize: 200, color: corte ? C.rojo : C.tinta, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.04em' }}>{eur} €</div>
            <div style={{ position: 'absolute', left: 90, right: 230, top: 830, textAlign: 'center', fontFamily: T.ui, fontWeight: 600, fontSize: 34, color: C.tinta2 }}>{p.contador || 'de cargos extra'}</div>
            <div style={{ position: 'absolute', left: 560, top: 1060, width: 280, height: 160, background: C.tarjeta, borderRadius: R.l, boxShadow: SOMBRA.tarjeta, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: tween(f, t2, t2 + 8) }}>
              <div style={{ width: 150, height: 70, borderRadius: 35, background: interpolate(sw, [0, 1], [0, 1]) > 0.5 ? '#c8ced8' : C.verde, position: 'relative' }}>
                <div style={{ position: 'absolute', top: 7, left: 7 + (1 - sw) * 80, width: 56, height: 56, borderRadius: 28, background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,.3)' }} />
              </div>
              <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 24, color: corte ? C.rojo : C.tinta2 }}>{corte ? 'DATOS: CORTE' : 'DATOS'}</div>
            </div>
            {f >= (beats.pregunta ?? tFin + 14) && <div style={{ position: 'absolute', left: 130, top: 1290, background: C.tinta, color: C.tintaClara, borderRadius: R.pill, padding: '14px 30px', fontFamily: T.ui, fontWeight: 700, fontSize: 34, transform: `scale(${entra(f, fps, beats.pregunta ?? tFin + 14, 'leve')})` }}>{p.pregunta || '¿Seguir?  Tú decides'}</div>}
          </div>
        )}
        <ImpactFX en={tFin} x={700} y={1140} color={C.rojo} />
      </CameraRig>
    </AbsoluteFill>
  );
};
const Easing2 = (t: number) => 1 - Math.pow(1 - t, 2.2);
