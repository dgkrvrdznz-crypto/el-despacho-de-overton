// Acabado natural de los objetos: cada uno con su material (madera barnizada, latón…) sobre las medidas y los giros del original.
import React from 'react';
import { P, rnd, tono } from './base';
import { Lineal, Mancha, mez, n1, useUid } from './natural-base';

/** Sombra de contacto: oscura y estrecha donde toca, difusa alrededor. */
export const SombraN: React.FC<{ cx?: number; cy: number; rx: number; ry?: number; o?: number }> = ({ cx = 0, cy, rx, ry = rx * 0.16, o = 0.5 }) => <><Mancha x={cx + rx * 0.08} y={cy} rx={rx * 1.2} ry={ry * 1.5} c="#0B1430" o={o} nucleo={0.15} /><Mancha x={cx} y={cy - ry * 0.2} rx={rx * 0.92} ry={ry * 0.75} c="#05070E" o={o} nucleo={0.4} /></>;

const Veta: React.FC<{ x: number; y: number; w: number; h: number; c: string; n?: number; sem?: number; vertical?: boolean }> = ({ x, y, w, h, c, n = 14, sem = 1, vertical }) => <g fill="none" strokeLinecap="round">{Array.from({ length: n }).map((_, i) => {
  const a = (i + rnd(i + sem)) / n, l = 0.35 + rnd(i + sem + 8) * 0.65, s = rnd(i + sem + 16) * (1 - l), d = (rnd(i + sem + 24) - 0.5) * 7;
  const t = vertical ? `M${n1(x + a * w)} ${n1(y + s * h)} q${n1(d)} ${n1(l * h * 0.5)} 0 ${n1(l * h)}` : `M${n1(x + s * w)} ${n1(y + a * h)} q${n1(l * w * 0.5)} ${n1(d)} ${n1(l * w)} 0`;
  return <path key={i} d={t} stroke={i % 3 ? tono(c, 0.45) : tono(c, 1.6)} strokeWidth={n1(0.9 + rnd(i + sem + 32) * 2)} opacity={i % 3 ? 0.34 : 0.2} />; })}</g>;

