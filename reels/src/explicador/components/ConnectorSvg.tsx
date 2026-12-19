// Conector curvo animado por stroke-dashoffset, con punto de anclaje y flecha opcional.
import React from 'react';
export const ConnectorSvg: React.FC<{ de: [number, number]; a: [number, number]; p: number; color?: string; curva?: number; ancho?: number; flecha?: boolean; discontinua?: boolean }> = ({ de, a, p, color = '#18202C', curva = 0.25, ancho = 5, flecha = true, discontinua }) => {
  const [x1, y1] = de, [x2, y2] = a; const mx = (x1 + x2) / 2 - (y2 - y1) * curva, my = (y1 + y2) / 2 + (x2 - x1) * curva;
  const d = `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`; const L = 2000;
  const ang = Math.atan2(y2 - my, x2 - mx) * 180 / Math.PI;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}>
      <defs><mask id={`m${x1}${y1}${x2}`}><path d={d} stroke="#fff" strokeWidth={ancho + 4} fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - p)} /></mask></defs>
      <path d={d} stroke={color} strokeWidth={ancho} fill="none" strokeLinecap="round" strokeDasharray={discontinua ? '14 12' : undefined} mask={`url(#m${x1}${y1}${x2})`} />
      <circle cx={x1} cy={y1} r={ancho * 1.6} fill={color} opacity={p > 0 ? 1 : 0} />
      {flecha && p > 0.97 && <path d="M-16 -10 L0 0 L-16 10" stroke={color} strokeWidth={ancho} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x2} ${y2}) rotate(${ang})`} />}
    </svg>
  );
};
