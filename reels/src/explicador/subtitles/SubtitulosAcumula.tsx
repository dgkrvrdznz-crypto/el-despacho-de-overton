// Subtítulos del estilo de referencia: frase que se va escribiendo; lo dicho en tono suave, la palabra que suena
// en negrita y las palabras clave en caja verde con texto blanco. Arriba y centrados, 1-2 líneas.
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import type { SubWord } from './types';
import { agrupa } from './useActiveSubtitle';
import { clamp } from '../animations/easing';

export const SubtitulosAcumula: React.FC<{ words: SubWord[]; oscuro: boolean; verde?: string; top?: number }> = ({ words, oscuro, verde = '#1E8E3E', top = 330 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const ms = (f / fps) * 1000;
  const grupos = React.useMemo(() => agrupa(words, 5, 30), [words]);
  const gi = grupos.findIndex((g, k) => ms >= g[0].startMs - 60 && ms < (grupos[k + 1] ? grupos[k + 1][0].startMs - 60 : g[g.length - 1].endMs + 500));
  if (gi < 0) return null; const g = grupos[gi];
  const suave = oscuro ? 'rgba(200,212,245,.62)' : 'rgba(60,72,100,.5)'; const fuerte = oscuro ? '#FFFFFF' : '#1A2342';
  return (
    <div style={{ position: 'absolute', left: 160, right: 160, top, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 14px', fontFamily: "'Inter', sans-serif" }}>
      {g.map((w, k) => {
        const dicha = ms >= w.startMs - 30; if (!dicha) return null;
        const ahora = ms < w.endMs + 60 && (k === g.length - 1 || ms < g[k + 1].startMs - 20);
        const ap = interpolate(ms, [w.startMs - 30, w.startMs + 90], [0, 1], clamp);
        const caja = w.emphasis;
        return <span key={k} style={{ fontSize: 60, lineHeight: 1.12, letterSpacing: '-0.015em', fontWeight: caja || ahora ? 800 : 500, color: caja ? '#fff' : ahora ? fuerte : suave, background: caja ? verde : 'transparent', padding: caja ? '0 10px' : 0, borderRadius: 4, opacity: ap, transform: `translateY(${(1 - ap) * 10}px)`, filter: ap < 1 ? `blur(${(1 - ap) * 4}px)` : 'none' }}>{w.text.replace(/[,:;]$/, '')}</span>;
      })}
    </div>
  );
};
