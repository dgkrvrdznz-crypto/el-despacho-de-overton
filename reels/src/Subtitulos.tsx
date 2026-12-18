import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { Palabra } from './Reel';
import { norm, clamp } from './util';

// Subtítulos palabra a palabra: grupos de hasta 3 palabras (cortan en la puntuación),
// la palabra que suena se agranda; las palabras clave llevan fondo de color.
const grupos = (ps: Palabra[]) => {
  const g: Palabra[][] = []; let cur: Palabra[] = [];
  ps.forEach((p, i) => {
    cur.push(p);
    const corte = /[.,:;!?]$/.test(p.w) || cur.length === 3 || (ps[i + 1] && ps[i + 1].s - p.e > 0.35);
    if (corte) { g.push(cur); cur = []; }
  });
  if (cur.length) g.push(cur);
  return g;
};

export const Subtitulos: React.FC<{ palabras: Palabra[]; resaltar: string[]; acento?: string }> = ({ palabras, resaltar, acento = '#b3261e' }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const gs = React.useMemo(() => grupos(palabras), [palabras]);
  const clave = React.useMemo(() => new Set(resaltar.flatMap((r) => norm(r).split(' '))), [resaltar]);
  const g = gs.find((x, k) => t >= x[0].s - 0.05 && t < (gs[k + 1] ? gs[k + 1][0].s - 0.05 : x[x.length - 1].e + 0.4));
  if (!g) return null;
  const entra = interpolate(t, [g[0].s - 0.05, g[0].s + 0.08], [0.85, 1], clamp);
  return (
    <>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1090, height: 420, background: 'linear-gradient(transparent, rgba(10,8,6,.62) 30%, rgba(10,8,6,.62) 70%, transparent)' }} />
    <div style={{ position: 'absolute', left: 80, right: 230, top: 1180, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px 22px', transform: `scale(${entra})` }}>
      {g.map((p, k) => {
        const activa = t >= p.s - 0.03; const ahora = t >= p.s - 0.03 && t < p.e;
        const esClave = clave.has(norm(p.w));
        return (
          <span key={k} style={{
            fontFamily: 'Outfit', fontWeight: 700, fontSize: p.w.length > 11 ? 62 : 84, lineHeight: 1.1, color: ahora && !esClave ? '#F2C14E' : '#fff',
            opacity: activa ? 1 : 0.6, display: 'inline-block',
            padding: esClave ? '0 14px' : 0, borderRadius: 14, background: esClave && activa ? acento : 'transparent',
            textShadow: '0 4px 0 rgba(0,0,0,.55), 0 0 24px rgba(0,0,0,.6)', WebkitTextStroke: '2px rgba(0,0,0,.35)',
          }}>{p.w.replace(/[.,:;]$/, '')}</span>
        );
      })}
    </div>
    </>
  );
};
