// Primitivas isométricas en SVG para edificios (proyección 30°): cajas, cilindros, ventanas, banderas, cúpulas.
import React from 'react';
import { useNatural } from '../../biblioteca/natural-base';
import { ArbolN, Azotea, CilindroN, CupulaN, Pared, SombraProyectada, VentanaN } from '../../biblioteca/natural-edificios';
const CO = Math.cos(Math.PI / 6), SI = Math.sin(Math.PI / 6);
export const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * CO, (x + y) * SI - z];
const pts = (p: [number, number][]) => p.map((q) => q.join(',')).join(' ');
type V4 = [[number, number], [number, number], [number, number], [number, number]];
const sombra = (c: string, k: number) => { const n = parseInt(c.slice(1), 16); const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };

export const Caja: React.FC<{ x: number; y: number; z?: number; w: number; d: number; h: number; c: string; ventanas?: { filas: number; cols: number; color?: string } }> = ({ x, y, z = 0, w, d, h, c, ventanas }) => {
  const A = iso(x, y + d, z), B = iso(x + w, y + d, z), C = iso(x + w, y, z);
  const At = iso(x, y + d, z + h), Bt = iso(x + w, y + d, z + h), Ct = iso(x + w, y, z + h), Dt = iso(x, y, z + h);
  const nat = useNatural(), ven: React.ReactNode[] = [];
  if (ventanas) {
    const { filas, cols, color = '#8FB4D9' } = ventanas;
    for (let f = 0; f < filas; f++) for (let k = 0; k < cols; k++) {
      const zz = z + h * (0.12 + 0.8 * (f + 0.25) / filas), hh = h * 0.8 / filas * 0.5;
      // cara izquierda (frente y+d)
      const x0 = x + w * (0.08 + 0.84 * (k + 0.2) / cols), ww = w * 0.84 / cols * 0.6;
      const qa: V4 = [iso(x0, y + d, zz), iso(x0 + ww, y + d, zz), iso(x0 + ww, y + d, zz + hh), iso(x0, y + d, zz + hh)];
      ven.push(nat ? <VentanaN key={`a${f}-${k}`} q={qa} c={color} k={1} /> : <polygon key={`a${f}-${k}`} points={pts(qa)} fill={color} opacity={0.9} />);
      const kk = Math.max(1, Math.round(cols * d / w));
      if (k < kk) { const y0 = y + d * (0.08 + 0.84 * (k + 0.2) / kk), dd = d * 0.84 / kk * 0.6; if (nat) ven.push(<VentanaN key={`b${f}-${k}`} q={[iso(x + w, y0 + dd, zz), iso(x + w, y0, zz), iso(x + w, y0, zz + hh), iso(x + w, y0 + dd, zz + hh)]} c={color} k={0.68} />); else ven.push(<polygon key={`b${f}-${k}`} points={pts([iso(x + w, y0, zz), iso(x + w, y0 + dd, zz), iso(x + w, y0 + dd, zz + hh), iso(x + w, y0, zz + hh)])} fill={sombra(color, 0.85)} opacity={0.9} />); }
    }
  }
  if (nat) return <g>{z <= 1 && h > 12 && <SombraProyectada q={[A, B, C, iso(x, y, z)]} h={h} />}<Pared q={[A, B, Bt, At]} c={c} k={1} /><Pared q={[B, C, Ct, Bt]} c={c} k={0.68} /><Azotea q={[Dt, Ct, Bt, At]} c={c} />{ven}</g>;
  return (
    <g>
      <polygon points={pts([A, B, Bt, At])} fill={sombra(c, 0.94)} stroke={sombra(c, 0.7)} strokeWidth={0.8} />
      <polygon points={pts([B, C, Ct, Bt])} fill={sombra(c, 0.8)} stroke={sombra(c, 0.62)} strokeWidth={0.8} />
      <polygon points={pts([Dt, Ct, Bt, At])} fill={sombra(c, 1.08)} stroke={sombra(c, 0.75)} strokeWidth={0.8} />
      {ven}
    </g>
  );
};

