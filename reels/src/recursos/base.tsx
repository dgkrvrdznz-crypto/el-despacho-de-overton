import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Tema } from '../estilos/temas';
import { ease, rnd } from '../util';

export const Papel: React.FC<{ tema: Tema; children?: React.ReactNode; tono?: string }> = ({ tema, children, tono }) => (
  <AbsoluteFill style={{ background: tono || tema.papel }}>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.35), transparent 60%), radial-gradient(ellipse at 80% 90%, rgba(80,60,30,.25), transparent 55%)' }} />
    {children}
  </AbsoluteFill>
);

export const Oscuro: React.FC<{ tema: Tema; children?: React.ReactNode }> = ({ tema, children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${tema.centro || '#2c271f'}, ${tema.fondo} 70%)` }}>{children}</AbsoluteFill>
);

// Escribe un texto letra a letra entre los fotogramas a y b
export const useEscrito = (texto: string, a: number, b: number) => {
  const f = useCurrentFrame();
  return texto.slice(0, Math.round(ease(f, a, b, 0, texto.length, (x) => x)));
};

export const Temblor: React.FC<{ desde: number; fuerza?: number; children: React.ReactNode }> = ({ desde, fuerza = 14, children }) => {
  const f = useCurrentFrame(); const k = Math.max(0, 1 - (f - desde) / 10);
  const on = f >= desde && k > 0;
  const x = on ? (rnd(f) - 0.5) * fuerza * k : 0, y = on ? (rnd(f + 7) - 0.5) * fuerza * k : 0;
  return <AbsoluteFill style={{ transform: `translate(${x}px,${y}px)` }}>{children}</AbsoluteFill>;
};

// Silueta de un abogado de los años 60 (sin rasgos de una persona real)
export const Abogado: React.FC<{ color: string; piel?: string; cabeza?: number; gafas?: boolean; corbata?: string; boca?: 'sonrisa' | 'seria' | 'triste' }> = ({ color, piel = '#d9b48f', cabeza = 0, gafas = true, corbata = '#7a1d17', boca = 'seria' }) => (
  <svg viewBox="0 0 400 600" width="100%" height="100%">
    <path d="M60 600 C70 430 110 360 200 350 C290 360 330 430 340 600Z" fill={color} />
    <path d="M170 352 L200 420 L230 352Z" fill="#f2ead8" />
    <path d="M192 372 L208 372 L214 470 L200 490 L186 470Z" fill={corbata} />
    <g transform={`rotate(${cabeza} 200 330)`}>
      <rect x="176" y="300" width="48" height="60" rx="10" fill={piel} />
      <ellipse cx="200" cy="245" rx="78" ry="92" fill={piel} />
      <path d="M122 240 C118 160 170 140 205 142 C255 144 284 175 280 238 C270 205 240 190 200 192 C160 192 135 205 122 240Z" fill="#2a2119" />
      {gafas && <g fill="none" stroke="#1a1612" strokeWidth="7"><circle cx="170" cy="252" r="22" /><circle cx="230" cy="252" r="22" /><path d="M192 252 L208 252" /></g>}
      <path d={boca === 'sonrisa' ? "M180 300 Q200 314 220 300" : boca === 'triste' ? "M180 310 Q200 296 220 310" : "M182 304 L218 304"} stroke="#6b4a35" strokeWidth="6" fill="none" />
      {boca === 'triste' && <g stroke="#2a2119" strokeWidth="6"><path d="M150 222 L188 230" /><path d="M250 222 L212 230" /></g>}
    </g>
  </svg>
);

export const Estrellas: React.FC<{ cx: number; cy: number; r: number; tam?: number; color?: string; aparecer?: number }> = ({ cx, cy, r, tam = 18, color = '#CAA328', aparecer = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 12 }).map((_, i) => {
        const an = (i / 12) * Math.PI * 2 - Math.PI / 2; const x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r;
        const s = aparecer ? ease(f, aparecer + i * 1.5, aparecer + i * 1.5 + 6) : 1;
        const pts = Array.from({ length: 10 }).map((__, k) => { const rr = k % 2 ? tam * 0.42 : tam; const a = (k / 10) * Math.PI * 2 - Math.PI / 2; return `${x + Math.cos(a) * rr * s},${y + Math.sin(a) * rr * s}`; }).join(' ');
        return <polygon key={i} points={pts} fill={color} />;
      })}
    </g>
  );
};
