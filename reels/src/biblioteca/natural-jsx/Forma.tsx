// Acabado natural forma a forma: cada pieza del dibujo recibe la luz, la textura y la sombra que le tocan por su
// material (se deduce del color), su figura (barra, disco, plancha) y su tamaño. No es un filtro: el dibujo, sus capas
// y sus movimientos no cambian, y lo que ya lleva degradado, transparencia o recorte se respeta.
import React from 'react';
import { PIELES, tono } from '../base';
import { hex, mez, n1, Trama, useNatural, useUid } from '../natural-base';

type Caja = [number, number, number, number];
type Q = Record<string, any>;
/** Cuánto volumen lleva una familia: 1 objetos y escenas, menos en fondos, mapas y gráficos. */
const Fuerza = React.createContext(1);
export const Volumen: React.FC<{ k: number; children: React.ReactNode }> = ({ k, children }) => <Fuerza.Provider value={k}>{children}</Fuerza.Provider>;
/** Lo que una forma hereda de sus grupos. `crudo`: dentro de un recorte, una máscara o un patrón no se toca nada. */
const Hereda = React.createContext<{ mat?: Mat; fill?: string; stroke?: string; sw?: number; crudo?: boolean; op: number }>({ op: 1 });

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const largo = (c?: string) => (c && HEX.test(c) ? (c.length === 4 ? '#' + [...c.slice(1)].map((x) => x + x).join('') : c) : undefined);
const hsl = (c: string) => { const [r, g, b] = hex(c).map((v) => v / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; const h = !d ? 0 : M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; };
type Mat = 'metal' | 'acero' | 'madera' | 'papel' | 'mate' | 'cuero' | 'hoja';
const material = (c: string): Mat => {
  if ((PIELES as readonly string[]).includes(c.toUpperCase())) return 'mate';
  const [h, s, l] = hsl(c);
  if (h >= 38 && h <= 50 && s > 0.38 && l > 0.38 && l < 0.72) return 'metal';
  if (h >= 14 && h <= 36 && s > 0.22 && s < 0.72 && l > 0.14 && l < 0.64) return 'madera';
  if (l > 0.86 && s < 0.6) return 'papel';
  if (s < 0.16 && l > 0.38 && l < 0.82) return 'acero';
  return 'mate';
};

const cajas = new Map<string, Caja>();
/** Caja aproximada de un trazado SVG (con los puntos de control, que basta para colocar la luz). */
const cajaPath = (d: string): Caja | null => {
  const ya = cajas.get(d); if (ya) return ya;
  let x = 0, y = 0, sx = 0, sy = 0, X0 = Infinity, Y0 = Infinity, X1 = -Infinity, Y1 = -Infinity;
  const pon = (a: number, b: number) => { if (a < X0) X0 = a; if (a > X1) X1 = a; if (b < Y0) Y0 = b; if (b > Y1) Y1 = b; };
  for (const [, c, r] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*(?:e-?\d+[^a-zA-Z]*)*)/g)) {
    const v = (r.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? []).map(Number), C = c.toUpperCase(), rel = c !== C, n = ({ M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 } as Record<string, number>)[C];
    if (C === 'Z') { x = sx; y = sy; continue; }
    if (!n) return null;
    for (let i = 0; i + n <= v.length; i += n) {
      const ox = rel ? x : 0, oy = rel ? y : 0;
      if (C === 'H') x = ox + v[i]; else if (C === 'V') y = oy + v[i];
      else if (C === 'A') { const nx = ox + v[i + 5], ny = oy + v[i + 6], m = Math.min(v[i], Math.hypot(nx - x, ny - y)) * 0.5; pon((x + nx) / 2 - m, (y + ny) / 2 - m); pon((x + nx) / 2 + m, (y + ny) / 2 + m); x = nx; y = ny; }
      else { for (let j = 0; j < n; j += 2) pon(ox + v[i + j], oy + v[i + j + 1]); x = ox + v[i + n - 2]; y = oy + v[i + n - 1]; }
      if (C === 'M' && i === 0) { sx = x; sy = y; }
      pon(x, y);
    }
  }
  if (!Number.isFinite(X0 + Y0 + X1 + Y1)) return null;
  const o: Caja = [X0, Y0, X1 - X0, Y1 - Y0]; if (cajas.size > 6000) cajas.clear(); cajas.set(d, o); return o;
};
const N = (v: unknown) => (typeof v === 'number' ? v : typeof v === 'string' && v !== '' && !/%/.test(v) ? Number(v) : 0);
const caja = (t: string, p: Q): Caja | null => {
  if (t === 'rect') return [N(p.x), N(p.y), N(p.width), N(p.height)];
  if (t === 'circle') return [N(p.cx) - N(p.r), N(p.cy) - N(p.r), N(p.r) * 2, N(p.r) * 2];
  if (t === 'ellipse') return [N(p.cx) - N(p.rx), N(p.cy) - N(p.ry), N(p.rx) * 2, N(p.ry) * 2];
  if (t === 'polygon') return p.points ? cajaPath('M' + p.points) : null;
  return p.d ? cajaPath(p.d) : null;
};

