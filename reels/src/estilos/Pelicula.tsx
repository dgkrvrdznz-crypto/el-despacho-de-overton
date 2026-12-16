import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Tema } from './temas';
import { rnd } from '../util';

// Capa de película: grano, viñeta, parpadeo, rayas y vaivén del fotograma.
export const Pelicula: React.FC<{ tema: Tema; children: React.ReactNode }> = ({ tema, children }) => {
  const f = useCurrentFrame();
  const dx = (rnd(f) - 0.5) * 2.2, dy = (rnd(f + 99) - 0.5) * 2.2;
  const brillo = 1 - rnd(f * 3) * tema.parpadeo;
  const raya = tema.rayas && rnd(Math.floor(f / 3)) > 0.72 ? rnd(Math.floor(f / 3) + 5) * 1080 : -10;
  return (
    <AbsoluteFill style={{ backgroundColor: tema.fondo }}>
      <AbsoluteFill style={{ transform: `translate(${dx}px,${dy}px)`, filter: `${tema.filtro} brightness(${brillo})` }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ opacity: tema.grano, mixBlendMode: 'overlay' }}>
        <svg width="1080" height="1920">
          <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 30} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width="1080" height="1920" filter="url(#g)" />
        </svg>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: raya, top: 0, width: 2, height: 1920, background: 'rgba(255,255,240,.25)' }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,${tema.vineta}) 100%)` }} />
    </AbsoluteFill>
  );
};
