/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */
// Interiores y escenas completas en vertical (1080x1920). Respetan la franja de subtítulos (y 280-460) sin
// elementos importantes y dejan lo principal entre y=470 y y=1440, centrado en x=540. Las escenas se pueden
// protagonizar con personajes reales pasando sus fichas (props a, b); por defecto usan figuras sin cara.
import React from 'react';
import { P, tono, rnd } from './base';
import { Bandera } from './banderas';
import { Persona, FIGURAS, type Ficha, type Pose, type Gesto } from './personajes';

const W = 1080, H = 1920;
export type EscenaProps = { f?: number; a?: Ficha; b?: Ficha; paises?: string[] };

/** Coloca una persona con el centro de la cabeza en (x,y) y escala s. */
export const PS: React.FC<{ fi: Ficha; x: number; y: number; s?: number; pose?: Pose; gesto?: Gesto; giro?: number; f?: number; op?: number; fase?: number }> = ({ fi, x, y, s = 1, pose = 'busto', gesto = 'serio', giro = 0, f = 0, op = 1, fase = Math.round(x * 0.31 + y * 0.07) }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}><Persona fi={fi} pose={pose} gesto={gesto} giro={giro} f={f} fase={fase} /></g>
);
export const Fondo: React.FC<{ c1: string; c2: string }> = ({ c1, c2 }) => { const id = 'fd' + c1.slice(1) + c2.slice(1); return <><defs><radialGradient id={id} cx="50%" cy="42%" r="75%"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></>; };
export const Mastil: React.FC<{ x: number; y: number; pais: string; f: number; alto?: number; w?: number }> = ({ x, y, pais, f, alto = 520, w = 150 }) => (
  <g><rect x={x - 5} y={y - alto} width={10} height={alto} rx={5} fill="#B8BFCB" /><circle cx={x} cy={y - alto - 8} r={11} fill={P.dorado} /><Bandera pais={pais} w={w} x={x + 5} y={y - alto + 6} f={f + x} ondea /></g>
);
const EmblemaONU: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = '#E9D9A6' }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={c} strokeWidth={r * 0.05}>
    <circle r={r * 0.55} /><circle r={r * 0.36} /><circle r={r * 0.17} /><path d={`M${-r * 0.55} 0 H${r * 0.55} M0 ${-r * 0.55} V${r * 0.55}`} />
    {[-1, 1].map((s) => <g key={s}>{Array.from({ length: 9 }).map((_, i) => { const a = Math.PI * (0.62 + i * 0.09); return <ellipse key={i} cx={s * Math.cos(a) * r * 0.82} cy={-Math.sin(a) * r * 0.82 + r * 0.05} rx={r * 0.09} ry={r * 0.045} transform={`rotate(${s * (i * 10 - 40)} ${s * Math.cos(a) * r * 0.82} ${-Math.sin(a) * r * 0.82 + r * 0.05})`} fill={c} stroke="none" />; })}</g>)}
  </g>
);
const EstrellasUE: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = '#FFD617' }) => (
  <g>{Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; const cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r, s = r * 0.13; return <polygon key={i} fill={c} points={Array.from({ length: 10 }).map((_, k) => { const an = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? s * 0.4 : s; return `${cx + Math.cos(an) * rr},${cy + Math.sin(an) * rr}`; }).join(' ')} />; })}</g>
);
export const Cabezas: React.FC<{ n: number; x0: number; x1: number; y: number; r: number; colores?: string[]; f?: number; brazos?: number }> = ({ n, x0, x1, y, r, colores = ['#2C479F', '#4F6FD0', '#3A3F4A', '#6E2233'], f = 0, brazos = 0 }) => (
  <g>{Array.from({ length: n }).map((_, i) => { const x = x0 + (x1 - x0) * (i / Math.max(1, n - 1)), c = colores[i % colores.length], dy = Math.sin(f / 12 + i) * 2; return <g key={i} transform={`translate(${x} ${y + dy})`}>{brazos > 0 && rnd(i + 7) < brazos && <path d={`M${r * 0.6} ${r * 0.6} L${r * 1.0} ${-r * 1.8}`} stroke={c} strokeWidth={r * 0.55} strokeLinecap="round" />}<circle cy={-r * 0.2} r={r} fill={tono(['#E8B894', '#C68863', '#8A5638', '#F3CFB3'][i % 4], 0.95)} data-mat="nuca" data-pelo={i} /><path d={`M${-r * 1.5} ${r * 3} V${r * 1.6} Q${-r * 1.5} ${r * 0.8} 0 ${r * 0.8} Q${r * 1.5} ${r * 0.8} ${r * 1.5} ${r * 1.6} V${r * 3} Z`} fill={c} /></g>; })}</g>
);
export const Flash: React.FC<{ x: number; y: number; f: number; k: number }> = ({ x, y, f, k }) => { const on = (f + k * 17) % 41 < 3; return on ? <g transform={`translate(${x} ${y})`}><circle r={46} fill="#fff" opacity={0.35} /><polygon points="0,-40 9,-9 40,0 9,9 0,40 -9,9 -40,0 -9,-9" fill="#fff" /></g> : null; };
export const Camara: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-46} y={-30} width={92} height={60} rx={10} fill="#2A2E38" /><rect x={-20} y={-42} width={40} height={14} rx={4} fill="#2A2E38" /><circle r={20} fill="#5B6B84" /><circle r={11} fill="#14161B" /><rect x={28} y={-24} width={12} height={8} rx={2} fill="#E9EDF2" /></g>;
export const Papel: React.FC<{ x: number; y: number; w?: number; rot?: number }> = ({ x, y, w = 160, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect width={w} height={w * 1.3} fill="#FBFAF6" stroke="#D9D4C6" />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={w * 0.12} y={w * 0.18 + i * w * 0.13} width={w * (0.5 + rnd(i + x) * 0.26)} height={w * 0.04} fill="#C9CED6" />)}</g>;
export const Moqueta: React.FC<{ y: number; c: string }> = ({ y, c }) => <><rect y={y} width={W} height={H - y} fill={c} /><rect y={y} width={W} height={10} fill={tono(c, 0.8)} /></>;
export const MesaFrente: React.FC<{ x: number; y: number; w: number; h?: number; c?: string }> = ({ x, y, w, h = 150, c = '#7A5232' }) => <g><rect x={x} y={y} width={w} height={22} rx={6} fill={tono(c, 1.15)} /><rect x={x + 10} y={y + 22} width={w - 20} height={h} fill={c} /><rect x={x + 10} y={y + 22} width={w - 20} height={12} fill={tono(c, 0.75)} /></g>;

