// Cámara 2D virtual: paneo, zoom, giro e inclinación en perspectiva entre fotogramas clave.
import React from 'react';
import { AbsoluteFill, continueRender, delayRender, getInputProps, interpolate, useCurrentFrame } from 'remotion';
import { mide } from './medidor';
import type { Camara } from '../types/timeline';
import { clamp, easeInOutCubic } from './easing';
import { ZONA } from '../theme/tokens';

const val = (ks: Camara[], f: number, k: keyof Camara, def: number) => {
  // tiempos estrictamente crecientes: con una voz más rápida dos claves pueden caer en el mismo fotograma
  const pts = ks.filter((c) => c[k] !== undefined).reduce<Camara[]>((acc, c) => {
    const prev = acc[acc.length - 1];
    acc.push(prev && c.t <= prev.t ? { ...c, t: prev.t + 0.001 } : c);
    return acc;
  }, []);
  if (!pts.length) return def;
  if (pts.length === 1) return pts[0][k] as number;
  return interpolate(f, pts.map((c) => c.t), pts.map((c) => c[k] as number), { ...clamp, easing: easeInOutCubic });
};

// Encuadra un rectángulo (en coordenadas del lienzo 1080x1920) con un margen
export const focusRect = (r: { x: number; y: number; w: number; h: number }, t: number, margen = 1.25): Camara => {
  const scale = Math.min(1080 / (r.w * margen), 1920 / (r.h * margen));
  return { t, scale, x: 540 - (r.x + r.w / 2), y: 960 - (r.y + r.h / 2) };
};

// CENTRADO (Bitan, 25-12-2026): el eje de toda escena es x=540. `centro` es la x en la que está dibujado el contenido
// (las escenas anteriores al 25-12 se dibujaron en torno a 450 para esquivar los botones y quedaban 90 px a la izquierda):
// la cámara lo lleva al centro real. Las escenas nuevas se dibujan ya en 540 y no necesitan `centro`.
// La cámara no gira ni se va de lado: `rot` y `x` se ignoran salvo `libre`, para que nada salga torcido.
export const CameraRig: React.FC<{ keys: Camara[]; children: React.ReactNode; perspectiva?: number; centro?: number; libre?: boolean }> = ({ keys, children, perspectiva = 1800, centro = ZONA.CX, libre }) => {
  const f = useCurrentFrame(); const caja = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    if (!(getInputProps() as { medir?: boolean }).medir) return;
    const h = delayRender('centrado'); let n = 0; let vivo = true; // la página se compone un instante después
    const prueba = () => { if (!vivo) return; if (caja.current && (caja.current.parentElement?.parentElement?.getBoundingClientRect().width || 0) > 0) { mide(caja.current); continueRender(h); } else if (n++ < 200) requestAnimationFrame(prueba); else continueRender(h); };
    requestAnimationFrame(prueba);
    return () => { vivo = false; continueRender(h); };
  }, [f]);
  const s = val(keys, f, 'scale', 1), x = libre ? val(keys, f, 'x', 0) : 0, y = val(keys, f, 'y', 0);
  const rot = libre ? val(keys, f, 'rot', 0) : 0, tx = val(keys, f, 'tiltX', 0), ty = val(keys, f, 'tiltY', 0);
  return (
    <AbsoluteFill style={{ perspective: perspectiva, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transformOrigin: '540px 960px', transform: `scale(${s}) translate(${x}px, ${y}px) rotate(${rot}deg) rotateX(${tx}deg) rotateY(${ty}deg)` }}><AbsoluteFill ref={caja} style={{ left: ZONA.CX - centro, width: ZONA.W, overflow: 'visible' }}>{children}</AbsoluteFill></AbsoluteFill>
    </AbsoluteFill>
  );
};
