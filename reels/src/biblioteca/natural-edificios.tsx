// Acabado natural de los edificios isométricos: piedra, vidrio, teja, sombra proyectada y oclusión en la base.
// Las medidas y la proyección llegan ya calculadas desde Iso.tsx y sedes.tsx: aquí solo se pintan las caras.
import React from 'react';
import { rnd, tono } from './base';
import { Difusa, Lineal, Mancha, Trama, mez, n1, useUid } from './natural-base';

type V2 = [number, number];
const P = (p: V2[]) => p.map((q) => `${n1(q[0])},${n1(q[1])}`).join(' ');
const ent = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** `rgb()` o #hex a #hex. */
const H = (c: string) => { const m = c.match(/rgba?\((\d+), ?(\d+), ?(\d+)/); return m ? '#' + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, '0')).join('') : c; };
/** Luz cálida en las caras al sol, fría en las de sombra. */
export const luzCara = (c: string, k: number) => { const q = H(c); return k >= 0.9 ? mez(tono(q, Math.min(1.1, k)), '#FFEBC8', 0.14) : mez(tono(q, k), '#2C3E63', 0.13); };

/** Pared: [abajo-izq, abajo-der, arriba-der, arriba-izq]. `k`: luz de la cara (1 sol, 0,65 sombra). */
export const Pared: React.FC<{ q: [V2, V2, V2, V2]; c: string; k: number; liso?: boolean }> = ({ q: [a, b, c2, d], c, k, liso }) => {
  const id = useUid(), h = Math.hypot(d[0] - a[0], d[1] - a[1]), w = Math.hypot(b[0] - a[0], b[1] - a[1]), base = luzCara(c, k), nh = liso || h < 22 ? 0 : Math.min(16, Math.round(h / 9)), sem = a[0] * 0.13 + b[1] * 0.31;
  return <g><Lineal id={id} p={[d[0], d[1], a[0] + (b[0] - a[0]) * 0.25, Math.max(a[1], b[1])]} s={[[0, tono(base, 1.05)], [0.55, base], [1, tono(base, 0.78)]]} />
    <polygon points={P([a, b, c2, d])} fill={`url(#${id})`} stroke={tono(base, 0.9)} strokeWidth={0.5} strokeLinejoin="round" />
    {nh > 0 && w > 14 && <g>
      {Array.from({ length: nh * 2 }).map((_, i) => { const t = Math.floor(rnd(i + sem) * nh) / nh, u = rnd(i + sem + 50) * 0.9, l = 0.05 + rnd(i + sem + 9) * 0.1, A = ent(ent(a, b, u), ent(d, c2, u), t), B = ent(ent(a, b, Math.min(1, u + l)), ent(d, c2, Math.min(1, u + l)), t), hh = h / nh; return <polygon key={'s' + i} points={P([A, B, [B[0], B[1] - hh], [A[0], A[1] - hh]])} fill={rnd(i + 3) > 0.5 ? '#FFFFFF' : '#3A2E20'} opacity={0.05} />; })}
      {Array.from({ length: nh - 1 }).map((_, i) => { const t = (i + 1) / nh, A = ent(a, d, t), B = ent(b, c2, t); return <path key={i} d={`M${n1(A[0])} ${n1(A[1])} L${n1(B[0])} ${n1(B[1])}`} stroke={tono(base, 0.55)} strokeWidth={0.5} opacity={0.32} />; })}
    </g>}
    {!liso && h > 60 && w > 50 && (() => { const z = (u: V2, v: number): V2 => [u[0], u[1] + v]; return <g><polygon points={P([z(d, 7), z(c2, 7), z(c2, 12), z(d, 12)])} fill="#10182C" opacity={0.2} /><polygon points={P([d, c2, z(c2, 7), z(d, 7)])} fill={tono(base, 1.09)} /><path d={`M${n1(d[0])} ${n1(d[1] + 3.5)} L${n1(c2[0])} ${n1(c2[1] + 3.5)}`} stroke={tono(base, 0.72)} strokeWidth={0.8} opacity={0.6} /><polygon points={P([a, b, z(b, -7), z(a, -7)])} fill={tono(base, 0.7)} opacity={0.55} /></g>; })()}
    {h > 18 && w > 18 && <><Trama id={id + 't'} t="piedra" lado={70} /><polygon points={P([a, b, c2, d])} fill={`url(#${id}t)`} opacity={liso ? 0.14 : 0.42} /></>}
    <path d={`M${n1(d[0])} ${n1(d[1] + 0.8)} L${n1(c2[0])} ${n1(c2[1] + 0.8)}`} stroke="#fff" strokeWidth={1.1} opacity={k >= 0.9 ? 0.55 : 0.2} />
  </g>;
};
/** Ventana con hueco, vidrio que refleja el cielo, parteluz y alféizar. Mismos vértices que la original. */
export const VentanaN: React.FC<{ q: [V2, V2, V2, V2]; c: string; k: number }> = ({ q: [a, b, c2, d], c, k }) => {
  const g = H(c), w = Math.abs(b[0] - a[0]), h = a[1] - d[1], l = mez(tono(g, k >= 0.9 ? 1.1 : 0.72), '#F2F8FF', k >= 0.9 ? 0.25 : 0.04), o = mez(tono(g, k >= 0.9 ? 0.52 : 0.4), '#14233C', 0.35);
  const m0 = ent(d, a, 0.42), m1 = ent(c2, b, 0.3);
  return <g><polygon points={P([a, b, c2, d])} fill={o} /><polygon points={P([[d[0] + w * 0.1, d[1] + h * 0.07], [c2[0], c2[1] + h * 0.07], m1, m0])} fill={l} opacity={0.72} />
    {w > 7 && h > 9 && (() => { const t = rnd(a[0] * 0.7 + a[1] * 1.3), cor = t > 0.45; return <>{cor && <><polygon points={P([d, ent(d, c2, 0.24), ent(a, b, 0.17), a])} fill="#F1E7D2" opacity={k >= 0.9 ? 0.5 : 0.26} /><polygon points={P([ent(d, c2, 0.76), c2, b, ent(a, b, 0.83)])} fill="#F1E7D2" opacity={k >= 0.9 ? 0.42 : 0.2} /></>}{t < 0.16 && <polygon points={P([a, b, c2, d])} fill="#FFCF7A" opacity={0.42} />}<polygon points={P([[d[0] - 1.6, d[1] - 2.8], [c2[0] + 1.6, c2[1] - 2.8], [c2[0] + 1.6, c2[1] - 0.6], [d[0] - 1.6, d[1] - 0.6]])} fill="#FBF3E2" opacity={k >= 0.9 ? 0.8 : 0.35} /><path d={`M${n1(ent(d, a, 0.38)[0])} ${n1(ent(d, a, 0.38)[1])} L${n1(ent(c2, b, 0.38)[0])} ${n1(ent(c2, b, 0.38)[1])}`} stroke="#E9E6DE" strokeWidth={0.7} opacity={0.6} /></>; })()}
    {w > 5 && h > 7 && <path d={`M${n1((a[0] + b[0]) / 2)} ${n1((a[1] + b[1]) / 2)} V${n1((d[1] + c2[1]) / 2)}`} stroke="#E9E6DE" strokeWidth={0.7} opacity={0.65} />}
    <path d={`M${n1(a[0])} ${n1(a[1])} L${n1(d[0])} ${n1(d[1])} L${n1(c2[0])} ${n1(c2[1])}`} stroke="#0C1526" strokeWidth={1} opacity={0.45} fill="none" /><path d={`M${n1(a[0] - 0.8)} ${n1(a[1] + 0.8)} L${n1(b[0] + 0.8)} ${n1(b[1] + 0.8)}`} stroke="#fff" strokeWidth={1.2} opacity={k >= 0.9 ? 0.7 : 0.3} /></g>;
};
/** Cubierta plana con pretil. */
export const Azotea: React.FC<{ q: V2[]; c: string }> = ({ q, c }) => {
  const id = useUid(), xs = q.map((p) => p[0]), ys = q.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), b = H(c), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, e = Math.min(0.1, 7 / Math.max(20, x1 - x0));
  const den = q.map((p): V2 => [p[0] + (mx - p[0]) * e * 2, p[1] + (my - p[1]) * e * 2]);
  return <g><Lineal id={id} p={[x0, y0, x1, y1]} s={[[0, mez(tono(b, 1.06), '#FFF3DA', 0.16)], [1, tono(b, 0.86)]]} /><polygon points={P(q)} fill={`url(#${id})`} stroke={tono(b, 0.8)} strokeWidth={0.5} strokeLinejoin="round" />
    {x1 - x0 > 40 && <><polygon points={P(den)} fill={tono(b, 0.8)} opacity={0.5} /><polygon points={P(den.map((p): V2 => [p[0] + 1.2, p[1] + 1.6]))} fill={tono(b, 0.98)} opacity={0.75} /></>}</g>;
};
/** Sombra que el volumen echa sobre la plaza, hacia la derecha y el fondo. */
export const SombraProyectada: React.FC<{ q: V2[]; h: number }> = ({ q, h }) => {
  const env = (l: V2[]) => { const s = [...l].sort((u, v) => u[0] - v[0] || u[1] - v[1]), cr = (o: V2, a: V2, b: V2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const m = (z: V2[]) => { const r: V2[] = []; for (const p of z) { while (r.length > 1 && cr(r[r.length - 2], r[r.length - 1], p) <= 0) r.pop(); r.push(p); } r.pop(); return r; }; return [...m(s), ...m([...s].reverse())]; };
  const L = Math.min(h * 0.55, 46), id = useUid(), xs = q.map((p) => p[0]), ys = q.map((p) => p[1]), x0 = Math.min(...xs) - 20, y0 = Math.min(...ys) - 20;
  return <g filter={`url(#${id})`}><Difusa id={id} d={2.6} caja={[x0, y0, Math.max(...xs) - x0 + 90, Math.max(...ys) - y0 + 40]} />{[1.12, 1, 0.86].map((t, i) => <polygon key={i} points={P(env([...q, ...q.map((p): V2 => [p[0] + L * t, p[1] + L * 0.1 * t])]))} fill="#101A33" opacity={0.13} strokeLinejoin="round" />)}
    {[7, 3.5].map((g) => <polygon key={g} points={P(env(q))} fill="none" stroke="#101A33" strokeWidth={g} strokeLinejoin="round" opacity={0.12} />)}</g>;
};
/** Faldón de tejado con hiladas de teja. */
export const Faldon: React.FC<{ q: V2[]; c: string; k: number }> = ({ q, c, k }) => {
  const id = useUid(), b = mez(tono(H(c), k), k > 0.9 ? '#FFE2B8' : '#26365A', 0.1), ys = q.map((p) => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), ab = [q[0], q[1]], ar = q.length > 3 ? [q[3], q[2]] : [q[2], q[2]];
  return <g><Lineal id={id} p={[0, y0, 0, y1]} s={[[0, tono(b, 1.1)], [1, tono(b, 0.82)]]} /><polygon points={P(q)} fill={`url(#${id})`} stroke={tono(b, 0.72)} strokeWidth={0.5} strokeLinejoin="round" />
    {Array.from({ length: 7 }).map((_, i) => { const t = (i + 0.6) / 7.6, A = ent(ab[0], ar[0], t), B = ent(ab[1], ar[1], t); return <path key={i} d={`M${n1(A[0])} ${n1(A[1])} L${n1(B[0])} ${n1(B[1])}`} stroke={tono(b, 0.5)} strokeWidth={0.8} opacity={0.3} />; })}
    <path d={`M${n1(ar[0][0])} ${n1(ar[0][1])} L${n1(ar[1][0])} ${n1(ar[1][1])}`} stroke="#fff" strokeWidth={1.4} opacity={0.35} /></g>;
};
/** Fuste, torre o tambor: mismo cilindro con la luz rodeándolo; estriado si es una columna. */
export const CilindroN: React.FC<{ cx: number; cy: number; rx: number; ry: number; h: number; c: string; franjas: number }> = ({ cx, cy, rx, ry, h, c, franjas }) => {
  const id = useUid(), b = H(c), col = rx < 11 && h > 30;
  return <g><Lineal id={id} p={[cx - rx, 0, cx + rx, 0]} s={[[0, mez(tono(b, 0.84), '#FFEBC8', 0.06)], [0.26, mez(tono(b, 1.06), '#FFF4DF', 0.3)], [0.6, tono(b, 0.84)], [1, mez(tono(b, 0.54), '#2C3E63', 0.16)]]} />
    <path d={`M${n1(cx - rx)} ${n1(cy)} A${n1(rx)} ${n1(ry)} 0 0 0 ${n1(cx + rx)} ${n1(cy)} L${n1(cx + rx)} ${n1(cy - h)} A${n1(rx)} ${n1(ry)} 0 0 1 ${n1(cx - rx)} ${n1(cy - h)} Z`} fill={`url(#${id})`} />
    {col && [-0.55, -0.15, 0.25, 0.62].map((t) => <path key={t} d={`M${n1(cx + rx * t)} ${n1(cy + ry * Math.sqrt(1 - t * t) - 3)} V${n1(cy - h + ry * Math.sqrt(1 - t * t) + 4)}`} stroke={tono(b, 0.5)} strokeWidth={0.7} opacity={0.34} />)}
    {Array.from({ length: franjas }).map((_, i) => { const y = cy - (h * (i + 1)) / (franjas + 1), g = (h / (franjas + 1)) * 0.45; return <g key={i} fill="none"><path d={`M${n1(cx - rx)} ${n1(y)} A${n1(rx)} ${n1(ry)} 0 0 0 ${n1(cx + rx)} ${n1(y)}`} stroke="#3C5A80" strokeWidth={n1(g)} /><path d={`M${n1(cx - rx * 0.9)} ${n1(y + ry * 0.43 - g * 0.1)} A${n1(rx)} ${n1(ry)} 0 0 0 ${n1(cx - rx * 0.05)} ${n1(y + ry - g * 0.1)}`} stroke="#CFE2F4" strokeWidth={n1(g * 0.55)} opacity={0.75} /></g>; })}
    <ellipse cx={n1(cx)} cy={n1(cy - h)} rx={n1(rx)} ry={n1(ry)} fill={mez(tono(b, 1.06), '#FFF3DA', 0.2)} stroke={tono(b, 0.72)} strokeWidth={0.5} />
    {col && <><path d={`M${n1(cx - rx * 1.2)} ${n1(cy - h)} a${n1(rx * 1.2)} ${n1(ry * 1.2)} 0 0 0 ${n1(rx * 2.4)} 0 v4 a${n1(rx * 1.2)} ${n1(ry * 1.2)} 0 0 1 ${n1(-rx * 2.4)} 0Z`} fill={tono(b, 0.98)} stroke={tono(b, 0.66)} strokeWidth={0.5} /><path d={`M${n1(cx - rx * 1.22)} ${n1(cy - 3)} a${n1(rx * 1.22)} ${n1(ry * 1.22)} 0 0 0 ${n1(rx * 2.44)} 0 v3 a${n1(rx * 1.22)} ${n1(ry * 1.22)} 0 0 1 ${n1(-rx * 2.44)} 0Z`} fill={tono(b, 0.92)} stroke={tono(b, 0.6)} strokeWidth={0.5} /></>}</g>;
};
export const CupulaN: React.FC<{ cx: number; cy: number; rx: number; c: string }> = ({ cx, cy, rx, c }) => {
  const id = useUid(), b = H(c), d = `M${n1(cx - rx)} ${n1(cy)} A${n1(rx)} ${n1(rx * 0.95)} 0 0 1 ${n1(cx + rx)} ${n1(cy)} A${n1(rx)} ${n1(rx * 0.5)} 0 0 1 ${n1(cx - rx)} ${n1(cy)} Z`;
  return <g><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={cx - rx * 0.35} cy={cy - rx * 0.55} r={rx * 1.55}><stop offset={0} stopColor={mez(tono(b, 1.12), '#FFFFFF', 0.4)} /><stop offset={0.4} stopColor={b} /><stop offset={1} stopColor={mez(tono(b, 0.5), '#2C3E63', 0.16)} /></radialGradient><path d={d} fill={`url(#${id})`} />
    {[-0.66, -0.3, 0.1, 0.48, 0.82].map((t) => <path key={t} d={`M${n1(cx)} ${n1(cy - rx * 0.95)} Q${n1(cx + rx * t * 1.1)} ${n1(cy - rx * 0.7)} ${n1(cx + rx * t)} ${n1(cy + rx * 0.5 * Math.sqrt(1 - t * t))}`} stroke={tono(b, 0.5)} strokeWidth={0.8} opacity={0.35} fill="none" />)}</g>;
};
export const ArbolN: React.FC<{ px: number; py: number; s: number }> = ({ px, py, s }) => (
  <g transform={`translate(${n1(px)} ${n1(py)}) scale(${s})`}><Mancha x={7} y={0.5} rx={17} ry={5} c="#101A33" o={0.55} /><path d="M-1.7 0 L-1.2 -18 H1.4 L2 0 Z" fill="#6A4D34" /><path d="M0 -12 L-4 -19 M0.4 -13 L4 -20" stroke="#6A4D34" strokeWidth={1} />
    {Array.from({ length: 34 }).map((_, i) => { const a = rnd(i + px) * 6.3, q = Math.sqrt(rnd(i + px + 20)) * 9.6, x = Math.cos(a) * q, y = -25 + Math.sin(a) * q * 0.96, l = (-x - (y + 25)) / 19, t = i / 34; return <circle key={i} cx={n1(x)} cy={n1(y)} r={n1(4.3 - t * 2.3)} fill={mez('#2F5E3A', '#93BE72', Math.max(0, Math.min(1, 0.4 + l * 0.65 + (t - 0.5) * 0.3)))} opacity={0.94} />; })}</g>
);
/** Suelo de la plaza: losas y luz rasante. */
export const SueloN: React.FC<{ q: [V2, V2, V2, V2]; c: string; n: number; m: number }> = ({ q: [a, b, c2, d], c, n, m }) => {
  const id = useUid(); return <g><Lineal id={id} p={[a[0], a[1], b[0], b[1]]} s={[[0, mez(tono(c, 1.02), '#FFF2D8', 0.3)], [1, mez(tono(c, 0.9), '#8FA0BC', 0.12)]]} /><polygon points={P([a, b, c2, d])} fill={`url(#${id})`} /><Trama id={id + 't'} t="piedra" lado={110} /><polygon points={P([a, b, c2, d])} fill={`url(#${id}t)`} opacity={0.3} />
    <g stroke="#6F675A" strokeWidth={0.6} opacity={0.34}>{Array.from({ length: n - 1 }).map((_, i) => { const A = ent(a, b, (i + 1) / n), B = ent(d, c2, (i + 1) / n); return <path key={i} d={`M${n1(A[0])} ${n1(A[1])} L${n1(B[0])} ${n1(B[1])}`} />; })}{Array.from({ length: m - 1 }).map((_, i) => { const A = ent(a, d, (i + 1) / m), B = ent(b, c2, (i + 1) / m); return <path key={'m' + i} d={`M${n1(A[0])} ${n1(A[1])} L${n1(B[0])} ${n1(B[1])}`} />; })}</g></g>;
};
/** Césped o agua: la misma parcela con grano o destellos. */
export const ParcelaN: React.FC<{ q: [V2, V2, V2, V2]; agua?: boolean }> = ({ q: [a, b, c, d], agua }) => {
  const id = useUid(), pt = (u: number, v: number) => ent(ent(a, b, u), ent(d, c, u), v);
  return <g><Lineal id={id} p={[a[0], a[1], c[0], c[1]]} s={agua ? [[0, '#A9C9DE'], [1, '#4E7FA6']] : [[0, '#9DB97F'], [1, '#6F9560']]} /><polygon points={P([a, b, c, d])} fill={`url(#${id})`} stroke={agua ? '#DAD6CB' : '#C9C4B4'} strokeWidth={2} strokeLinejoin="round" />
    {Array.from({ length: agua ? 30 : 260 }).map((_, i) => { const p = pt(0.02 + rnd(i) * 0.96, 0.04 + rnd(i + 200) * 0.92); return agua ? <path key={i} d={`M${n1(p[0] - 5)} ${n1(p[1])} q5 -2 10 0`} stroke="#F3FAFF" strokeWidth={0.9} opacity={0.4} fill="none" /> : <path key={i} d={`M${n1(p[0])} ${n1(p[1])} l${n1(rnd(i + 5) * 2 - 1)} -2.6`} stroke={i % 2 ? '#4E7748' : '#BFD498'} strokeWidth={0.8} opacity={0.55} />; })}</g>;
};
