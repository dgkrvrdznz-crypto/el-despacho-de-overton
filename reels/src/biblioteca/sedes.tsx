/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */
// Sedes reales en isométrico (proyección de 30°, la misma de components/Iso.tsx). Cada sede va sobre su
// plaza, con árboles y banderas que se mueven con el fotograma. Rasgos de cada edificio simplificados para que
// se reconozca la silueta en un móvil; no son planos de arquitectura.
import React from 'react';
import { iso, Caja, Cilindro, Cupula, Arbol } from '../explicador/components/Iso';
import { tono, rnd } from './base';
import { Bandera } from './banderas';
import { mez, useNatural } from './natural-base';
import { Azotea, Faldon, ParcelaN, Pared, SombraProyectada, SueloN, VentanaN } from './natural-edificios';
import { LeonN } from './natural-objetos';

type V2 = [number, number];
const pts = (p: V2[]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const I = (x: number, y: number, z = 0): V2 => iso(x, y, z);

/** Prisma de planta poligonal (x,y) extruido de z a z+h, con ventanas opcionales en las caras vistas. */
export const Prisma: React.FC<{ p: V2[]; z?: number; h: number; c: string; techo?: string; ven?: { filas: number; cada: number; color?: string; alto?: number } }> = ({ p, z = 0, h, c, techo, ven }) => {
  const nat = useNatural();
  const area = p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + (a[0] * b[1] - b[0] * a[1]); }, 0);
  const or = area > 0 ? 1 : -1;
  const caras = p.map((a, i) => {
    const b = p[(i + 1) % p.length]; const ex = b[0] - a[0], ey = b[1] - a[1];
    const nx = ey * or, ny = -ex * or; const L = Math.hypot(nx, ny) || 1;
    return { a, b, nx: nx / L, ny: ny / L, m: (a[0] + b[0] + a[1] + b[1]) / 2, len: Math.hypot(ex, ey) };
  }).filter((k) => k.nx + k.ny > 0.01).sort((u, v) => u.m - v.m);
  return (
    <g>
      {nat && z <= 1 && h > 12 && <SombraProyectada q={p.map(([x, y]) => I(x, y, z))} h={h} />}
      {caras.map((k, i) => {
        const sh = 0.78 + 0.18 * ((k.ny + 1) / 2) - 0.04 * ((k.nx + 1) / 2);
        const ln = Math.max(0.62, Math.min(1, 0.84 + 0.17 * k.ny - 0.17 * k.nx)), izq = I(k.a[0], k.a[1])[0] <= I(k.b[0], k.b[1])[0], li = izq ? k.a : k.b, ld = izq ? k.b : k.a; // luz según hacia dónde mira la cara
        const col = tono(c, sh);
        const vs: React.ReactNode[] = [];
        if (ven) {
          const n = Math.max(1, Math.floor(k.len / ven.cada)); const al = ven.alto ?? 0.5;
          for (let fi = 0; fi < ven.filas; fi++) for (let j = 0; j < n; j++) {
            const t0 = (j + 0.22) / n, t1 = (j + 0.78) / n, z0 = z + h * (0.1 + 0.82 * fi / ven.filas), z1 = z0 + (h * 0.82 / ven.filas) * al;
            const P0: V2 = [k.a[0] + (k.b[0] - k.a[0]) * t0, k.a[1] + (k.b[1] - k.a[1]) * t0], P1: V2 = [k.a[0] + (k.b[0] - k.a[0]) * t1, k.a[1] + (k.b[1] - k.a[1]) * t1];
            if (nat) { const [Wi, Wd] = izq ? [P0, P1] : [P1, P0]; vs.push(<VentanaN key={fi + '-' + j} q={[I(Wi[0], Wi[1], z0), I(Wd[0], Wd[1], z0), I(Wd[0], Wd[1], z1), I(Wi[0], Wi[1], z1)]} c={ven.color ?? '#8FB4D9'} k={ln} />); continue; }
            vs.push(<polygon key={fi + '-' + j} points={pts([I(P0[0], P0[1], z0), I(P1[0], P1[1], z0), I(P1[0], P1[1], z1), I(P0[0], P0[1], z1)])} fill={tono(ven.color ?? '#8FB4D9', sh + 0.1)} opacity={0.92} />);
          }
        }
        if (nat) return <g key={i}><Pared q={[I(li[0], li[1], z), I(ld[0], ld[1], z), I(ld[0], ld[1], z + h), I(li[0], li[1], z + h)]} c={c} k={ln} liso={p.length > 8} />{vs}</g>;
        return <g key={i}><polygon points={pts([I(k.a[0], k.a[1], z), I(k.b[0], k.b[1], z), I(k.b[0], k.b[1], z + h), I(k.a[0], k.a[1], z + h)])} fill={col} stroke={tono(c, 0.62)} strokeWidth={0.8} />{vs}</g>;
      })}
      {nat ? <Azotea q={p.map(([x, y]) => I(x, y, z + h))} c={techo ?? c} /> : <polygon points={pts(p.map(([x, y]) => I(x, y, z + h)))} fill={techo ?? tono(c, 1.1)} stroke={tono(c, 0.7)} strokeWidth={0.8} />}
    </g>
  );
};
const rect = (x: number, y: number, w: number, d: number): V2[] => [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
const circ = (cx: number, cy: number, r: number, n = 24, a0 = 0, a1 = Math.PI * 2): V2[] => Array.from({ length: n }).map((_, i) => { const a = a0 + (a1 - a0) * (i / (n - (a1 - a0 >= Math.PI * 2 - 0.01 ? 0 : 1))); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
/** Tejado a cuatro aguas sobre un rectángulo. */
const Tejado: React.FC<{ x: number; y: number; w: number; d: number; z: number; h: number; c: string }> = ({ x, y, w, d, z, h, c }) => {
  const r = Math.min(w, d) / 2; const along = w >= d;
  const r1: V2 = along ? [x + r, y + d / 2] : [x + w / 2, y + r], r2: V2 = along ? [x + w - r, y + d / 2] : [x + w / 2, y + d - r];
  const A = I(x, y + d, z), B = I(x + w, y + d, z), C = I(x + w, y, z), D = I(x, y, z), R1 = I(r1[0], r1[1], z + h), R2 = I(r2[0], r2[1], z + h);
  const nat = useNatural();
  if (nat) return along ? <g><Faldon q={[D, C, R2, R1]} c={c} k={0.9} /><Faldon q={[A, D, R1]} c={c} k={1} /><Faldon q={[A, B, R2, R1]} c={c} k={1.04} /><Faldon q={[B, C, R2]} c={c} k={0.66} /></g> : <g><Faldon q={[A, D, R1, R2]} c={c} k={1} /><Faldon q={[D, C, R1]} c={c} k={0.9} /><Faldon q={[A, B, R2]} c={c} k={1.04} /><Faldon q={[B, C, R1, R2]} c={c} k={0.66} /></g>;
  return <g stroke={tono(c, 0.6)} strokeWidth={0.8}>{along ? <><polygon points={pts([D, C, R2, R1])} fill={tono(c, 1.12)} /><polygon points={pts([A, D, R1])} fill={tono(c, 1.06)} /><polygon points={pts([A, B, R2, R1])} fill={tono(c, 0.95)} /><polygon points={pts([B, C, R2])} fill={tono(c, 0.78)} /></> : <><polygon points={pts([A, D, R1, R2])} fill={tono(c, 1.06)} /><polygon points={pts([D, C, R1])} fill={tono(c, 1.12)} /><polygon points={pts([A, B, R2])} fill={tono(c, 0.95)} /><polygon points={pts([B, C, R1, R2])} fill={tono(c, 0.78)} /></>}</g>;
};
/** Hilera de columnas delante de una fachada (cara y = y0), de x0 a x1. */
const Columnas: React.FC<{ x0: number; x1: number; y: number; z?: number; h: number; n: number; c?: string; r?: number }> = ({ x0, x1, y, z = 0, h, n, c = '#F4F1EA', r = 6 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <Cilindro key={i} x={x0 + (x1 - x0) * (i / (n - 1))} y={y} z={z} r={r} h={h} c={c} />)}</g>
);
/** Frontón triangular sobre la fachada y = y0. */
const Fronton: React.FC<{ x0: number; x1: number; y: number; z: number; h: number; c?: string }> = ({ x0, x1, y, z, h, c = '#EDE8DC' }) => useNatural() ? (() => { const A = I(x0, y, z), B = I(x1, y, z), T = I((x0 + x1) / 2, y, z + h), m: V2 = [(A[0] + B[0] + T[0]) / 3, (A[1] + B[1] + T[1]) / 3], d = (q: V2, t: number): V2 => [q[0] + (m[0] - q[0]) * t, q[1] + (m[1] - q[1]) * t], b = mez(tono(c, 1), '#FFEBC8', 0.14); return <g><polygon points={pts([A, B, T])} fill={b} stroke={tono(b, 0.8)} strokeWidth={0.6} strokeLinejoin="round" /><polygon points={pts([d(A, 0.24), d(B, 0.24), d(T, 0.24)])} fill={tono(b, 0.74)} /><polygon points={pts([d(A, 0.24), d(B, 0.24), d(T, 0.24)].map(([u, v]): V2 => [u + 0.8, v + 2.4]))} fill={tono(b, 0.9)} /><polyline points={pts([A, T, B])} fill="none" stroke="#fff" strokeWidth={1.3} opacity={0.6} /></g>; })() : (
  <polygon points={pts([I(x0, y, z), I(x1, y, z), I((x0 + x1) / 2, y, z + h)])} fill={c} stroke={tono(c, 0.7)} strokeWidth={1} />
);
const Mastil: React.FC<{ x: number; y: number; z?: number; pais: string; f: number; alto?: number; w?: number }> = ({ x, y, z = 0, pais, f, alto = 90, w = 44 }) => {
  const [px, py] = I(x, y, z);
  const nat = useNatural();
  return <g><line x1={px} y1={py} x2={px} y2={py - alto} stroke="#7D8696" strokeWidth={2.5} />{nat && <><line x1={px - 0.6} y1={py} x2={px - 0.6} y2={py - alto} stroke="#EEF2F7" strokeWidth={0.8} /><circle cx={px} cy={py - alto - 1.5} r={2.6} fill="#C9A24A" /></>}<Bandera pais={pais} w={w} x={px + 1} y={py - alto} f={f + x} ondea /></g>;
};
/** Plaza: suelo de baldosa o césped alrededor de la sede, con árboles. */
const Plaza: React.FC<{ w: number; d: number; c?: string; cesped?: boolean; arboles?: number; agua?: boolean; semilla?: number }> = ({ w, d, c = '#E6E3DA', cesped = true, arboles = 8, agua, semilla = 1 }) => {
  const x = -w / 2, y = -d / 2, nat = useNatural();
  return (
    <g>
      <polygon points={pts([I(x, y + d, 0), I(x + w, y + d, 0), I(x + w, y + d, -14), I(x, y + d, -14)])} fill={tono(c, 0.82)} />
      <polygon points={pts([I(x + w, y, 0), I(x + w, y + d, 0), I(x + w, y + d, -14), I(x + w, y, -14)])} fill={tono(c, 0.7)} />
      {nat ? <SueloN q={[I(x, y + d), I(x + w, y + d), I(x + w, y), I(x, y)]} c={c} n={Math.round(w / 26)} m={Math.round(d / 26)} /> : <polygon points={pts([I(x, y), I(x + w, y), I(x + w, y + d), I(x, y + d)])} fill={c} />}
      {cesped && nat && <ParcelaN q={[I(x + 14, y + d - 14), I(x + w - 14, y + d - 14), I(x + w - 14, y + d - 70), I(x + 14, y + d - 70)]} />}
      {agua && nat && <ParcelaN agua q={[I(x + w - 80, y + d - 14), I(x + w - 14, y + d - 14), I(x + w - 14, y + 14), I(x + w - 80, y + 14)]} />}
      {cesped && !nat && <polygon points={pts([I(x + 14, y + d - 70), I(x + w - 14, y + d - 70), I(x + w - 14, y + d - 14), I(x + 14, y + d - 14)])} fill="#BFD9AE" />}
      {agua && !nat && <polygon points={pts([I(x + w - 80, y + 14), I(x + w - 14, y + 14), I(x + w - 14, y + d - 14), I(x + w - 80, y + d - 14)])} fill="#9CC7E4" />}
    </g>
  );
};
const ArbolesFila: React.FC<{ w: number; d: number; n?: number; semilla?: number }> = ({ w, d, n = 6, semilla = 1 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <Arbol key={i} x={-w / 2 + 30 + (w - 60) * (i / Math.max(1, n - 1))} y={d / 2 - 40} s={1.6 + rnd(i + semilla) * 0.6} />)}</g>
);

const Leon: React.FC<{ x: number }> = ({ x }) => { const p = I(x + 20, 165, 20); return useNatural() ? <LeonN x={p[0] + 1} y={p[1] + 2} /> : <path d={`M${p[0] - 18} ${p[1]} q0 -30 18 -34 q20 -2 22 20 l-6 14 Z`} fill="#6E6656" />; };

type Sede = { nombre: string; ciudad: string; inst: string; claves: string[]; aviso?: string; pinta: (f: number) => React.ReactNode; esc?: number; dy?: number };
const PIEDRA = '#E4DED0', BLANCO = '#EEF0F3', CRISTAL = '#7FA6CF', CRIS_OSC = '#5E86B5', LADRILLO = '#B5553A', PIZARRA = '#5B6B84';

export const SEDES: Record<string, Sede> = {
  ONU_SEDE: { nombre: 'Sede de la ONU', ciudad: 'Nueva York', inst: 'Naciones Unidas', claves: ['ONU', 'Naciones Unidas', 'Secretaría', 'Nueva York', 'East River'], pinta: (f) => <g>
    <Plaza w={520} d={420} agua /><Prisma p={rect(-200, 40, 170, 110)} h={50} c="#E8E6E0" />
    <Prisma p={[[-170, 50], [-60, 50], [-50, 100], [-60, 150], [-170, 150], [-180, 100]]} z={50} h={28} c="#F1EFE9" techo="#D9D6CC" />
    <Prisma p={rect(20, -150, 60, 230)} h={400} c="#E9ECEF" ven={{ filas: 28, cada: 26, color: '#6FA0C8', alto: 0.65 }} />
    {Array.from({ length: 9 }).map((_, i) => <Mastil key={i} x={-220 + i * 26} y={200} pais={['us', 'fr', 'gb', 'cn', 'ru', 'br', 'in', 'es', 'onu'][i]} f={f} alto={70} w={30} />)}
    <ArbolesFila w={520} d={420} n={5} /></g>, esc: 0.92, dy: 40 },
  PALACIO_NACIONES: { nombre: 'Palacio de las Naciones (ONU Ginebra)', ciudad: 'Ginebra', inst: 'Naciones Unidas', claves: ['ONU', 'Ginebra', 'Palacio de las Naciones', 'Consejo de Derechos Humanos'], pinta: (f) => <g>
    <Plaza w={560} d={420} /><Prisma p={rect(-240, -120, 120, 260)} h={90} c={PIEDRA} ven={{ filas: 4, cada: 30, color: '#9AA9BC' }} /><Prisma p={rect(-120, -40, 260, 100)} h={130} c={PIEDRA} ven={{ filas: 5, cada: 26, color: '#9AA9BC' }} />
    <Columnas x0={-100} x1={120} y={64} h={110} n={10} c="#F4F1EA" /><Prisma p={rect(140, -120, 110, 240)} h={90} c={PIEDRA} ven={{ filas: 4, cada: 30, color: '#9AA9BC' }} />
    {Array.from({ length: 12 }).map((_, i) => <Mastil key={i} x={-200 + i * 36} y={170} pais={['onu', 'ch', 'fr', 'de', 'it', 'es', 'jp', 'br', 'za', 'in', 'cn', 'us'][i]} f={f} alto={76} w={30} />)}</g>, dy: 40 },
  CIJ_PALACIO_PAZ: { nombre: 'Palacio de la Paz (Corte Internacional de Justicia)', ciudad: 'La Haya', inst: 'Corte Internacional de Justicia', claves: ['CIJ', 'Corte Internacional de Justicia', 'Palacio de la Paz', 'La Haya', 'Tribunal Permanente de Arbitraje'], pinta: (f) => <g>
    <Plaza w={560} d={420} /><Prisma p={rect(-220, -80, 400, 130)} h={120} c={LADRILLO} ven={{ filas: 3, cada: 34, color: '#E8DFC8', alto: 0.6 }} />
    <Tejado x={-220} y={-80} w={400} d={130} z={120} h={60} c={PIZARRA} />
    <Prisma p={rect(-60, 52, 140, 22)} h={100} c="#E7DDC6" ven={{ filas: 2, cada: 28, color: '#3A4A5A' }} />
    <Prisma p={rect(150, 20, 60, 60)} h={250} c={LADRILLO} ven={{ filas: 7, cada: 30, color: '#E8DFC8' }} /><Prisma p={rect(155, 25, 50, 50)} z={250} h={40} c="#E7DDC6" />
    <path d={`M${I(180, 50, 290).join(' ')} L${I(180, 50, 400).join(' ')}`} stroke={PIZARRA} strokeWidth={22} strokeLinecap="round" /><circle cx={I(180, 80, 210)[0]} cy={I(180, 80, 210)[1]} r={14} fill="#F4F1EA" stroke="#3A4A5A" strokeWidth={3} />
    <Prisma p={rect(-215, -40, 50, 50)} z={120} h={90} c={LADRILLO} /><Tejado x={-215} y={-40} w={50} d={50} z={210} h={40} c={PIZARRA} />
    <ArbolesFila w={560} d={420} n={6} /><Mastil x={-250} y={170} pais="onu" f={f} /></g>, dy: 40 },
  CPI_SEDE: { nombre: 'Sede de la Corte Penal Internacional', ciudad: 'La Haya', inst: 'Corte Penal Internacional', claves: ['CPI', 'Corte Penal Internacional', 'La Haya', 'Estatuto de Roma', 'dunas'], pinta: (f) => <g>
    <Plaza w={560} d={460} c="#D6E5C8" cesped={false} />
    {[[-200, -150, 90, 220], [-90, -170, 90, 300], [20, -150, 90, 260], [130, -110, 90, 180], [-150, 20, 90, 150], [-40, 40, 90, 120]].map(([x, y, s, h], i) => <Prisma key={i} p={rect(x, y, s, s)} h={h} c={i % 2 ? '#EDF0EE' : '#DDE6E0'} ven={{ filas: Math.round(h / 22), cada: 22, color: '#6FAF8E', alto: 0.7 }} />)}
    {[[-230, 150], [-180, 190], [210, 120], [180, 180], [100, 200]].map(([x, y], i) => <ellipse key={i} cx={I(x, y)[0]} cy={I(x, y)[1]} rx={50} ry={18} fill="#A8C98E" />)}
    <Mastil x={200} y={60} pais="onu" f={f} /><Mastil x={230} y={20} pais="nl" f={f} /></g>, dy: 50 },
  TEDH: { nombre: 'Tribunal Europeo de Derechos Humanos', ciudad: 'Estrasburgo', inst: 'TEDH (Consejo de Europa)', claves: ['TEDH', 'Tribunal Europeo de Derechos Humanos', 'Estrasburgo', 'Convenio Europeo de Derechos Humanos', 'Consejo de Europa'], pinta: (f) => <g>
    <Plaza w={560} d={420} agua /><Prisma p={rect(-180, -150, 300, 90)} h={150} c="#DCE1E8" ven={{ filas: 6, cada: 30, color: '#8FA9C4' }} />
    <Cilindro x={-130} y={40} r={80} h={190} c="#C9CED6" franjas={8} /><Cilindro x={60} y={60} r={70} h={150} c="#C9CED6" franjas={6} />
    <Prisma p={[[-60, -60], [0, -60], [0, 60], [-60, 60]]} h={110} c="#B9C2D0" ven={{ filas: 4, cada: 20, color: '#A3352E' }} />
    <ArbolesFila w={560} d={420} n={5} /><Mastil x={-240} y={160} pais="ue" f={f} /></g>, dy: 40 },
  CONSEJO_EUROPA: { nombre: 'Palacio de Europa (Consejo de Europa)', ciudad: 'Estrasburgo', inst: 'Consejo de Europa', claves: ['Consejo de Europa', 'Estrasburgo', 'Palacio de Europa', 'Asamblea Parlamentaria'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-200, -200, 360, 360)} h={140} c="#9C6A4A" ven={{ filas: 6, cada: 22, color: '#D9C6A8', alto: 0.6 }} />
    <Prisma p={rect(-120, -120, 200, 200)} z={140} h={24} c="#86593D" />
    {Array.from({ length: 10 }).map((_, i) => <Mastil key={i} x={-230 + i * 44} y={200} pais={['ue', 'fr', 'de', 'it', 'es', 'gb', 'tr', 'ua', 'pl', 'nl'][i]} f={f} alto={80} w={30} />)}</g>, dy: 30 },
  PARLAMENTO_EUROPEO: { nombre: 'Parlamento Europeo (edificio Louise Weiss)', ciudad: 'Estrasburgo', inst: 'Parlamento Europeo', claves: ['Parlamento Europeo', 'Estrasburgo', 'Louise Weiss', 'eurodiputados', 'pleno'], pinta: (f) => <g>
    <Plaza w={560} d={460} agua /><Prisma p={circ(-40, -10, 170, 30, Math.PI * 0.55, Math.PI * 2.05)} h={140} c="#DCE3EC" ven={{ filas: 6, cada: 30, color: '#8FB4D9' }} />
    <Cilindro x={-40} y={-10} r={110} h={230} c="#C9D4E2" franjas={10} /><ellipse cx={I(-40, -10, 230)[0]} cy={I(-40, -10, 230)[1]} rx={110 * 1.22} ry={110 * 0.7} fill="#E8EEF5" stroke="#9AA9BC" />
    <Cupula x={-40} y={-10} z={80} r={60} c="#B6C6DA" />
    <ArbolesFila w={560} d={460} n={6} />{[0, 1, 2].map((i) => <Mastil key={i} x={150 + i * 30} y={180} pais={['ue', 'fr', 'es'][i]} f={f} />)}</g>, dy: 40 },
  COMISION_BERLAYMONT: { nombre: 'Edificio Berlaymont (Comisión Europea)', ciudad: 'Bruselas', inst: 'Comisión Europea', claves: ['Comisión Europea', 'Berlaymont', 'Bruselas', 'colegio de comisarios'], pinta: (f) => <g>
    <Plaza w={560} d={480} />
    {[[-40, -220, 80, 200], [-230, -40, 200, 80], [30, -40, 200, 80], [-40, 30, 80, 200]].map(([x, y, w, d], i) => <Prisma key={i} p={rect(x, y, w, d)} h={200} c="#DDE3EA" ven={{ filas: 12, cada: 18, color: '#7FA6CF', alto: 0.7 }} />)}
    <Prisma p={rect(-50, -50, 100, 100)} h={220} c="#CFD8E3" ven={{ filas: 12, cada: 18, color: '#7FA6CF', alto: 0.7 }} />
    {Array.from({ length: 6 }).map((_, i) => <Mastil key={i} x={110 + i * 26} y={210} pais={i % 2 ? 'ue' : 'ue'} f={f + i * 5} alto={70} w={30} />)}</g>, dy: 30 },
  CONSEJO_UE: { nombre: 'Edificio Europa (Consejo Europeo y Consejo de la UE)', ciudad: 'Bruselas', inst: 'Consejo Europeo / Consejo de la UE', claves: ['Consejo Europeo', 'Consejo de la UE', 'Edificio Europa', 'Bruselas', 'cumbre', 'farol'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-200, -200, 360, 360)} h={190} c="#D8E2EC" techo="#C2CEDB" ven={{ filas: 9, cada: 16, color: '#A8C0D8', alto: 0.85 }} />
    <path d={(() => { const c = I(-20, -20, 110); return `M${c[0] - 70} ${c[1] + 60} Q${c[0] - 90} ${c[1] - 110} ${c[0]} ${c[1] - 130} Q${c[0] + 90} ${c[1] - 110} ${c[0] + 70} ${c[1] + 60} Z`; })()} fill="#F28C28" opacity={0.85} />
    {Array.from({ length: 8 }).map((_, i) => <Mastil key={i} x={-230 + i * 40} y={210} pais={['ue', 'de', 'fr', 'it', 'es', 'pl', 'pt', 'gr'][i]} f={f} alto={70} w={30} />)}</g>, dy: 30 },
  TJUE: { nombre: 'Tribunal de Justicia de la UE', ciudad: 'Luxemburgo', inst: 'Tribunal de Justicia de la UE', claves: ['TJUE', 'Tribunal de Justicia de la Unión Europea', 'Luxemburgo', 'Kirchberg', 'torres doradas', 'cuestión prejudicial'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-220, -100, 360, 200)} h={60} c="#E8E2D2" ven={{ filas: 2, cada: 26 }} />
    {[[-160, -150], [-40, -150], [80, -150]].map(([x, y], i) => <Prisma key={i} p={rect(x, y, 70, 70)} h={i === 2 ? 340 : 300} c="#C8A85A" ven={{ filas: i === 2 ? 22 : 19, cada: 18, color: '#7A6430', alto: 0.6 }} />)}
    <Prisma p={rect(-120, 30, 200, 60)} z={60} h={30} c="#D9CDB4" />
    <ArbolesFila w={560} d={460} n={6} /><Mastil x={-250} y={180} pais="ue" f={f} /><Mastil x={-220} y={200} pais="lu" f={f} /></g>, dy: 50 },
  BCE: { nombre: 'Banco Central Europeo', ciudad: 'Fráncfort', inst: 'BCE', claves: ['BCE', 'Banco Central Europeo', 'Fráncfort', 'euro', 'tipos de interés', 'Lagarde'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-240, 60, 420, 100)} h={50} c="#B9C2CC" ven={{ filas: 2, cada: 30, color: '#6E8FB0' }} />
    <Prisma p={[[-150, -120], [-40, -150], [-20, -60], [-130, -30]]} h={380} c="#9FB6CC" ven={{ filas: 30, cada: 18, color: '#C9DAEA', alto: 0.5 }} />
    <Prisma p={[[0, -100], [110, -130], [130, -40], [20, -10]]} h={340} c="#93ABC2" ven={{ filas: 27, cada: 18, color: '#C9DAEA', alto: 0.5 }} />
    <Prisma p={rect(-40, -80, 50, 50)} h={300} c="#B7CADC" />
    <Mastil x={-250} y={190} pais="ue" f={f} /></g>, dy: 60, esc: 0.92 },
  OTAN: { nombre: 'Cuartel general de la OTAN', ciudad: 'Bruselas', inst: 'OTAN', claves: ['OTAN', 'NATO', 'Bruselas', 'Alianza Atlántica', 'artículo 5'], pinta: (f) => <g>
    <Plaza w={600} d={480} /><Prisma p={rect(-250, -40, 500, 70)} h={70} c="#C9CFD6" ven={{ filas: 3, cada: 24, color: '#7FA6CF' }} />
    {[-210, -130, -50, 30, 110, 190].map((x, i) => <Prisma key={i} p={[[x, -200], [x + 50, -220], [x + 60, -40], [x + 10, -40]]} h={90 + (i % 2) * 20} c="#BCC4CE" techo="#9AA6B6" ven={{ filas: 4, cada: 26, color: '#7FA6CF' }} />)}
    {[-210, -130, -50, 30, 110, 190].map((x, i) => <Prisma key={'b' + i} p={[[x, 30], [x + 60, 30], [x + 50, 190], [x, 170]]} h={80 + (i % 2) * 20} c="#BCC4CE" techo="#9AA6B6" ven={{ filas: 3, cada: 26, color: '#7FA6CF' }} />)}
    {Array.from({ length: 6 }).map((_, i) => <Mastil key={i} x={-280} y={-120 + i * 50} pais={['otan', 'us', 'gb', 'fr', 'de', 'es'][i]} f={f} alto={80} w={30} />)}</g>, dy: 30 },
  OMC: { nombre: 'Centro William Rappard (OMC)', ciudad: 'Ginebra', inst: 'Organización Mundial del Comercio', claves: ['OMC', 'Organización Mundial del Comercio', 'Ginebra', 'aranceles', 'comercio'], pinta: (f) => <g>
    <Plaza w={560} d={440} agua /><Prisma p={rect(-200, -120, 340, 200)} h={120} c="#EDE7D8" ven={{ filas: 4, cada: 26, color: '#7D8C9E' }} />
    <Tejado x={-200} y={-120} w={340} d={200} z={120} h={70} c="#6E7B8C" /><Columnas x0={-80} x1={40} y={84} h={110} n={6} />
    <ArbolesFila w={560} d={440} n={6} /><Mastil x={-250} y={170} pais="ch" f={f} /></g>, dy: 40 },
  FMI: { nombre: 'Sede del Fondo Monetario Internacional', ciudad: 'Washington D. C.', inst: 'FMI', claves: ['FMI', 'Fondo Monetario Internacional', 'Washington', 'rescate', 'préstamo', 'deuda'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-210, -180, 380, 340)} h={200} c="#E3DCCC" ven={{ filas: 11, cada: 20, color: '#7D8C9E', alto: 0.55 }} />
    <Prisma p={rect(-60, 120, 80, 50)} h={200} c="#9FC0DC" ven={{ filas: 10, cada: 14, color: '#E8F0F8' }} />
    <ArbolesFila w={560} d={460} n={6} /><Mastil x={220} y={180} pais="us" f={f} /></g>, dy: 40 },
  BANCO_MUNDIAL: { nombre: 'Sede del Banco Mundial', ciudad: 'Washington D. C.', inst: 'Banco Mundial', claves: ['Banco Mundial', 'Washington', 'desarrollo', 'préstamo', 'pobreza'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-210, -170, 360, 320)} h={220} c="#E9E7E2" ven={{ filas: 13, cada: 18, color: '#6E8FB0', alto: 0.5 }} />
    <Prisma p={rect(-90, 60, 120, 110)} h={150} c="#B9D2E8" techo="#DCEAF6" ven={{ filas: 7, cada: 16, color: '#F2F7FB' }} />
    <ArbolesFila w={560} d={460} n={6} /><Mastil x={220} y={180} pais="us" f={f} /></g>, dy: 40 },
  UNION_AFRICANA: { nombre: 'Sede de la Unión Africana', ciudad: 'Adís Abeba', inst: 'Unión Africana', claves: ['Unión Africana', 'Adís Abeba', 'África', 'Etiopía'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={circ(40, 40, 140, 30, 0, Math.PI)} h={70} c="#D9D3C4" ven={{ filas: 2, cada: 28 }} /><Cupula x={40} y={40} z={40} r={110} c="#C9B48A" />
    <Prisma p={[[-200, -160], [-110, -180], [-90, -80], [-180, -60]]} h={330} c="#C7D3DE" ven={{ filas: 24, cada: 18, color: '#6E8FB0', alto: 0.6 }} />
    <ArbolesFila w={560} d={460} n={6} /><Mastil x={-240} y={180} pais="union_africana" f={f} /><Mastil x={-210} y={200} pais="et" f={f} /></g>, dy: 50 },
  OEA: { nombre: 'Edificio de la OEA (Casa de las Américas)', ciudad: 'Washington D. C.', inst: 'Organización de Estados Americanos', claves: ['OEA', 'Organización de Estados Americanos', 'Washington', 'América'], pinta: (f) => <g>
    <Plaza w={560} d={440} /><Prisma p={rect(-200, -120, 360, 200)} h={130} c="#F2F0EA" ven={{ filas: 3, cada: 34, color: '#7D8C9E' }} />
    <Tejado x={-200} y={-120} w={360} d={200} z={130} h={50} c="#B5553A" /><Columnas x0={-90} x1={50} y={84} h={110} n={6} /><Fronton x0={-100} x1={60} y={84} z={110} h={40} />
    <ArbolesFila w={560} d={440} n={6} />{Array.from({ length: 6 }).map((_, i) => <Mastil key={i} x={-260 + i * 30} y={180} pais={['us', 'mx', 'br', 'ar', 'co', 'cl'][i]} f={f} alto={70} w={28} />)}</g>, dy: 40 },
  OMS: { nombre: 'Sede de la Organización Mundial de la Salud', ciudad: 'Ginebra', inst: 'OMS', claves: ['OMS', 'Organización Mundial de la Salud', 'Ginebra', 'pandemia', 'salud'], pinta: (f) => <g>
    <Plaza w={600} d={420} /><Prisma p={rect(-260, -60, 480, 90)} z={40} h={150} c="#EEF0F2" ven={{ filas: 7, cada: 16, color: '#4A5A6E', alto: 0.6 }} />
    {Array.from({ length: 8 }).map((_, i) => <Caja key={i} x={-250 + i * 64} y={20} w={10} d={10} h={40} c="#D9DCE0" />)}
    <ArbolesFila w={600} d={420} n={6} /><Mastil x={250} y={150} pais="onu" f={f} /></g>, dy: 30 },
  ACNUR: { nombre: 'Sede de ACNUR', ciudad: 'Ginebra', inst: 'ACNUR (Agencia de la ONU para los Refugiados)', claves: ['ACNUR', 'refugiados', 'asilo', 'Ginebra', 'ONU'], pinta: (f) => <g>
    <Plaza w={560} d={420} /><Prisma p={[[-220, -120], [100, -120], [100, -40], [-140, -40], [-140, 120], [-220, 120]]} h={140} c="#CFE0EE" ven={{ filas: 7, cada: 20, color: '#2E6FB0', alto: 0.6 }} />
    <ArbolesFila w={560} d={420} n={5} /><Mastil x={200} y={120} pais="onu" f={f} /></g>, dy: 30 },
  CICR: { nombre: 'Sede del Comité Internacional de la Cruz Roja', ciudad: 'Ginebra', inst: 'CICR', claves: ['CICR', 'Cruz Roja', 'Ginebra', 'Derecho internacional humanitario', 'Convenios de Ginebra'], pinta: (f) => <g>
    <Plaza w={560} d={420} /><Prisma p={rect(-200, -110, 340, 180)} h={130} c="#F1ECE0" ven={{ filas: 4, cada: 26, color: '#7D8C9E' }} /><Tejado x={-200} y={-110} w={340} d={180} z={130} h={50} c="#6E7B8C" />
    <ArbolesFila w={560} d={420} n={6} /><Mastil x={-240} y={160} pais="cruz_roja" f={f} alto={110} w={50} /><Mastil x={-200} y={180} pais="ch" f={f} /></g>, dy: 40 },
  OIT: { nombre: 'Sede de la Organización Internacional del Trabajo', ciudad: 'Ginebra', inst: 'OIT', claves: ['OIT', 'Organización Internacional del Trabajo', 'Ginebra', 'trabajo', 'convenios laborales'], pinta: (f) => <g>
    <Plaza w={600} d={460} /><Prisma p={[...circ(0, 300, 420, 16, Math.PI * 1.3, Math.PI * 1.7), ...circ(0, 300, 340, 16, Math.PI * 1.7, Math.PI * 1.3)]} h={150} c="#E2E4E6" ven={{ filas: 9, cada: 14, color: '#4A5A6E', alto: 0.6 }} />
    <ArbolesFila w={600} d={460} n={6} /><Mastil x={240} y={170} pais="onu" f={f} /></g>, dy: 50 },
  TIDM: { nombre: 'Tribunal Internacional del Derecho del Mar', ciudad: 'Hamburgo', inst: 'TIDM', claves: ['TIDM', 'Derecho del Mar', 'Hamburgo', 'CONVEMAR', 'Elba'], pinta: (f) => <g>
    <Plaza w={560} d={460} c="#D9E6D0" agua /><Prisma p={rect(-200, -120, 260, 140)} h={120} c="#E6E9EC" ven={{ filas: 4, cada: 22, color: '#6E8FB0' }} />
    <Prisma p={[[-60, -40], [140, -90], [160, 30], [-40, 60]]} h={90} c="#C9D8E6" ven={{ filas: 3, cada: 22, color: '#2E6FB0' }} /><Cilindro x={-150} y={40} r={40} h={140} c="#D8DDE3" franjas={4} />
    <ArbolesFila w={560} d={460} n={6} /><Mastil x={-240} y={170} pais="onu" f={f} /><Mastil x={-210} y={190} pais="de" f={f} /></g>, dy: 40 },
  OIEA: { nombre: 'Centro Internacional de Viena (OIEA)', ciudad: 'Viena', inst: 'OIEA (Organismo Internacional de Energía Atómica)', claves: ['OIEA', 'energía atómica', 'Viena', 'nuclear', 'inspectores'], pinta: (f) => <g>
    <Plaza w={600} d={500} />{[0, 1, 2].map((k) => { const a = -Math.PI / 2 + k * (Math.PI * 2 / 3); const cx = Math.cos(a) * 110, cy = Math.sin(a) * 110; return <g key={k}><Prisma p={circ(cx, cy, 70, 14, a + Math.PI * 0.5, a + Math.PI * 1.5)} h={240 - k * 30} c="#D3D8DE" ven={{ filas: 14, cada: 16, color: '#6E8FB0', alto: 0.55 }} /></g>; })}
    <Mastil x={240} y={200} pais="onu" f={f} /><Mastil x={270} y={170} pais="at" f={f} /></g>, dy: 40 },
  INTERPOL: { nombre: 'Secretaría General de INTERPOL', ciudad: 'Lyon', inst: 'INTERPOL', claves: ['INTERPOL', 'Lyon', 'notificación roja', 'policía internacional', 'orden de detención'], pinta: (f) => <g>
    <Plaza w={560} d={460} agua /><Prisma p={rect(-200, -150, 300, 260)} h={170} c="#C4CBD3" ven={{ filas: 9, cada: 18, color: '#3F5A78', alto: 0.6 }} /><Prisma p={rect(-200, -150, 300, 40)} z={170} h={20} c="#9AA6B6" />
    <ArbolesFila w={560} d={460} n={5} /><Mastil x={-250} y={170} pais="fr" f={f} /></g>, dy: 40 },
  EUROPOL: { nombre: 'Sede de Europol', ciudad: 'La Haya', inst: 'Europol', claves: ['Europol', 'La Haya', 'policía europea', 'crimen organizado'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={[[-220, -140], [80, -160], [120, -80], [60, 60], [-200, 80]]} h={140} c="#CFDCD3" ven={{ filas: 8, cada: 18, color: '#4F8A6E', alto: 0.6 }} />
    <ArbolesFila w={560} d={460} n={6} /><Mastil x={200} y={150} pais="ue" f={f} /></g>, dy: 30 },
  CONGRESO_DIPUTADOS: { nombre: 'Congreso de los Diputados', ciudad: 'Madrid', inst: 'Cortes Generales de España', claves: ['Congreso', 'Congreso de los Diputados', 'Madrid', 'Carrera de San Jerónimo', 'leones', 'España'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-190, -130, 320, 220)} h={130} c="#E8DFC8" ven={{ filas: 3, cada: 34, color: '#6E5A3A' }} />
    <Columnas x0={-90} x1={30} y={94} h={110} n={6} /><Fronton x0={-100} x1={40} y={94} z={110} h={44} c="#EFE7D2" />
    {[-150, 100].map((x, i) => <g key={i}><Caja x={x} y={150} w={40} d={30} h={20} c="#BFB59E" /><Leon x={x} /></g>)}
    <Mastil x={-40} y={-20} z={130} pais="es" f={f} alto={60} /><Mastil x={-10} y={-20} z={130} pais="ue" f={f} alto={60} /></g>, dy: 40 },
  CASA_BLANCA: { nombre: 'Casa Blanca', ciudad: 'Washington D. C.', inst: 'Presidencia de EE. UU.', claves: ['Casa Blanca', 'Washington', 'presidente de EE. UU.', 'Despacho Oval'], pinta: (f) => <g>
    <Plaza w={560} d={460} c="#CFE3BF" cesped={false} /><Prisma p={rect(-230, -80, 400, 120)} h={90} c="#F4F4F2" ven={{ filas: 2, cada: 30, color: '#7D8C9E' }} />
    <Prisma p={rect(-110, -60, 160, 100)} h={120} c="#F7F7F5" ven={{ filas: 2, cada: 28, color: '#7D8C9E' }} /><Prisma p={circ(-30, 50, 50, 16, 0, Math.PI)} h={110} c="#F7F7F5" /><Columnas x0={-70} x1={10} y={92} h={100} n={5} />
    <Mastil x={-30} y={-10} z={120} pais="us" f={f} alto={70} w={40} /><ArbolesFila w={560} d={460} n={6} /></g>, dy: 40 },
  CAPITOLIO: { nombre: 'Capitolio de EE. UU.', ciudad: 'Washington D. C.', inst: 'Congreso de EE. UU.', claves: ['Capitolio', 'Congreso de EE. UU.', 'Senado', 'Washington'], pinta: (f) => <g>
    <Plaza w={600} d={460} /><Prisma p={rect(-270, -60, 500, 120)} h={90} c="#F2F0EA" ven={{ filas: 2, cada: 26, color: '#7D8C9E' }} />
    <Cilindro x={-20} y={0} z={90} r={70} h={60} c="#F2F0EA" franjas={0} /><Columnas x0={-70} x1={30} y={64} z={90} h={56} n={8} r={4} /><Cupula x={-20} y={0} z={150} r={66} c="#F7F6F1" />
    <Cilindro x={-20} y={0} z={210} r={14} h={40} c="#F2F0EA" /><Mastil x={-20} y={0} z={250} pais="us" f={f} alto={40} w={30} /><ArbolesFila w={600} d={460} n={6} /></g>, dy: 30 },
  KREMLIN: { nombre: 'Kremlin (torre Spásskaya)', ciudad: 'Moscú', inst: 'Presidencia de Rusia', claves: ['Kremlin', 'Moscú', 'Rusia', 'Plaza Roja', 'Putin'], pinta: (f) => <g>
    <Plaza w={600} d={460} c="#D7D2C8" cesped={false} /><Prisma p={rect(-280, 40, 560, 26)} h={70} c="#A9362E" />{Array.from({ length: 16 }).map((_, i) => <Caja key={i} x={-276 + i * 35} y={44} z={70} w={14} d={18} h={16} c="#A9362E" />)}
    <Prisma p={rect(-50, 20, 80, 80)} h={190} c="#A9362E" ven={{ filas: 3, cada: 30, color: '#E8DFC8' }} /><Prisma p={rect(-40, 30, 60, 60)} z={190} h={60} c="#B5453C" />
    <path d={(() => { const a = I(-10, 60, 250); return `M${a[0] - 40} ${a[1]} L${a[0]} ${a[1] - 140} L${a[0] + 40} ${a[1]} Z`; })()} fill="#2F6B4F" /><polygon points={(() => { const a = I(-10, 60, 400); return Array.from({ length: 10 }).map((_, i) => { const r = i % 2 ? 9 : 22, an = -Math.PI / 2 + i * Math.PI / 5; return `${a[0] + Math.cos(an) * r},${a[1] + Math.sin(an) * r}`; }).join(' '); })()} fill="#D6304A" stroke="#F2C53D" strokeWidth={2} />
    <Prisma p={rect(-200, -160, 300, 120)} h={110} c="#F0E6CF" ven={{ filas: 3, cada: 26, color: '#7D8C9E' }} /><Cupula x={-50} y={-100} z={110} r={40} c="#2F6B4F" /><Mastil x={-50} y={-100} z={150} pais="ru" f={f} alto={50} w={34} /></g>, dy: 50 },
  BUNDESTAG: { nombre: 'Reichstag (Bundestag)', ciudad: 'Berlín', inst: 'Parlamento de Alemania', claves: ['Bundestag', 'Reichstag', 'Berlín', 'Alemania', 'cúpula de cristal'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-200, -140, 340, 240)} h={120} c="#D9D2BE" ven={{ filas: 3, cada: 30, color: '#6E6A5A' }} />
    {[[-200, -140], [100, -140], [-200, 60], [100, 60]].map(([x, y], i) => <Prisma key={i} p={rect(x, y, 40, 40)} h={160} c="#CFC7B0" />)}
    <Columnas x0={-90} x1={30} y={104} h={100} n={6} /><Fronton x0={-100} x1={40} y={104} z={100} h={36} />
    <Cupula x={-30} y={-20} z={120} r={80} c="#BFD6E8" /><path d={(() => { const c = I(-30, -20, 120); return `M${c[0] - 80} ${c[1]} Q${c[0]} ${c[1] - 150} ${c[0] + 80} ${c[1]} M${c[0] - 40} ${c[1] - 6} Q${c[0]} ${c[1] - 120} ${c[0] + 40} ${c[1] - 6}`; })()} stroke="#8FA9C4" strokeWidth={3} fill="none" />
    <Mastil x={-180} y={-120} z={160} pais="de" f={f} alto={50} /><Mastil x={120} y={-120} z={160} pais="ue" f={f} alto={50} /></g>, dy: 40 },
  DOWNING_STREET: { nombre: 'Número 10 de Downing Street', ciudad: 'Londres', inst: 'Gobierno del Reino Unido', claves: ['Downing Street', 'Londres', 'primer ministro británico', 'Reino Unido'], pinta: (f) => <g>
    <Plaza w={520} d={400} c="#BDB8AE" cesped={false} /><Prisma p={rect(-200, -80, 360, 120)} h={170} c="#4A3A34" ven={{ filas: 4, cada: 40, color: '#F2EEE4', alto: 0.55 }} />
    <polygon points={pts([I(-40, 40, 0), I(10, 40, 0), I(10, 40, 70), I(-40, 40, 70)])} fill="#121212" /><circle cx={I(-15, 40, 40)[0]} cy={I(-15, 40, 40)[1]} r={3} fill="#C8A85A" />
    <polygon points={pts([I(-48, 40, 70), I(18, 40, 70), I(18, 40, 76), I(-48, 40, 76)])} fill="#F2EEE4" /><Mastil x={-180} y={-60} z={170} pais="gb" f={f} alto={50} w={40} /></g>, dy: 40 },
  GRAN_SALON_PUEBLO: { nombre: 'Gran Salón del Pueblo', ciudad: 'Pekín', inst: 'Asamblea Popular Nacional de China', claves: ['China', 'Pekín', 'Gran Salón del Pueblo', 'Tiananmén', 'Partido Comunista'], pinta: (f) => <g>
    <Plaza w={600} d={460} c="#DCD6CA" cesped={false} /><Prisma p={rect(-260, -100, 480, 180)} h={110} c="#E6D9BE" ven={{ filas: 3, cada: 22, color: '#6E7B8C' }} />
    <Columnas x0={-200} x1={160} y={84} h={100} n={14} c="#EFE6D0" r={5} /><Prisma p={rect(-260, -100, 480, 180)} z={110} h={14} c="#2F6B4F" />
    <Mastil x={-20} y={180} pais="cn" f={f} alto={110} w={56} /></g>, dy: 40 },
  PENTAGONO: { nombre: 'Pentágono', ciudad: 'Arlington (Washington D. C.)', inst: 'Departamento de Defensa de EE. UU.', claves: ['Pentágono', 'Defensa', 'EE. UU.', 'ejército', 'militar'], pinta: () => <g>
    <Plaza w={620} d={560} /><Prisma p={circ(0, 0, 250, 5, -Math.PI / 4)} h={80} c="#CFCBC0" ven={{ filas: 3, cada: 26, color: '#6E7B8C' }} />
    <polygon points={pts(circ(0, 0, 190, 5, -Math.PI / 4).map(([x, y]) => I(x, y, 80)))} fill="none" stroke="#B5B0A4" strokeWidth={3} /><polygon points={pts(circ(0, 0, 130, 5, -Math.PI / 4).map(([x, y]) => I(x, y, 80)))} fill="none" stroke="#B5B0A4" strokeWidth={3} />
    <polygon points={pts(circ(0, 0, 80, 5, -Math.PI / 4).map(([x, y]) => I(x, y, 80)))} fill="#BFD9AE" stroke="#9AA6B6" strokeWidth={2} /></g>, dy: 0, esc: 0.9 },
  NUREMBERG: { nombre: 'Palacio de Justicia de Núremberg (Sala 600)', ciudad: 'Núremberg', inst: 'Tribunal Militar Internacional (1945-1946)', claves: ['Núremberg', 'juicios de Núremberg', 'crímenes contra la humanidad', 'Tribunal Militar Internacional', '1945'], aviso: 'Edificio histórico de los juicios de 1945-1946.', pinta: (f) => <g>
    <Plaza w={560} d={440} /><Prisma p={rect(-220, -100, 400, 160)} h={120} c="#C9B48A" ven={{ filas: 4, cada: 28, color: '#5A5040' }} /><Tejado x={-220} y={-100} w={400} d={160} z={120} h={70} c="#8A4A36" />
    <Prisma p={rect(-60, 50, 80, 30)} h={140} c="#BFA87C" /><Tejado x={-60} y={50} w={80} d={30} z={140} h={40} c="#8A4A36" />
    <ArbolesFila w={560} d={440} n={6} /><Mastil x={-250} y={170} pais="de" f={f} /></g>, dy: 40 },
  EMBAJADA: { nombre: 'Embajada (genérica)', ciudad: 'cualquier capital', inst: 'Embajada de un país', claves: ['embajada', 'diplomacia', 'inmunidad diplomática', 'Convención de Viena', 'asilo diplomático'], aviso: 'Edificio genérico: cambiar la bandera según el país (prop pais).', pinta: (f) => <g>
    <Plaza w={520} d={420} /><Prisma p={rect(-170, -100, 280, 160)} h={140} c="#EFEBE2" ven={{ filas: 3, cada: 34, color: '#6E7B8C' }} /><Tejado x={-170} y={-100} w={280} d={160} z={140} h={40} c="#7D8696" />
    {Array.from({ length: 14 }).map((_, i) => <Caja key={i} x={-230 + i * 34} y={170} w={4} d={4} h={50} c="#2A2E38" />)}<Prisma p={rect(-230, 170, 450, 4)} z={46} h={4} c="#2A2E38" />
    <Mastil x={-30} y={70} pais="es" f={f} alto={110} w={56} /></g>, dy: 40 },
  MONCLOA: { nombre: 'Palacio de la Moncloa', ciudad: 'Madrid', inst: 'Presidencia del Gobierno de España', claves: ['Moncloa', 'presidente del Gobierno', 'Consejo de Ministros', 'Gobierno', 'España'], pinta: (f) => <g>
    <Plaza w={600} d={480} c="#CFE3BF" cesped={false} /><Prisma p={rect(-200, -130, 340, 230)} h={120} c="#F1E9D8" ven={{ filas: 3, cada: 32, color: '#6E7F92' }} /><Tejado x={-206} y={-136} w={352} d={242} z={120} h={44} c="#5B6B84" />
    <Prisma p={rect(-80, 100, 110, 26)} h={74} c="#F7F2E6" /><Columnas x0={-72} x1={22} y={132} h={74} n={6} c="#FBF8F0" /><Prisma p={rect(-92, 98, 134, 42)} z={74} h={10} c="#F7F2E6" />
    <Mastil x={-140} y={170} pais="es" f={f} alto={110} /><Mastil x={90} y={170} pais="ue" f={f} alto={110} /><ArbolesFila w={600} d={480} n={7} /></g>, dy: 30 },
  SENADO: { nombre: 'Palacio del Senado', ciudad: 'Madrid', inst: 'Senado de España', claves: ['Senado', 'cámara alta', 'Cortes Generales', 'senadores', 'España'], pinta: (f) => <g>
    <Plaza w={560} d={460} /><Prisma p={rect(-210, -120, 360, 200)} h={120} c="#D98E6A" ven={{ filas: 3, cada: 32, color: '#5E4636' }} /><Prisma p={rect(-90, 80, 120, 24)} h={134} c="#EFE3CC" ven={{ filas: 3, cada: 28, color: '#5E4636' }} /><Fronton x0={-94} x1={34} y={104} z={134} h={34} c="#F5ECD8" />
    <Cilindro x={-190} y={-150} r={56} h={150} c="#E9EDF2" franjas={3} /><Mastil x={-30} y={104} z={150} pais="es" f={f} alto={80} /><ArbolesFila w={560} d={460} n={6} /></g>, dy: 20 },
  ZARZUELA: { nombre: 'Palacio de la Zarzuela', ciudad: 'Madrid', inst: 'Jefatura del Estado (Casa Real)', claves: ['Zarzuela', 'rey', 'Casa Real', 'Corona', 'consultas'], pinta: (f) => <g>
    <Plaza w={620} d={480} c="#BFD9AE" cesped={false} /><Prisma p={rect(-230, -100, 420, 170)} h={74} c="#E9CDB0" ven={{ filas: 2, cada: 34, color: '#6E5A4A' }} /><Tejado x={-238} y={-108} w={436} d={186} z={74} h={54} c="#6E7886" />
    <Prisma p={rect(-70, 70, 100, 20)} h={86} c="#F3E2CC" /><Fronton x0={-74} x1={34} y={90} z={86} h={30} c="#F7EBDA" /><Mastil x={-20} y={150} pais="es" f={f} alto={120} /><ArbolesFila w={620} d={480} n={8} semilla={4} /></g>, dy: 30 },
  TRIBUNAL_SUPREMO: { nombre: 'Tribunal Supremo', ciudad: 'Madrid', inst: 'Tribunal Supremo de España', claves: ['Tribunal Supremo', 'Salesas', 'casación', 'jueces', 'justicia española'], pinta: (f) => <g>
    <Plaza w={600} d={480} /><Prisma p={rect(-230, -140, 420, 230)} h={140} c="#EADFC8" ven={{ filas: 3, cada: 32, color: '#6E5A3A' }} /><Prisma p={rect(-90, 90, 140, 26)} h={150} c="#F3EAD6" /><Columnas x0={-78} x1={38} y={122} h={136} n={6} c="#FBF6EA" /><Fronton x0={-96} x1={56} y={124} z={146} h={46} c="#F7EFDD" />
    {[-226, 150].map((x) => <React.Fragment key={x}><Prisma p={rect(x, 56, 38, 38)} z={140} h={24} c="#EADFC8" /><Cupula x={x + 19} y={75} z={164} r={20} c="#5B6B84" /></React.Fragment>)}<Mastil x={-20} y={60} z={150} pais="es" f={f} alto={96} /><ArbolesFila w={600} d={480} n={6} /></g>, dy: 40 },
  TRIBUNAL_CONSTITUCIONAL: { nombre: 'Tribunal Constitucional', ciudad: 'Madrid', inst: 'Tribunal Constitucional de España', claves: ['Tribunal Constitucional', 'Constitución', 'recurso de amparo', 'inconstitucionalidad'], pinta: (f) => <g>
    <Plaza w={540} d={460} />{[0, 1, 2, 3, 4, 5].map((i) => <React.Fragment key={i}><Cilindro x={-20} y={-20} z={i * 32} r={140 - (i % 2) * 8} h={20} c="#D9CFBC" /><Cilindro x={-20} y={-20} z={i * 32 + 20} r={128} h={12} c="#4E6078" /></React.Fragment>)}<Cilindro x={-20} y={-20} z={192} r={60} h={24} c="#C9BEA8" />
    <Prisma p={rect(-70, 120, 100, 40)} h={34} c="#8E8472" /><Mastil x={-170} y={150} pais="es" f={f} alto={130} /><ArbolesFila w={540} d={460} n={5} /></g>, dy: 50 },
  REAL_CASA_CORREOS: { nombre: 'Real Casa de Correos (Puerta del Sol)', ciudad: 'Madrid', inst: 'Presidencia de la Comunidad de Madrid', claves: ['Puerta del Sol', 'Comunidad de Madrid', 'reloj', 'campanadas', 'kilómetro cero'], pinta: (f) => <g>
    <Plaza w={580} d={460} cesped={false} /><Prisma p={rect(-230, -110, 420, 200)} h={126} c="#B5604A" ven={{ filas: 3, cada: 32, color: '#F1E9D8' }} /><Prisma p={rect(-76, 90, 112, 16)} h={138} c="#EFE6D4" ven={{ filas: 3, cada: 30, color: '#6E5A4A' }} /><Fronton x0={-80} x1={40} y={106} z={138} h={34} c="#F5EDDC" />
    <Prisma p={rect(-52, -20, 64, 64)} z={126} h={80} c="#EFE6D4" />{(() => { const [x, y] = I(-20, 44, 172); return <g transform={`translate(${x} ${y})`}><ellipse rx={18} ry={22} fill="#fff" stroke="#3A3F4A" strokeWidth={3} /><path d="M0 0 V-15 M0 0 L9 5" stroke="#3A3F4A" strokeWidth={3} /></g>; })()}<Cupula x={-20} y={12} z={206} r={28} c="#5B6B84" />
    <Mastil x={-150} y={60} z={126} pais="es" f={f} alto={80} /><Mastil x={90} y={60} z={126} pais="es_md" f={f} alto={80} /></g>, dy: 50 },
  PALAU_GENERALITAT: { nombre: 'Palau de la Generalitat', ciudad: 'Barcelona', inst: 'Presidencia de la Generalitat de Cataluña', claves: ['Generalitat', 'Cataluña', 'plaza de Sant Jaume', 'Barcelona', 'Govern'], pinta: (f) => <g>
    <Plaza w={560} d={460} cesped={false} /><Prisma p={rect(-210, -120, 380, 210)} h={150} c="#D9CDB4" ven={{ filas: 3, cada: 44, color: '#5E5240' }} /><Prisma p={rect(-216, -126, 392, 222)} z={150} h={14} c="#E9DFC8" />
    <Prisma p={rect(-70, 90, 100, 26)} h={62} c="#E9DFC8" /><Columnas x0={-62} x1={22} y={120} h={60} n={4} c="#F4ECDA" /><Cupula x={-20} y={-20} z={164} r={46} c="#B5A078" />
    <Mastil x={-20} y={70} z={164} pais="es_ct" f={f} alto={92} w={52} /><Mastil x={-130} y={70} z={164} pais="es" f={f} alto={80} /></g>, dy: 40 },
  AJURIA_ENEA: { nombre: 'Ajuria Enea', ciudad: 'Vitoria', inst: 'Residencia del lehendakari', claves: ['Ajuria Enea', 'lehendakari', 'País Vasco', 'Euskadi', 'Gobierno Vasco'], pinta: (f) => <g>
    <Plaza w={540} d={460} c="#BFD9AE" cesped={false} /><Prisma p={rect(-150, -90, 250, 170)} h={110} c="#E4D3B2" ven={{ filas: 2, cada: 40, color: '#5E4A36' }} /><Tejado x={-164} y={-104} w={278} d={198} z={110} h={48} c="#A8553A" /><Prisma p={rect(70, 20, 70, 70)} h={160} c="#D9C49C" ven={{ filas: 3, cada: 30, color: '#5E4A36' }} /><Tejado x={60} y={10} w={90} d={90} z={160} h={36} c="#A8553A" />
    <Mastil x={-110} y={150} pais="es_pv" f={f} alto={120} /><Mastil x={-40} y={150} pais="es" f={f} alto={120} /><ArbolesFila w={540} d={460} n={7} semilla={6} /></g>, dy: 30 },
  PALACIO_SAN_TELMO: { nombre: 'Palacio de San Telmo', ciudad: 'Sevilla', inst: 'Presidencia de la Junta de Andalucía', claves: ['San Telmo', 'Andalucía', 'Junta de Andalucía', 'Sevilla'], pinta: (f) => <g>
    <Plaza w={600} d={460} /><Prisma p={rect(-240, -110, 440, 190)} h={104} c="#C9503A" ven={{ filas: 2, cada: 36, color: '#F4E6C8' }} /><Prisma p={rect(-246, -116, 452, 202)} z={104} h={10} c="#F0D9A8" /><Prisma p={rect(-60, 80, 84, 24)} h={150} c="#F4E6C8" /><Fronton x0={-62} x1={26} y={104} z={150} h={32} c="#FBF1DC" />
    {[-240, 160].map((x) => <React.Fragment key={x}><Prisma p={rect(x, 42, 40, 40)} z={114} h={44} c="#C9503A" /><Tejado x={x - 4} y={38} w={48} d={48} z={158} h={40} c="#3A4A6A" /></React.Fragment>)}<Mastil x={-150} y={150} pais="es_an" f={f} alto={120} /><Mastil x={100} y={150} pais="es" f={f} alto={120} /><ArbolesFila w={600} d={460} n={6} /></g>, dy: 40 },
};
