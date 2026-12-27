// Pinta un fondo de la biblioteca a pantalla completa, con su propio movimiento.
//   <FondoEscena id="CONGRESO_LEONES" />
// En el formato explicador no hace falta usarlo a mano: basta con "ambiente": { "fondo": "CONGRESO_LEONES" } en la escena
// de caso.json y <Detras /> lo pinta (ver EXPLICADOR.md §4.5).
// Lleva un velo suave en la franja de subtítulos (y 250-500) para que se lean sobre cualquier fondo; velo={false} lo quita.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONDOS } from './fondos';
import { esOscuro } from './fondos-meta';

export const FondoEscena: React.FC<{ id: string; f?: number; velo?: boolean }> = ({ id, f, velo = true }) => {
  const frame = useCurrentFrame();
  const F = FONDOS[id];
  if (!F) throw new Error(`Fondo desconocido: ${id}. Lista: biblioteca/fondos-catalogo.json`);
  const osc = esOscuro(id), c = osc ? '8,6,14' : '250,250,247', o = osc ? 0.46 : 0.62; // velo neutro: el azul se veía como una franja sobre granates y verdes
  return <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>{F.pinta(f ?? frame)}</svg>
    {velo && <div style={{ position: 'absolute', left: 0, right: 0, top: 230, height: 300, background: `linear-gradient(rgba(${c},0) 0%, rgba(${c},${o}) 28%, rgba(${c},${o}) 72%, rgba(${c},0) 100%)` }} />}
  </AbsoluteFill>;
};
