// Smartphone 9:16 con barra superior y pantalla en la que se monta cualquier interfaz (scroll interno animable).
import React from 'react';
import { SOMBRA } from '../theme/tokens';

export const PhoneMockup: React.FC<{ x: number; y: number; w?: number; tiltY?: number; tiltX?: number; scroll?: number; children?: React.ReactNode; pantalla?: string }> = ({ x, y, w = 520, tiltY = 0, tiltX = 0, scroll = 0, children, pantalla = '#F5F7FA' }) => {
  const h = w * 2.05;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: w * 0.14, background: '#0c0f16', padding: 14, boxShadow: SOMBRA.flotante, transform: `perspective(1600px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`, border: '2px solid #2b3242' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: w * 0.115, overflow: 'hidden', background: pantalla }}>
        <div style={{ position: 'absolute', top: 14, left: '50%', marginLeft: -60, width: 120, height: 34, borderRadius: 17, background: '#0c0f16', zIndex: 5 }} />
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-scroll}px)` }}>{children}</div>
      </div>
    </div>
  );
};