const LUZ = '#FFF3DA', FRIO = '#16203A';
/** Paradas del degradado: del lado al sol al lado en sombra. */
const paradas = (c: string, m: Mat, barra: boolean, k: number): [number, string][] => {
  const a = (t: number, x = 0) => { const q = t > 1 ? tono(c, 1 + (t - 1) * k) : tono(c, 1 - (1 - t) * k); return x ? mez(q, x > 0 ? LUZ : FRIO, Math.abs(x) * k) : q; };
  if (m === 'metal' || m === 'acero') return barra ? [[0, a(0.66)], [0.24, a(1.45, 0.35)], [0.42, a(1.05)], [0.74, a(0.66)], [0.93, a(0.5)], [1, a(0.74)]] : [[0, a(1.3, 0.3)], [0.3, a(1.06)], [0.55, a(0.84)], [0.68, a(1.14, 0.1)], [1, a(0.6)]];
  if (barra) return [[0, a(0.78)], [0.26, a(1.16, 0.12)], [0.55, a(0.97)], [1, a(0.58, -0.1)]];
  if (m === 'papel') return [[0, a(1.02)], [0.55, a(0.985)], [1, a(0.87, -0.03)]];
  return [[0, a(1.15, 0.1)], [0.45, a(1)], [1, a(0.72, -0.1)]];
};

const PELOS = ['#33261C', '#55392A', '#211C1A', '#75512F', '#8D8781', '#402C22', '#A07C4E'];
/** Cabeza de público: donde había un disco de piel queda una cabeza con cuello, orejas y pelo (de frente o de nuca). */
const Cabeza: React.FC<{ p: Q; nuca: boolean; pelo: number }> = ({ p, nuca, pelo }) => {
  const id = useUid(), c = largo(p.fill) ?? '#C68863', h = PELOS[((Math.round(pelo) * 3 + (nuca ? 1 : 0)) % 7 + 7) % 7], g = (k: string, q: string) => <radialGradient id={id + k} cx="0.36" cy="0.26" r="0.85"><stop offset={0} stopColor={mez(tono(q, 1.16), LUZ, 0.12)} /><stop offset={0.5} stopColor={q} /><stop offset={1} stopColor={mez(tono(q, 0.62), FRIO, 0.08)} /></radialGradient>;
  return <g transform={`translate(${N(p.cx)} ${N(p.cy)}) scale(${N(p.r)})`}>{g('a', c)}{g('b', h)}
    <rect x={-0.4} y={0.5} width={0.8} height={1} rx={0.2} fill={tono(c, 0.74)} /><ellipse cx={-0.9} cy={0.12} rx={0.14} ry={0.24} fill={tono(c, 0.95)} /><ellipse cx={0.9} cy={0.12} rx={0.14} ry={0.24} fill={tono(c, 0.74)} />
    <ellipse rx={0.88} ry={1.04} fill={`url(#${id}a)`} />
    {nuca ? <><path d="M-.93 -.02C-1.02 -1.3 1.02 -1.3 .93 -.02C.92 .42 .7 .72 .46 .8Q0 .93 -.46 .8C-.7 .72 -.92 .42 -.93 -.02Z" fill={`url(#${id}b)`} /><path d="M-.5 -.72Q-.72 -.1 -.42 .68M-.12 -.9Q-.2 0 -.1 .8M.3 -.86Q.42 -.1 .22 .78M.62 -.62Q.78 0 .52 .6" stroke={tono(h, 0.7)} strokeWidth={0.05} fill="none" opacity={0.5} /></>
      : <><path d="M-.93 .04C-1.06 -1.34 1.06 -1.34 .93 .04C.84 -.34 .62 -.56 .12 -.52C-.38 -.5 -.76 -.36 -.93 .04Z" fill={`url(#${id}b)`} /><path d="M-.48 0Q-.3 -.1 -.14 0M.14 0Q.3 -.1 .48 0" stroke={tono(c, 0.66)} strokeWidth={0.07} fill="none" opacity={0.55} /><path d="M.02 0Q.16 .24 .02 .32" stroke={tono(c, 0.7)} strokeWidth={0.07} fill="none" opacity={0.55} /></>}</g>;
};

