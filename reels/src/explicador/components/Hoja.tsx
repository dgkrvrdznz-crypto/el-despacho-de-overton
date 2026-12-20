// Hoja de papel genérica (boletín, nota, sentencia): cabecera, líneas de texto y una línea destacada opcional.
import React from 'react';
export const Hoja: React.FC<{ w?: number; titulo?: string; sub?: string; destacado?: string; lineas?: number; style?: React.CSSProperties }> = ({ w = 220, titulo, sub, destacado, lineas = 7, style }) => (
  <div style={{ width: w, background: '#FFFFFF', boxShadow: '0 2px 2px rgba(0,0,0,.08), 0 10px 22px rgba(20,30,60,.18)', padding: w * 0.07, fontFamily: "'Instrument Serif', serif", color: '#1b1b1b', ...style }}>
    {titulo && <div style={{ fontWeight: 700, fontSize: w * 0.085, textAlign: 'center', lineHeight: 1.05, fontFamily: "'Inter', sans-serif", letterSpacing: '-0.01em', textTransform: 'uppercase' }}>{titulo}</div>}
    {sub && <div style={{ fontSize: w * 0.06, textAlign: 'center', fontStyle: 'italic', marginTop: 2 }}>{sub}</div>}
    {titulo && <div style={{ borderTop: '2px solid #222', margin: `${w * 0.03}px 0` }} />}
    {Array.from({ length: lineas }).map((_, i) => <div key={i} style={{ height: w * 0.022, background: '#B9BDC6', margin: `${w * 0.028}px 0`, width: `${62 + ((i * 37) % 36)}%` }} />)}
    {destacado && <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: w * 0.075, marginTop: w * 0.04, borderBottom: '3px solid #13286B', display: 'inline-block' }}>{destacado}</div>}
  </div>
);
