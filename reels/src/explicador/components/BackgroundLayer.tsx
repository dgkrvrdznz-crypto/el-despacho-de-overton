// Fondos: autoridad oscura (marino / carbón con viñeta), papel crema con grano, pizarra isométrica, cuadrícula técnica.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { Fondo } from '../types/timeline';
import { C } from '../theme/tokens';

const Grano: React.FC<{ op?: number }> = ({ op = 0.18 }) => (
  <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0, opacity: op, mixBlendMode: 'multiply' }}>
    <filter id="grano"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.18  0 0 0 0.9 0" /></filter>
    <rect width="1080" height="1920" filter="url(#grano)" />
  </svg>
);

export const BackgroundLayer: React.FC<{ tipo: Fondo; deriva?: boolean }> = ({ tipo, deriva = true }) => {
  const f = useCurrentFrame(); const d = deriva ? f * 0.25 : 0;
  if (tipo === 'navy' || tipo === 'carbon') {
    const a = tipo === 'navy' ? C.navy2 : C.carbon2, b = tipo === 'navy' ? C.navy : C.carbon;
    return (
      <AbsoluteFill style={{ background: `radial-gradient(110% 70% at 50% 42%, ${a} 0%, ${b} 60%, #070b18 100%)` }}>
        <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1.5px, transparent 1.6px)', backgroundSize: '36px 36px', backgroundPosition: `0 ${d}px` }} />
        <AbsoluteFill style={{ boxShadow: 'inset 0 0 260px rgba(0,0,0,.55)' }} />
      </AbsoluteFill>
    );
  }
  if (tipo === 'slate') {
    return (
      <AbsoluteFill style={{ background: C.pizarra }}>
        <AbsoluteFill style={{ backgroundImage: 'linear-gradient(30deg, rgba(24,32,44,.06) 1px, transparent 1px), linear-gradient(150deg, rgba(24,32,44,.06) 1px, transparent 1px)', backgroundSize: '64px 37px', backgroundPosition: `${d}px 0` }} />
        <AbsoluteFill style={{ background: 'radial-gradient(90% 60% at 50% 45%, rgba(255,255,255,.55), transparent 70%)' }} />
      </AbsoluteFill>
    );
  }
  if (tipo === 'grid') {
    return (
      <AbsoluteFill style={{ background: C.crema2 }}>
        <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(24,32,44,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(24,32,44,.07) 1px, transparent 1px)', backgroundSize: '54px 54px', backgroundPosition: `0 ${d}px` }} />
        <Grano op={0.1} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: `radial-gradient(100% 70% at 50% 40%, ${C.crema2}, ${C.crema} 70%, #e9e4d6)` }}>
      <Grano />
    </AbsoluteFill>
  );
};
