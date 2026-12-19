// Anillos de onda y destello en los momentos de énfasis.
import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { clamp } from '../animations/easing';
export const ImpactFX: React.FC<{ en: number; x: number; y: number; color?: string; tam?: number }> = ({ en, x, y, color = '#F5D547', tam = 220 }) => {
  const f = useCurrentFrame(); const k = f - en; if (k < 0 || k > 40) return null;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {[0, 7].map((d) => { const t = interpolate(k - d, [0, 30], [0, 1], clamp); return <circle key={d} cx={x} cy={y} r={20 + tam * t} fill="none" stroke={color} strokeWidth={8 * (1 - t)} opacity={1 - t} />; })}
      <circle cx={x} cy={y} r={60} fill={color} opacity={interpolate(k, [0, 4, 14], [0, 0.45, 0], clamp)} />
    </svg>
  );
};
