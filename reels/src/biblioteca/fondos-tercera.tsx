/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */
// Tercera tanda de fondos (27-12-2026, Bitan: «más fondos para distinguir los Reels y sostener la atención»).
// Mismas reglas que las anteriores: 1080x1920, movimiento propio con f, sin letras, franja de subtítulos (y 280-460)
// tranquila y el centro (y 460-1440) limpio para el objeto principal: el detalle va en los bordes.
import React from 'react';
import { P, rnd } from './base';

const W = 1080, H = 1920;
type F = { nombre: string; claves: string[]; emocion: string; funcion: string; registro: string; anim: string; pinta: (f: number) => React.ReactNode; oscuro?: boolean; contrasta?: string };
const N = (n: number) => Array.from({ length: n }, (_, i) => i);
const Lin: React.FC<{ id: string; c: string[] }> = ({ id, c }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((x, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={x} />)}</linearGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></>
);
const Rad: React.FC<{ id: string; c: string[]; cy?: string }> = ({ id, c, cy = '46%' }) => (
  <><defs><radialGradient id={id} cx="50%" cy={cy} r="78%">{c.map((x, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={x} />)}</radialGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></>
);
/** Halo claro detrás del objeto principal: separa la pieza de delante del fondo sin tapar los bordes. */
const Halo: React.FC<{ c: string; o?: number }> = ({ c, o = 0.35 }) => (
  <><defs><radialGradient id={`halo${c.slice(1)}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={540} cy={950} rx={560} ry={620} fill={`url(#halo${c.slice(1)})`} /></>
);

export const FONDOS_TERCERA: Record<string, F> = {
  TERCIOPELO_CONGRESO: {
    nombre: 'Terciopelo granate con molduras doradas', claves: ['congreso', 'cortes', 'política española', 'hemiciclo', 'pleno', 'solemne', 'granate'],
    emocion: 'solemnidad política', funcion: 'Política española: plenos, votaciones, investiduras.', registro: 'marino', anim: 'Los pliegues respiran y un brillo recorre la moldura.',
    pinta: (f) => <g>
      <Rad id="tc1" c={['#8E1F30', '#6A1424', '#3E0A15']} />
      {N(16).map((i) => <rect key={i} x={i * 70 - 20 + Math.sin(f / 40 + i) * 4} y={0} width={44} height={H} fill="#000" opacity={0.08 + (i % 3) * 0.03} />)}
      {N(16).map((i) => <rect key={`b${i}`} x={i * 70 + 26 + Math.sin(f / 40 + i) * 4} y={0} width={10} height={H} fill="#fff" opacity={0.05} />)}
      <Halo c="#C8475A" o={0.25} />
      {[36, 1004].map((x) => <g key={x}><rect x={x - 14} y={0} width={28} height={H} fill={P.dorado} /><rect x={x - 6} y={0} width={4} height={H} fill="#FFF3C4" opacity={0.6} /></g>)}
      {[1500, 1560].map((y) => <rect key={y} x={0} y={y} width={W} height={y === 1500 ? 22 : 8} fill={P.dorado} opacity={0.9} />)}
      <rect x={((f * 6) % 1400) - 300} y={1500} width={160} height={22} fill="#FFF3C4" opacity={0.55} />
      {N(9).map((i) => <circle key={`r${i}`} cx={90 + i * 112} cy={1660} r={26} fill="#4A0E1A" stroke={P.dorado} strokeWidth={4} opacity={0.85} />)}
    </g>,
  },
  PIZARRA_TIZA: {
    nombre: 'Pizarra verde con trazos de tiza', claves: ['pizarra', 'explicación', 'clase', 'cuentas', 'datos', 'cómo funciona'],
    emocion: 'claridad, didáctica', funcion: 'Explicar cómo funciona algo: reglas, cuentas, pasos.', registro: 'marino', anim: 'Los trazos se dibujan solos y el polvo de tiza flota.',
    pinta: (f) => <g>
      <Rad id="pt1" c={['#2F5A4A', '#23463A', '#16302A']} />
      {N(70).map((i) => <ellipse key={i} cx={rnd(i) * W} cy={rnd(i + 3) * H} rx={60 + rnd(i + 5) * 140} ry={14 + rnd(i + 7) * 30} fill="#fff" opacity={0.025} transform={`rotate(${rnd(i + 9) * 40 - 20} ${rnd(i) * W} ${rnd(i + 3) * H})`} />)}
      <g stroke="#F3F1E6" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55}>
        <path d="M90 560 q60 -70 150 -20 l-16 -30 m16 30 l-34 6" strokeDasharray={400} strokeDashoffset={Math.max(0, 400 - f * 8)} />
        <path d="M840 1240 a90 90 0 1 0 1 0" strokeDasharray={600} strokeDashoffset={Math.max(0, 600 - f * 10)} />
        {N(5).map((i) => <path key={i} d={`M${100 + i * 26} 1330 v70`} strokeDasharray={80} strokeDashoffset={Math.max(0, 80 - (f - 20 - i * 6) * 8)} />)}
        <path d="M95 1365 L235 1335" strokeDasharray={160} strokeDashoffset={Math.max(0, 160 - (f - 60) * 8)} />
        <path d="M880 520 l60 60 m0 -60 l-60 60" strokeDasharray={200} strokeDashoffset={Math.max(0, 200 - (f - 30) * 8)} />
      </g>
      <rect x={0} y={1700} width={W} height={60} fill="#7A5A3A" /><rect x={0} y={1700} width={W} height={10} fill="#9C7A52" />
      {[260, 330, 720].map((x, i) => <rect key={x} x={x} y={1680} width={i === 2 ? 120 : 54} height={22} rx={8} fill={i === 2 ? '#3A3A3A' : '#F3F1E6'} />)}
      {N(24).map((i) => <circle key={`p${i}`} cx={(rnd(i) * W + f * (0.3 + rnd(i + 2))) % W} cy={H - ((rnd(i + 4) * H + f * 1.2) % H)} r={2 + rnd(i + 6) * 2} fill="#fff" opacity={0.18} />)}
    </g>,
  },
  CINTA_ALERTA: {
    nombre: 'Cintas de aviso amarillas y negras', claves: ['polémica', 'alerta', 'escándalo', 'peligro', 'prohibido', 'aviso', 'bulo'],
    emocion: 'alarma, polémica', funcion: 'Polémicas, bulos desmentidos, avisos y prohibiciones.', registro: 'gris', anim: 'Las cintas se desplazan como si alguien tirara de ellas.',
    pinta: (f) => {
      const cinta = (y: number, rot: number, k: number) => (
        <g transform={`rotate(${rot} 540 ${y})`}>
          <rect x={-400} y={y - 46} width={1900} height={92} fill="#F5D20B" />
          {N(30).map((i) => <path key={i} d={`M${-400 + i * 80 + ((f * 3 * k) % 80)} ${y - 46} l46 0 l-60 92 l-46 0 Z`} fill="#16181D" />)}
          <rect x={-400} y={y - 46} width={1900} height={6} fill="#000" opacity={0.2} />
        </g>
      );
      return <g>
        <Lin id="ca1" c={['#F7F3E4', '#EFE9D4']} />
        {N(40).map((i) => <circle key={i} cx={rnd(i) * W} cy={500 + rnd(i + 2) * 900} r={3} fill="#C9BE97" opacity={0.6} />)}
        <Halo c="#FFFFFF" o={0.6} />
        {cinta(170, -12, 1)}{cinta(1600, 9, -1)}{cinta(1760, -6, 1)}
      </g>;
    },
  },
  PAPEL_MILIMETRADO: {
    nombre: 'Papel milimetrado con gráfica al pie', claves: ['economía', 'datos', 'gráfica', 'precios', 'cifras', 'presupuesto', 'inflación'],
    emocion: 'precisión', funcion: 'Economía y cifras: precios, salarios, presupuestos.', registro: 'gris', anim: 'La gráfica del pie avanza y el papel se desplaza.',
    pinta: (f) => <g>
      <rect width={W} height={H} fill="#F1F6F2" />
      <defs>
        <pattern id="pm1" width={20} height={20} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${(f * 0.4) % 100})`}><path d="M20 0 V20 H0" stroke="#7FB59A" strokeOpacity={0.25} strokeWidth={1} fill="none" /></pattern>
        <pattern id="pm2" width={100} height={100} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${(f * 0.4) % 100})`}><path d="M100 0 V100 H0" stroke="#4E9A75" strokeOpacity={0.35} strokeWidth={2} fill="none" /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#pm1)" /><rect width={W} height={H} fill="url(#pm2)" />
      <Halo c="#FFFFFF" o={0.75} />
      <path d={`M0 1720 ${N(23).map((i) => `L${i * 50} ${1700 - i * 9 - Math.sin(i * 1.3) * 40}`).join(' ')}`} stroke={P.verde} strokeWidth={8} fill="none" strokeLinejoin="round" strokeDasharray={1400} strokeDashoffset={Math.max(0, 1400 - f * 14)} />
      <path d={`M0 1800 ${N(23).map((i) => `L${i * 50} ${1790 - i * 4 - Math.cos(i * 1.1) * 30}`).join(' ')}`} stroke={P.rojo} strokeWidth={6} fill="none" opacity={0.7} strokeDasharray={1400} strokeDashoffset={Math.max(0, 1400 - (f - 15) * 14)} />
      <rect x={40} y={60} width={12} height={180} fill={P.verde} opacity={0.5} /><rect x={64} y={120} width={12} height={120} fill={P.verde} opacity={0.35} /><rect x={88} y={90} width={12} height={150} fill={P.verde} opacity={0.42} />
    </g>,
  },
  SALA_PRENSA: {
    nombre: 'Sala de prensa con photocall y focos', claves: ['rueda de prensa', 'comparecencia', 'portavoz', 'declaraciones', 'anuncio', 'gobierno'],
    emocion: 'expectación oficial', funcion: 'Anuncios y declaraciones de un gobierno o una institución.', registro: 'marino', anim: 'Los focos se encienden y los flashes saltan.',
    pinta: (f) => <g>
      <Lin id="sp1" c={['#1C3488', '#13286B', '#0C1A4A']} />
      <defs><pattern id="sp2" width={160} height={160} patternUnits="userSpaceOnUse"><circle cx={40} cy={40} r={18} fill="none" stroke="#fff" strokeOpacity={0.09} strokeWidth={6} /><rect x={104} y={106} width={36} height={36} rx={8} fill="#fff" opacity={0.06} /></pattern></defs>
      <rect width={W} height={1450} fill="url(#sp2)" />
      <Halo c="#5A7DE0" o={0.35} />
      {[180, 900].map((x, i) => <g key={x}><path d={`M${x} 0 L${x - 220} 1450 L${x + 220} 1450 Z`} fill="#fff" opacity={0.05 + 0.03 * Math.abs(Math.sin(f / 30 + i))} /></g>)}
      <rect x={0} y={1450} width={W} height={H - 1450} fill="#0A1438" />
      {N(10).map((i) => <g key={i} transform={`translate(${60 + i * 108} ${1560 + (i % 2) * 70})`}><circle r={44} fill="#1A2340" /><rect x={-30} y={30} width={60} height={60} rx={14} fill="#1A2340" /></g>)}
      {N(6).map((i) => { const t = (f + i * 37) % 90; return t < 4 ? <circle key={`fl${i}`} cx={100 + rnd(i) * 880} cy={1500 + rnd(i + 3) * 200} r={60} fill="#fff" opacity={0.85 - t * 0.2} /> : null; })}
    </g>,
  },
  CIELO_TORMENTA: {
    nombre: 'Cielo de tormenta con relámpago', claves: ['crisis', 'tormenta', 'amenaza', 'conflicto', 'riesgo', 'caos'],
    emocion: 'tensión, crisis', funcion: 'Crisis, conflictos y amenazas: el momento grave del Reel.', registro: 'marino', anim: 'Las nubes avanzan y un relámpago ilumina cada pocos segundos.',
    pinta: (f) => {
      const destello = ((f % 150) < 6) ? 0.35 - (f % 150) * 0.05 : 0;
      return <g>
        <Lin id="ct1" c={['#2A3142', '#3B4458', '#1B2030']} />
        {N(12).map((i) => <ellipse key={i} cx={((rnd(i) * 1400 + f * (0.4 + rnd(i + 1) * 0.5)) % 1500) - 200} cy={i < 6 ? 120 + rnd(i + 2) * 260 : 1500 + rnd(i + 2) * 320} rx={260 + rnd(i + 3) * 160} ry={90 + rnd(i + 4) * 50} fill={i % 2 ? '#4B5468' : '#262C3A'} opacity={0.85} />)}
        {destello > 0 && <><rect width={W} height={H} fill="#DCE6FF" opacity={destello} /><path d="M860 0 L800 220 L850 230 L760 470" stroke="#F4F7FF" strokeWidth={8} fill="none" opacity={destello * 2.5} /></>}
        {N(60).map((i) => <path key={`ll${i}`} d={`M${rnd(i) * W} ${(rnd(i + 5) * H + f * 22) % H} l-10 34`} stroke="#9FB0D0" strokeWidth={2} opacity={0.35} />)}
      </g>;
    },
  },
  SOBRES_ARCHIVO: {
    nombre: 'Archivo de carpetas y expedientes', claves: ['expediente', 'burocracia', 'archivo', 'trámite', 'papeleo', 'investigación judicial', 'sumario'],
    emocion: 'peso del papeleo', funcion: 'Trámites, sumarios, expedientes y casos judiciales largos.', registro: 'mesa', anim: 'Las pestañas de las carpetas se agitan.',
    pinta: (f) => <g>
      <Lin id="sa1" c={['#D9C7A3', '#CDB68C']} />
      {[0, 1].map((lado) => N(9).map((i) => {
        const x = lado ? 790 : 0, y = 480 + i * 110, c = ['#E9D9B4', '#D8B978', '#F2E6C8', '#C9A766'][i % 4];
        return <g key={`${lado}${i}`} transform={`translate(${x} ${y})`}>
          <rect width={290} height={96} rx={6} fill={c} stroke="#A88A52" strokeWidth={2} />
          <rect x={lado ? 20 : 180 + Math.sin(f / 18 + i) * 3} y={-18} width={90} height={22} rx={5} fill={c} stroke="#A88A52" strokeWidth={2} />
          <rect x={30} y={38} width={150} height={10} fill="#A88A52" opacity={0.35} />
        </g>;
      }))}
      <Halo c="#F6EBD2" o={0.7} />
      {N(4).map((i) => <rect key={`t${i}`} x={40 + i * 260} y={120 + (i % 2) * 40} width={200} height={260} rx={4} fill="#F7F0DE" stroke="#BFA571" transform={`rotate(${(rnd(i) - 0.5) * 12} ${140 + i * 260} 250)`} />)}
      <circle cx={180} cy={1620} r={70} fill="none" stroke={P.lacre} strokeWidth={10} opacity={0.5} />
    </g>,
  },
  AZULEJO_METRO: {
    nombre: 'Azulejo blanco de metro con franja de color', claves: ['vida cotidiana', 'ciudad', 'transporte', 'metro', 'gente', 'precios', 'vivienda'],
    emocion: 'cercanía, día a día', funcion: 'Lo que le pasa a la gente en su día a día: precios, transporte, vivienda.', registro: 'gris', anim: 'Un tren pasa al fondo y el brillo de los azulejos se mueve.',
    pinta: (f) => <g>
      <rect width={W} height={H} fill="#F4F6F8" />
      <defs><pattern id="am1" width={120} height={60} patternUnits="userSpaceOnUse"><rect x={2} y={2} width={116} height={56} rx={10} fill="#FFFFFF" stroke="#D3DAE3" strokeWidth={3} /><rect x={10} y={8} width={40} height={8} rx={4} fill="#fff" opacity={0.9} /></pattern></defs>
      <rect width={W} height={H} fill="url(#am1)" />
      <rect x={0} y={1460} width={W} height={60} fill={P.azul} /><rect x={0} y={1530} width={W} height={18} fill={P.rojo} />
      <rect x={0} y={1600} width={W} height={320} fill="#2A2F3A" />
      <g transform={`translate(${((f * 16) % 2600) - 1300} 1640)`}><rect width={1200} height={200} rx={30} fill="#C9D2DE" />{N(8).map((i) => <rect key={i} x={40 + i * 145} y={40} width={110} height={70} rx={10} fill="#2A3B5A" />)}</g>
      <rect x={((f * 4) % 1600) - 300} y={0} width={180} height={1460} fill="#fff" opacity={0.25} transform="skewX(-15)" />
      <Halo c="#FFFFFF" o={0.55} />
    </g>,
  },
};