const Forma: React.FC<{ t: string; p: Q }> = ({ t, p: { 'data-mat': mat, 'data-tubo': tubo, 'data-pelo': pelo, 'data-crudo': tal, ...p } }) => {
  const nat = useNatural(), F = React.useContext(Fuerza), g = React.useContext(Hereda), id = useUid(), T = t as any;
  if (!nat || g.crudo || F <= 0 || tal || p.clipPath || p.mask || p.filter) return <T {...p} />;
  if (mat === 'cabeza' || mat === 'nuca') return <Cabeza p={p} nuca={mat === 'nuca'} pelo={N(pelo)} />;
  const relleno = largo(p.fill ?? g.fill ?? (t === 'path' || t === 'line' ? undefined : undefined)), st = p.stroke ?? g.stroke, trazo = largo(st), sw = N(p.strokeWidth ?? g.sw ?? 1), op = g.op * (p.opacity === undefined ? 1 : N(p.opacity)) * (p.fillOpacity === undefined ? 1 : N(p.fillOpacity));
  // trazos gruesos sin relleno: cables, tubos, ramas. El mismo recorrido, con su filo de luz.
  if (!relleno) {
    const hueco = (p.fill ?? g.fill) === 'none' || t === 'line';
    if (hueco && trazo && sw >= 7 && sw < 90 && op > 0.75 && !p.strokeDasharray && !p.markerEnd) {
      const { opacity, transform, ...r } = p, e = sw * 0.14;
      return <g transform={transform} opacity={opacity}><T {...r} stroke={mez(tono(trazo, 1 - 0.24 * F), FRIO, 0.06 * F)} /><T {...r} stroke={tono(trazo, 1.02)} strokeWidth={n1(sw * 0.66)} style={undefined} transform={`translate(${n1(-e * 0.7)} ${n1(-e)})`} /><T {...r} stroke={mez(trazo, '#FFFFFF', 0.45)} strokeWidth={n1(sw * 0.16)} opacity={0.6 * F} transform={`translate(${n1(-e * 1.2)} ${n1(-e * 1.5)})`} /></g>;
    }
    return <T {...p} />;
  }
  const b = caja(t, p); if (!b || op < 0.75) return <T {...p} />;
  const [x, y, w, h] = b, min = Math.min(w, h), max = Math.max(w, h); if (!(min >= 9) || max < 16) return <T {...p} />;
  const m: Mat = mat ?? g.mat ?? material(relleno); if (min < 14 && m !== 'metal') return <T {...p} />;
  const barra = (tubo || (max / min > 3.2 && min < (m === 'acero' ? 120 : 70))) && t !== 'path', gr = max > 700, k = F * (gr ? 0.5 : min < 24 ? 0.75 : 1);
  const redondo = t === 'circle' && !gr && (m === 'metal' || (m === 'mate' && hsl(relleno)[2] > 0.13)) && w > 24;
  const s = paradas(relleno, m, barra, k), ps = s.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />);
  const grad = redondo ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={n1(x + w * 0.36)} cy={n1(y + h * 0.3)} r={n1(w * 0.78)}>{ps}</radialGradient>
    : <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={n1(x)} y1={n1(y)} x2={n1(barra ? (w > h ? x : x + w) : x + w * 0.55)} y2={n1(barra ? (w > h ? y + h : y) : y + h)}>{ps}</linearGradient>;
  // los contornos oscuros de dibujo se acercan al color de la pieza y se afinan
  const borde = trazo && sw <= 8 ? { stroke: mez(trazo, tono(relleno, 0.62), 0.55), strokeWidth: n1(sw * 0.7) } : {};
  const { transform, opacity, ...r } = p, limpio = { ...r, stroke: 'none' };
  const tex = min > 34 && m !== 'metal' ? (m === 'madera' ? 'veta' : m === 'papel' ? 'piel' : gr || m === 'cuero' || m === 'hoja' ? 'piedra' : 'lana') : null;
  const suelta = F >= 0.8 && !gr && min > 26 && m !== 'papel';
  const el = <>{grad}{tex && <Trama id={id + 't'} t={tex === 'veta' ? 'veta' : tex} lado={tex === 'veta' ? Math.max(110, Math.min(420, max)) : tex === 'piedra' ? (m === 'cuero' ? 90 : 150) : 90} rot={tex === 'veta' && h > w * 1.4 ? 90 : 0} />}
    <T {...r} {...borde} fill={`url(#${id})`} />
    {tex && <T {...limpio} fill={`url(#${id}t)`} opacity={tex === 'veta' ? (min < 60 ? 0.45 : 0.62) * F : m === 'cuero' || m === 'hoja' ? 0.95 * F : tex === 'lana' ? 0.32 * F : 0.5 * F} />}
    {suelta && t === 'rect' && !barra && <path d={`M${n1(x + Math.min(min / 2, N(p.rx)) + 1)} ${n1(y + 1.4)} H${n1(x + w - Math.min(min / 2, N(p.rx)) - 1)}`} stroke="#fff" strokeWidth={2} opacity={0.34} fill="none" strokeLinecap="round" />}
    {suelta && (m === 'metal' || redondo) && t === 'circle' && <ellipse cx={n1(x + w * 0.35)} cy={n1(y + h * 0.27)} rx={n1(w * 0.15)} ry={n1(h * 0.08)} fill="#fff" opacity={0.42} transform={`rotate(-32 ${n1(x + w * 0.35)} ${n1(y + h * 0.27)})`} />}</>;
  return transform || opacity !== undefined ? <g transform={transform} opacity={opacity}>{el}</g> : el;
};

