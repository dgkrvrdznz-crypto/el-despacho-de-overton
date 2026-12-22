// Sincronización palabra a palabra: agrupa en bloques legibles y devuelve el bloque y la palabra activos.
import { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import type { SubWord, SubGroup } from './types';

const ENLACE = new Set(['de', 'del', 'el', 'la', 'los', 'las', 'un', 'una', 'y', 'o', 'a', 'al', 'en', 'que', 'se', 'lo', 'por', 'con', 'su', 'sus', 'si', 'te', 'tu', 'ahí']);
const limpia = (w: string) => w.toLowerCase().replace(/[^a-záéíóúüñ0-9]/g, '');

export const agrupa = (ws: SubWord[], maxPal = 3, maxCar = 20): SubGroup[] => {
  const gs: SubGroup[] = []; let g: SubWord[] = [];
  ws.forEach((w, i) => {
    g.push(w);
    const sig = ws[i + 1]; const car = g.map((x) => x.text).join(' ').length;
    const corta = !sig || /[.,:;?!]$/.test(w.text) || (sig.startMs - w.endMs) > 280 || g.length >= maxPal || car + (sig ? sig.text.length : 0) > maxCar;
    if (corta && !(sig && ENLACE.has(limpia(w.text)) && g.length < maxPal + 1)) { gs.push(g); g = []; }
  });
  if (g.length) gs.push(g);
  return gs;
};

export const useActiveSubtitle = (ws: SubWord[]) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const ms = (f / fps) * 1000;
  const grupos = useMemo(() => agrupa(ws), [ws]);
  const gi = grupos.findIndex((g, k) => ms >= g[0].startMs - 40 && ms < (grupos[k + 1] ? grupos[k + 1][0].startMs - 40 : g[g.length - 1].endMs + 400));
  const grupo = gi >= 0 ? grupos[gi] : null;
  const activa = grupo ? grupo.findIndex((w) => ms >= w.startMs - 30 && ms < w.endMs + 40) : -1;
  const desde = grupo ? ((grupo[0].startMs - 40) / 1000) * fps : 0;
  return { grupo, activa, ms, frameGrupo: f - desde };
};