// ── Fondos NEUTROS de registro (Bitan, 27-12: «más fondos como el azul noche con puntos, la mesa con periódicos y el gris
// con puntos, que sirvan para contar cualquier cosa, para elegir según los colores de lo que va encima»). Mismo lenguaje
// que los tres de siempre: color de base con viñeta suave, un patrón discreto que se desplaza y nada en el centro.
type Patron = 'puntos' | 'rejilla' | 'rayas' | 'cuadros' | 'iso' | 'ondas';
const Neutro = (id: string, c: [string, string, string], patron: Patron, tinta: string, op: number) => (f: number) => {
  const d = f * 0.25, pid = `np${id}`;
  const pat: Record<Patron, React.ReactNode> = {
    puntos: <pattern id={pid} width={36} height={36} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${d % 36})`}><circle cx={18} cy={18} r={2.4} fill={tinta} fillOpacity={op} /></pattern>,
    rejilla: <pattern id={pid} width={90} height={90} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${d % 90})`}><path d="M90 0 V90 H0" stroke={tinta} strokeOpacity={op} strokeWidth={2} fill="none" /></pattern>,
    rayas: <pattern id={pid} width={60} height={60} patternUnits="userSpaceOnUse" patternTransform={`rotate(-30) translate(${d % 60} 0)`}><rect width={22} height={60} fill={tinta} fillOpacity={op * 0.6} /></pattern>,
    cuadros: <pattern id={pid} width={54} height={54} patternUnits="userSpaceOnUse" patternTransform={`translate(${d % 54} 0)`}><path d="M54 0 V54 H0" stroke={tinta} strokeOpacity={op} strokeWidth={1.5} fill="none" /></pattern>,
    iso: <pattern id={pid} width={64} height={37} patternUnits="userSpaceOnUse" patternTransform={`translate(${d % 64} 0)`}><path d="M0 0 L64 37 M64 0 L0 37" stroke={tinta} strokeOpacity={op} strokeWidth={1.5} fill="none" /></pattern>,
    ondas: <pattern id={pid} width={120} height={40} patternUnits="userSpaceOnUse" patternTransform={`translate(${d % 120} 0)`}><path d="M0 20 Q30 4 60 20 T120 20" stroke={tinta} strokeOpacity={op} strokeWidth={2} fill="none" /></pattern>,
  };
  return <g><Rad id={`nr${id}`} c={c} cy="42%" /><defs>{pat[patron]}</defs><rect width={W} height={H} fill={`url(#${pid})`} /></g>;
};
const neutro = (id: string, nombre: string, c: [string, string, string], patron: Patron, tinta: string, op: number, oscuro: boolean, contrasta: string, registro: string, emocion: string): F => ({
  nombre, claves: ['neutro', 'registro', patron, ...nombre.toLowerCase().split(' ')], emocion, funcion: `Fondo neutro de registro (${patron}): vale para cualquier tema. Contrasta con: ${contrasta}.`,
  registro, anim: 'El patrón se desplaza despacio.', oscuro, contrasta, pinta: Neutro(id, c, patron, tinta, op),
});