export const Cilindro: React.FC<{ x: number; y: number; z?: number; r: number; h: number; c: string; franjas?: number }> = ({ x, y, z = 0, r, h, c, franjas = 0 }) => {
  const [cx, cy] = iso(x, y, z); const rx = r * Math.SQRT2 * CO, ry = r * Math.SQRT2 * SI;
  if (useNatural()) return <CilindroN {...{ cx, cy, rx, ry, h, c, franjas }} />;
  return (
    <g>
      <path d={`M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy} L${cx + rx} ${cy - h} A${rx} ${ry} 0 0 1 ${cx - rx} ${cy - h} Z`} fill={sombra(c, 0.88)} stroke={sombra(c, 0.65)} strokeWidth={0.8} />
      {Array.from({ length: franjas }).map((_, i) => { const yy = cy - h * (i + 1) / (franjas + 1); return <path key={i} d={`M${cx - rx} ${yy} A${rx} ${ry} 0 0 0 ${cx + rx} ${yy}`} fill="none" stroke="#8FB4D9" strokeWidth={h / (franjas + 1) * 0.45} opacity={0.85} />; })}
      <ellipse cx={cx} cy={cy - h} rx={rx} ry={ry} fill={sombra(c, 1.08)} stroke={sombra(c, 0.7)} strokeWidth={0.8} />
    </g>
  );
};

export const Cupula: React.FC<{ x: number; y: number; z: number; r: number; c: string }> = ({ x, y, z, r, c }) => {
  const [cx, cy] = iso(x, y, z); const rx = r * Math.SQRT2 * CO;
  if (useNatural()) return <CupulaN {...{ cx, cy, rx, c }} />;
  return <path d={`M${cx - rx} ${cy} A${rx} ${rx * 0.95} 0 0 1 ${cx + rx} ${cy} A${rx} ${rx * 0.5} 0 0 1 ${cx - rx} ${cy} Z`} fill={c} stroke={sombra(c, 0.7)} strokeWidth={0.8} />;
};

export const Bandera: React.FC<{ x: number; y: number; z: number; alto?: number; f: number; tipo?: 'ue' | 'es' }> = ({ x, y, z, alto = 60, f, tipo = 'ue' }) => {
  const [px, py] = iso(x, y, z); const o = Math.sin(f / 6) * 3;
  return (
    <g>
      <line x1={px} y1={py} x2={px} y2={py - alto} stroke="#555" strokeWidth={2} />
      <path d={`M${px} ${py - alto} q 12 ${-4 + o} 26 0 q 12 ${4 - o} 22 0 v 26 q -10 ${-4 + o} -22 0 q -14 ${4 - o} -26 0 z`} fill={tipo === 'ue' ? '#1F45B8' : '#C60B1E'} />
      {tipo === 'ue' && Array.from({ length: 8 }).map((_, i) => { const a = i / 8 * Math.PI * 2; return <circle key={i} cx={px + 24 + Math.cos(a) * 7} cy={py - alto + 13 + Math.sin(a) * 7} r={1.4} fill="#FFD617" />; })}
    </g>
  );
};

export const Arbol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const [px, py] = iso(x, y, 0);
  if (useNatural()) return <ArbolN {...{ px, py, s }} />;
  return <g transform={`translate(${px} ${py}) scale(${s})`}><rect x={-2} y={-16} width={4} height={16} fill="#8A6A45" /><circle cx={0} cy={-24} r={12} fill="#5DB36A" /><circle cx={-5} cy={-28} r={6} fill="#78C984" /></g>;
};

export const Pajaros: React.FC<{ f: number; x: number; y: number }> = ({ f, x, y }) => (
  <g stroke="#2B3550" strokeWidth={2} fill="none" strokeLinecap="round">
    {[0, 1, 2].map((i) => { const dx = x + i * 26 + f * 0.8, dy = y + (i % 2) * 14 + Math.sin(f / 5 + i) * 3, a = 4 + Math.sin(f / 3 + i) * 3; return <path key={i} d={`M${dx - 8} ${dy - a} Q${dx - 3} ${dy} ${dx} ${dy} Q${dx + 3} ${dy} ${dx + 8} ${dy - a}`} />; })}
  </g>
);
