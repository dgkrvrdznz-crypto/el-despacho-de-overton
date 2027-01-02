// Base común del acabado natural: el interruptor, las mezclas de color y las piezas de luz. Ver natural.tsx.
import React from 'react';
import { T_LANA, T_PIEDRA, T_PIEL, T_VETA } from './natural-texturas';

const Ctx = React.createContext(false);
export const Natural: React.FC<{ si?: boolean; children: React.ReactNode }> = ({ si = true, children }) => <Ctx.Provider value={si}>{children}</Ctx.Provider>;
/** Primer caso de Reel con el acabado natural (Bitan, 2-01-2027). Los anteriores se quedan como se hicieron. `natural` en el caso manda sobre el número. */
export const PRIMER_NATURAL = 48;
export const esNatural = (id: string, natural?: boolean) => natural ?? (parseInt(id, 10) || 0) >= PRIMER_NATURAL;
export const useNatural = () => React.useContext(Ctx);
export const useUid = () => 'n' + React.useId().replace(/\W/g, '');

export const hex = (c: string) => { const n = parseInt(c.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
/** Mezcla dos colores #RRGGBB (t = cuánto del segundo). */
export const mez = (a: string, b: string, t: number) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const n1 = (v: number) => Math.round(v * 10) / 10;

/** Mancha de luz o de sombra con borde difuso. */
export const Mancha: React.FC<{ x: number; y: number; rx: number; ry?: number; c?: string; o?: number; rot?: number; nucleo?: number }> = ({ x, y, rx, ry = rx, c = '#000000', o = 0.3, rot = 0, nucleo = 0 }) => {
  const id = useUid();
  return <><radialGradient id={id}><stop offset={nucleo} stopColor={c} stopOpacity={o} /><stop offset={nucleo + (1 - nucleo) * 0.5} stopColor={c} stopOpacity={o * 0.42} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient>
    <ellipse cx={n1(x)} cy={n1(y)} rx={n1(rx)} ry={n1(ry)} fill={`url(#${id})`} transform={rot ? `rotate(${rot} ${n1(x)} ${n1(y)})` : undefined} /></>;
};
/** Degradado lineal en coordenadas del dibujo. */
export const Lineal: React.FC<{ id: string; p: [number, number, number, number]; s: [number, string, number?][] }> = ({ id, p, s }) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]}>{s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
/** Pinta `children` y encima `capa`, recortada a su silueta: así la luz, la tela o el pelo no se salen del dibujo original. */
export const Realce: React.FC<{ caja: [number, number, number, number]; capa: React.ReactNode; funde?: [number, number]; children: React.ReactNode }> = ({ caja: [x, y, w, h], capa, funde, children }) => {
  const id = useUid();
  if (funde) return <g><Lineal id={id + 'd'} p={[0, funde[0], 0, funde[1]]} s={[[0, '#fff'], [1, '#fff', 0]]} /><mask id={id + 'f'} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h} style={{ maskType: 'alpha' }}><rect x={x} y={y} width={w} height={h} fill={`url(#${id}d)`} /></mask><g mask={`url(#${id}f)`}><Realce caja={[x, y, w, h]} capa={capa}>{children}</Realce></g></g>;
  return <g>{children}<mask id={id} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h} style={{ maskType: 'alpha' }}>{children}</mask><g mask={`url(#${id})`}>{capa}</g></g>;
};


/** Textura en mosaico, pegada al dibujo (se mueve con él). `lado`: tamaño del mosaico en unidades del dibujo. */
export const Trama: React.FC<{ id: string; t: 'piel' | 'lana' | 'piedra' | 'veta'; lado: number; rot?: number }> = ({ id, t, lado, rot = 0 }) => <pattern id={id} width={lado} height={lado} patternUnits="userSpaceOnUse" patternTransform={rot ? `rotate(${rot})` : undefined}><image href={{ piel: T_PIEL, lana: T_LANA, piedra: T_PIEDRA, veta: T_VETA }[t]} width={lado} height={lado} preserveAspectRatio="none" /></pattern>;
/** Desenfoque para sombras de pliegues. */
export const Difusa: React.FC<{ id: string; d: number; caja: [number, number, number, number] }> = ({ id, d, caja: [x, y, w, h] }) => <filter id={id} filterUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}><feGaussianBlur stdDeviation={d} /></filter>;
