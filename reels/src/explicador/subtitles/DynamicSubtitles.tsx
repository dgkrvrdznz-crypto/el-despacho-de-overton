// Subtítulos en la zona segura superior con la palabra activa resaltada (pill / frame / underline).
import React from 'react';
import { interpolate } from 'remotion';
import type { SubWord, ModoSub } from './types';
import { useActiveSubtitle } from './useActiveSubtitle';
import { T, ZONA, C } from '../theme/tokens';
import { clamp } from '../animations/easing';

export const DynamicSubtitles: React.FC<{ words: SubWord[]; modo?: ModoSub; acento: string; oscuro: boolean }> = ({ words, modo = 'pill', acento, oscuro }) => {
  const { grupo, activa, frameGrupo } = useActiveSubtitle(words);
  if (!grupo) return null;
  const pop = interpolate(frameGrupo, [0, 7], [0.92, 1], clamp);
  const op = interpolate(frameGrupo, [0, 5], [0, 1], clamp);
  const tinta = oscuro ? C.tintaClara : C.tinta;
  return (
    <div style={{ position: 'absolute', left: 70, right: ZONA.derecha - 40, top: ZONA.subsTop, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 16px', transform: `scale(${pop})`, opacity: op }}>
      {grupo.map((w, k) => {
        const on = k === activa; const enf = w.emphasis;
        const color = on && modo === 'pill' ? (oscuro ? C.tinta : C.tintaClara) : enf ? acento : tinta;
        const fondo = on && modo === 'pill' ? (oscuro ? C.tintaClara : C.tinta) : 'transparent';
        return (
          <span key={k} style={{ position: 'relative', fontFamily: T.ui, fontWeight: 800, fontSize: 74, lineHeight: 1.1, letterSpacing: '-0.02em', color, background: fondo, borderRadius: 16, padding: '2px 14px', boxShadow: on && modo === 'pill' ? '0 8px 24px rgba(0,0,0,.25)' : 'none' }}>
            {w.text.replace(/[.,:;]$/, '')}
            {on && modo === 'frame' && ['tl', 'tr', 'bl', 'br'].map((c) => (
              <span key={c} style={{ position: 'absolute', width: 18, height: 18, borderColor: acento, borderStyle: 'solid', borderWidth: `${c[0] === 't' ? 5 : 0}px ${c[1] === 'r' ? 5 : 0}px ${c[0] === 'b' ? 5 : 0}px ${c[1] === 'l' ? 5 : 0}px`, top: c[0] === 't' ? -4 : undefined, bottom: c[0] === 'b' ? -4 : undefined, left: c[1] === 'l' ? -2 : undefined, right: c[1] === 'r' ? -2 : undefined }} />
            ))}
            {on && modo === 'underline' && <span style={{ position: 'absolute', left: 12, right: 12, bottom: -2, height: 8, borderRadius: 4, background: acento }} />}
          </span>
        );
      })}
    </div>
  );
};
