// Marco o subrayado que se traza alrededor de una palabra o cifra clave.
import React from 'react';
export const CalloutFrame: React.FC<{ x: number; y: number; w: number; h: number; p: number; color?: string; modo?: 'rect' | 'subrayado' | 'circulo'; ancho?: number }> = ({ x, y, w, h, p, color = '#E04A2B', modo = 'rect', ancho = 6 }) => {
  const L = 2 * (w + h) + 40;
  const d = modo === 'subrayado' ? `M${x} ${y + h} Q${x + w / 2} ${y + h + 10} ${x + w} ${y + h - 4}` : modo === 'circulo' ? `M${x + w * 0.1} ${y + h * 0.15} C${x + w * 1.15} ${y - h * 0.25}, ${x + w * 1.1} ${y + h * 1.25}, ${x + w * 0.4} ${y + h * 1.08} S${x - w * 0.12} ${y + h * 0.3}, ${x + w * 0.3} ${y - h * 0.05}` : `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}>
      <path d={d} stroke={color} strokeWidth={ancho} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L * 1.4} strokeDashoffset={L * 1.4 * (1 - p)} />
    </svg>
  );
};
