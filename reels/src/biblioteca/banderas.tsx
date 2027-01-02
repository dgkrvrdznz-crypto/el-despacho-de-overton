// Banderas nacionales y de organizaciones, dibujadas en 300x200 (3:2) y simplificadas para pantalla de móvil:
// los escudos complejos se reducen a una forma reconocible y las banderas con escritura (Irak, Arabia Saudí)
// llevan trazos abstractos en lugar de letras. Con `ondea` se mueven con el fotograma.
import React from 'react';
import { Trama, useNatural } from './natural-base';

type Dib = () => React.ReactNode;
const W = 300, H = 200;
export const estrella = (cx: number, cy: number, r: number, rot = -90, picos = 5, ri = 0.382) =>
  Array.from({ length: picos * 2 }).map((_, i) => { const a = ((rot + i * 180 / picos) * Math.PI) / 180, rr = i % 2 ? r * ri : r; return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`; }).join(' ');
const hor = (...c: string[]) => <>{c.map((k, i) => <rect key={i} x={0} y={(H / c.length) * i} width={W} height={H / c.length + 0.5} fill={k} />)}</>;
const ver = (...c: string[]) => <>{c.map((k, i) => <rect key={i} x={(W / c.length) * i} y={0} width={W / c.length + 0.5} height={H} fill={k} />)}</>;
const nordica = (bg: string, cruz: string, borde?: string) => <><rect width={W} height={H} fill={bg} />{borde && <><rect x={82} width={56} height={H} fill={borde} /><rect y={72} width={W} height={56} fill={borde} /></>}<rect x={94} width={32} height={H} fill={cruz} /><rect y={84} width={W} height={32} fill={cruz} /></>;
const E = (cx: number, cy: number, r: number, c: string, rot = -90) => <polygon points={estrella(cx, cy, r, rot)} fill={c} />;

const ue: Dib = () => <><rect width={W} height={H} fill="#1F45B8" />{Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <polygon key={i} points={estrella(150 + Math.cos(a) * 62, 100 + Math.sin(a) * 62, 11)} fill="#FFD617" />; })}</>;
const onu: Dib = () => <><rect width={W} height={H} fill="#4B92DB" /><g fill="none" stroke="#fff" strokeWidth={4}><circle cx={150} cy={92} r={40} /><circle cx={150} cy={92} r={26} /><path d="M110 92 H190 M150 52 V132" /><path d="M100 70 Q88 112 120 148 M200 70 Q212 112 180 148" strokeWidth={7} strokeDasharray="10 5" /></g></>;
const otan: Dib = () => <><rect width={W} height={H} fill="#0B2A5B" /><circle cx={150} cy={100} r={44} fill="none" stroke="#fff" strokeWidth={4} /><polygon points="150,30 162,88 220,100 162,112 150,170 138,112 80,100 138,88" fill="#fff" /><polygon points="150,30 162,88 150,100" fill="#0B2A5B" opacity={0.25} /></>;
const uafr: Dib = () => <><rect width={W} height={H} fill="#1F8B4C" /><rect y={170} width={W} height={30} fill="#D4AF37" /><rect y={0} width={W} height={30} fill="#D4AF37" /><circle cx={150} cy={100} r={52} fill="#fff" /><path d="M128 64 Q160 56 172 74 Q186 90 176 112 Q168 140 150 146 Q144 126 132 116 Q120 100 124 86 Z" fill="#1F8B4C" /></>;
const cruzRoja: Dib = () => <><rect width={W} height={H} fill="#fff" /><rect x={125} y={45} width={50} height={110} fill="#E1251B" /><rect x={95} y={75} width={110} height={50} fill="#E1251B" /></>;
const mediaLuna: Dib = () => <><rect width={W} height={H} fill="#fff" /><circle cx={150} cy={100} r={56} fill="#E1251B" /><circle cx={172} cy={100} r={48} fill="#fff" /></>;

const es: Dib = () => <>{hor('#C60B1E', '#FFC400', '#FFC400', '#C60B1E')}<g transform="translate(92 100)"><rect x={-14} y={-22} width={28} height={36} rx={6} fill="#AD1519" /><rect x={-14} y={-22} width={14} height={18} fill="#C8A85A" /><rect x={0} y={-4} width={14} height={18} fill="#C8A85A" /><path d="M-16 -26 Q0 -38 16 -26" stroke="#C8A85A" strokeWidth={5} fill="none" /><rect x={-26} y={-20} width={6} height={40} fill="#ddd" /><rect x={20} y={-20} width={6} height={40} fill="#ddd" /></g></>;
const pt: Dib = () => <><rect width={120} height={H} fill="#046A38" /><rect x={120} width={180} height={H} fill="#DA291C" /><circle cx={120} cy={100} r={38} fill="none" stroke="#FFE900" strokeWidth={8} /><path d="M104 82 H136 V108 Q120 124 104 108 Z" fill="#fff" stroke="#DA291C" strokeWidth={6} /></>;
const gb: Dib = () => <><rect width={W} height={H} fill="#012169" /><path d="M0 0 L300 200 M300 0 L0 200" stroke="#fff" strokeWidth={40} /><path d="M0 0 L300 200 M300 0 L0 200" stroke="#C8102E" strokeWidth={13} /><path d="M150 0 V200 M0 100 H300" stroke="#fff" strokeWidth={66} /><path d="M150 0 V200 M0 100 H300" stroke="#C8102E" strokeWidth={40} /></>;
const us: Dib = () => <>{Array.from({ length: 13 }).map((_, i) => <rect key={i} y={(H / 13) * i} width={W} height={H / 13 + 0.5} fill={i % 2 ? '#fff' : '#B22234'} />)}<rect width={128} height={108} fill="#3C3B6E" />{Array.from({ length: 9 }).map((_, r) => Array.from({ length: r % 2 ? 5 : 6 }).map((_, c) => <polygon key={r + '-' + c} points={estrella(12 + c * 21 + (r % 2 ? 10.5 : 0), 10 + r * 11, 4.6)} fill="#fff" />))}</>;
const cn: Dib = () => <><rect width={W} height={H} fill="#EE1C25" />{E(50, 50, 30, '#FFFF00')}{[[100, 20], [120, 40], [120, 70], [100, 90]].map(([x, y], i) => <polygon key={i} points={estrella(x, y, 10, Math.atan2(50 - y, 50 - x) * 180 / Math.PI)} fill="#FFFF00" />)}</>;
const tw: Dib = () => <><rect width={W} height={H} fill="#FE0000" /><rect width={150} height={100} fill="#000095" /><polygon points={estrella(75, 50, 34, -90, 12, 0.6)} fill="#fff" /><circle cx={75} cy={50} r={17} fill="#000095" /><circle cx={75} cy={50} r={14} fill="#fff" /></>;
const jp: Dib = () => <><rect width={W} height={H} fill="#fff" /><circle cx={150} cy={100} r={60} fill="#BC002D" /></>;
const kp: Dib = () => <><rect width={W} height={H} fill="#024FA2" /><rect y={34} width={W} height={132} fill="#fff" /><rect y={42} width={W} height={116} fill="#ED1C27" /><circle cx={104} cy={100} r={38} fill="#fff" />{E(104, 100, 36, '#ED1C27')}</>;
const kr: Dib = () => <><rect width={W} height={H} fill="#fff" /><circle cx={150} cy={100} r={50} fill="#0047A0" /><path d="M100 100 A50 50 0 0 1 200 100 A25 25 0 0 1 150 100 A25 25 0 0 0 100 100 Z" fill="#CD2E3A" />{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => <g key={i} transform={`translate(${150 + sx * 100} ${100 + sy * 62}) rotate(${sx * sy * 34})`}>{[-12, 0, 12].map((y) => <rect key={y} x={-20} y={y - 4} width={40} height={8} fill="#000" />)}</g>)}</>;
const ind: Dib = () => <>{hor('#FF9933', '#fff', '#138808')}<circle cx={150} cy={100} r={26} fill="none" stroke="#000080" strokeWidth={4} />{Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2; return <line key={i} x1={150} y1={100} x2={150 + Math.cos(a) * 26} y2={100 + Math.sin(a) * 26} stroke="#000080" strokeWidth={1.6} />; })}</>;
const br: Dib = () => <><rect width={W} height={H} fill="#009C3B" /><polygon points="150,22 278,100 150,178 22,100" fill="#FFDF00" /><circle cx={150} cy={100} r={52} fill="#002776" /><path d="M100 88 Q150 76 200 108" stroke="#fff" strokeWidth={9} fill="none" />{[[130, 120], [160, 130], [175, 115], [140, 138], [120, 108]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.6} fill="#fff" />)}</>;
const ar: Dib = () => <>{hor('#74ACDF', '#fff', '#74ACDF')}<circle cx={150} cy={100} r={16} fill="#F6B40E" />{Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; return <line key={i} x1={150 + Math.cos(a) * 18} y1={100 + Math.sin(a) * 18} x2={150 + Math.cos(a) * 28} y2={100 + Math.sin(a) * 28} stroke="#F6B40E" strokeWidth={4} />; })}</>;
const mx: Dib = () => <>{ver('#006847', '#fff', '#CE1126')}<ellipse cx={150} cy={104} rx={26} ry={30} fill="#8C5A2B" /><path d="M126 120 Q150 140 174 120" stroke="#2E7D32" strokeWidth={6} fill="none" /></>;
const cu: Dib = () => <>{Array.from({ length: 5 }).map((_, i) => <rect key={i} y={(H / 5) * i} width={W} height={H / 5 + 0.5} fill={i % 2 ? '#fff' : '#002A8F'} />)}<polygon points="0,0 173,100 0,200" fill="#CF142B" />{E(58, 100, 30, '#fff')}</>;
const vn: Dib = () => <><rect width={W} height={H} fill="#DA251D" />{E(150, 104, 62, '#FFFF00')}</>;
const ve: Dib = () => <>{hor('#FFCC00', '#00247D', '#CF142B')}{Array.from({ length: 8 }).map((_, i) => { const a = Math.PI * (1.1 + (i / 7) * 0.8); return <polygon key={i} points={estrella(150 + Math.cos(a) * 46, 112 + Math.sin(a) * 46, 7)} fill="#fff" />; })}</>;
const co: Dib = () => <><rect width={W} height={100} fill="#FCD116" /><rect y={100} width={W} height={50} fill="#003893" /><rect y={150} width={W} height={50} fill="#CE1126" /></>;
const cl: Dib = () => <><rect width={W} height={H} fill="#fff" /><rect y={100} width={W} height={100} fill="#D52B1E" /><rect width={100} height={100} fill="#0039A6" />{E(50, 50, 22, '#fff')}</>;
const za: Dib = () => <><rect width={W} height={100} fill="#E03C31" /><rect y={100} width={W} height={100} fill="#001489" /><polygon points="0,0 60,0 160,72 300,72 300,128 160,128 60,200 0,200" fill="#fff" /><polygon points="0,16 40,0 50,0 150,82 300,82 300,118 150,118 50,200 40,200 0,184" fill="#007749" /><polygon points="0,30 92,100 0,170" fill="#FFB81C" /><polygon points="0,44 74,100 0,156" fill="#000" /></>;
const il: Dib = () => <><rect width={W} height={H} fill="#fff" /><rect y={20} width={W} height={30} fill="#0038B8" /><rect y={150} width={W} height={30} fill="#0038B8" /><g fill="none" stroke="#0038B8" strokeWidth={7}><polygon points="150,62 183,119 117,119" /><polygon points="150,138 117,81 183,81" /></g></>;
const ps: Dib = () => <>{hor('#000', '#fff', '#007A3D')}<polygon points="0,0 130,100 0,200" fill="#CE1126" /></>;
const tr: Dib = () => <><rect width={W} height={H} fill="#E30A17" /><circle cx={112} cy={100} r={50} fill="#fff" /><circle cx={125} cy={100} r={40} fill="#E30A17" />{E(170, 100, 22, '#fff', 180)}</>;
const ir: Dib = () => <>{hor('#239F40', '#fff', '#DA0000')}<path d="M150 80 Q136 96 140 114 Q146 124 150 120 Q154 124 160 114 Q164 96 150 80 Z" fill="#DA0000" /></>;
const iq: Dib = () => <>{hor('#CE1126', '#fff', '#000')}<path d="M110 106 q8 -14 16 0 t16 0 M156 92 v18 M168 106 q8 -14 16 0" stroke="#007A3D" strokeWidth={6} fill="none" strokeLinecap="round" /></>;
const sy: Dib = () => <>{hor('#007A3D', '#fff', '#000')}{[105, 150, 195].map((x) => <React.Fragment key={x}>{E(x, 100, 16, '#CE1126')}</React.Fragment>)}</>;
const syAssad: Dib = () => <>{hor('#CE1126', '#fff', '#000')}{[115, 185].map((x) => <React.Fragment key={x}>{E(x, 100, 16, '#007A3D')}</React.Fragment>)}</>;
const ly: Dib = () => <><rect width={W} height={50} fill="#E70013" /><rect y={50} width={W} height={100} fill="#000" /><rect y={150} width={W} height={50} fill="#239E46" /><circle cx={144} cy={100} r={28} fill="#fff" /><circle cx={154} cy={100} r={23} fill="#000" />{E(176, 100, 12, '#fff', 180)}</>;
const lyGadafi: Dib = () => <rect width={W} height={H} fill="#009A3D" />;
const sa: Dib = () => <><rect width={W} height={H} fill="#006C35" /><path d="M96 80 q12 -16 24 0 t24 0 t24 0 t24 0 M100 64 v20 M200 64 v20" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M90 128 H200 l16 -6 v12 l-16 -6" stroke="#fff" strokeWidth={6} fill="#fff" /></>;
const eg: Dib = () => <>{hor('#CE1126', '#fff', '#000')}<path d="M150 80 L162 92 L160 116 L150 122 L140 116 L138 92 Z" fill="#C09300" /></>;
const rs: Dib = () => <>{hor('#C6363C', '#0C4076', '#fff')}<g transform="translate(110 92)"><path d="M-18 -26 H18 V12 Q0 30 -18 12 Z" fill="#C6363C" stroke="#fff" strokeWidth={3} /><path d="M-30 -30 Q0 -44 30 -30" stroke="#EDB92E" strokeWidth={5} fill="none" /></g></>;
const su: Dib = () => <><rect width={W} height={H} fill="#CC0000" /><polygon points={estrella(56, 30, 11)} fill="none" stroke="#FFD700" strokeWidth={3} /><path d="M40 72 A22 22 0 1 0 76 50" stroke="#FFD700" strokeWidth={7} fill="none" /><path d="M42 50 L72 80" stroke="#FFD700" strokeWidth={7} /><rect x={36} y={42} width={16} height={9} fill="#FFD700" transform="rotate(45 44 46)" /></>;
const gh: Dib = () => <>{hor('#CE1126', '#FCD116', '#006B3F')}{E(150, 102, 30, '#000')}</>;
const gm: Dib = () => <><rect width={W} height={68} fill="#CE1126" /><rect y={68} width={W} height={64} fill="#fff" /><rect y={76} width={W} height={48} fill="#0C1C8C" /><rect y={132} width={W} height={68} fill="#3A7728" /></>;
const ca: Dib = () => <><rect width={W} height={H} fill="#D52B1E" /><rect x={75} width={150} height={H} fill="#fff" /><path d="M150 44 L160 66 L176 60 L170 92 L188 76 L194 88 L212 84 L204 104 L214 110 L180 136 L184 150 L154 146 L154 172 H146 L146 146 L116 150 L120 136 L86 110 L96 104 L88 84 L106 88 L112 76 L130 92 L124 60 L140 66 Z" fill="#D52B1E" /></>;
const ch: Dib = () => <><rect width={W} height={H} fill="#DA291C" /><rect x={130} y={45} width={40} height={110} fill="#fff" /><rect x={95} y={80} width={110} height={40} fill="#fff" /></>;
const gr: Dib = () => <>{Array.from({ length: 9 }).map((_, i) => <rect key={i} y={(H / 9) * i} width={W} height={H / 9 + 0.5} fill={i % 2 ? '#fff' : '#0D5EAF'} />)}<rect width={111} height={111} fill="#0D5EAF" /><rect x={44} width={22} height={111} fill="#fff" /><rect y={44} width={111} height={22} fill="#fff" /></>;
const cz: Dib = () => <><rect width={W} height={100} fill="#fff" /><rect y={100} width={W} height={100} fill="#D7141A" /><polygon points="0,0 150,100 0,200" fill="#11457E" /></>;
const et: Dib = () => <>{hor('#078930', '#FCDD09', '#DA121A')}<circle cx={150} cy={100} r={40} fill="#0F47AF" /><polygon points={estrella(150, 100, 30)} fill="none" stroke="#FCDD09" strokeWidth={4} /></>;
const ng: Dib = () => ver('#008751', '#fff', '#008751');
const ma: Dib = () => <><rect width={W} height={H} fill="#C1272D" /><polygon points={estrella(150, 104, 44)} fill="none" stroke="#006233" strokeWidth={7} /></>;
const ge: Dib = () => <><rect width={W} height={H} fill="#fff" /><rect x={130} width={40} height={H} fill="#FF0000" /><rect y={80} width={W} height={40} fill="#FF0000" />{[[65, 40], [235, 40], [65, 160], [235, 160]].map(([x, y], i) => <g key={i} fill="#FF0000"><rect x={x - 5} y={y - 18} width={10} height={36} /><rect x={x - 18} y={y - 5} width={36} height={10} /></g>)}</>;
const am: Dib = () => hor('#D90012', '#0033A0', '#F2A800');
const az: Dib = () => <>{hor('#0092BC', '#E4002B', '#00AF66')}<circle cx={144} cy={100} r={22} fill="#fff" /><circle cx={151} cy={100} r={18} fill="#E4002B" /><polygon points={estrella(172, 100, 9, -90, 8, 0.5)} fill="#fff" /></>;
const lv: Dib = () => <><rect width={W} height={H} fill="#9E3039" /><rect y={80} width={W} height={40} fill="#fff" /></>;

// Comunidades autónomas (escudos omitidos o reducidos a una forma)
const barras = (x = 0) => <>{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={x} y={(H / 9) * i} width={W - x} height={H / 9 + 0.5} fill={i % 2 ? '#DA121A' : '#FCDD09'} />)}</>;
const castillo = (x: number, y: number, k: number, c: string) => <path transform={`translate(${x} ${y}) scale(${k})`} d="M-20 20 V-4 H-24 V-16 H-16 V-10 H-12 V-16 H-8 V-26 H-4 V-20 H4 V-26 H8 V-16 H12 V-10 H16 V-16 H24 V-4 H20 V20 H6 V8 Q0 0 -6 8 V20Z" fill={c} />;
/** León rampante mirando al asta: melena, cuerpo erguido, zarpas y cola con borla. */
const leon = (x: number, y: number, k: number, c: string) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} fill={c} stroke={c} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-10 -14 Q6 -14 9 0 Q13 10 10 16 L0 16 Q-2 6 -8 0Z" strokeWidth={1} />
    <path d="M-5 -4 L-17 -7 L-21 -11 M-5 2 L-15 4 L-20 1 M4 14 L-5 18 L-6 26 L-12 26 M9 13 L13 20 L9 27 L3 27" strokeWidth={4.5} fill="none" />
    <path d="M10 13 Q24 14 19 1 Q15 -9 22 -17" strokeWidth={2.6} fill="none" /><circle cx={22} cy={-19} r={3.6} stroke="none" />
    <path d="M-2 -29 L2 -26 L6 -26 L6 -21 L9 -17 L6 -13 L6 -8 L0 -8 L-5 -6 L-7 -11 L-15 -12 L-13 -15 L-17 -18 L-12 -22 L-9 -27 L-5 -26Z" strokeWidth={1.5} />
    <circle cx={-8} cy={-19} r={1.3} fill="#fff" stroke="none" />
  </g>
);
const comunidades: Record<string, { nombre: string; d: Dib; aviso?: string }> = {
  es_an: { nombre: 'Andalucía', d: () => hor('#006633', '#fff', '#006633'), aviso: 'Sin el escudo.' },
  es_ar: { nombre: 'Aragón', d: () => <>{barras()}<path d="M70 58 H118 V112 Q118 140 94 148 Q70 140 70 112Z" fill="#fff" stroke="#8A6A2A" strokeWidth={3} /><path d="M94 62 V142 M74 100 H114" stroke="#C60B1E" strokeWidth={7} /></>, aviso: 'Escudo reducido a una forma esquemática.' },
  es_as: { nombre: 'Asturias', d: () => <><rect width={W} height={H} fill="#0066FF" /><path d="M110 40 V160 M66 84 H154" stroke="#F7D116" strokeWidth={14} /><path d="M98 40 H122 M98 160 H122 M66 72 V96 M154 72 V96" stroke="#F7D116" strokeWidth={8} /></>, aviso: 'Cruz de la Victoria simplificada.' },
  es_ib: { nombre: 'Islas Baleares', d: () => <>{barras()}<rect width={100} height={100} fill="#5B2C83" />{castillo(50, 54, 1.4, '#fff')}</>, aviso: 'Castillo simplificado.' },
  es_cn: { nombre: 'Canarias', d: () => ver('#fff', '#0768A9', '#FFCC00'), aviso: 'Sin el escudo.' },
  es_cb: { nombre: 'Cantabria', d: () => hor('#fff', '#DA121A'), aviso: 'Sin el escudo.' },
  es_cm: { nombre: 'Castilla-La Mancha', d: () => <><rect width={W} height={H} fill="#fff" /><rect width={150} height={H} fill="#A3123A" />{castillo(75, 100, 2.3, '#F2C53D')}</>, aviso: 'Castillo simplificado.' },
  es_cl: { nombre: 'Castilla y León', d: () => <><rect width={W} height={H} fill="#fff" /><rect width={150} height={100} fill="#A3123A" /><rect x={150} y={100} width={150} height={100} fill="#A3123A" />{castillo(75, 52, 1.6, '#F2C53D')}{castillo(225, 152, 1.6, '#F2C53D')}{leon(225, 50, 1.5, '#7A2A6E')}{leon(75, 150, 1.5, '#7A2A6E')}</>, aviso: 'Castillos y leones simplificados.' },
  es_ct: { nombre: 'Cataluña', d: () => barras() },
  es_ex: { nombre: 'Extremadura', d: () => hor('#00843D', '#fff', '#000'), aviso: 'Sin el escudo.' },
  es_ga: { nombre: 'Galicia', d: () => <><rect width={W} height={H} fill="#fff" /><path d="M0 0 H46 L300 170 V200 H254 L0 30Z" fill="#0099CC" /></>, aviso: 'Sin el escudo.' },
  es_md: { nombre: 'Comunidad de Madrid', d: () => <><rect width={W} height={H} fill="#C60B1E" />{[0, 1, 2, 3].map((i) => <React.Fragment key={i}>{E(75 + i * 50, 72, 18, '#fff')}</React.Fragment>)}{[0, 1, 2].map((i) => <React.Fragment key={i}>{E(100 + i * 50, 128, 18, '#fff')}</React.Fragment>)}</> },
  es_mc: { nombre: 'Región de Murcia', d: () => <><rect width={W} height={H} fill="#9C1C2E" />{[[40, 36], [84, 36], [40, 84], [84, 84]].map(([x, y]) => <React.Fragment key={x + '-' + y}>{castillo(x, y, 0.75, '#F2C53D')}</React.Fragment>)}{[[215, 128], [245, 128], [200, 150], [230, 150], [260, 150], [215, 172], [245, 172]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M-9 7 V-5 L-4 1 L0 -7 L4 1 L9 -5 V7Z" fill="#F2C53D" />)}</>, aviso: 'Castillos y coronas simplificados.' },
  es_na: { nombre: 'Navarra', d: () => <><rect width={W} height={H} fill="#C60B1E" /><g stroke="#F2C53D" strokeWidth={6} fill="none"><path d="M118 66 H182 V120 Q182 146 150 154 Q118 146 118 120Z M150 66 V154 M118 106 H182 M118 66 L182 138 M182 66 L118 138" /></g><circle cx={150} cy={106} r={7} fill="#1E8E3E" /></>, aviso: 'Cadenas y corona simplificadas.' },
  es_pv: { nombre: 'País Vasco', d: () => <><rect width={W} height={H} fill="#D52B1E" /><path d="M0 0 L300 200 M300 0 L0 200" stroke="#009B48" strokeWidth={26} /><path d="M150 0 V200 M0 100 H300" stroke="#fff" strokeWidth={26} /></> },
  es_ri: { nombre: 'La Rioja', d: () => hor('#E1251B', '#fff', '#1E8E3E', '#FFD617'), aviso: 'Sin el escudo.' },
  es_vc: { nombre: 'Comunidad Valenciana', d: () => <>{barras(84)}<rect width={76} height={H} fill="#0072CE" /><rect x={76} width={8} height={H} fill="#DA121A" />{[30, 80, 130, 180].map((y) => <path key={y} d={`M62 ${y - 16} L76 ${y} L62 ${y + 16}Z`} fill="#F2C53D" />)}</>, aviso: 'Corona simplificada.' },
};

export const BANDERAS: Record<string, { nombre: string; d: Dib; aviso?: string }> = {
  ue: { nombre: 'Unión Europea', d: ue }, onu: { nombre: 'Naciones Unidas', d: onu, aviso: 'Emblema simplificado (globo y laureles esquemáticos).' },
  otan: { nombre: 'OTAN', d: otan }, union_africana: { nombre: 'Unión Africana', d: uafr, aviso: 'Silueta de África simplificada.' },
  cruz_roja: { nombre: 'Cruz Roja', d: cruzRoja, aviso: 'Emblema protegido por los Convenios de Ginebra: usar solo para hablar del movimiento o del DIH.' }, media_luna_roja: { nombre: 'Media Luna Roja', d: mediaLuna, aviso: 'Emblema protegido por los Convenios de Ginebra.' },
  es: { nombre: 'España', d: es, aviso: 'Escudo reducido a una forma esquemática.' }, pt: { nombre: 'Portugal', d: pt, aviso: 'Escudo simplificado.' },
  fr: { nombre: 'Francia', d: () => ver('#002395', '#fff', '#ED2939') }, it: { nombre: 'Italia', d: () => ver('#009246', '#fff', '#CE2B37') },
  de: { nombre: 'Alemania', d: () => hor('#000', '#DD0000', '#FFCE00') }, nl: { nombre: 'Países Bajos', d: () => hor('#AE1C28', '#fff', '#21468B') },
  be: { nombre: 'Bélgica', d: () => ver('#000', '#FDDA24', '#EF3340') }, ie: { nombre: 'Irlanda', d: () => ver('#169B62', '#fff', '#FF883E') },
  lu: { nombre: 'Luxemburgo', d: () => hor('#EF3340', '#fff', '#00A3E0') }, at: { nombre: 'Austria', d: () => hor('#ED2939', '#fff', '#ED2939') },
  pl: { nombre: 'Polonia', d: () => hor('#fff', '#DC143C') }, hu: { nombre: 'Hungría', d: () => hor('#CE2939', '#fff', '#477050') },
  ro: { nombre: 'Rumanía', d: () => ver('#002B7F', '#FCD116', '#CE1126') }, bg: { nombre: 'Bulgaria', d: () => hor('#fff', '#00966E', '#D62612') },
  ee: { nombre: 'Estonia', d: () => hor('#0072CE', '#000', '#fff') }, lv: { nombre: 'Letonia', d: lv }, lt: { nombre: 'Lituania', d: () => hor('#FDB913', '#006A44', '#C1272D') },
  gr: { nombre: 'Grecia', d: gr }, cz: { nombre: 'Chequia', d: cz },
  se: { nombre: 'Suecia', d: () => nordica('#006AA7', '#FECC00') }, fi: { nombre: 'Finlandia', d: () => nordica('#fff', '#002F6C') },
  dk: { nombre: 'Dinamarca', d: () => nordica('#C8102E', '#fff') }, no: { nombre: 'Noruega', d: () => nordica('#BA0C2F', '#00205B', '#fff') },
  ch: { nombre: 'Suiza', d: ch, aviso: 'La bandera suiza real es cuadrada.' }, gb: { nombre: 'Reino Unido', d: gb, aviso: 'Union Jack simplificada (aspas centradas).' },
  us: { nombre: 'Estados Unidos', d: us }, ca: { nombre: 'Canadá', d: ca }, mx: { nombre: 'México', d: mx, aviso: 'Escudo reducido a una forma esquemática.' },
  cu: { nombre: 'Cuba', d: cu }, ve: { nombre: 'Venezuela', d: ve }, co: { nombre: 'Colombia', d: co }, cl: { nombre: 'Chile', d: cl },
  br: { nombre: 'Brasil', d: br, aviso: 'Sin lema ni constelaciones exactas.' }, ar: { nombre: 'Argentina', d: ar },
  ru: { nombre: 'Rusia', d: () => hor('#fff', '#0039A6', '#D52B1E') }, su: { nombre: 'Unión Soviética (histórica)', d: su, aviso: 'Bandera histórica: solo para hablar de la URSS (1922-1991).' },
  ua: { nombre: 'Ucrania', d: () => hor('#0057B7', '#FFD700') }, by: { nombre: 'Bielorrusia', d: () => <><rect width={W} height={133} fill="#C8313E" /><rect y={133} width={W} height={67} fill="#4AA657" /><rect width={30} height={H} fill="#fff" /></>, aviso: 'Sin el ornamento lateral.' },
  rs: { nombre: 'Serbia', d: rs, aviso: 'Escudo simplificado.' }, ge: { nombre: 'Georgia', d: ge }, am: { nombre: 'Armenia', d: am }, az: { nombre: 'Azerbaiyán', d: az },
  tr: { nombre: 'Turquía', d: tr }, il: { nombre: 'Israel', d: il }, ps: { nombre: 'Palestina', d: ps },
  ir: { nombre: 'Irán', d: ir, aviso: 'Emblema central simplificado y sin las franjas con escritura.' }, iq: { nombre: 'Irak', d: iq, aviso: 'La escritura real se sustituye por trazos abstractos.' },
  sy: { nombre: 'Siria (desde 2024)', d: sy }, sy_assad: { nombre: 'Siria (etapa Asad, histórica)', d: syAssad, aviso: 'Bandera de la etapa de los Asad: usar solo en contexto histórico.' },
  ly: { nombre: 'Libia', d: ly }, ly_gadafi: { nombre: 'Libia (etapa Gadafi, 1977-2011)', d: lyGadafi, aviso: 'Bandera histórica verde lisa.' },
  sa: { nombre: 'Arabia Saudí', d: sa, aviso: 'La profesión de fe se sustituye por trazos abstractos.' }, eg: { nombre: 'Egipto', d: eg, aviso: 'Águila simplificada.' },
  cn: { nombre: 'China', d: cn }, tw: { nombre: 'Taiwán', d: tw, aviso: 'Tema sensible: estatus internacional disputado.' }, jp: { nombre: 'Japón', d: jp },
  kp: { nombre: 'Corea del Norte', d: kp }, kr: { nombre: 'Corea del Sur', d: kr }, in: { nombre: 'India', d: ind }, vn: { nombre: 'Vietnam', d: vn },
  za: { nombre: 'Sudáfrica', d: za }, gh: { nombre: 'Ghana', d: gh }, gm: { nombre: 'Gambia', d: gm }, ng: { nombre: 'Nigeria', d: ng },
  et: { nombre: 'Etiopía', d: et }, ma: { nombre: 'Marruecos', d: ma },
  es_rep: { nombre: 'Segunda República Española (histórica)', d: () => hor('#C60B1E', '#FFC400', '#5B2C83'), aviso: 'Bandera histórica (1931-1939), sin el escudo.' },
  ...comunidades,
};

/** Bandera rectangular de 300x200 (escalable con w). Con `ondea` se curva y se mueve con el fotograma. */
export const Bandera: React.FC<{ pais: string; w?: number; f?: number; ondea?: boolean; x?: number; y?: number; mastil?: boolean }> = ({ pais, w = 300, f = 0, ondea = false, x = 0, y = 0, mastil = false }) => {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const nat = useNatural(), b = BANDERAS[pais] ?? BANDERAS.onu;
  const s = w / W;
  const ph = f / 7;
  const borde = (t: number) => Math.sin(t * 5.2 - ph) * 9 * t;
  const N = 14;
  const top = Array.from({ length: N + 1 }).map((_, i) => { const t = i / N; return `${(t * W).toFixed(1)},${(borde(t)).toFixed(1)}`; });
  const bot = Array.from({ length: N + 1 }).map((_, i) => { const t = 1 - i / N; return `${(t * W).toFixed(1)},${(H + borde(t)).toFixed(1)}`; });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {mastil && <><rect x={-12} y={-20} width={9} height={H * 3.2} rx={4} fill="#8E97A6" />{nat && <rect x={-10} y={-18} width={2.6} height={H * 3.2 - 4} rx={1.3} fill="#F2F5F9" opacity={0.8} />}<circle cx={-7.5} cy={-24} r={9} fill="#C8A85A" />{nat && <circle cx={-10} cy={-27} r={3} fill="#FFF6D6" opacity={0.85} />}</>}
      {ondea ? (
        <>
          <defs>
            <clipPath id={`b${id}`}><polygon points={[...top, ...bot].join(' ')} /></clipPath>
            <linearGradient id={`g${id}`} x1="0" x2="1">{Array.from({ length: 7 }).map((_, i) => { const t = i / 6; const v = Math.sin(t * 5.2 - ph - 1.2); return <stop key={i} offset={t} stopColor={v > 0 ? '#fff' : '#000'} stopOpacity={Math.abs(v) * 0.16 * t + 0.02} />; })}</linearGradient>
          </defs>
          <g clipPath={`url(#b${id})`}><g>{b.d()}</g><rect x={0} y={-20} width={W} height={H + 40} fill={`url(#g${id})`} />{nat && <><Trama id={`t${id}`} t="lana" lado={70} /><rect x={0} y={-20} width={W} height={H + 40} fill={`url(#t${id})`} opacity={0.4} /><rect x={0} y={-20} width={W} height={H + 40} fill={`url(#g${id})`} opacity={0.9} /></>}</g>
        </>
      ) : (
        <>
          <defs><clipPath id={`b${id}`}><rect width={W} height={H} rx={6} /></clipPath></defs>
          <g clipPath={`url(#b${id})`}>{b.d()}{nat && <><Trama id={`t${id}`} t="lana" lado={70} /><rect width={W} height={H} fill={`url(#t${id})`} opacity={0.4} /><linearGradient id={`g${id}`} x1="0" x2="1" y1="0" y2="0.25">{[0.14, -0.1, 0.12, -0.16, 0.08, -0.2].map((v, i) => <stop key={i} offset={i / 5} stopColor={v > 0 ? '#fff' : '#000'} stopOpacity={Math.abs(v)} />)}</linearGradient><rect width={W} height={H} fill={`url(#g${id})`} /></>}</g>
          <rect width={W} height={H} rx={6} fill="none" stroke="rgba(0,0,0,.12)" strokeWidth={2} />
        </>
      )}
    </g>
  );
};