/** Mesas: el registro «objetos y documentos» con otras superficies. */
const Mesa = (id: string, base: [string, string], veta: string, papeles: string, extra: (f: number) => React.ReactNode) => (f: number) => (
  <g><Rad id={`mr${id}`} c={[base[0], base[0], base[1]]} />
    <defs><pattern id={`mv${id}`} width={46} height={46} patternUnits="userSpaceOnUse"><path d="M0 10 Q23 6 46 12 M0 34 Q23 30 46 36" stroke={veta} strokeOpacity={0.14} strokeWidth={2} fill="none" /></pattern></defs>
    <rect width={W} height={H} fill={`url(#mv${id})`} />
    {[[-80, 1520, 16], [800, 1620, -12], [-100, 120, -9], [850, 70, 11]].map(([x, y, r], i) => <g key={i} transform={`translate(${x + Math.sin(f / 60 + i) * 6} ${y}) rotate(${r})`}><rect width={380} height={480} fill={papeles} />{N(13).map((k) => <rect key={k} x={30} y={40 + k * 30} width={260 - (k % 3) * 40} height={10} fill="#000" opacity={0.12} />)}</g>)}
    {extra(f)}
  </g>
);

Object.assign(FONDOS_TERCERA, {
  // oscuros (como el azul noche)
  NOCHE_VERDE: neutro('nv', 'Verde botella con puntos', ['#1F5A48', '#174536', '#0B241C'], 'puntos', '#FFFFFF', 0.08, true, 'amarillo, blanco, rojo, dorado', 'marino', 'calma seria'),
  NOCHE_GRANATE: neutro('ng', 'Granate con rejilla', ['#7A1E2E', '#5E1422', '#2E0910'], 'rejilla', '#FFFFFF', 0.07, true, 'amarillo, blanco, dorado, celeste', 'marino', 'tensión, política'),
  NOCHE_BERENJENA: neutro('nb', 'Berenjena con rayas finas', ['#4B2A63', '#38204B', '#1A0F25'], 'rayas', '#FFFFFF', 0.06, true, 'amarillo, verde claro, blanco', 'marino', 'misterio, intriga'),
  NOCHE_CARBON_ORO: neutro('nc', 'Carbón con puntos dorados', ['#2A2C33', '#1B1C21', '#0A0B0E'], 'puntos', '#C8A85A', 0.22, true, 'blanco, rojo, azul claro, dorado', 'marino', 'gravedad, lujo, poder'),
  NOCHE_PETROLEO: neutro('np', 'Azul petróleo con ondas', ['#145060', '#0E3B48', '#06202A'], 'ondas', '#FFFFFF', 0.08, true, 'amarillo, naranja, blanco', 'marino', 'mar, migración, comercio'),
  NOCHE_COBALTO: neutro('nk', 'Cobalto con retícula isométrica', ['#2448B8', '#1B379A', '#0C1A55'], 'iso', '#FFFFFF', 0.08, true, 'amarillo, blanco, rojo', 'marino', 'energía, institución'),
  // claros (como el gris con puntos)
  CLARO_MENTA: neutro('cm', 'Menta suave con puntos', ['#EAF6F0', '#DCEFE5', '#C6E2D3'], 'puntos', '#2F6B52', 0.18, false, 'marino, rojo, granate, morado', 'gris', 'frescura, salud, clima'),
  CLARO_ROSA: neutro('cr', 'Rosa empolvado con cuadrícula', ['#FBEFEF', '#F4E0DF', '#E8C9C7'], 'cuadros', '#8A3B45', 0.12, false, 'marino, verde, negro', 'gris', 'cercanía, sociedad'),
  CLARO_LIMON: neutro('cl', 'Amarillo pálido con rayas', ['#FFF8D9', '#FBEFB8', '#F2DF8C'], 'rayas', '#B08A12', 0.12, false, 'marino, rojo, verde, morado', 'gris', 'energía, aviso suave, humor'),
  CLARO_CELESTE: neutro('cc', 'Celeste con retícula isométrica', ['#EEF5FC', '#DDEBF8', '#C3DAF1'], 'iso', '#2A5C9A', 0.14, false, 'rojo, naranja, marino', 'gris', 'tecnología, Europa, cielo'),
  CLARO_ARENA: neutro('ca', 'Arena con ondas', ['#F8F1E4', '#EFE3CB', '#E0CFAE'], 'ondas', '#9A7A44', 0.16, false, 'marino, verde, rojo', 'gris', 'calma, verano, turismo'),
  CLARO_LAVANDA: neutro('cv', 'Lavanda con rejilla', ['#F3F0FA', '#E6E0F4', '#D2C8EA'], 'rejilla', '#5B4A8A', 0.12, false, 'amarillo, verde, marino', 'gris', 'reflexión, futuro'),
  // mesas (como la de madera con periódicos)
  MESA_MARMOL: { nombre: 'Mesa de mármol con papeles', claves: ['mesa', 'mármol', 'documentos', 'oficial'], emocion: 'oficialidad', funcion: 'Registro mesa en clave institucional. Contrasta con: marino, rojo, verde.', registro: 'mesa', anim: 'Los papeles derivan despacio.', oscuro: false, contrasta: 'marino, rojo, verde',
    pinta: Mesa('mm', ['#F3F1EC', '#D9D4CA'], '#8C877C', '#FFFFFF', (f) => <path d={`M0 ${700 + Math.sin(f / 90) * 10} Q540 760 1080 640`} stroke="#B9B2A4" strokeWidth={3} fill="none" opacity={0.5} />) },
  MESA_OFICINA: { nombre: 'Mesa de oficina gris con post-its', claves: ['mesa', 'oficina', 'trabajo', 'empresa', 'documentos', 'cotidiano'], emocion: 'día a día laboral', funcion: 'Trabajo, empresas, nóminas. Contrasta con: marino, rojo, amarillo.', registro: 'mesa', anim: 'Los post-its se agitan.', oscuro: false, contrasta: 'marino, rojo, amarillo',
    pinta: Mesa('mo', ['#C9CED6', '#A9B0BB'], '#5B6B84', '#F7F8FA', (f) => <g>{[[110, 640, '#F5E84B'], [930, 760, '#F2A7B5'], [140, 1250, '#9ED9B5']].map(([x, y, c], i) => <rect key={i} x={Number(x) - 50} y={Number(y) - 50} width={100} height={100} fill={String(c)} transform={`rotate(${Math.sin(f / 25 + i) * 4 + (i - 1) * 8} ${x} ${y})`} />)}</g>) },
  MESA_COCINA: { nombre: 'Mesa de cocina con mantel de cuadros', claves: ['mesa', 'cocina', 'casa', 'familia', 'precios', 'compra', 'cotidiano'], emocion: 'hogar, bolsillo', funcion: 'Lo que pasa en casa: precios, facturas, la compra. Contrasta con: marino, verde, amarillo.', registro: 'mesa', anim: 'El vapor de la taza sube.', oscuro: false, contrasta: 'marino, verde, amarillo',
    pinta: (f: number) => <g><rect width={W} height={H} fill="#F7F1E6" /><defs><pattern id="mc1" width={120} height={120} patternUnits="userSpaceOnUse"><rect width={60} height={60} fill={P.rojo} opacity={0.18} /><rect x={60} y={60} width={60} height={60} fill={P.rojo} opacity={0.18} /><rect x={60} width={60} height={60} fill={P.rojo} opacity={0.08} /><rect y={60} width={60} height={60} fill={P.rojo} opacity={0.08} /></pattern></defs><rect width={W} height={H} fill="url(#mc1)" /><Halo c="#FFFFFF" o={0.7} />
      <g transform="translate(900 1600)"><circle r={90} fill="#fff" stroke="#D8CFC0" strokeWidth={8} /><circle r={60} fill="#7A4A2A" />{[0, 1, 2].map((i) => <path key={i} d={`M${-25 + i * 25} -110 q-15 ${-30 - ((f + i * 20) % 60)} 0 ${-60 - ((f + i * 20) % 60)}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} />)}</g>
      <rect x={60} y={1540} width={260} height={180} rx={10} fill="#fff" transform="rotate(-8 190 1630)" />{N(5).map((k) => <rect key={k} x={90} y={1570 + k * 28} width={180 - (k % 2) * 50} height={10} fill="#C9BEA6" transform="rotate(-8 190 1630)" />)}
    </g> },
  MESA_ESCRITORIO_OSCURO: { nombre: 'Escritorio oscuro con lámpara', claves: ['mesa', 'despacho', 'noche', 'investigación', 'documentos', 'secreto'], emocion: 'intriga, trabajo de noche', funcion: 'Investigaciones y documentos filtrados. Contrasta con: blanco, amarillo, rojo.', registro: 'mesa', anim: 'La luz de la lámpara parpadea.', oscuro: true, contrasta: 'blanco, amarillo, rojo',
    pinta: Mesa('me', ['#4A3424', '#1E140D'], '#000000', '#E9E1CC', (f) => <ellipse cx={540} cy={900} rx={620} ry={700} fill="#FFE9A8" opacity={0.1 + 0.015 * Math.sin(f / 7)} />) },
});