// ── Interiores ────────────────────────────────────────────────────────────────────────────────────────
export const ConsejoSeguridad: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <Fondo c1="#2F5D8A" c2="#173457" />
    <g transform="translate(140 470)">{Array.from({ length: 30 }).map((_, i) => <rect key={i} x={(i % 6) * 134} y={Math.floor(i / 6) * 70} width={128} height={64} rx={4} fill={['#C8A85A', '#B5553A', '#2F5D50', '#D9A441', '#5B6B84', '#6E2233', '#E9D9A6'][(i * 5) % 7]} opacity={0.9} />)}<path d="M400 40 C330 120 470 200 400 300" stroke="#F2C53D" strokeWidth={18} fill="none" opacity={0.8} /><path d="M370 110 L430 60 L460 130" stroke="#F4F1EA" strokeWidth={10} fill="none" opacity={0.7} /></g>
    <rect y={830} width={W} height={60} fill="#21486E" />
    <Moqueta y={1080} c="#2A4F78" />
    <path d="M120 1060 Q540 830 960 1060 L900 1130 Q540 940 180 1130 Z" fill="#E2C597" stroke="#B8935C" strokeWidth={4} />
    <path d="M180 1130 Q540 940 900 1130 L880 1160 Q540 980 200 1160 Z" fill="#B8935C" />
    {Array.from({ length: 15 }).map((_, i) => { const t = i / 14, a = Math.PI * (1.08 - t * 1.16); const x = 540 + Math.cos(a) * 360, y = 1080 - Math.sin(a) * 170; return <g key={i}><circle cx={x} cy={y - 40} r={20} fill={['#E8B894', '#C68863', '#8A5638', '#F3CFB3'][i % 4]} data-mat="cabeza" data-pelo={i} /><path d={`M${x - 28} ${y + 6} Q${x} ${y - 22} ${x + 28} ${y + 6}Z`} fill={['#1E2A4A', '#3A3F4A', '#6E2233'][i % 3]} /></g>; })}
    <rect x={470} y={1300} width={140} height={90} rx={10} fill="#1B365A" /><circle cx={540} cy={1345} r={26} fill="none" stroke="#E9D9A6" strokeWidth={4} />
  </g>
);
export const AsambleaGeneral: React.FC<EscenaProps> = () => (
  <g>
    <Fondo c1="#2A3B63" c2="#121C36" />
    <rect x={190} y={470} width={700} height={560} fill="#C8A85A" /><rect x={190} y={470} width={700} height={560} fill="url(#)" />{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={190 + i * 50} y={470} width={4} height={560} fill="#B39248" />)}
    <EmblemaONU x={540} y={720} r={170} c="#F7EED3" />
    <rect x={300} y={1030} width={480} height={180} fill="#3E6B58" /><rect x={290} y={1020} width={500} height={24} fill="#5A8A73" /><rect x={460} y={950} width={160} height={90} rx={8} fill="#2F5446" />
    {[0, 1, 2, 3].map((r) => <path key={r} d={`M${-40 - r * 40} ${1300 + r * 120} Q540 ${1180 + r * 110} ${1120 + r * 40} ${1300 + r * 120}`} stroke="#6B4A2E" strokeWidth={50} fill="none" />)}
    {[0, 1, 2, 3].map((r) => Array.from({ length: 12 + r * 2 }).map((_, i) => { const t = i / (11 + r * 2); const x = -10 - r * 30 + t * (1100 + r * 60), y = 1270 + r * 120 - Math.sin(t * Math.PI) * (100 + r * 10); return <circle key={r + '-' + i} cx={x} cy={y} r={16} fill={['#E8B894', '#C68863', '#8A5638', '#F3CFB3'][(i + r) % 4]} data-mat="nuca" data-pelo={i} />; }))}
  </g>
);
export const SalaCIJ: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <Fondo c1="#6B4A2E" c2="#3A2616" />
    {[180, 440, 700].map((x, i) => <g key={i}><path d={`M${x} 1010 V560 Q${x + 100} 470 ${x + 200} 560 V1010 Z`} fill="#2A1C12" />{Array.from({ length: 24 }).map((_, k) => <rect key={k} x={x + 12 + (k % 4) * 45} y={580 + Math.floor(k / 4) * 70} width={40} height={64} fill={['#C8A85A', '#2E5F9E', '#A3352E', '#2F5D50', '#E9D9A6'][(k + i) % 5]} opacity={0.85} />)}</g>)}
    <rect y={1010} width={W} height={60} fill="#4A3220" />
    <MesaFrente x={60} y={1140} w={960} h={220} c="#5C3B22" />
    {Array.from({ length: 9 }).map((_, i) => <PS key={i} fi={i % 3 === 1 ? FIGURAS.jueza : FIGURAS.juez} x={140 + i * 100} y={1060} s={0.32} f={f + i * 9} />)}
    <rect x={500} y={1030} width={80} height={20} rx={4} fill="#C8A85A" /><Moqueta y={1370} c="#6E2233" />
    {[260, 820].map((x) => <g key={x}><path d={`M${x} 460 V520`} stroke="#C8A85A" strokeWidth={4} /><ellipse cx={x} cy={540} rx={70} ry={24} fill="#E9D9A6" opacity={0.9} /><circle cx={x} cy={540} r={60} fill="#F7EED3" opacity={0.15} /></g>)}
  </g>
);
export const SalaCPI: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <Fondo c1="#DCE3EA" c2="#AEB9C6" />
    <rect x={0} y={470} width={W} height={460} fill="#C9D3DE" />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 120} y={470} width={116} height={460} fill="#B6C6DA" opacity={0.35} stroke="#9FB0C4" />)}
    <rect x={120} y={540} width={260} height={160} rx={10} fill="#1B2840" /><rect x={700} y={540} width={260} height={160} rx={10} fill="#1B2840" /><rect x={140} y={560} width={220} height={120} fill="#2E5F9E" opacity={0.5} /><rect x={720} y={560} width={220} height={120} fill="#2E5F9E" opacity={0.5} />
    <MesaFrente x={200} y={980} w={680} h={160} c="#E9EDF2" />
    {[340, 540, 740].map((x, i) => <PS key={i} fi={FIGURAS.juez_cpi} x={x} y={900} s={0.36} f={f + i * 7} />)}
    <rect x={200} y={1000} width={680} height={14} fill="#1F2A5A" />
    <MesaFrente x={40} y={1260} w={380} h={120} c="#C9D3DE" /><MesaFrente x={660} y={1260} w={380} h={120} c="#C9D3DE" />
    <Moqueta y={1400} c="#5B6B84" /><rect x={0} y={1460} width={W} height={300} fill="#BFD6E8" opacity={0.35} stroke="#9FB8CC" strokeWidth={4} />
  </g>
);
export const HemicicloPE: React.FC<EscenaProps> = () => (
  <g>
    <Fondo c1="#2D4FA0" c2="#13286B" />
    <rect x={240} y={480} width={600} height={300} rx={20} fill="#1F45B8" /><EstrellasUE x={540} y={630} r={110} />
    <MesaFrente x={340} y={820} w={400} h={110} c="#E9EDF2" />
    {Array.from({ length: 7 }).map((_, r) => <path key={r} d={`M${-60 - r * 60} ${1160 + r * 115} Q540 ${960 + r * 100} ${1140 + r * 60} ${1160 + r * 115}`} stroke={r % 2 ? '#3B63D6' : '#2F55C0'} strokeWidth={70} fill="none" />)}
    {Array.from({ length: 7 }).map((_, r) => Array.from({ length: 12 + r * 2 }).map((_, i) => { const t = i / (11 + r * 2); const x = -40 - r * 50 + t * (1160 + r * 100), y = 1140 + r * 115 - Math.sin(t * Math.PI) * (190 - r * 6); return <circle key={r + '-' + i} cx={x} cy={y} r={15} fill={['#E8B894', '#C68863', '#F3CFB3', '#8A5638'][(i * 3 + r) % 4]} data-mat="nuca" data-pelo={i + r} />; }))}
  </g>
);
export const HemicicloCongreso: React.FC<EscenaProps> = () => (
  <g>
    <Fondo c1="#5A3020" c2="#2E160E" />
    <rect x={260} y={480} width={560} height={420} fill="#7A4A2A" /><path d="M260 480 Q540 380 820 480" fill="#8A5A36" />{Array.from({ length: 7 }).map((_, i) => <rect key={i} x={290 + i * 76} y={520} width={40} height={360} fill="#5C3B22" />)}
    <MesaFrente x={300} y={900} w={480} h={130} c="#6B4423" />
    {Array.from({ length: 6 }).map((_, r) => <path key={r} d={`M${-60 - r * 60} ${1200 + r * 120} Q540 ${1010 + r * 100} ${1140 + r * 60} ${1200 + r * 120}`} stroke={r % 2 ? '#B3263C' : '#9E1F33'} strokeWidth={74} fill="none" />)}
    {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 11 + r * 2 }).map((_, i) => { const t = i / (10 + r * 2); const x = -40 - r * 50 + t * (1160 + r * 100), y = 1180 + r * 120 - Math.sin(t * Math.PI) * (180 - r * 6); return <circle key={r + '-' + i} cx={x} cy={y} r={15} fill={['#E8B894', '#F3CFB3', '#C68863'][(i + r) % 3]} data-mat="nuca" data-pelo={i + r} />; }))}
  </g>
);
export const SalaPrensa: React.FC<EscenaProps> = ({ f = 0, paises = ['ue', 'es'] }) => (
  <g>
    <Fondo c1="#2D4FA0" c2="#13286B" />
    {Array.from({ length: 48 }).map((_, i) => <g key={i} transform={`translate(${60 + (i % 6) * 180} ${500 + Math.floor(i / 6) * 120})`} opacity={0.18}><circle r={30} fill="none" stroke="#fff" strokeWidth={5} /><rect x={-50} y={40} width={100} height={8} rx={4} fill="#fff" /></g>)}
    <Mastil x={190} y={1380} pais={paises[0]} f={f} alto={700} w={170} /><Mastil x={890} y={1380} pais={paises[1] ?? paises[0]} f={f} alto={700} w={170} />
    <g transform="translate(540 600) scale(.78)"><g transform="translate(0 0)"><path d="M-200 330 L200 330 L170 900 L-170 900 Z" fill="#E9EDF2" /><path d="M-214 300 L214 300 L200 340 L-200 340 Z" fill="#fff" />{[-1, 1].map((s) => <g key={s}><path d={`M${s * 40} 300 Q${s * 50} 220 ${s * 26} 150`} stroke="#2A2E38" strokeWidth={7} fill="none" /><rect x={s * 26 - 12} y={120} width={24} height={44} rx={12} fill="#2A2E38" transform={`rotate(${s * -14} ${s * 26} 150)`} /></g>)}</g></g>
    <Moqueta y={1310} c="#1B2B5A" />
  </g>
);
export const MesaRedonda: React.FC<EscenaProps> = ({ f = 0, paises = ['de', 'fr', 'it', 'es', 'pl', 'nl', 'pt', 'gr', 'se', 'ie', 'at', 'be'] }) => (
  <g>
    <Fondo c1="#D8E2EC" c2="#A9B4C8" />
    <rect y={470} width={W} height={200} fill="#B9C6D6" />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 140} y={470} width={130} height={200} fill="#D2DCE8" />)}
    <ellipse cx={540} cy={1060} rx={500} ry={300} fill="#3A4E78" /><ellipse cx={540} cy={1040} rx={430} ry={240} fill="#E2C597" stroke="#B8935C" strokeWidth={6} /><ellipse cx={540} cy={1040} rx={300} ry={150} fill="#3A4E78" />
    {paises.map((p, i) => { const a = (i / paises.length) * Math.PI * 2 - Math.PI / 2; const x = 540 + Math.cos(a) * 370, y = 1040 + Math.sin(a) * 200; return <g key={i}><circle cx={x + Math.cos(a) * 70} cy={y + Math.sin(a) * 50 - 30} r={24} fill={['#E8B894', '#F3CFB3', '#C68863'][i % 3]} data-mat="cabeza" data-pelo={i} /><Bandera pais={p} w={46} x={x - 23} y={y - 16} /></g>; })}
    <EstrellasUE x={540} y={1040} r={80} />
  </g>
);