/** Mazo judicial: peana y mazo de nogal con aros de latón. `g`: el mismo giro que la pieza original. */
export const MazoN: React.FC<{ g: number }> = ({ g }) => {
  const id = useUid(), m = '#6B4423', l = P.dorado, cil = (c: string): [number, string][] => [[0, tono(c, 0.72)], [0.2, mez(tono(c, 1.5), '#FFDDB0', 0.26)], [0.34, tono(c, 1.24)], [0.66, tono(c, 0.84)], [0.92, tono(c, 0.45)], [1, tono(c, 0.58)]];
  const laton: [number, string][] = [[0, tono(l, 0.72)], [0.18, '#FFF1C4'], [0.32, tono(l, 1.1)], [0.62, tono(l, 0.72)], [0.9, tono(l, 0.42)], [1, tono(l, 0.72)]];
  const toca = Math.max(0, 1 + g / 24);
  return <g>
    <defs>
      <Lineal id={id + 'b'} p={[-190, 0, 110, 0]} s={[[0, tono(m, 0.62)], [0.22, mez(tono(m, 1.35), '#FFDDB0', 0.16)], [0.55, tono(m, 0.95)], [1, tono(m, 0.42)]]} />
      <Lineal id={id + 't'} p={[-170, 100, 90, 165]} s={[[0, mez('#A06A3C', '#FFE2BC', 0.26)], [0.5, '#8A5A32'], [1, '#6A4223']]} />
      <Lineal id={id + 'h'} p={[0, -70, 0, 30]} s={cil(m)} /><Lineal id={id + 'l'} p={[0, -70, 0, 30]} s={laton} /><Lineal id={id + 'm'} p={[30, 0, 64, 0]} s={cil('#8A5A32')} />
      <clipPath id={id + 'c'}><ellipse cx={-40} cy={130} rx={150} ry={40} /></clipPath><clipPath id={id + 'f'}><path d="M-190 130 A150 40 0 0 0 110 130 V170 A150 40 0 0 1 -190 170Z" /></clipPath><clipPath id={id + 'k'}><rect x={-60} y={-70} width={150} height={100} rx={22} /></clipPath>
    </defs>
    <SombraN cx={-24} cy={196} rx={176} ry={34} o={0.45} />
    <path d="M-190 130 A150 40 0 0 0 110 130 V170 A150 40 0 0 1 -190 170Z" fill={`url(#${id}b)`} />
    <g clipPath={`url(#${id}f)`}><Veta x={-190} y={132} w={300} h={76} c={m} n={20} sem={4} /><path d="M-190 136 A150 40 0 0 0 110 136" stroke="#1E0F06" strokeWidth={5} opacity={0.5} fill="none" /><path d="M-190 160 A150 40 0 0 0 110 160" stroke="#1E0F06" strokeWidth={3} opacity={0.5} fill="none" /><path d="M-190 163 A150 40 0 0 0 110 163" stroke="#E5B98A" strokeWidth={1.6} opacity={0.5} fill="none" /></g>
    <ellipse cx={-40} cy={130} rx={150} ry={40} fill={`url(#${id}t)`} />
    <g clipPath={`url(#${id}c)`} fill="none">{Array.from({ length: 11 }).map((_, i) => <ellipse key={i} cx={-52 + i * 1.3} cy={127 + i * 0.3} rx={n1(10 + i * 14 + rnd(i) * 5)} ry={n1(2.6 + i * 3.7 + rnd(i) * 1.3)} stroke={i % 3 ? '#4A2B14' : '#D6A36E'} strokeWidth={n1(1 + rnd(i + 5) * 1.8)} opacity={0.3} />)}<Mancha x={-110} y={118} rx={90} ry={20} c="#FFF0D8" o={0.45} />
      <Mancha x={-30 + toca * 2} y={130} rx={92 + toca * 8} ry={22} c="#1A0C04" o={0.34 + toca * 0.3} nucleo={0.1} /></g>
    <path d="M-187 138 A150 40 0 0 0 107 138" stroke="#F3CFA2" strokeWidth={2} opacity={0.55} fill="none" transform="translate(0 -6)" />
    <g transform={`rotate(${g} 60 60)`}>
      <g transform="rotate(50 47 -35)">
        <path d="M35 -160 H59 C62 -90 57 -60 58 -20 C59 20 66 40 65 68 Q64 92 47 92 Q30 92 29 68 C28 40 35 20 36 -20 C37 -60 32 -90 35 -160Z" fill={`url(#${id}m)`} /><Veta x={35} y={-150} w={24} h={230} c="#8A5A32" n={9} sem={11} vertical />
        {[22, 30].map((y) => <path key={y} d={`M33 ${y} q14 6 28 0`} stroke="#25120A" strokeWidth={3} opacity={0.5} fill="none" />)}<path d="M40 -120 C42 -60 40 20 36 72" stroke="#FFEBCB" strokeWidth={3} opacity={0.5} fill="none" strokeLinecap="round" />
      </g>
      <g transform="rotate(50 0 0) translate(-20 -60)">
        <rect x={-60} y={-70} width={150} height={100} rx={22} fill={`url(#${id}h)`} />
        <g clipPath={`url(#${id}k)`}><Veta x={-60} y={-66} w={150} h={92} c={m} n={22} sem={21} /><path d="M-20 -70 q-5 50 0 100 M50 -70 q5 50 0 100" stroke="#1E0F06" strokeWidth={4} opacity={0.45} fill="none" /><path d="M-60 -70 h13 v100 h-13z" fill="#FFE2BC" opacity={0.1} /></g>
        {[-50, 60].map((x) => <g key={x}><rect x={x - 2} y={-71} width={25} height={102} fill="#150A04" opacity={0.3} /><rect x={x} y={-71.5} width={20} height={103} rx={3} fill={`url(#${id}l)`} /><path d={`M${x + 5} -70 V30 M${x + 15} -70 V30`} stroke="#4A3408" strokeWidth={1.3} opacity={0.5} /></g>)}
        <path d="M-26 -52 H54" stroke="#FFF6E4" strokeWidth={6} strokeLinecap="round" opacity={0.5} /><path d="M-22 -56 H30" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  </g>;
};
/** Balanza de la justicia en latón: el brazo oscila `a` grados y los platos cuelgan a plomo, como en el original. */
export const BalanzaN: React.FC<{ a: number }> = ({ a }) => {
  const id = useUid(), d = P.dorado, met = (c: string): [number, string][] => [[0, tono(c, 0.6)], [0.25, '#FFF3CC'], [0.42, tono(c, 1.1)], [0.7, tono(c, 0.7)], [0.9, tono(c, 0.42)], [1, tono(c, 0.66)]];
  return <g>
    <defs><Lineal id={id + 'v'} p={[-11, 0, 11, 0]} s={met(d)} /><Lineal id={id + 'b'} p={[-110, 0, 110, 0]} s={met(d)} /><Lineal id={id + 'h'} p={[0, -161, 0, -143]} s={met(P.oro)} /><Lineal id={id + 'p'} p={[-90, 0, 90, 0]} s={met(P.oro)} />
      <radialGradient id={id + 'e'} cx={0.35} cy={0.3} r={0.8}><stop offset={0} stopColor="#FFF8DC" /><stop offset={0.35} stopColor={P.oro} /><stop offset={1} stopColor={tono(d, 0.42)} /></radialGradient></defs>
    <SombraN cy={254} rx={136} ry={22} o={0.6} />
    <path d="M-110 250 Q-112 240 -102 238 C-60 232 -74 212 -44 210 H44 C74 212 60 232 102 238 Q112 240 110 250 Q0 268 -110 250Z" fill={`url(#${id}b)`} /><path d="M-100 240 Q0 256 100 240" stroke="#FFF6D6" strokeWidth={2} opacity={0.6} fill="none" /><path d="M-46 212 Q0 220 46 212" stroke="#3A2906" strokeWidth={3} opacity={0.45} fill="none" />
    <path d="M-9 -160 H9 C10 -60 6 20 9 90 C16 100 16 112 9 120 C7 160 12 190 20 212 H-20 C-12 190 -7 160 -9 120 C-16 112 -16 100 -9 90 C-6 20 -10 -60 -9 -160Z" fill={`url(#${id}v)`} />{[-120, 92, 118].map((y) => <path key={y} d={`M-12 ${y} q12 6 24 0`} stroke="#3A2906" strokeWidth={2.4} opacity={0.5} fill="none" />)}
    <circle cy={-180} r={26} fill={`url(#${id}e)`} />
    <g transform={`rotate(${a} 0 -150)`}>
      <path d="M-230 -150 C-200 -164 -90 -158 0 -166 C90 -158 200 -164 230 -150 C200 -144 90 -144 0 -136 C-90 -144 -200 -144 -230 -150Z" fill={`url(#${id}h)`} /><circle cy={-151} r={12} fill={`url(#${id}e)`} /><circle cy={-151} r={4} fill="#4A3408" opacity={0.7} />
      {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 210} -150) rotate(${-a})`}><circle r={7} fill={`url(#${id}e)`} />
        {[-70, 0, 70].map((x) => <g key={x} fill="none"><path d={`M0 4 L${x} ${x ? 140 : 152}`} stroke={tono(d, 0.45)} strokeWidth={3.6} /><path d={`M0 4 L${x} ${x ? 140 : 152}`} stroke="#F6DE9A" strokeWidth={2.2} strokeDasharray="4 3" /></g>)}
        <ellipse cy={140} rx={90} ry={13} fill={tono(d, 0.5)} /><Mancha x={-20} y={142} rx={60} ry={8} c="#FFF1C4" o={0.5} /><path d="M-90 140 Q0 200 90 140 Q0 166 -90 140Z" fill={`url(#${id}p)`} /><path d="M-90 140 Q0 166 90 140" stroke="#FFF6D6" strokeWidth={2.4} opacity={0.8} fill="none" /></g>)}
    </g>
  </g>;
};
/** León de bronce del Congreso sobre su pedestal. */
export const LeonN: React.FC<{ x: number; y: number }> = ({ x, y }) => { const id = useUid(), d = 'M-19 0 C-21 -8 -17 -15 -12 -17 L-13 -19 C-20 -21 -23 -28 -18 -34 C-13 -41 -2 -41 2 -34 C5 -30 5 -26 4 -22 C12 -24 21 -22 23 -14 C25 -8 24 -3 25 0 H18 L16 -7 C10 -5 4 -6 0 -8 L1 0 H-6 L-8 -6 L-11 0Z';
  return <g transform={`translate(${n1(x)} ${n1(y)})`}><Lineal id={id} p={[-20, -38, 22, 0]} s={[[0, '#A08D63'], [0.4, '#6E5F42'], [1, '#332B1E']]} /><Mancha x={6} y={0} rx={26} ry={6} c="#0B1430" o={0.5} /><path d="M22 -12 C32 -14 30 -26 27 -25" stroke="#4A3F2B" strokeWidth={2.4} fill="none" strokeLinecap="round" /><path d={d} fill={`url(#${id})`} /><g fill="none" stroke="#2A2317" strokeWidth={1} opacity={0.55} strokeLinecap="round">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${n1(-6 + Math.cos(i) * 5)} ${n1(-29 + Math.sin(i) * 5)} q3 3 ${n1(4 + i * 0.5)} ${n1(8 - i)}`} />)}<path d="M-17 -27 l3 1 M-18 -24 q3 2 5 0" /></g><path d="M-16 -35 Q-8 -41 0 -35 M2 -21 Q12 -23 20 -17" stroke="#E4D3A3" strokeWidth={1.5} opacity={0.6} fill="none" /></g>; };
