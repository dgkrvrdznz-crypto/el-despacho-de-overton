// Cámara 2D virtual: paneo, zoom, giro e inclinación en perspectiva entre fotogramas clave.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import type { Camara } from '../types/timeline';
import { clamp, easeInOutCubic } from './easing';

const val = (ks: Camara[], f: number, k: keyof Camara, def: number) => {
  const pts = ks.filter((c) => c[k] !== undefined);
  if (!pts.length) return def;
  if (pts.length === 1) return pts[0][k] as number;
  return interpolate(f, pts.map((c) => c.t), pts.map((c) => c[k] as number), { ...clamp, easing: easeInOutCubic });
};

// Encuadra un rectángulo (en coordenadas del lienzo 1080x1920) con un margen
export const focusRect = (r: { x: number; y: number; w: number; h: number }, t: number, margen = 1.25): Camara => {
  const scale = Math.min(1080 / (r.w * margen), 1920 / (r.h * margen));
  return { t, scale, x: 540 - (r.x + r.w / 2), y: 960 - (r.y + r.h / 2) };
};

export const CameraRig: React.FC<{ keys: Camara[]; children: React.ReactNode; perspectiva?: number }> = ({ keys, children, perspectiva = 1800 }) => {
  const f = useCurrentFrame();
  const s = val(keys, f, 'scale', 1), x = val(keys, f, 'x', 0), y = val(keys, f, 'y', 0);
  const rot = val(keys, f, 'rot', 0), tx = val(keys, f, 'tiltX', 0), ty = val(keys, f, 'tiltY', 0);
  return (
    <AbsoluteFill style={{ perspective: perspectiva, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transformOrigin: '540px 960px', transform: `scale(${s}) translate(${x}px, ${y}px) rotate(${rot}deg) rotateX(${tx}deg) rotateY(${ty}deg)` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
