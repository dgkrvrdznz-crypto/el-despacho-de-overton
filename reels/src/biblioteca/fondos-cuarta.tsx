/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */
// Cuarta tanda de fondos (27-12-2026, Bitan: «haz más»). Sitios reales reconocibles (siluetas simplificadas, recreación
// ilustrada, sin letras), sitios del día a día, neutros con patrones nuevos y mesas con otras texturas.
// Reglas de siempre: 1080x1920, movimiento propio con f, franja de subtítulos (y 280-460) tranquila,
// centro (y 460-1440) limpio: el detalle va en los bordes y en la franja baja.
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
const Halo: React.FC<{ id: string; c: string; o?: number }> = ({ id, c, o = 0.35 }) => (
  <><defs><radialGradient id={`h4${id}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={540} cy={950} rx={560} ry={620} fill={`url(#h4${id})`} /></>
);
/** Nubes que cruzan despacio por la parte alta. */
const Nubes: React.FC<{ f: number; c: string; o?: number; n?: number }> = ({ f, c, o = 0.6, n = 5 }) => <>{N(n).map((i) => {
  const x = ((rnd(i + 40) * 1500 + f * (0.3 + rnd(i + 41) * 0.3)) % 1600) - 300, y = 90 + rnd(i + 42) * 200;
  return <g key={i} opacity={o} fill={c}><ellipse cx={x} cy={y} rx={110} ry={34} /><ellipse cx={x + 60} cy={y - 22} rx={70} ry={34} /><ellipse cx={x - 50} cy={y - 10} rx={50} ry={26} /></g>;
})}</>;
/** Ventanas encendidas que parpadean en un edificio. */
const Ventanas: React.FC<{ x: number; y: number; w: number; h: number; f: number; s?: number; c?: string; semilla?: number }> = ({ x, y, w, h, f, s = 22, c = '#FFE7A0', semilla = 0 }) => {
  const cols = Math.floor(w / s), filas = Math.floor(h / s);
  return <>{N(cols * filas).map((k) => { const i = k % cols, j = Math.floor(k / cols), r = rnd(k + semilla); const on = r > 0.55 || (r > 0.45 && Math.sin(f / 40 + k) > 0); return on ? <rect key={k} x={x + i * s + 4} y={y + j * s + 4} width={s - 9} height={s - 9} fill={c} opacity={0.75} /> : null; })}</>;
};

export const FONDOS_CUARTA: Record<string, F> = {
  // ── Sitios reales (siluetas simplificadas, recreación ilustrada) ──────────────────────────────────────────
  MADRID_SKYLINE: {
    nombre: 'Madrid al atardecer: torres KIO y Cuatro Torres', claves: ['madrid', 'españa', 'capital', 'gobierno', 'ciudad', 'economía', 'vivienda'],
    emocion: 'actualidad española', funcion: 'Noticias de España y de Madrid. Contrasta con: marino, blanco, amarillo.', registro: 'marino', anim: 'Las ventanas se encienden y las nubes cruzan.', oscuro: true, contrasta: 'marino, blanco, amarillo',
    pinta: (f) => <g>
      <Lin id="ms1" c={['#F2A65A', '#E0795A', '#7A3E6A', '#2A2350']} />
      <circle cx={540} cy={1380} r={170} fill="#FFD27A" opacity={0.55} />
      <Nubes f={f} c="#FFFFFF" o={0.25} />
      <g fill="#1E1A3A">
        {/* Cuatro Torres */}
        <rect x={60} y={1180} width={70} height={740} /><path d="M150 1150 h80 v770 h-80 Z M162 1150 v-40 h56 v40" /><rect x={250} y={1210} width={66} height={710} />
        <path d="M335 1170 h74 v750 h-74 Z" /><rect x={348} y={1140} width={48} height={30} fill="none" stroke="#1E1A3A" strokeWidth={10} />
        {/* Puerta de Europa (KIO): dos torres que se inclinan la una hacia la otra */}
        <path d="M640 1920 L740 1920 L830 1240 L730 1240 Z" /><path d="M920 1920 L1020 1920 L950 1240 L850 1240 Z" />
        <path d="M730 1240 L830 1240 L826 1222 L734 1222 Z M850 1240 L950 1240 L946 1222 L854 1222 Z" fill="#2B2550" />
        <rect x={0} y={1700} width={W} height={220} />
      </g>
      <Ventanas x={160} y={1200} w={60} h={600} f={f} s={20} semilla={3} />
      <Ventanas x={60} y={1230} w={70} h={560} f={f} s={20} semilla={9} />
      <Ventanas x={340} y={1220} w={66} h={560} f={f} s={20} semilla={17} />
      <Ventanas x={0} y={1720} w={W} h={160} f={f} s={26} semilla={29} />
      {N(18).map((k) => <g key={`kio${k}`}><rect x={700 + k * 5 + 22} y={1280 + k * 34} width={36} height={6} fill="#FFE7A0" opacity={0.35} /><rect x={950 - k * 4 - 70} y={1280 + k * 34} width={36} height={6} fill="#FFE7A0" opacity={0.35} /></g>)}
    </g>,
  },
  CONGRESO_LEONES: {
    nombre: 'Fachada del Congreso con sus leones', claves: ['congreso', 'diputados', 'carrera de san jerónimo', 'leones', 'pleno', 'ley', 'política española'],
    emocion: 'institución, solemnidad', funcion: 'Leyes y votaciones del Congreso. Contrasta con: marino, rojo, amarillo.', registro: 'gris', anim: 'La bandera ondea y la luz de la tarde se mueve.', oscuro: false, contrasta: 'marino, rojo, amarillo',
    pinta: (f) => <g>
      <Lin id="cl1" c={['#CFE0F0', '#EDE6D6']} />
      <path d={`M540 40 v170`} stroke="#6A6A6A" strokeWidth={6} />
      <path d={`M543 50 q40 ${Math.sin(f / 10) * 10} 80 0 t80 0 v70 q-40 ${Math.sin(f / 10 + 1) * 10} -80 0 t-80 0 Z`} fill="#C60B1E" /><path d={`M543 73 q40 ${Math.sin(f / 10) * 10} 80 0 t80 0 v24 q-40 ${Math.sin(f / 10 + 1) * 10} -80 0 t-80 0 Z`} fill="#FFC400" />
      {/* frontón y columnas en los bordes */}
      <path d="M-40 260 L540 160 L1120 260 Z" fill="#E4D6BC" stroke="#BFA984" strokeWidth={6} />
      <rect x={-40} y={260} width={1160} height={40} fill="#D6C5A5" />
      {[-10, 110, 970, 1090].map((x) => <g key={x}><rect x={x - 34} y={300} width={68} height={1260} fill="#E9DDC6" /><rect x={x - 34} y={300} width={68} height={1260} fill="url(#clc)" />{N(5).map((k) => <rect key={k} x={x - 28 + k * 13} y={300} width={4} height={1260} fill="#BFA984" opacity={0.4} />)}</g>)}
      <defs><linearGradient id="clc" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity={0.12} /><stop offset="0.5" stopColor="#fff" stopOpacity={0.15} /><stop offset="1" stopColor="#000" stopOpacity={0.15} /></linearGradient></defs>
      <rect x={0} y={1560} width={W} height={360} fill="#CDBB98" />{N(6).map((k) => <rect key={k} x={0} y={1560 + k * 26} width={W} height={4} fill="#A8946E" opacity={0.6} />)}
      {/* leones */}
      {[150, 930].map((cx, i) => <g key={cx} transform={`translate(${cx} 1640) scale(${i ? -1 : 1} 1)`} fill="#7E6A4A">
        <rect x={-120} y={70} width={240} height={110} fill="#B8A27A" />
        <path d="M-100 70 q0 -60 40 -70 h80 q30 -50 70 -30 q30 20 10 70 l0 30 Z" /><circle cx={70} cy={-20} r={42} /><circle cx={70} cy={-20} r={56} fill="none" stroke="#7E6A4A" strokeWidth={14} />
        <circle cx={78} cy={-62 + Math.sin(f / 20) * 2} r={10} fill="#3D2F1C" opacity={0} />
      </g>)}
      <rect x={-200 + ((f * 3) % 1500)} y={300} width={220} height={1260} fill="#fff" opacity={0.08} transform="skewX(-12)" />
    </g>,
  },
  MONCLOA_JARDIN: {
    nombre: 'Palacio de la Moncloa desde el jardín', claves: ['moncloa', 'gobierno', 'presidente', 'consejo de ministros', 'ejecutivo'],
    emocion: 'poder ejecutivo', funcion: 'Decisiones del Gobierno. Contrasta con: marino, rojo, blanco.', registro: 'gris', anim: 'Los árboles se mecen y las banderas ondean.', oscuro: false, contrasta: 'marino, rojo, blanco',
    pinta: (f) => <g>
      <Lin id="mj1" c={['#BFD9F2', '#E6F0F8']} />
      <Nubes f={f} c="#FFFFFF" o={0.85} />
      <rect x={0} y={1380} width={W} height={200} fill="#EFE7D6" />
      <rect x={0} y={1380} width={W} height={30} fill="#9A4A3A" />
      {N(14).map((i) => <rect key={i} x={20 + i * 76} y={1430} width={40} height={90} fill="#5A6A7A" opacity={0.7} />)}
      <rect x={0} y={1580} width={W} height={340} fill="#6FAE5A" />
      <path d="M380 1920 L470 1580 L610 1580 L700 1920 Z" fill="#E8DCC3" />
      {[300, 780].map((x, i) => <g key={x}><rect x={x} y={1180} width={6} height={260} fill="#666" /><path d={`M${x + 6} 1190 q30 ${Math.sin(f / 9 + i) * 8} 60 0 t60 0 v60 q-30 ${Math.sin(f / 9 + i + 1) * 8} -60 0 t-60 0 Z`} fill={i ? '#1F45B8' : '#C60B1E'} />{!i && <path d={`M${x + 6} 1210 q30 ${Math.sin(f / 9) * 8} 60 0 t60 0 v20 q-30 ${Math.sin(f / 9 + 1) * 8} -60 0 t-60 0 Z`} fill="#FFC400" />}{i && N(8).map((k) => <circle key={k} cx={x + 66 + Math.cos(k * 0.785) * 18} cy={1220 + Math.sin(k * 0.785) * 18} r={3} fill="#FFC400" />)}</g>)}
      {[60, 200, 880, 1020].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f / 30 + i) * 1.5} ${x} 1700)`}><rect x={x - 10} y={1560} width={20} height={140} fill="#6A4A2A" /><ellipse cx={x} cy={1500} rx={90} ry={120} fill={i % 2 ? '#2F6B3A' : '#3A7D45'} /></g>)}
      {N(12).map((i) => <ellipse key={`s${i}`} cx={i * 100} cy={1600} rx={60} ry={26} fill="#2E6A36" />)}
    </g>,
  },
  BRUSELAS_ATOMIUM: {
    nombre: 'Bruselas: Atomium y Berlaymont', claves: ['bruselas', 'comisión europea', 'unión europea', 'berlaymont', 'atomium', 'ue'],
    emocion: 'Europa decide', funcion: 'Decisiones de la Comisión y de la UE. Contrasta con: amarillo, blanco, rojo.', registro: 'marino', anim: 'Las esferas brillan por turnos.', oscuro: true, contrasta: 'amarillo, blanco, rojo',
    pinta: (f) => <g>
      <Lin id="ba1" c={['#0C1A4A', '#1C3488', '#3B63D6']} />
      {N(12).map((i) => { const a = (i / 12) * Math.PI * 2 + f / 300; return <path key={i} d="M0 -9 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" fill={P.amarillo} opacity={0.5} transform={`translate(${540 + Math.cos(a) * 470} ${260 + Math.sin(a) * 120})`} />; })}
      {/* Atomium a la izquierda */}
      <g transform="translate(170 1420)" stroke="#AFC0DA" strokeWidth={10}>
        {[[0, -260], [-90, -170], [90, -170], [0, -80], [-90, 10], [90, 10], [0, 100], [-60, -60], [60, -60]].map(([x, y], i, arr) => <line key={`l${i}`} x1={0} y1={-80} x2={x} y2={y} />)}
        <line x1={0} y1={100} x2={0} y2={500} strokeWidth={18} />
        {[[0, -260], [-90, -170], [90, -170], [0, -80], [-90, 10], [90, 10], [0, 100], [-60, -60], [60, -60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={34} fill="#D8E2F0" stroke="none" opacity={0.75 + 0.25 * Math.sin(f / 15 + i)} />)}
      </g>
      {/* Berlaymont a la derecha: fachada ancha y cóncava de lamas de cristal, sobre pilares */}
      <g transform="translate(560 1250)">
        <path d="M0 40 Q260 110 520 40 L520 560 Q260 600 0 560 Z" fill="#2F4374" />
        <path d="M150 74 Q260 96 370 74 L370 590 Q260 600 150 590 Z" fill="#3A5290" />
        {N(19).map((k) => <path key={k} d={`M0 ${70 + k * 26} Q260 ${140 + k * 26 - k * 1.5} 520 ${70 + k * 26}`} stroke="#9FB3E0" strokeOpacity={0.45 + 0.2 * Math.sin(f / 25 + k)} strokeWidth={6} fill="none" />)}
        <path d="M0 40 Q260 110 520 40 L520 20 Q260 90 0 20 Z" fill="#1A2550" />
        {N(6).map((k) => <rect key={`p${k}`} x={20 + k * 96} y={560} width={14} height={60} fill="#1A2550" />)}
      </g>
      <rect x={0} y={1820} width={W} height={100} fill="#0A1438" />
    </g>,
  },
  ESTRASBURGO_CANAL: {
    nombre: 'Estrasburgo: Parlamento Europeo junto al río', claves: ['estrasburgo', 'parlamento europeo', 'eurodiputados', 'pleno europeo', 'votación'],
    emocion: 'debate europeo', funcion: 'Votaciones del Parlamento Europeo. Contrasta con: amarillo, marino, rojo.', registro: 'gris', anim: 'El agua refleja y ondula.', oscuro: false, contrasta: 'marino, amarillo, rojo',
    pinta: (f) => <g>
      <Lin id="ec1" c={['#DCE8F5', '#F2F5F9']} />
      <Nubes f={f} c="#FFFFFF" o={0.9} />
      {/* torre Louise Weiss, redonda e inacabada */}
      <g transform="translate(820 1060)">
        <rect x={-150} y={0} width={300} height={500} fill="#9FB4CC" />
        <path d="M-150 0 L-150 -30 L-60 -60 L60 -50 L150 -10 L150 0 Z" fill="#B9C9DC" />
        {N(18).map((k) => <rect key={k} x={-150} y={10 + k * 27} width={300} height={8} fill="#E6EEF7" opacity={0.6} />)}
        {N(7).map((k) => <rect key={`v${k}`} x={-150 + k * 50} y={0} width={4} height={500} fill="#7F95B2" opacity={0.6} />)}
      </g>
      <path d="M-20 1560 L-20 1300 Q200 1240 420 1300 L420 1560 Z" fill="#B3C4D8" />{N(6).map((k) => <rect key={k} x={0} y={1320 + k * 38} width={400} height={6} fill="#E6EEF7" opacity={0.7} />)}
      <rect x={0} y={1560} width={W} height={360} fill="#5F86A8" />
      {N(16).map((i) => <rect key={i} x={((rnd(i) * W + f * 1.2) % (W + 200)) - 100} y={1590 + i * 20} width={80 + rnd(i + 1) * 120} height={5} rx={2} fill="#DCE8F5" opacity={0.5} />)}
      <rect x={0} y={1550} width={W} height={14} fill="#8A97A8" />
    </g>,
  },
  LUXEMBURGO_KIRCHBERG: {
    nombre: 'Luxemburgo: torres doradas del Tribunal de Justicia', claves: ['luxemburgo', 'tribunal de justicia', 'tjue', 'sentencia', 'kirchberg', 'justicia europea'],
    emocion: 'justicia europea', funcion: 'Sentencias del TJUE. Contrasta con: marino, blanco, rojo.', registro: 'marino', anim: 'El brillo dorado recorre las torres.', oscuro: true, contrasta: 'blanco, marino, rojo',
    pinta: (f) => <g>
      <Lin id="lk1" c={['#13286B', '#2A3F7A', '#556B9A']} />
      {N(40).map((i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 1) * 420} r={1.5 + rnd(i + 2) * 2} fill="#fff" opacity={0.3 + 0.3 * Math.sin(f / 20 + i)} />)}
      {[[40, 1080, 130, 840], [200, 1140, 120, 780], [820, 1100, 130, 820], [960, 1160, 120, 760]].map(([x, y, w, h], i) => <g key={i}>
        <rect x={x} y={y} width={w} height={h} fill="#B8913E" />
        {N(Math.floor(h / 24)).map((k) => <rect key={k} x={x} y={y + k * 24} width={w} height={4} fill="#7E6024" opacity={0.6} />)}
        <rect x={x + ((f * 2 + i * 40) % (w + 80)) - 40} y={y} width={30} height={h} fill="#FFE9A8" opacity={0.35} />
      </g>)}
      {/* puente rojo */}
      <path d="M0 1760 L1080 1760 L1080 1790 L0 1790 Z" fill="#C0392B" />
      {N(10).map((i) => <path key={i} d={`M${i * 120} 1790 L${i * 120 + 60} 1920 L${i * 120 + 120} 1790`} stroke="#C0392B" strokeWidth={14} fill="none" />)}
    </g>,
  },
  ONU_NUEVA_YORK: {
    nombre: 'Nueva York: sede de la ONU junto al río', claves: ['onu', 'naciones unidas', 'nueva york', 'consejo de seguridad', 'asamblea general', 'derecho internacional'],
    emocion: 'diplomacia mundial', funcion: 'Resoluciones de la ONU y del Consejo de Seguridad. Contrasta con: amarillo, blanco, rojo.', registro: 'marino', anim: 'Las ventanas cambian y el río fluye.', oscuro: true, contrasta: 'amarillo, blanco, rojo',
    pinta: (f) => <g>
      <Lin id="on1" c={['#0E1E46', '#22427A', '#4B92DB']} />
      <g fill="#14254F">{N(12).map((i) => <rect key={i} x={i * 95 - 20} y={1300 - rnd(i + 5) * 300} width={80} height={700} />)}</g>
      <g transform="translate(700 1000)"><rect width={180} height={620} fill="#3D6A8E" />{N(24).map((k) => <rect key={k} x={0} y={k * 26} width={180} height={12} fill="#8FC1E6" opacity={0.4 + 0.3 * Math.sin(f / 25 + k)} />)}<rect x={-10} y={-14} width={200} height={16} fill="#2C4E6E" /></g>
      <path d="M160 1620 Q300 1540 440 1620 Z" fill="#2C4E6E" />
      <rect x={0} y={1620} width={W} height={300} fill="#1B3A66" />
      {N(16).map((i) => <rect key={i} x={((rnd(i) * W - f * 1.4) % (W + 200) + W + 200) % (W + 200) - 100} y={1650 + i * 16} width={60 + rnd(i + 2) * 100} height={4} fill="#8FC1E6" opacity={0.4} />)}
      {N(6).map((i) => <g key={`b${i}`}><rect x={130 + i * 30} y={1440} width={3} height={180} fill="#9AA8BE" /><rect x={133 + i * 30} y={1444} width={22} height={14} fill={['#4B92DB', '#C60B1E', '#1E8E3E', '#F5E84B', '#FFFFFF', '#13286B'][i]} /></g>)}
    </g>,
  },
  BCE_FRANKFURT: {
    nombre: 'Frankfurt: torre del Banco Central Europeo', claves: ['bce', 'banco central europeo', 'frankfurt', 'tipos de interés', 'euro', 'inflación', 'hipoteca'],
    emocion: 'dinero, decisión técnica', funcion: 'Tipos de interés, inflación y euro. Contrasta con: amarillo, blanco, verde.', registro: 'marino', anim: 'Los reflejos suben por el cristal.', oscuro: true, contrasta: 'amarillo, blanco, verde',
    pinta: (f) => <g>
      <Rad id="bf1" c={['#2A4A7A', '#16305A', '#0A1A38']} />
      {/* torre doble con quiebro, a la derecha */}
      <g transform="translate(760 760)">
        <path d="M0 1160 L20 0 L150 40 L140 1160 Z" fill="#5B7FA8" /><path d="M150 1160 L160 60 L300 20 L300 1160 Z" fill="#3D6390" />
        {N(40).map((k) => <rect key={k} x={0} y={k * 29} width={300} height={3} fill="#A8C4E6" opacity={0.4} />)}
        <rect x={0} y={1000 - ((f * 4) % 1100)} width={300} height={60} fill="#fff" opacity={0.12} />
      </g>
      <path d="M0 1700 L720 1700 L720 1920 L0 1920 Z" fill="#0E2140" />
      {/* símbolo del euro gigante y sutil a la izquierda, sin letras */}
      <g transform="translate(150 1460)" fill="none" stroke={P.amarillo} strokeWidth={22} opacity={0.35}><path d="M110 -90 A120 120 0 1 0 110 90" /><path d="M-120 -24 h170 M-120 24 h170" /></g>
    </g>,
  },

  // ── Sitios del día a día ────────────────────────────────────────────────────────────────────────────────
  BAR_BARRA: {
    nombre: 'Barra de bar con azulejos', claves: ['bar', 'barra', 'cotidiano', 'conversación', 'opinión', 'gente', 'precios', 'café'],
    emocion: 'charla de barra, cercanía', funcion: 'Lo que se comenta en la calle; precios de la vida diaria. Contrasta con: marino, rojo, amarillo.', registro: 'mesa', anim: 'El vapor de la cafetera sube y el ventilador gira.', oscuro: false, contrasta: 'marino, rojo, amarillo',
    pinta: (f) => <g>
      <rect width={W} height={H} fill="#F3EEE2" />
      <defs><pattern id="bb1" width={80} height={80} patternUnits="userSpaceOnUse"><rect width={80} height={80} fill="#F7F3EA" stroke="#D9CFBB" strokeWidth={3} /><path d="M40 12 L68 40 L40 68 L12 40 Z" fill="#2F6B8F" opacity={0.25} /></pattern></defs>
      <rect width={W} height={1450} fill="url(#bb1)" />
      <Halo id="bb" c="#FFFFFF" o={0.7} />
      <g transform="translate(900 230)"><circle r={12} fill="#555" />{N(3).map((k) => <ellipse key={k} rx={110} ry={16} fill="#8A7A62" transform={`rotate(${f * 6 + k * 120})`} />)}</g>
      <rect x={0} y={1450} width={W} height={60} fill="#8B5A34" /><rect x={0} y={1510} width={W} height={410} fill="#6E4426" />
      {N(7).map((k) => <rect key={k} x={k * 160} y={1510} width={6} height={410} fill="#000" opacity={0.15} />)}
      {/* cafetera, servilletero y taza */}
      <g transform="translate(70 1240)"><rect width={260} height={210} rx={14} fill="#B8BEC6" /><rect x={20} y={20} width={220} height={60} rx={8} fill="#8A929C" /><rect x={60} y={120} width={20} height={50} fill="#333" /><rect x={180} y={120} width={20} height={50} fill="#333" />{N(3).map((k) => <path key={k} d={`M${70 + k * 50} ${110} q-14 ${-30 - ((f + k * 15) % 50)} 0 ${-60 - ((f + k * 15) % 50)}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} />)}</g>
      <g transform="translate(820 1340)"><rect width={130} height={110} fill="#C9CED6" /><path d="M10 0 L65 -60 L120 0 Z" fill="#fff" /></g>
      <g transform="translate(560 1400)"><ellipse rx={80} ry={16} fill="#fff" /><path d="M-40 -50 h80 l-8 50 h-64 Z" fill="#fff" stroke="#DDD" strokeWidth={3} /></g>
    </g>,
  },
  PORTAL_BUZONES: {
    nombre: 'Portal de vecinos con buzones', claves: ['portal', 'vecinos', 'vivienda', 'alquiler', 'comunidad', 'carta', 'notificación', 'hacienda'],
    emocion: 'lo que llega a casa', funcion: 'Vivienda, alquiler, cartas y notificaciones. Contrasta con: rojo, amarillo, marino.', registro: 'gris', anim: 'Un buzón se abre y la luz del portal parpadea.', oscuro: false, contrasta: 'rojo, amarillo, marino',
    pinta: (f) => <g>
      <Lin id="pb1" c={['#E9E4DA', '#D9D2C4']} />
      {[0, 1].map((lado) => <g key={lado} transform={`translate(${lado ? 840 : 20} 520)`}>{N(5).map((j) => N(2).map((i) => {
        const k = j * 2 + i, abre = k === 3 && lado === 1 ? Math.max(0, Math.sin(f / 30)) * 30 : 0;
        return <g key={`${j}${i}`} transform={`translate(${i * 110} ${j * 150})`}><rect width={100} height={140} rx={6} fill="#B89A64" stroke="#8A7148" strokeWidth={4} /><rect x={14} y={20} width={72} height={12} rx={4} fill="#3D2F1C" transform={`translate(0 ${-abre / 3})`} /><rect x={30} y={60} width={40} height={18} rx={3} fill="#EFE7D6" /><circle cx={80} cy={115} r={6} fill="#6A5432" /></g>;
      }))}</g>)}
      <Halo id="pb" c="#FFFFFF" o={0.6} />
      <rect x={0} y={1500} width={W} height={420} fill="#A88D6A" />{N(9).map((k) => <rect key={k} x={k * 120} y={1500} width={4} height={420} fill="#7E6748" opacity={0.6} />)}
      <circle cx={540} cy={150} r={60} fill="#FFF4C2" opacity={0.55 + 0.25 * (Math.sin(f / 4) > 0.95 ? 0 : 1)} /><rect x={530} y={40} width={20} height={60} fill="#777" />
    </g>,
  },
  SUPERMERCADO: {
    nombre: 'Pasillo de supermercado', claves: ['supermercado', 'compra', 'precios', 'inflación', 'iva', 'alimentos', 'consumo', 'cesta'],
    emocion: 'bolsillo, precios', funcion: 'Precios, IVA de los alimentos, inflación. Contrasta con: marino, rojo, verde.', registro: 'gris', anim: 'Los fluorescentes zumban y un carro cruza al fondo.', oscuro: false, contrasta: 'marino, rojo, verde',
    pinta: (f) => {
      const colores = ['#D6304A', '#F5C24B', '#1E8E3E', '#1F45B8', '#F28C38', '#8E44AD', '#FFFFFF'];
      const estante = (x: number, lado: number) => <g transform={`translate(${x} 460)`}>{N(6).map((j) => <g key={j} transform={`translate(0 ${j * 170})`}><rect width={230} height={14} y={140} fill="#9AA4B0" />{N(5).map((i) => <rect key={i} x={8 + i * 44} y={140 - 60 - rnd(i + j * 5 + lado * 50) * 50} width={36} height={60 + rnd(i + j * 5 + lado * 50) * 50} rx={5} fill={colores[Math.floor(rnd(i * 7 + j + lado * 31) * colores.length)]} />)}</g>)}</g>;
      return <g>
        <rect width={W} height={H} fill="#EEF1F4" />
        {N(4).map((i) => <rect key={i} x={140 + i * 220} y={60} width={160} height={24} rx={8} fill="#FFFFFF" opacity={0.85 + 0.15 * Math.sin(f / 3 + i)} stroke="#D0D6DE" />)}
        {estante(0, 0)}{estante(850, 1)}
        <Halo id="su" c="#FFFFFF" o={0.65} />
        <rect x={0} y={1500} width={W} height={420} fill="#D9DEE4" />{N(10).map((k) => <path key={k} d={`M${k * 120} 1500 L${540 + (k * 120 - 540) * 1.8} 1920`} stroke="#C3CAD3" strokeWidth={3} />)}
        <g transform={`translate(${((f * 5) % 1500) - 250} 1620)`}><rect width={200} height={110} fill="none" stroke="#7A8594" strokeWidth={8} /><path d="M0 0 l-40 -40" stroke="#7A8594" strokeWidth={8} />{[30, 170].map((x) => <circle key={x} cx={x} cy={140} r={20} fill="#444" />)}</g>
      </g>;
    },
  },
  SALA_ESPERA_TURNOS: {
    nombre: 'Sala de espera con pantalla de turnos', claves: ['oficina', 'paro', 'sepe', 'seguridad social', 'trámite', 'cola', 'espera', 'administración', 'turno'],
    emocion: 'espera, burocracia', funcion: 'Trámites con la Administración: paro, pensiones, ayudas. Contrasta con: rojo, marino, amarillo.', registro: 'gris', anim: 'La pantalla de turnos cambia y se oye el aviso.', oscuro: false, contrasta: 'rojo, marino, amarillo',
    pinta: (f) => <g>
      <Lin id="se1" c={['#E3E8EE', '#D2D9E1']} />
      <g transform="translate(300 90)"><rect width={480} height={200} rx={16} fill="#1B2330" />{N(3).map((j) => <g key={j}>{N(Math.floor(f / 45) % 2 === j % 2 ? 4 : 3).map((i) => <rect key={i} x={40 + i * 70} y={36 + j * 50} width={50} height={30} rx={5} fill={j === 0 ? '#F5C24B' : '#5CD18A'} opacity={j === 0 ? 0.6 + 0.4 * Math.abs(Math.sin(f / 10)) : 0.7} />)}<rect x={340} y={36 + j * 50} width={100} height={30} rx={5} fill="#3A4556" /></g>)}</g>
      <Halo id="se" c="#FFFFFF" o={0.6} />
      {/* fila de sillas */}
      {N(8).map((i) => <g key={i} transform={`translate(${30 + i * 132} 1500)`}><rect width={110} height={90} rx={12} fill={i % 3 === 1 ? '#D6304A' : '#3B63D6'} /><rect y={-110} width={110} height={110} rx={12} fill={i % 3 === 1 ? '#B5263D' : '#2F52B8'} /><rect x={20} y={90} width={8} height={70} fill="#555" /><rect x={82} y={90} width={8} height={70} fill="#555" /></g>)}
      <rect x={0} y={1660} width={W} height={260} fill="#B9C2D0" />
      <g transform="translate(940 640)"><rect width={110} height={180} rx={10} fill="#C9D0DA" /><rect x={20} y={30} width={70} height={60} rx={6} fill="#1B2330" /><rect x={30} y={120} width={50} height={8} fill="#7A8594" /><rect x={36 + Math.sin(f / 20) * 2} y={140} width={38} height={26} fill="#fff" /></g>
    </g>,
  },
  SALON_TELE: {
    nombre: 'Salón de casa con sofá y tele encendida', claves: ['casa', 'salón', 'familia', 'televisión', 'noticias', 'factura de la luz', 'hogar', 'debate'],
    emocion: 'en casa, viendo las noticias', funcion: 'Cómo llega una noticia a casa: facturas, debates en la tele. Contrasta con: marino, amarillo, rojo.', registro: 'mesa', anim: 'La luz de la tele parpadea sobre la pared.', oscuro: false, contrasta: 'marino, amarillo, rojo',
    pinta: (f) => <g>
      <Lin id="st1" c={['#E8DCCB', '#D9C8B0']} />
      <rect width={W} height={H} fill="#7FB0E0" opacity={0.08 + 0.06 * Math.abs(Math.sin(f / 6))} />
      <g transform="translate(60 520)"><rect width={190} height={250} fill="#F7F1E6" stroke="#8B6A44" strokeWidth={14} /><path d="M20 230 L80 120 L120 180 L150 140 L175 230 Z" fill="#6FAE5A" opacity={0.7} /><circle cx={140} cy={60} r={24} fill="#F5C24B" /></g>
      <g transform="translate(860 480)"><rect x={60} y={0} width={10} height={300} fill="#5A4A3A" /><path d="M0 0 L130 0 L100 -80 L30 -80 Z" fill="#F2E3C0" /><ellipse cx={65} cy={10} rx={80} ry={30} fill="#FFF3C4" opacity={0.4} /></g>
      <Halo id="st" c="#FFF8EC" o={0.6} />
      {/* sofá */}
      <g transform="translate(40 1440)"><rect y={60} width={1000} height={260} rx={40} fill="#3B63D6" /><rect x={-10} y={20} width={110} height={320} rx={40} fill="#2F52B8" /><rect x={900} y={20} width={110} height={320} rx={40} fill="#2F52B8" />{N(3).map((k) => <rect key={k} x={110 + k * 265} y={0} width={250} height={150} rx={30} fill="#4A72E0" />)}<rect x={300} y={60} width={120} height={90} rx={20} fill={P.amarillo} transform="rotate(-12 360 105)" /></g>
      <rect x={0} y={1780} width={W} height={140} fill="#A8865E" />
    </g>,
  },
  AULA_UNIVERSIDAD: {
    nombre: 'Aula de universidad con gradas', claves: ['universidad', 'educación', 'estudiantes', 'jóvenes', 'becas', 'clase', 'examen', 'oposiciones'],
    emocion: 'aprender, juventud', funcion: 'Educación, becas, jóvenes y oposiciones. Contrasta con: marino, rojo, amarillo.', registro: 'mesa', anim: 'La luz de las ventanas se desplaza.', oscuro: false, contrasta: 'marino, rojo, amarillo',
    pinta: (f) => <g>
      <Lin id="au1" c={['#F2ECE0', '#E2D6C0']} />
      {N(3).map((i) => <g key={i}><rect x={60 + i * 360} y={60} width={240} height={280} fill="#CFE3F2" stroke="#9A8A6E" strokeWidth={10} /><rect x={176 + i * 360} y={60} width={8} height={280} fill="#9A8A6E" /><path d={`M${60 + i * 360} ${340} L${30 + i * 360 + ((f * 0.8) % 60)} 1500 L${330 + i * 360 + ((f * 0.8) % 60)} 1500 L${300 + i * 360} 340 Z`} fill="#FFF6D8" opacity={0.18} /></g>)}
      <Halo id="au" c="#FFFFFF" o={0.5} />
      {N(4).map((j) => <g key={j}><rect x={0} y={1440 + j * 120} width={W} height={50} fill={j % 2 ? '#B48A5A' : '#C49A68'} /><rect x={0} y={1490 + j * 120} width={W} height={70} fill="#8B6A44" />{N(7).map((i) => <circle key={i} cx={80 + i * 155 + (j % 2) * 70} cy={1420 + j * 120} r={34} fill="#3A2C20" opacity={0.85} />)}</g>)}
    </g>,
  },
  HOSPITAL_PASILLO: {
    nombre: 'Pasillo de hospital', claves: ['sanidad', 'hospital', 'salud', 'listas de espera', 'médicos', 'pandemia', 'urgencias'],
    emocion: 'salud, preocupación', funcion: 'Sanidad, listas de espera, salud pública. Contrasta con: rojo, marino, amarillo.', registro: 'gris', anim: 'Las luces del techo pasan como si avanzáramos.', oscuro: false, contrasta: 'rojo, marino, amarillo',
    pinta: (f) => <g>
      <rect width={W} height={H} fill="#EAF3F1" />
      <path d="M0 0 L380 700 L700 700 L1080 0 Z" fill="#F7FBFA" />
      <path d="M0 1920 L380 1220 L700 1220 L1080 1920 Z" fill="#CFE2DE" />
      <path d="M0 0 L380 700 L380 1220 L0 1920 Z" fill="#DDEBE8" /><path d="M1080 0 L700 700 L700 1220 L1080 1920 Z" fill="#DDEBE8" />
      <path d="M0 1080 L380 920 L380 960 L0 1160 Z" fill="#4BA88E" opacity={0.7} /><path d="M1080 1080 L700 920 L700 960 L1080 1160 Z" fill="#4BA88E" opacity={0.7} />
      {N(6).map((i) => { const t = ((i / 6 + f / 240) % 1); const k = Math.pow(t, 2); const y = 700 - k * 700, w = 80 + k * 400; return <rect key={i} x={540 - w / 2} y={y - 10 - k * 20} width={w} height={14 + k * 30} rx={6} fill="#FFFFFF" opacity={0.3 + k * 0.6} />; })}
      <rect x={380} y={700} width={320} height={520} fill="#F2F8F7" />
      <g transform="translate(120 600)" opacity={0.8}><rect x={-30} y={-90} width={60} height={180} fill={P.rojo} /><rect x={-90} y={-30} width={180} height={60} fill={P.rojo} /></g>
    </g>,
  },
  CALLE_TERRAZA: {
    nombre: 'Calle con terrazas y toldos', claves: ['calle', 'ciudad', 'terraza', 'verano', 'turismo', 'hostelería', 'barrio', 'gente'],
    emocion: 'vida de barrio', funcion: 'Turismo, hostelería, vida en la calle. Contrasta con: marino, blanco, amarillo.', registro: 'gris', anim: 'Los toldos se mueven con el aire.', oscuro: false, contrasta: 'marino, blanco, amarillo',
    pinta: (f) => <g>
      <Lin id="ct4" c={['#9CCAF0', '#DDEFFB']} />
      {[[-20, 380, '#E9B48A'], [760, 360, '#F2D49B']].map(([x, w, c], i) => <g key={i}>
        <rect x={Number(x)} y={200} width={Number(w) - 40} height={1300} fill={String(c)} />
        {N(5).map((j) => N(2).map((k) => <g key={`${j}${k}`}><rect x={Number(x) + 50 + k * 150} y={260 + j * 200} width={90} height={130} fill="#5A7A9A" /><rect x={Number(x) + 40 + k * 150} y={390 + j * 200} width={110} height={14} fill="#7A5A3A" /></g>))}
        <path d={`M${Number(x)} 1230 L${Number(x) + Number(w) - 40} 1230 L${Number(x) + Number(w) - 10} ${1320 + Math.sin(f / 12 + i) * 6} L${Number(x) - 30} ${1320 + Math.sin(f / 12 + i) * 6} Z`} fill={i ? P.verde : P.rojo} />
        {N(6).map((k) => <rect key={k} x={Number(x) - 30 + k * 60} y={1230} width={30} height={90 + Math.sin(f / 12 + i) * 6} fill="#fff" opacity={0.85} />)}
      </g>)}
      <Halo id="ct" c="#FFFFFF" o={0.5} />
      <rect x={0} y={1500} width={W} height={420} fill="#D8CDB8" />{N(14).map((k) => <rect key={k} x={(k % 7) * 160 + (Math.floor(k / 7) % 2) * 80} y={1520 + Math.floor(k / 7) * 160} width={150} height={150} fill="#CBBFA6" />)}
      {[120, 950].map((x) => <g key={x}><ellipse cx={x} cy={1620} rx={90} ry={22} fill="#fff" stroke="#AAA" strokeWidth={4} /><rect x={x - 4} y={1620} width={8} height={120} fill="#777" />{[-1, 1].map((s) => <rect key={s} x={x + s * 120 - 25} y={1590} width={50} height={130} rx={8} fill="#5A6A7A" />)}</g>)}
    </g>,
  },

  // ── Neutros con patrones nuevos (para elegir por color) ────────────────────────────────────────────────
  NEUTRO_SEMITONO_TEJA: {
    nombre: 'Teja con semitono de cómic', claves: ['neutro', 'semitono', 'cómic', 'teja', 'naranja'], emocion: 'energía, polémica', funcion: 'Neutro cálido y llamativo para el gancho. Contrasta con: marino, blanco, amarillo.', registro: 'marino', anim: 'Los puntos crecen y menguan.', oscuro: true, contrasta: 'marino, blanco, amarillo',
    pinta: (f) => <g><Rad id="nst" c={['#D9673F', '#B5553A', '#7A2E1C']} />{N(22).map((j) => N(13).map((i) => { const d = Math.hypot(i * 90 - 540, j * 90 - 950) / 900; const r = Math.max(0, (d - 0.25) * 30 + Math.sin(f / 20 + i + j) * 2); return <circle key={`${i}-${j}`} cx={i * 90 + (j % 2) * 45} cy={j * 90} r={r} fill="#000" opacity={0.14} />; }))}</g>,
  },
  NEUTRO_TOPOGRAFICO: {
    nombre: 'Medianoche con curvas de nivel', claves: ['neutro', 'topográfico', 'mapa', 'terreno', 'medianoche'], emocion: 'territorio, estrategia', funcion: 'Neutro para temas de territorio, fronteras y geopolítica. Contrasta con: amarillo, blanco, rojo.', registro: 'marino', anim: 'Las curvas se desplazan despacio.', oscuro: true, contrasta: 'amarillo, blanco, rojo',
    pinta: (f) => <g><Rad id="nto" c={['#1A2A52', '#111D3C', '#080F22']} />{[[150, 300], [960, 1650], [900, 250], [120, 1700]].map(([cx, cy], g) => N(9).map((k) => <ellipse key={`${g}-${k}`} cx={cx + Math.sin(f / 80 + g) * 10} cy={cy} rx={60 + k * 55} ry={40 + k * 38} transform={`rotate(${g * 37} ${cx} ${cy})`} fill="none" stroke="#7FA0E0" strokeOpacity={0.16} strokeWidth={3} />))}</g>,
  },
  NEUTRO_CONFETI: {
    nombre: 'Gris perla con confeti de formas', claves: ['neutro', 'confeti', 'formas', 'gris', 'celebración', 'resultado'], emocion: 'ligereza, resultado', funcion: 'Neutro claro y alegre para resultados y remates. Contrasta con: marino, rojo, verde.', registro: 'gris', anim: 'El confeti cae poco a poco.', oscuro: false, contrasta: 'marino, rojo, verde',
    pinta: (f) => <g><Rad id="ncf" c={['#FAFBFC', '#EEF1F5', '#DCE2EA']} />{N(46).map((i) => { const x = rnd(i) * W, y = (rnd(i + 3) * H + f * (0.6 + rnd(i + 4))) % H; if (y > 470 && y < 1430 && x > 160 && x < 920) return null; const c = [P.navy, P.rojo, P.amarillo, P.verde, P.azulClaro][i % 5]; const t = i % 3; return <g key={i} transform={`translate(${x} ${y}) rotate(${f * 2 + i * 40})`} opacity={0.55}>{t === 0 ? <rect x={-10} y={-5} width={20} height={10} fill={c} /> : t === 1 ? <circle r={7} fill={c} /> : <path d="M0 -9 L8 6 L-8 6 Z" fill={c} />}</g>; })}</g>,
  },
  NEUTRO_BLOQUES_MOSTAZA: {
    nombre: 'Mostaza con bloques geométricos', claves: ['neutro', 'geométrico', 'bloques', 'mostaza', 'amarillo oscuro'], emocion: 'dinamismo', funcion: 'Neutro cálido para economía y empresa. Contrasta con: marino, blanco, negro.', registro: 'gris', anim: 'Los bloques se deslizan.', oscuro: false, contrasta: 'marino, blanco, negro',
    pinta: (f) => <g><Rad id="nbm" c={['#F0C75A', '#D9A441', '#B8832A']} />{[[-120, 80, 420, 30], [760, 40, 460, -20], [-160, 1540, 520, -25], [780, 1500, 480, 18]].map(([x, y, s, r], i) => <rect key={i} x={x + Math.sin(f / 50 + i) * 12} y={y} width={s} height={s * 0.7} rx={30} fill={i % 2 ? '#FFFFFF' : '#13286B'} opacity={0.12} transform={`rotate(${r} ${x + s / 2} ${y + s / 3})`} />)}</g>,
  },

  // ── Mesas con otras texturas ───────────────────────────────────────────────────────────────────────────
  MESA_CUERO_DESPACHO: {
    nombre: 'Escritorio de cuero verde con filete dorado', claves: ['mesa', 'despacho', 'ministro', 'firma', 'cuero', 'poder', 'decreto'], emocion: 'poder, firma oficial', funcion: 'Firmas de decretos, despachos de ministros. Contrasta con: blanco, rojo, dorado.', registro: 'mesa', anim: 'La pluma oscila en su soporte.', oscuro: true, contrasta: 'blanco, rojo, dorado',
    pinta: (f) => <g><rect width={W} height={H} fill="#5A3A22" /><rect x={60} y={60} width={960} height={1800} rx={20} fill="#1F4A36" /><rect x={90} y={90} width={900} height={1740} rx={12} fill="none" stroke={P.dorado} strokeWidth={6} /><rect x={110} y={110} width={860} height={1700} rx={10} fill="none" stroke={P.dorado} strokeWidth={2} opacity={0.6} />
      {N(80).map((i) => <circle key={i} cx={100 + rnd(i) * 880} cy={100 + rnd(i + 1) * 1720} r={20 + rnd(i + 2) * 40} fill="#000" opacity={0.03} />)}
      <g transform="translate(860 1650)"><ellipse rx={70} ry={30} fill="#2A2A2A" /><path d={`M0 0 L${40 + Math.sin(f / 20) * 6} -150`} stroke="#111" strokeWidth={10} strokeLinecap="round" /><circle cx={40 + Math.sin(f / 20) * 6} cy={-150} r={6} fill={P.dorado} /></g>
      <g transform="translate(190 220) rotate(-6)"><rect width={180} height={240} fill="#F7F0DE" />{N(7).map((k) => <rect key={k} x={20} y={30 + k * 28} width={140 - (k % 2) * 40} height={8} fill="#B8A684" />)}</g></g>,
  },
  MESA_CRISTAL_REUNION: {
    nombre: 'Mesa de reuniones de cristal azulado', claves: ['mesa', 'reunión', 'negociación', 'empresa', 'cumbre', 'cristal', 'acuerdo'], emocion: 'negociación moderna', funcion: 'Negociaciones, acuerdos, consejos de administración. Contrasta con: blanco, amarillo, rojo.', registro: 'mesa', anim: 'Los reflejos se deslizan por el cristal.', oscuro: true, contrasta: 'blanco, amarillo, rojo',
    pinta: (f) => <g><Rad id="mcr" c={['#2E4A6E', '#1E3352', '#0E1A2E']} /><rect x={-200 + ((f * 3) % 1600)} y={0} width={140} height={H} fill="#fff" opacity={0.06} transform="skewX(-20)" /><rect x={-500 + ((f * 3) % 1600)} y={0} width={50} height={H} fill="#fff" opacity={0.05} transform="skewX(-20)" />
      {[[100, 180], [980, 180], [100, 1740], [980, 1740]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={56} fill="#fff" opacity={0.08} /><circle cx={x} cy={y} r={40} fill="none" stroke="#9FC3E8" strokeOpacity={0.4} strokeWidth={4} /></g>)}
      {[[300, 1700], [780, 1700]].map(([x, y], i) => <g key={`m${i}`}><rect x={x - 60} y={y - 8} width={120} height={16} rx={8} fill="#111" /><rect x={x - 4} y={y - 70} width={8} height={62} fill="#111" /><ellipse cx={x} cy={y - 74} rx={14} ry={18} fill="#222" /></g>)}</g>,
  },
  MESA_PUPITRE: {
    nombre: 'Pupitre de madera clara con lápices', claves: ['mesa', 'pupitre', 'escuela', 'educación', 'estudiar', 'niños', 'examen'], emocion: 'aprendizaje', funcion: 'Educación y explicaciones sencillas. Contrasta con: marino, rojo, verde.', registro: 'mesa', anim: 'Un lápiz rueda despacio.', oscuro: false, contrasta: 'marino, rojo, verde',
    pinta: (f) => <g><rect width={W} height={H} fill="#E7CFA2" /><defs><pattern id="mpp" width={W} height={60} patternUnits="userSpaceOnUse"><path d="M0 30 Q270 10 540 34 T1080 28" stroke="#C9A46E" strokeWidth={3} fill="none" opacity={0.6} /></pattern></defs><rect width={W} height={H} fill="url(#mpp)" />
      <path d="M120 1600 l30 -20 M140 1640 l40 -10" stroke="#A88452" strokeWidth={3} opacity={0.6} />
      {[0, 1, 2].map((i) => { const x = 680 + i * 70 + (i === 2 ? (f % 300) * 0.4 : 0); return <g key={i} transform={`translate(${x} ${1620 + i * 40}) rotate(${70 + (i === 2 ? f * 1.5 : i * 5)})`}><rect x={-12} y={-130} width={24} height={240} fill={[P.amarillo, P.rojo, P.verde][i]} /><path d="M-12 110 L0 140 L12 110 Z" fill="#E8C9A0" /><rect x={-12} y={-150} width={24} height={20} fill="#E8A0B0" /></g>; })}
      <g transform="translate(120 200) rotate(-5)"><rect width={260} height={180} fill="#FBFAF6" />{N(6).map((k) => <rect key={k} x={0} y={30 + k * 26} width={260} height={2} fill="#9CC0E6" />)}<rect x={36} y={0} width={2} height={180} fill="#E28A8A" /></g></g>,
  },
  MESA_TERRAZA_METAL: {
    nombre: 'Mesa de terraza metálica con café', claves: ['mesa', 'terraza', 'café', 'calle', 'verano', 'charla', 'cotidiano'], emocion: 'charla tranquila', funcion: 'Explicar con calma, de tú a tú. Contrasta con: marino, rojo, verde.', registro: 'mesa', anim: 'Una sombra de hojas se mueve encima.', oscuro: false, contrasta: 'marino, rojo, verde',
    pinta: (f) => <g><rect width={W} height={H} fill="#C9CED4" /><defs><pattern id="mtm" width={40} height={40} patternUnits="userSpaceOnUse"><circle cx={20} cy={20} r={9} fill="#AEB5BD" /></pattern></defs><rect width={W} height={H} fill="url(#mtm)" />
      <Halo id="mtm" c="#FFFFFF" o={0.5} />
      {N(10).map((i) => <ellipse key={i} cx={rnd(i) * W + Math.sin(f / 30 + i) * 20} cy={rnd(i + 1) < 0.5 ? rnd(i + 2) * 400 : 1500 + rnd(i + 2) * 400} rx={80} ry={40} fill="#2E3A2A" opacity={0.12} transform={`rotate(${rnd(i + 3) * 180} ${rnd(i) * W} 800)`} />)}
      <g transform="translate(860 1640)"><ellipse rx={110} ry={110} fill="#fff" /><circle r={70} fill="#fff" stroke="#DDD" strokeWidth={6} /><circle r={52} fill="#6B3E22" /><rect x={70} y={-10} width={60} height={20} rx={10} fill="#fff" stroke="#DDD" strokeWidth={4} /></g>
      <g transform="translate(150 1700) rotate(-12)"><rect width={150} height={90} rx={6} fill="#fff" /><rect x={20} y={20} width={110} height={10} fill="#C9CED4" /><rect x={20} y={44} width={70} height={10} fill="#C9CED4" /></g></g>,
  },
};