const Grupo: React.FC<Q> = ({ children, 'data-mat': mat, ...p }) => {
  const g = React.useContext(Hereda), v = { mat: mat ?? g.mat, crudo: g.crudo, fill: p.fill ?? g.fill, stroke: p.stroke ?? g.stroke, sw: p.strokeWidth !== undefined ? N(p.strokeWidth) : g.sw, op: g.op * (p.opacity === undefined ? 1 : N(p.opacity)) };
  return <g {...p}><Hereda.Provider value={v}>{children}</Hereda.Provider></g>;
};
const crudo = (t: string): React.FC<Q> => { const T = t as any; return ({ children, ...p }) => <T {...p}><Hereda.Provider value={{ op: 1, crudo: true }}>{children}</Hereda.Provider></T>; };
const forma = (t: string): React.FC<Q> => (p) => p.children ? React.createElement(t, p) : <Forma t={t} p={p} />;

export const ENVUELTAS: Record<string, React.ElementType | undefined> = {
  g: Grupo as any, ...Object.fromEntries(['clipPath', 'mask', 'pattern', 'marker', 'defs', 'symbol'].map((t) => [t, crudo(t)])), ...Object.fromEntries(['rect', 'path', 'circle', 'ellipse', 'polygon', 'line'].map((t) => [t, forma(t)])),
};

/** Envuelve las piezas de una familia con su cuota de volumen, sin cambiar cómo se llaman ni cómo se mueven. */
export const conVolumen = <R extends Record<string, { pinta: (...a: any[]) => React.ReactNode }>>(r: R, k: number): R =>
  Object.fromEntries(Object.entries(r).map(([id, o]) => [id, { ...o, pinta: (...a: unknown[]) => <Volumen k={k}>{o.pinta(...a)}</Volumen> }])) as R;
