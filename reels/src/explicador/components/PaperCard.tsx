// Tarjeta de papel con sombra multicapa, esquina doblada opcional, cinta adhesiva, chincheta y sello.
import React from 'react';
import { C, SOMBRA, T } from '../theme/tokens';

export const PaperCard: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; doblez?: boolean; color?: string; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, doblez, color = '#FFFDF7', style, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, background: color, boxShadow: SOMBRA.papel, borderRadius: 4, clipPath: doblez ? 'polygon(0 0, calc(100% - 54px) 0, 100% 54px, 100% 100%, 0 100%)' : undefined, ...style }}>
    {doblez && <div style={{ position: 'absolute', right: 0, top: 0, width: 54, height: 54, background: 'linear-gradient(225deg, transparent 50%, #e5dfcf 50%)', boxShadow: '-3px 3px 6px rgba(0,0,0,.12)' }} />}
    {children}
  </div>
);

export const TapeBadge: React.FC<{ x: number; y: number; w?: number; rot?: number; texto?: string; color?: string }> = ({ x, y, w = 170, rot = -6, texto, color = 'rgba(245,213,71,.55)' }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: 52, transform: `rotate(${rot}deg)`, background: color, boxShadow: '0 2px 6px rgba(0,0,0,.12)', clipPath: 'polygon(0 6%, 4% 0, 8% 8%, 12% 0, 100% 0, 100% 94%, 96% 100%, 92% 92%, 88% 100%, 0 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.ui, fontWeight: 700, fontSize: 26, color: C.tinta, letterSpacing: '.02em' }}>{texto}</div>
);

export const Chincheta: React.FC<{ x: number; y: number; color?: string; s?: number }> = ({ x, y, color = C.rojo, s = 1 }) => (
  <div style={{ position: 'absolute', left: x - 16, top: y - 16, width: 32, height: 32, borderRadius: 16, transform: `scale(${s})`, background: `radial-gradient(circle at 35% 30%, #fff8, ${color} 45%, #0004 100%)`, boxShadow: '3px 6px 8px rgba(0,0,0,.3)' }} />
);

export const Sello: React.FC<{ x: number; y: number; texto: string; sub?: string; color?: string; rot?: number; s?: number }> = ({ x, y, texto, sub, color = C.rojo, rot = -10, s = 1 }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, border: `7px solid ${color}`, borderRadius: 14, padding: '10px 26px', color, fontFamily: T.ui, fontWeight: 800, fontSize: 52, letterSpacing: '.04em', textAlign: 'center', lineHeight: 1, mixBlendMode: 'multiply', opacity: 0.92, maskImage: 'radial-gradient(circle at 30% 40%, #000 60%, rgba(0,0,0,.75) 100%)', whiteSpace: 'nowrap' }}>
    {texto}{sub && <div style={{ fontSize: 24, marginTop: 6, letterSpacing: '.12em' }}>{sub}</div>}
  </div>
);