// ── Escenas diplomáticas ──────────────────────────────────────────────────────────────────────────────
export const ApretonManos: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.diplomatico, b = FIGURAS.ministro, paises = ['ue', 'onu'] }) => (
  <g>
    <Fondo c1="#2D4FA0" c2="#13286B" />
    <Mastil x={150} y={1420} pais={paises[0]} f={f} alto={880} w={200} /><Mastil x={930} y={1420} pais={paises[1]} f={f} alto={880} w={200} />
    <Moqueta y={1400} c="#6E2233" />
    <PS fi={a} x={288} y={760} s={0.7} pose="saluda" giro={0.5} f={f} /><PS fi={b} x={792} y={760} s={0.7} pose="saluda" giro={-0.5} f={f} />
    {[0, 1, 2, 3].map((k) => <Flash key={k} x={[120, 980, 260, 860][k]} y={[1500, 1560, 1700, 1680][k]} f={f} k={k} />)}
    <Cabezas n={7} x0={40} x1={1040} y={1720} r={34} colores={['#1B1D22', '#2A2E38', '#3A3F4A']} f={f} />
  </g>
);
export const NegociacionTension: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.diplomatico, b = FIGURAS.ministro }) => (
  <g>
    <Fondo c1="#3A3F4A" c2="#15171C" />
    <rect x={0} y={470} width={W} height={500} fill="#2A2E38" /><path d="M540 520 L500 640 L560 660 L510 800" stroke="#D6304A" strokeWidth={14} fill="none" strokeLinejoin="round" opacity={0.9} />
    <PS fi={a} x={290} y={880} s={0.7} pose="mesa" gesto="tension" giro={0.6} f={f} /><PS fi={b} x={790} y={880} s={0.7} pose="mesa" gesto="enfado" giro={-0.6} f={f + 13} />
    <rect y={1272} width={W} height={H - 1272} fill="#4A3220" />
  </g>
);
export const MesaMultilateral: React.FC<EscenaProps> = ({ f = 0, paises = ['us', 'cn', 'ru', 'fr', 'gb', 'de', 'in', 'br'] }) => (
  <g>
    <Fondo c1="#EEF1F6" c2="#C9D3DE" />
    <path d="M140 1440 L340 640 L740 640 L940 1440 Z" fill="#7A5232" /><path d="M200 1400 L370 690 L710 690 L880 1400 Z" fill="#9A6A42" />
    {paises.map((p, i) => { const lado = i % 2 ? 1 : -1, k = Math.floor(i / 2), t = k / Math.max(1, Math.ceil(paises.length / 2) - 1); const y = 760 + t * 560, x = 540 + lado * (200 + t * 160); return <g key={i}><circle cx={x + lado * 90} cy={y - 10} r={36} fill={['#E8B894', '#F3CFB3', '#C68863', '#8A5638'][i % 4]} data-mat="cabeza" data-pelo={i} /><path d={`M${x + lado * 90 - 50} ${y + 70} Q${x + lado * 90} ${y + 10} ${x + lado * 90 + 50} ${y + 70}Z`} fill={['#1E2A4A', '#3A3F4A', '#6E2233'][i % 3]} /><Bandera pais={p} w={70} x={x - 35} y={y - 20} /><Papel x={x - lado * 60 - 30} y={y} w={60} rot={lado * 8} /></g>; })}
    <circle cx={540} cy={1040} r={60} fill="#C8A85A" opacity={0.3} />
  </g>
);
export const ReunionEmergencia: React.FC<EscenaProps> = ({ f = 0 }) => {
  const pulso = 0.4 + 0.3 * Math.abs(Math.sin(f / 10));
  return (
    <g>
      <Fondo c1="#1B2840" c2="#0A0F1C" />
      <rect x={120} y={480} width={840} height={460} rx={14} fill="#0E1626" stroke="#2E3D5A" strokeWidth={6} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={170 + (i % 10) * 82} cy={540 + Math.floor(i / 10) * 100} r={10} fill="#2E5F9E" opacity={0.6} />)}
      {[[400, 700], [640, 620], [760, 780]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={30 + pulso * 40} fill="#D6304A" opacity={pulso * 0.5} /><circle cx={x} cy={y} r={14} fill="#D6304A" /></g>)}
      <rect width={W} height={H} fill="#D6304A" opacity={pulso * 0.12} />
      <path d="M60 1440 L240 1020 L840 1020 L1020 1440 Z" fill="#2A2E38" />
      {[0, 1, 2, 3, 4, 5].map((i) => <PS key={i} fi={[FIGURAS.diplomatico, FIGURAS.ministro, FIGURAS.diplomatica, FIGURAS.funcionario, FIGURAS.diplomatico, FIGURAS.diplomatica][i]} x={i < 3 ? 210 + i * 40 : 870 - (i - 3) * 40} y={1060 + (i % 3) * 120} s={0.3} giro={i < 3 ? 0.6 : -0.6} gesto="tension" f={f + i * 11} />)}
      <circle cx={540} cy={420} r={0} />
    </g>
  );
};
export const VotacionConsejo: React.FC<EscenaProps> = ({ f = 0 }) => {
  const votos = ['si', 'si', 'no', 'si', 'abs', 'si', 'si', 'no', 'si', 'si', 'abs', 'si', 'si', 'si', 'no'];
  return (
    <g>
      <Fondo c1="#2F5D8A" c2="#173457" />
      <rect x={160} y={480} width={760} height={600} rx={18} fill="#0E1626" />
      {votos.map((v, i) => { const on = f > i * 4; return <g key={i}><rect x={200} y={510 + i * 37} width={500} height={26} rx={5} fill="#1B2840" /><circle cx={760} cy={523 + i * 37} r={13} fill={!on ? '#2A3550' : v === 'si' ? '#1E8E3E' : v === 'no' ? '#D6304A' : '#F5E84B'} /></g>; })}
      <Moqueta y={1150} c="#2A4F78" />
      <Cabezas n={9} x0={80} x1={1000} y={1260} r={40} f={f} brazos={0.6} />
      <Cabezas n={8} x0={140} x1={940} y={1440} r={44} f={f + 5} brazos={0.4} />
    </g>
  );
};
export const AbandonaCumbre: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro }) => (
  <g>
    <Fondo c1="#E9EDF2" c2="#C2CCD8" />
    <rect x={760} y={560} width={260} height={820} fill="#8C6A48" /><rect x={780} y={580} width={220} height={800} fill="#FFF4D6" /><polygon points="780,580 1000,580 1000,1380 780,1380" fill="#FFE9A8" opacity={0.6} />
    <MesaFrente x={40} y={1080} w={600} h={200} c="#7A5232" />
    {[120, 270, 420].map((x, i) => <g key={i}><rect x={x} y={930} width={90} height={150} rx={14} fill="#3A4E78" />{i === 1 && <rect x={x - 6} y={924} width={102} height={40} rx={10} fill="#D6304A" opacity={0.85} />}</g>)}
    <PS fi={a} x={690} y={820} s={0.62} pose="camina" giro={0.7} f={f} />
    <path d="M300 1000 q20 -30 40 0" stroke="#D6304A" strokeWidth={8} fill="none" /><Moqueta y={1400} c="#5B6B84" />
  </g>
);
export const FirmaTratado: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.diplomatico, b = FIGURAS.diplomatica, paises = ['es', 'fr'] }) => (
  <g>
    <Fondo c1="#F4F1EA" c2="#D9D2C2" />
    <rect x={0} y={470} width={W} height={720} fill="#E6DCC6" />{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={30 + i * 180} y={500} width={150} height={660} rx={8} fill="#EFE7D4" stroke="#D2C4A4" strokeWidth={4} />)}
    <Mastil x={240} y={1190} pais={paises[0]} f={f} alto={600} w={170} /><Mastil x={840} y={1190} pais={paises[1]} f={f} alto={600} w={170} />
    <PS fi={a} x={330} y={980} s={0.6} pose="mesa" giro={0.3} f={f} /><PS fi={b} x={750} y={980} s={0.6} pose="mesa" giro={-0.3} f={f + 9} />
    <rect y={1250} width={W} height={H - 1250} fill="#6E2233" /><MesaFrente x={40} y={1190} w={1000} h={190} c="#5C3B22" />
    {[330, 750].map((x) => <g key={x}><Papel x={x - 70} y={1140} w={140} /><path d={`M${x + 20} 1170 l70 -60`} stroke="#1B1D22" strokeWidth={8} strokeLinecap="round" /></g>)}
  </g>
);
export const RuedaPrensa: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro, paises = ['onu', 'onu'] }) => (
  <g>
    <SalaPrensa f={f} paises={paises} />
    <PS fi={a} x={540} y={720} s={0.62} pose="atril" gesto="habla" f={f} />
    {Array.from({ length: 6 }).map((_, i) => <Camara key={i} x={110 + i * 172} y={1530 + (i % 2) * 40} s={1.3} />)}
    <Cabezas n={6} x0={110} x1={970} y={1640} r={50} colores={['#1B1D22', '#2A2E38', '#3A3F4A']} f={f} />
    {[0, 1, 2].map((k) => <Flash key={k} x={[200, 560, 900][k]} y={1500} f={f} k={k} />)}
  </g>
);
export const ReunionSecreta: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#07090F" />
    <path d={`M540 470 L540 600`} stroke="#3A3F4A" strokeWidth={4} /><path d="M480 600 L600 600 L640 660 L440 660 Z" fill="#2A2E38" />
    <path d="M440 660 L640 660 L980 1340 L100 1340 Z" fill="#F5E8B0" opacity={0.18} />
    <ellipse cx={540} cy={1250} rx={420} ry={110} fill="#3A2616" /><ellipse cx={540} cy={1240} rx={400} ry={96} fill="#5C3B22" />
    <Papel x={460} y={1180} w={90} rot={-10} /><Papel x={540} y={1190} w={90} rot={12} />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${540 + s * 300} 1030)`}><circle cy={-60} r={70} fill="#11141B" /><path d="M-130 220 V60 Q-130 -10 0 -10 Q130 -10 130 60 V220 Z" fill="#11141B" /></g>)}
    {Array.from({ length: 5 }).map((_, i) => <circle key={i} cx={540 + Math.sin(f / 20 + i) * 30} cy={900 - i * 60 - (f % 60)} r={30 + i * 8} fill="#B9C2D0" opacity={0.05} />)}
  </g>
);
export const Credenciales: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.diplomatico, b = FIGURAS.ministro, paises = ['es', 'onu'] }) => (
  <g>
    <Fondo c1="#F4F1EA" c2="#D9D2C2" />
    <rect x={0} y={470} width={W} height={900} fill="#EDE5D2" />{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${60 + i * 200} 1360 V700 Q${140 + i * 200} 600 ${220 + i * 200} 700 V1360`} fill="#E2D6BC" stroke="#C9B48A" strokeWidth={4} />)}
    <Mastil x={540} y={1360} pais={paises[0]} f={f} alto={760} w={180} />
    <path d="M200 1920 L420 1380 L660 1380 L880 1920 Z" fill="#B3263C" /><Moqueta y={1380} c="#C9B48A" /><path d="M200 1920 L420 1380 L660 1380 L880 1920 Z" fill="#B3263C" />
    <PS fi={a} x={330} y={830} s={0.62} pose="saluda" giro={0.4} f={f} /><PS fi={b} x={750} y={830} s={0.62} pose="cuerpo" giro={-0.4} f={f + 11} />
    <g transform="translate(520 1080) rotate(-6)"><rect x={-60} y={-40} width={120} height={80} rx={6} fill="#FBFAF6" stroke="#C9B48A" strokeWidth={3} /><path d="M-60 -40 L0 6 L60 -40" stroke="#C9B48A" strokeWidth={3} fill="none" /><circle cx={0} cy={14} r={14} fill="#A3352E" /></g>
  </g>
);
export const SentenciaTribunal: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <Fondo c1="#2D4FA0" c2="#13286B" />
    <rect x={190} y={480} width={700} height={360} rx={12} fill="#1C3488" /><circle cx={540} cy={660} r={130} fill="none" stroke="#C8A85A" strokeWidth={8} /><path d="M440 700 H640 M540 560 V760 M470 610 L540 560 L610 610" stroke="#C8A85A" strokeWidth={8} fill="none" />
    <rect x={60} y={1000} width={960} height={30} fill="#6B4A2E" /><rect x={80} y={1030} width={920} height={330} fill="#5C3B22" /><rect x={80} y={1030} width={920} height={20} fill="#3A2616" />
    {[0, 1, 2, 3, 4].map((i) => <PS key={i} fi={i === 2 ? FIGURAS.jueza : FIGURAS.juez} x={180 + i * 180} y={i === 2 ? 850 : 900} s={i === 2 ? 0.42 : 0.36} gesto={i === 2 ? 'habla' : 'serio'} f={f + i * 7} />)}
    <Papel x={500} y={950} w={80} rot={-4} />
    <g transform={`translate(860 990) rotate(${-30 + (f % 50 < 6 ? 30 : 0)})`}><rect x={-12} y={0} width={24} height={110} rx={10} fill="#8A5A32" /><rect x={-50} y={-30} width={100} height={46} rx={14} fill="#6B4423" /></g>
    <Moqueta y={1380} c="#6E2233" />
  </g>
);
export const Protesta: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <Fondo c1="#E9EDF2" c2="#C9D3DE" />
    <rect x={120} y={600} width={840} height={600} fill="#E6E0D2" /><path d="M100 600 L540 470 L980 600 Z" fill="#EDE8DC" stroke="#C9C1AE" strokeWidth={5} />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={170 + i * 100} y={640} width={44} height={560} rx={8} fill="#F4F1EA" />)}
    <rect y={1200} width={W} height={H - 1200} fill="#BDB8AE" />
    {Array.from({ length: 7 }).map((_, i) => { const x = 80 + i * 150, sway = Math.sin(f / 9 + i) * 6; return <g key={i} transform={`rotate(${sway} ${x} 1400)`}><rect x={x - 4} y={1150} width={8} height={260} fill="#8A6A45" /><rect x={x - 70} y={1060} width={140} height={110} rx={6} fill={['#F5E84B', '#FBFAF6', '#D6304A', '#1E8E3E', '#FBFAF6', '#3B63D6', '#F5E84B'][i]} stroke="#2A2E38" strokeWidth={4} /></g>; })}
    <Cabezas n={8} x0={40} x1={1040} y={1440} r={48} colores={['#D6304A', '#3B63D6', '#1E8E3E', '#F28C28', '#6E2233']} f={f} />
    <Cabezas n={7} x0={100} x1={980} y={1640} r={56} colores={['#3B63D6', '#1E8E3E', '#D6304A', '#5B6B84']} f={f + 4} />
    <g transform="translate(860 1300) rotate(-20)"><path d="M0 0 L120 -50 L120 50 Z" fill="#E9EDF2" stroke="#2A2E38" strokeWidth={5} /><rect x={-30} y={-14} width={34} height={28} fill="#2A2E38" /></g>
  </g>
);
export const ConsejoDividido: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <defs><clipPath id="izq"><rect width={540} height={H} /></clipPath><clipPath id="der"><rect x={540} width={540} height={H} /></clipPath></defs>
    <g clipPath="url(#izq)"><Fondo c1="#3B63D6" c2="#13286B" /></g><g clipPath="url(#der)"><Fondo c1="#D6304A" c2="#5A1020" /></g>
    <path d="M120 1060 Q540 830 960 1060 L900 1130 Q540 940 180 1130 Z" fill="#E2C597" stroke="#B8935C" strokeWidth={4} />
    {Array.from({ length: 15 }).map((_, i) => { const t = i / 14, a = Math.PI * (1.08 - t * 1.16); const x = 540 + Math.cos(a) * 360, y = 1080 - Math.sin(a) * 170; return <g key={i}><circle cx={x} cy={y - 40} r={22} fill={['#E8B894', '#C68863', '#8A5638', '#F3CFB3'][i % 4]} data-mat="cabeza" data-pelo={i} /><path d={`M${x - 30} ${y + 6} Q${x} ${y - 22} ${x + 30} ${y + 6}Z`} fill={t < 0.5 ? '#13286B' : '#5A1020'} /></g>; })}
    <path d="M540 470 L520 640 L560 760 L525 900 L555 1060 L530 1440" stroke="#F4F1EA" strokeWidth={10} fill="none" strokeLinejoin="round" />
  </g>
);
export const FronteraDisputa: React.FC<EscenaProps> = ({ f = 0, paises = ['es', 'ma'] }) => (
  <g>
    <rect width={W} height={H} fill="#BFD6E8" /><rect y={900} width={W} height={H - 900} fill="#CFC39E" /><path d="M540 900 L540 1920" stroke="none" /><rect x={540} y={900} width={540} height={H - 900} fill="#C9B48A" />
    {[[-80, 900, 300], [260, 900, 200], [760, 900, 260]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y} Q${x + w / 2} ${y - 120} ${x + w} ${y} Z`} fill="#A9B79A" />)}
    <path d="M540 900 L540 1920" stroke="#D6304A" strokeWidth={10} strokeDasharray="34 22" />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={526} y={950 + i * 96} width={28} height={70} fill="#7D8696" />)}<path d="M540 950 V1920" stroke="#9AA3AE" strokeWidth={3} />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M520 ${960 + i * 32} L560 ${976 + i * 32}`} stroke="#5B6B84" strokeWidth={3} />)}
    <rect x={230} y={1180} width={170} height={150} fill="#E9EDF2" /><rect x={220} y={1160} width={190} height={30} fill="#5B6B84" /><rect x={260} y={1220} width={60} height={46} fill="#9CC7E4" />
    <g transform={`rotate(${Math.min(0, -30 + (f % 120))} 640 1390)`}><rect x={640} y={1380} width={320} height={22} fill="#D6304A" />{[0, 1, 2, 3].map((i) => <rect key={i} x={660 + i * 80} y={1380} width={36} height={22} fill="#fff" />)}</g><rect x={624} y={1360} width={30} height={90} fill="#5B6B84" />
    <Mastil x={160} y={1560} pais={paises[0]} f={f} alto={520} w={150} /><Mastil x={920} y={1560} pais={paises[1]} f={f} alto={520} w={150} />
  </g>
);
export const CrisisDiplomatica: React.FC<EscenaProps> = ({ f = 0 }) => {
  const suena = f % 30 < 15 ? 1 : -1;
  return (
    <g>
      <rect width={W} height={H} fill="#C9A46E" /><rect width={W} height={H} fill="#D6304A" opacity={0.06 + 0.06 * Math.abs(Math.sin(f / 8))} />
      {Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${80 + i * 190} ${520 + (i % 2) * 60}) rotate(${(rnd(i) - 0.5) * 20})`}><rect width={260} height={330} fill="#F3EBD8" /><rect x={20} y={20} width={220} height={36} fill="#2A2219" />{Array.from({ length: 9 }).map((_, k) => <rect key={k} x={20} y={80 + k * 26} width={180 - (k % 3) * 30} height={10} fill="#C9BEA6" />)}</g>)}
      <g transform={`translate(540 1150) rotate(${suena * 4})`}><rect x={-200} y={-30} width={400} height={170} rx={40} fill="#C8102E" /><path d="M-230 -60 Q0 -150 230 -60 L200 0 Q0 -60 -200 0 Z" fill="#A80D26" /><circle cx={0} cy={60} r={50} fill="#8A0B20" />{Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 32} cy={60 + Math.sin(a) * 32} r={7} fill="#F4F1EA" />; })}</g>
      {[-1, 1].map((s) => <path key={s} d={`M${540 + s * 260} 1050 q${s * 30} 40 0 80 M${540 + s * 300} 1030 q${s * 44} 60 0 120`} stroke="#F4F1EA" strokeWidth={10} fill="none" strokeLinecap="round" opacity={f % 30 < 15 ? 1 : 0.3} />)}
      <g transform="translate(140 1350)"><rect width={800} height={330} rx={10} fill="#E9EDF2" /><path d="M60 200 Q200 80 340 160 T640 120 T760 180" stroke="#9AA9BC" strokeWidth={30} fill="none" />{[[200, 110], [460, 140], [640, 120]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={18} fill="#D6304A" /><path d={`M${x} ${y + 18} v40`} stroke="#D6304A" strokeWidth={6} /></g>)}</g>
    </g>
  );
};
export const Evacuacion: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <defs><linearGradient id="cielo-ev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2B27A" /><stop offset="1" stopColor="#F7E2C6" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#cielo-ev)" /><rect y={1100} width={W} height={H - 1100} fill="#9AA3AE" /><path d="M0 1500 L1080 1300" stroke="#F4F1EA" strokeWidth={10} strokeDasharray="60 40" />
    <g transform="translate(560 900)"><path d="M-460 120 Q-480 60 -400 40 L380 20 Q480 30 500 90 Q480 140 380 150 L-400 160 Q-470 160 -460 120Z" fill="#F4F6F8" /><path d="M-60 60 L180 -180 L260 -180 L120 70Z" fill="#DCE1E8" /><path d="M-60 140 L200 300 L280 300 L120 140Z" fill="#C9D0DA" /><path d="M-430 60 L-470 -100 L-400 -100 L-340 50Z" fill="#5B6B84" />{Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-300 + i * 44} cy={72} r={10} fill="#5B6B84" />)}<rect x={260} y={60} width={40} height={70} rx={6} fill="#5B6B84" /></g>
    <path d="M840 1060 L700 1320 L760 1320 L880 1080Z" fill="#7D8696" />
    {Array.from({ length: 7 }).map((_, i) => { const x = 120 + i * 90 + ((f * 1.2) % 90); return <g key={i} transform={`translate(${x} ${1420 - i * 14}) scale(.5)`}><Persona fi={[FIGURAS.refugiado, FIGURAS.ciudadano, FIGURAS.ciudadana, FIGURAS.trabajador][i % 4]} pose="camina" giro={0.6} f={f + i * 9} /></g>; })}
  </g>
);
export const MisionPaz: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#F2E2C2" /><rect y={1000} width={W} height={H - 1000} fill="#D9C08E" />
    {[[-100, 1000, 500], [400, 1000, 400], [800, 1000, 400]].map(([x, y, w], i) => <path key={i} d={`M${x} ${y} Q${x + w / 2} ${y - 160} ${x + w} ${y} Z`} fill="#C9A46E" />)}
    <g transform="translate(560 1150)"><rect x={-360} y={-200} width={620} height={220} rx={24} fill="#F7F7F5" /><rect x={-360} y={-140} width={620} height={16} fill="#1B1D22" /><rect x={160} y={-200} width={180} height={150} rx={20} fill="#F7F7F5" /><rect x={190} y={-180} width={120} height={70} rx={10} fill="#9CC7E4" />{[-250, 0, 220].map((x) => <g key={x}><circle cx={x} cy={30} r={64} fill="#2A2E38" /><circle cx={x} cy={30} r={26} fill="#9AA3AE" /></g>)}<g transform="translate(-120 -280)"><rect x={-4} y={0} width={8} height={90} fill="#7D8696" /><Bandera pais="onu" w={110} x={4} y={0} f={f} ondea /></g></g>
    {[0, 1, 2].map((i) => <PS key={i} fi={FIGURAS.casco_azul} x={200 + i * 330} y={1180} s={0.5} pose="cuerpo" giro={i === 1 ? 0 : i ? -0.3 : 0.3} f={f + i * 13} />)}
  </g>
);
export const ConvoyHumanitario: React.FC<EscenaProps> = ({ f = 0 }) => (
  <g>
    <rect width={W} height={H} fill="#F4E3C3" /><rect y={820} width={W} height={H - 820} fill="#D9C08E" />
    <path d="M500 820 L580 820 L1080 1920 L0 1920 Z" fill="#8C877C" /><path d="M540 820 L540 1920" stroke="#F4F1EA" strokeWidth={10} strokeDasharray="70 60" strokeDashoffset={-f * 3} />
    {[0, 1, 2, 3].map((i) => { const s = 0.25 + i * 0.26, y = 860 + i * i * 70 + i * 90; return <g key={i} transform={`translate(${540 - 40 * i} ${y}) scale(${s})`}><rect x={-260} y={-300} width={380} height={300} rx={14} fill="#F7F7F5" stroke="#C9CED6" strokeWidth={4} /><rect x={120} y={-220} width={170} height={220} rx={18} fill="#ECEEF1" /><rect x={150} y={-200} width={110} height={80} rx={10} fill="#9CC7E4" /><rect x={-120} y={-220} width={40} height={130} fill="#E1251B" /><rect x={-165} y={-175} width={130} height={40} fill="#E1251B" />{[-180, 40, 220].map((x) => <circle key={x} cx={x} cy={20} r={54} fill="#2A2E38" />)}</g>; })}
  </g>
);
export const FotoFamilia: React.FC<EscenaProps> = ({ f = 0, paises = ['de', 'fr', 'it', 'es', 'pl', 'nl', 'ue'] }) => (
  <g>
    <Fondo c1="#D8E2EC" c2="#A9B4C8" />
    {paises.map((p, i) => <Mastil key={i} x={110 + i * 143} y={1050} pais={p} f={f} alto={560} w={120} />)}
    {[0, 1, 2].map((r) => <rect key={r} x={0} y={1180 + r * 90} width={W} height={90} fill={tono('#B9C2D0', 1 - r * 0.06)} />)}
    {Array.from({ length: 5 }).map((_, i) => <PS key={'a' + i} fi={[FIGURAS.diplomatico, FIGURAS.diplomatica, FIGURAS.ministro, FIGURAS.diplomatico, FIGURAS.diplomatica][i]} x={180 + i * 180} y={900} s={0.42} pose="cuerpo" f={f + i * 7} />)}
    {Array.from({ length: 4 }).map((_, i) => <PS key={'b' + i} fi={[FIGURAS.ministro, FIGURAS.diplomatica, FIGURAS.diplomatico, FIGURAS.ministro][i]} x={270 + i * 180} y={1040} s={0.46} pose="cuerpo" f={f + i * 5} />)}
  </g>
);

export const ESCENAS: Record<string, { nombre: string; c: React.FC<EscenaProps>; cat: 'INTERIOR' | 'ESCENA'; claves: string[]; emocion: string; funcion: string; registro: string; anim: string; aviso?: string }> = {
  CONSEJO_SEGURIDAD_SALA: { nombre: 'Sala del Consejo de Seguridad (mesa en herradura y mural)', c: ConsejoSeguridad, cat: 'INTERIOR', claves: ['Consejo de Seguridad', 'ONU', 'herradura', 'veto', 'resolución', 'quince miembros'], emocion: 'gravedad, poder', funcion: 'Contar decisiones o bloqueos del Consejo de Seguridad.', registro: 'marino', anim: 'Zoom lento hacia la herradura.' },
  ASAMBLEA_GENERAL_HEMICICLO: { nombre: 'Asamblea General de la ONU (muro dorado y tribuna verde)', c: AsambleaGeneral, cat: 'INTERIOR', claves: ['Asamblea General', 'ONU', 'votación', '193 Estados', 'discurso'], emocion: 'solemnidad, escala global', funcion: 'Discursos ante el mundo, votaciones de la Asamblea.', registro: 'marino', anim: 'Bajar la cámara desde el emblema a las filas.' },
  CIJ_SALA_AUDIENCIAS: { nombre: 'Gran Sala de Justicia de la CIJ (vidrieras y estrado)', c: SalaCIJ, cat: 'INTERIOR', claves: ['CIJ', 'Corte Internacional de Justicia', 'Palacio de la Paz', 'audiencia', 'jueces'], emocion: 'solemnidad, tradición', funcion: 'Demandas entre Estados y opiniones consultivas.', registro: 'marino', anim: 'Barrido lateral por las vidrieras y parada en el estrado.' },
  CPI_SALA_JUICIO: { nombre: 'Sala de juicio de la Corte Penal Internacional', c: SalaCPI, cat: 'INTERIOR', claves: ['CPI', 'Corte Penal Internacional', 'juicio', 'fiscal', 'acusado', 'crímenes de guerra'], emocion: 'rigor, frialdad', funcion: 'Juicios penales internacionales, órdenes de detención.', registro: 'gris', anim: 'Zoom al estrado de los tres jueces.' },
  PARLAMENTO_EUROPEO_HEMICICLO: { nombre: 'Hemiciclo del Parlamento Europeo', c: HemicicloPE, cat: 'INTERIOR', claves: ['Parlamento Europeo', 'hemiciclo', 'eurodiputados', 'pleno', 'votación'], emocion: 'debate, democracia', funcion: 'Votaciones y debates en la Eurocámara.', registro: 'marino', anim: 'Subir desde las filas hasta las estrellas.' },
  CONGRESO_HEMICICLO: { nombre: 'Hemiciclo del Congreso (escaños rojos)', c: HemicicloCongreso, cat: 'INTERIOR', claves: ['Congreso', 'hemiciclo', 'diputados', 'España', 'votación', 'ley'], emocion: 'debate', funcion: 'Leyes españolas, votaciones, transposición de directivas.', registro: 'mesa', anim: 'Zoom a la tribuna.' },
  SALA_PRENSA: { nombre: 'Sala de prensa con atril y banderas', c: SalaPrensa, cat: 'INTERIOR', claves: ['rueda de prensa', 'comparecencia', 'atril', 'anuncio', 'banderas'], emocion: 'expectación', funcion: 'Fondo para comparecencias (colocar encima un personaje en pose atril).', registro: 'marino', anim: 'Las banderas ondean; entrar el personaje desde abajo.' },
  CUMBRE_MESA_REDONDA: { nombre: 'Mesa redonda de una cumbre europea', c: MesaRedonda, cat: 'INTERIOR', claves: ['cumbre', 'Consejo Europeo', 'mesa redonda', 'jefes de Estado', 'unanimidad'], emocion: 'negociación colectiva', funcion: 'Cumbres europeas o internacionales; cambiar las banderas con paises.', registro: 'gris', anim: 'Rotación aparente: resaltar una bandera cada beat.' },
  APRETON_MANOS: { nombre: 'Apretón de manos entre dos dirigentes', c: ApretonManos, cat: 'ESCENA', claves: ['acuerdo', 'apretón de manos', 'cumbre', 'reunión bilateral', 'fotografía oficial'], emocion: 'acuerdo, cordialidad', funcion: 'Cierre de un acuerdo o visita oficial.', registro: 'marino', anim: 'Acercar las dos figuras hasta que se toquen las manos; flashes con f.' },
  NEGOCIACION_TENSION: { nombre: 'Negociación tensa cara a cara', c: NegociacionTension, cat: 'ESCENA', claves: ['negociación', 'tensión', 'desacuerdo', 'ruptura', 'cara a cara'], emocion: 'tensión, choque', funcion: 'Negociaciones que fracasan o choques diplomáticos.', registro: 'mesa', anim: 'Rayo rojo que aparece de golpe; plano y contraplano entre los dos.' },
  MESA_MULTILATERAL: { nombre: 'Mesa diplomática con varios países', c: MesaMultilateral, cat: 'ESCENA', claves: ['multilateral', 'negociación', 'conferencia', 'delegaciones', 'tratado'], emocion: 'cooperación, complejidad', funcion: 'Conferencias, tratados con muchas partes.', registro: 'gris', anim: 'Recorrer la mesa de delante atrás.' },
  REUNION_EMERGENCIA: { nombre: 'Reunión de emergencia con pantalla de alerta', c: ReunionEmergencia, cat: 'ESCENA', claves: ['emergencia', 'crisis', 'alerta', 'reunión urgente', 'gabinete de crisis'], emocion: 'urgencia, alarma', funcion: 'Estallido de una crisis o ataque.', registro: 'marino', anim: 'Pulsos rojos y luz que parpadea con f.' },
  VOTACION_CONSEJO: { nombre: 'Votación internacional con marcador de luces', c: VotacionConsejo, cat: 'ESCENA', claves: ['votación', 'resolución', 'veto', 'mayoría', 'abstención'], emocion: 'suspense', funcion: 'Mostrar cómo vota cada miembro (verde sí, rojo no, amarillo abstención).', registro: 'marino', anim: 'Las luces se encienden en orden con f.' },
  ABANDONA_CUMBRE: { nombre: 'Dirigente que abandona una cumbre', c: AbandonaCumbre, cat: 'ESCENA', claves: ['plantón', 'abandona', 'ruptura', 'silla vacía', 'boicot'], emocion: 'desplante, ruptura', funcion: 'Cuando alguien se levanta de la mesa o boicotea.', registro: 'gris', anim: 'La figura camina hacia la puerta iluminada.' },
  FIRMA_TRATADO: { nombre: 'Firma de un tratado', c: FirmaTratado, cat: 'ESCENA', claves: ['firma', 'tratado', 'acuerdo', 'ratificación', 'paz'], emocion: 'solemnidad, logro', funcion: 'Firma de tratados y acuerdos de paz.', registro: 'mesa', anim: 'Las plumas se mueven; las banderas ondean.' },
  RUEDA_PRENSA: { nombre: 'Rueda de prensa ante periodistas', c: RuedaPrensa, cat: 'ESCENA', claves: ['rueda de prensa', 'periodistas', 'declaraciones', 'comparecencia', 'flashes'], emocion: 'exposición pública', funcion: 'Declaraciones públicas; con personaje real en a.', registro: 'marino', anim: 'Boca y brazo animados; flashes con f.' },
  REUNION_SECRETA: { nombre: 'Reunión secreta (recreación)', c: ReunionSecreta, cat: 'ESCENA', claves: ['secreto', 'reunión secreta', 'espionaje', 'acuerdo oculto', 'filtración'], emocion: 'misterio, sospecha', funcion: 'Pactos secretos o filtraciones; marcar como recreación.', registro: 'cierre', anim: 'Humo que sube y lámpara que oscila.', aviso: 'Recreación: rotular «recreación» si se refiere a un hecho real.' },
  CREDENCIALES: { nombre: 'Embajador presenta sus credenciales', c: Credenciales, cat: 'ESCENA', claves: ['embajador', 'cartas credenciales', 'diplomacia', 'Convención de Viena', 'protocolo'], emocion: 'protocolo, formalidad', funcion: 'Relaciones diplomáticas, reconocimiento, nombramientos.', registro: 'mesa', anim: 'El sobre pasa de una mano a otra.' },
  SENTENCIA_TRIBUNAL: { nombre: 'Tribunal internacional dicta sentencia', c: SentenciaTribunal, cat: 'ESCENA', claves: ['sentencia', 'tribunal', 'fallo', 'jueces', 'mazo'], emocion: 'autoridad, desenlace', funcion: 'El momento del fallo.', registro: 'marino', anim: 'El mazo golpea en el beat de la sentencia (cada 50 fotogramas por defecto).' },
  PROTESTA_INSTITUCION: { nombre: 'Protesta ante una institución', c: Protesta, cat: 'ESCENA', claves: ['protesta', 'manifestación', 'pancartas', 'sociedad civil', 'reivindicación'], emocion: 'indignación, movilización', funcion: 'Reacción ciudadana; las pancartas van en blanco para rotular encima.', registro: 'gris', anim: 'Las pancartas se balancean con f.' },
  CONSEJO_DIVIDIDO: { nombre: 'Consejo de Seguridad dividido', c: ConsejoDividido, cat: 'ESCENA', claves: ['división', 'bloqueo', 'veto', 'polarización', 'Consejo de Seguridad'], emocion: 'fractura', funcion: 'Bloqueos y votaciones partidas.', registro: 'marino', anim: 'La grieta se dibuja de arriba abajo.' },
  FRONTERA_DISPUTA: { nombre: 'Frontera en disputa', c: FronteraDisputa, cat: 'ESCENA', claves: ['frontera', 'disputa territorial', 'valla', 'paso fronterizo', 'soberanía'], emocion: 'división, tensión', funcion: 'Conflictos territoriales y fronteras; cambiar banderas con paises.', registro: 'gris', anim: 'La barrera se levanta con f.', aviso: 'Banderas por defecto ilustrativas: cambiarlas al caso concreto.' },
  CRISIS_DIPLOMATICA: { nombre: 'Crisis diplomática: teléfono rojo y periódicos', c: CrisisDiplomatica, cat: 'ESCENA', claves: ['crisis', 'teléfono rojo', 'escalada', 'prensa', 'alarma'], emocion: 'alarma, presión', funcion: 'Escaladas y crisis entre países.', registro: 'mesa', anim: 'El teléfono vibra y las ondas parpadean con f.' },
  EVACUACION: { nombre: 'Evacuación internacional en avión', c: Evacuacion, cat: 'ESCENA', claves: ['evacuación', 'avión', 'refugiados', 'repatriación', 'emergencia'], emocion: 'urgencia, huida', funcion: 'Evacuaciones de civiles y repatriaciones.', registro: 'gris', anim: 'La fila de personas avanza con f.' },
  MISION_PAZ: { nombre: 'Misión de paz con cascos azules', c: MisionPaz, cat: 'ESCENA', claves: ['cascos azules', 'misión de paz', 'ONU', 'mantenimiento de la paz', 'seguridad colectiva'], emocion: 'protección', funcion: 'Operaciones de paz de la ONU.', registro: 'gris', anim: 'La bandera del vehículo ondea.' },
  CONVOY_HUMANITARIO: { nombre: 'Convoy humanitario', c: ConvoyHumanitario, cat: 'ESCENA', claves: ['ayuda humanitaria', 'convoy', 'Cruz Roja', 'corredor humanitario', 'DIH'], emocion: 'esperanza, urgencia', funcion: 'Ayuda humanitaria y corredores.', registro: 'gris', anim: 'Las rayas de la carretera avanzan con f.', aviso: 'Emblema de la Cruz Roja: protegido; usar solo en contexto humanitario.' },
  FOTO_FAMILIA_CUMBRE: { nombre: 'Foto de familia de una cumbre', c: FotoFamilia, cat: 'ESCENA', claves: ['foto de familia', 'cumbre', 'ministros de exteriores', 'jefes de Estado', 'G7', 'UE'], emocion: 'unidad, protocolo', funcion: 'Cumbres y reuniones de ministros.', registro: 'gris', anim: 'Entradas escalonadas de las figuras.' },
};
