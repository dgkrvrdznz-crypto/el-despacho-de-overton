/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */
// Escenas de la política española (1080x1920). Por defecto llevan figuras sin cara: los políticos se ponen con a y b.
import React from 'react';
import { P, rnd } from './base';
import { Bandera } from './banderas';
import { FIGURAS } from './personajes';
import { PS, Fondo, Mastil, Cabezas, Flash, Camara, Papel, Moqueta, MesaFrente, HemicicloCongreso, type EscenaProps } from './escenas';

const W = 1080, H = 1920;
const PIEL = ['#E8B894', '#F3CFB3', '#C68863'];
/** Filas de escaños vistas desde atrás, con los diputados de espaldas. */
const Escanos: React.FC<{ y: number; filas?: number; f?: number; brazos?: number }> = ({ y, filas = 4, f = 0, brazos = 0 }) => (
  <g>{Array.from({ length: filas }).map((_, r) => <g key={r}><Cabezas n={7 - Math.floor(r / 2)} x0={90 - r * 10} x1={990 + r * 10} y={y + r * 120} r={34 + r * 5} colores={['#26406E', '#3A3F4A', '#6E2233', '#2E323B', '#5B6B84']} f={f + r * 9} brazos={brazos} /><rect x={0} y={y + 62 + r * 122} width={W} height={76} fill={r % 2 ? '#A32439' : '#8E1C30'} /><rect x={0} y={y + 62 + r * 122} width={W} height={12} fill="#6B4423" /></g>)}</g>
);
const TribunaCongreso: React.FC = () => (
  <g>
    <Fondo c1="#6A3A26" c2="#2E160E" />
    <rect x={90} y={480} width={900} height={560} fill="#7A4A2A" />{[110, 300, 710, 900].map((x) => <g key={x}><rect x={x} y={480} width={70} height={560} fill="#E8DCC0" /><rect x={x - 10} y={480} width={90} height={26} fill="#C8A85A" /></g>)}
    <path d="M400 480 H680 V760 Q540 820 400 760Z" fill="#8E1C30" /><path d="M400 480 H680 V500 H400Z" fill="#C8A85A" />
    <MesaFrente x={170} y={880} w={740} h={150} c="#6B4423" />{[250, 400, 680, 830].map((x, i) => <g key={x}><circle cx={x} cy={820} r={32} fill={PIEL[i % 3]} data-mat="cabeza" data-pelo={i} /><path d={`M${x - 50} 882 V868 Q${x - 48} 846 ${x} 846 Q${x + 48} 846 ${x + 50} 868 V882Z`} fill={['#26406E', '#6E2233', '#3A3F4A', '#2F5D50'][i]} /></g>)}
  </g>
);
const DebateInvestidura: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro }) => (
  <g><TribunaCongreso /><PS fi={a} x={540} y={860} s={0.62} pose="atril" gesto="habla" f={f} /><Escanos y={1440} f={f} /></g>
);
const VotacionCongreso: React.FC<EscenaProps> = ({ f = 0 }) => {
  const n = 100, enc = Math.min(n, Math.floor(f * 1.2));
  return <g><TribunaCongreso /><rect x={150} y={500} width={780} height={330} rx={20} fill="#14161B" stroke="#C8A85A" strokeWidth={6} />
    {Array.from({ length: n }).map((_, i) => <circle key={i} cx={205 + (i % 20) * 35.3} cy={560 + Math.floor(i / 20) * 52} r={12} fill={i < enc ? (rnd(i) > 0.52 ? P.verde : rnd(i) > 0.06 ? P.rojo : P.amarillo) : '#2F343F'} />)}<Escanos y={1240} filas={5} f={f} brazos={0.35} /></g>;
};
const MocionCensura: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro, b = FIGURAS.diplomatico }) => (
  <g><TribunaCongreso /><path d="M540 1000 L510 1130 L572 1180 L520 1330" stroke={P.amarillo} strokeWidth={12} fill="none" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 8))} />
    <PS fi={a} x={275} y={1010} s={0.68} pose="senala" gesto="enfado" giro={0.5} f={f} /><PS fi={b} x={805} y={1010} s={0.68} pose="brazos" gesto="tension" giro={-0.5} f={f + 11} /><Escanos y={1650} filas={2} f={f} /></g>
);
const CaraACara: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro, b = FIGURAS.diplomatico }) => (
  <g>
    <Fondo c1="#2D4FA0" c2="#0C1A4A" /><rect x={0} y={480} width={540} height={900} fill="#1F45B8" opacity={0.55} /><rect x={540} y={480} width={540} height={900} fill="#B0202E" opacity={0.5} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${110 + i * 215} 470 L${20 + i * 215} 1380 H${200 + i * 215}Z`} fill="#fff" opacity={0.05 + 0.03 * Math.abs(Math.sin(f / 22 + i))} />)}
    <Moqueta y={1380} c="#121A38" /><ellipse cx={540} cy={1560} rx={500} ry={90} fill="#26346A" /><ellipse cx={540} cy={1546} rx={500} ry={90} fill="#3650A8" />
    <PS fi={a} x={280} y={850} s={0.66} pose="atril" gesto="habla" giro={0.5} f={f} /><PS fi={b} x={800} y={850} s={0.66} pose="atril" gesto="duda" giro={-0.5} f={f + 17} />
    <Camara x={170} y={1720} s={2} /><Camara x={910} y={1720} s={2} />
  </g>
);
const SalonPalacio: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Fondo c1="#F0E3C4" c2="#CDB88A" /><rect x={330} y={480} width={420} height={560} fill="#FBF7EA" stroke="#C8A85A" strokeWidth={18} /><rect x={360} y={510} width={360} height={500} fill="#9CC7E4" /><path d="M540 510 V1010 M360 760 H720" stroke="#FBF7EA" strokeWidth={12} />
    {[-1, 1].map((s) => <path key={s} d={`M${540 + s * 210} 470 H${540 + s * 330} V1060 Q${540 + s * 250} 960 ${540 + s * 200} 700Z`} fill="#A32439" />)}<rect x={250} y={456} width={580} height={24} rx={12} fill="#C8A85A" />
    {[90, 840].map((x) => <g key={x}><rect x={x} y={560} width={150} height={200} fill="#6E8A7A" stroke="#C8A85A" strokeWidth={14} /><path d={`M${x + 7} 753 L${x + 55} 660 L${x + 85} 710 L${x + 110} 680 L${x + 143} 753Z`} fill="#3E5A4A" /></g>)}
    <Moqueta y={1400} c="#8A2A36" /><path d="M0 1500 H1080 M0 1700 H1080" stroke="#C8A85A" strokeWidth={8} opacity={0.6} />
    <Mastil x={90} y={1400} pais="es" f={f} alto={560} w={130} /><Mastil x={880} y={1400} pais="ue" f={f} alto={560} w={130} />
  </g>
);
const ConsultasRey: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.diplomatico, b = FIGURAS.ministro }) => (
  <g><SalonPalacio f={f} /><PS fi={a} x={300} y={830} s={0.7} pose="saluda" giro={0.5} f={f} /><PS fi={b} x={780} y={830} s={0.7} pose="saluda" giro={-0.5} f={f} />{[0, 1, 2].map((k) => <Flash key={k} x={[130, 950, 540][k]} y={1700} f={f} k={k} />)}</g>
);
const JuraCargo: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro }) => (
  <g><SalonPalacio f={f} /><PS fi={a} x={540} y={880} s={0.78} pose="busto" gesto="serio" f={f} />
    <rect x={250} y={1230} width={580} height={40} rx={8} fill="#C8A85A" /><path d="M270 1270 H810 L780 1640 H300Z" fill="#8E1C30" />
    <path d="M360 1214 Q450 1180 540 1214 Q630 1180 720 1214 V1236 Q630 1204 540 1236 Q450 1204 360 1236Z" fill="#FBFAF6" stroke="#B9AE90" strokeWidth={3} /><rect x={350} y={1234} width={380} height={12} fill="#6E2233" />
    <ellipse cx={600} cy={1200} rx={40} ry={18} fill="#E8B894" /></g>
);
const ConsejoMinistros: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro }) => (
  <g>
    <Fondo c1="#EDE8DC" c2="#C9C1AE" />{[80, 420, 760].map((x) => <g key={x}><rect x={x} y={490} width={240} height={420} fill="#BFDDEB" stroke="#fff" strokeWidth={16} /><circle cx={x + 80} cy={850} r={70} fill="#6FA05A" data-mat="hoja" /><circle cx={x + 170} cy={870} r={60} fill="#5B8A4A" data-mat="hoja" /><rect x={x + 8} y={880} width={224} height={24} fill="#8DB87A" /></g>)}
    <Mastil x={360} y={1080} pais="es" f={f} alto={430} w={110} /><Mastil x={710} y={1080} pais="ue" f={f} alto={430} w={110} />
    <PS fi={a} x={540} y={900} s={0.5} f={f} gesto="habla" />
    <ellipse cx={540} cy={1430} rx={500} ry={330} fill="#4A2E1A" /><ellipse cx={540} cy={1405} rx={500} ry={330} fill="#8A5A32" /><ellipse cx={540} cy={1405} rx={330} ry={190} fill="#A87442" />
    {Array.from({ length: 12 }).map((_, i) => { const k = i % 6; const izq = i < 6; const y = 1230 + k * 82, dx = Math.sqrt(Math.max(0, 1 - ((y - 1405) / 350) ** 2)) * 500; const x = 540 + (izq ? -1 : 1) * dx; return <g key={i}><path d={`M${x - 52} ${y + 74} V${y + 50} Q${x - 50} ${y + 22} ${x} ${y + 22} Q${x + 50} ${y + 22} ${x + 52} ${y + 50} V${y + 74}Z`} fill={['#26406E', '#A3202E', '#3A3F4A', '#1F6E6A', '#6E4A8A', '#2E323B'][(k + (izq ? 0 : 3)) % 6]} /><circle cx={x} cy={y} r={32} fill={PIEL[i % 3]} data-mat="cabeza" data-pelo={i} /><path d={`M${x - 33} ${y} A33 33 0 0 1 ${x + 33} ${y} Q${x} ${y - 20} ${x - 33} ${y}Z`} fill={['#3A2A20', '#8A6240', '#9A9A9A', '#1E1A18'][i % 4]} /></g>; })}
    {[[390, 1300], [560, 1290], [450, 1430], [600, 1440]].map(([x, y], i) => <Papel key={i} x={x} y={y} w={66} rot={(i - 1.5) * 9} />)}
  </g>
);
const NocheElectoral: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro }) => (
  <g>
    <Fondo c1="#26346A" c2="#0A1026" /><rect x={120} y={480} width={840} height={820} fill="#3A4468" />{[180, 420, 660].map((x) => <rect key={x} x={x} y={510} width={240} height={270} fill="#F2D68A" opacity={0.75} />)}
    <PS fi={a} x={540} y={840} s={0.7} pose="saluda" gesto="sonrisa" giro={0.3} f={f} />
    <rect x={90} y={1130} width={900} height={24} fill="#E9EDF2" /><rect x={110} y={1154} width={860} height={150} fill="#1F45B8" />{Array.from({ length: 13 }).map((_, i) => <rect key={i} x={120 + i * 68} y={1154} width={10} height={150} fill="#E9EDF2" opacity={0.5} />)}
    {Array.from({ length: 60 }).map((_, i) => { const y = (rnd(i) * 1100 + f * (3 + rnd(i + 9) * 4)) % 1100; return <rect key={i} x={rnd(i + 3) * W} y={470 + y} width={16} height={9} fill={[P.rojo, P.amarillo, '#fff', P.azulClaro][i % 4]} transform={`rotate(${f * 6 + i * 40} ${rnd(i + 3) * W} ${470 + y})`} />; })}
    <Cabezas n={8} x0={40} x1={1040} y={1480} r={40} f={f * 2} brazos={0.5} /><Cabezas n={6} x0={70} x1={1010} y={1680} r={58} f={f * 2 + 9} brazos={0.35} />
    {[150, 520, 860].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f / 9 + i) * 8} ${x} 1560)`}><rect x={x} y={1390} width={8} height={190} fill="#D5DBE5" /><Bandera pais={i === 1 ? 'ue' : 'es'} w={120} x={x + 8} y={1390} f={f + i * 13} ondea /></g>)}
  </g>
);
const ColegioElectoral: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ciudadana }) => {
  const baja = Math.min(1, (f % 90) / 45) * 90;
  return <g>
    <Fondo c1="#F4F1EA" c2="#D9D4C6" /><rect x={70} y={490} width={420} height={280} fill="#2F5D50" stroke="#A87442" strokeWidth={16} /><path d="M120 560 H300 M120 610 H400 M120 660 H260" stroke="#fff" strokeWidth={7} opacity={0.5} strokeLinecap="round" />
    {[610, 830].map((x) => <g key={x}><rect x={x} y={490} width={180} height={620} fill="#E9EDF2" stroke="#A9B4C8" strokeWidth={8} /><path d={`M${x + 8} 520 ${Array.from({ length: 5 }).map((_, i) => `Q${x + 24 + i * 34} 560 ${x + 40 + i * 32} 520`).join(' ')} V980 H${x + 8}Z`} fill="#4B72B8" /></g>)}
    <Moqueta y={1330} c="#B9A98A" /><PS fi={a} x={270} y={870} s={0.74} pose="cuerpo" f={f} />
    <rect x={430} y={1290} width={620} height={30} rx={8} fill="#A87442" /><rect x={460} y={1320} width={560} height={270} fill="#8A5A32" />
    <rect x={560} y={1010} width={330} height={280} rx={12} fill="#DDEEF6" opacity={0.75} stroke="#8FB4D9" strokeWidth={8} /><rect x={540} y={985} width={370} height={36} rx={10} fill="#5B6B84" /><rect x={650} y={994} width={150} height={12} rx={6} fill="#14161B" />
    {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={580 + rnd(i) * 190} y={1160 + rnd(i + 4) * 85} width={96} height={58} fill={i % 3 ? '#fff' : '#EBD9A8'} stroke="#C9CED6" strokeWidth={3} transform={`rotate(${(rnd(i + 2) - 0.5) * 50} ${630 + rnd(i) * 190} 1190)`} />)}
    <rect x={675} y={870 + baja} width={100} height={Math.max(8, 118 - baja * 0.1)} fill="#fff" stroke="#A9B4C8" strokeWidth={4} /><rect x={540} y={1010} width={370} height={11} fill="#5B6B84" />
  </g>;
};
const Mitin: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro }) => (
  <g>
    <Fondo c1="#3B7DD8" c2="#13286B" /><rect x={90} y={480} width={900} height={620} rx={16} fill="#F4F6FA" /><circle cx={540} cy={760} r={250} fill="#E1E8F4" data-crudo /><circle cx={540} cy={760} r={170} fill="#C9D6EC" data-crudo />
    {[-1, 1].map((s) => <path key={s} d={`M${540 + s * 420} 470 L${540 + s * 100} 1300 H${540 + s * 420}Z`} fill="#fff" opacity={0.14 + 0.06 * Math.sin(f / 10 + s)} />)}
    <rect x={60} y={1280} width={960} height={70} fill="#26304A" /><PS fi={a} x={540} y={760} s={0.7} pose="senala" gesto="habla" giro={0.3} f={f} />
    <Cabezas n={9} x0={30} x1={1050} y={1450} r={36} f={f * 2} brazos={0.45} /><Cabezas n={7} x0={50} x1={1030} y={1620} r={50} f={f * 2 + 8} brazos={0.4} /><Cabezas n={5} x0={90} x1={990} y={1800} r={68} f={f * 2 + 15} />
    {[210, 760].map((x, i) => <g key={x} transform={`rotate(${Math.sin(f / 8 + i) * 9} ${x} 1600)`}><rect x={x} y={1330} width={8} height={270} fill="#D5DBE5" /><Bandera pais={i ? 'es' : 'ue'} w={150} x={x + 8} y={1330} f={f + i * 9} ondea /></g>)}
  </g>
);
const PasillosCongreso: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro }) => (
  <g>
    <Fondo c1="#EADFC4" c2="#B8A57C" />{[0, 1, 2].map((i) => <g key={i} opacity={0.9}><path d={`M${60 + i * 130} 1330 V${620 + i * 70} Q${60 + i * 130} ${480 + i * 80} 540 ${480 + i * 80} Q${1020 - i * 130} ${480 + i * 80} ${1020 - i * 130} ${620 + i * 70} V1330Z`} fill={['#F4EBD4', '#E2D3AE', '#8E1C30'][i]} stroke="#C8A85A" strokeWidth={8} /></g>)}
    <Moqueta y={1330} c="#8E1C30" /><PS fi={a} x={540} y={850} s={0.8} pose="cuerpo" gesto="habla" f={f} />
    {[[90, 1180, 40], [980, 1200, -40], [250, 1330, 18], [840, 1340, -18]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(f / 10 + i) * 5}) rotate(${r})`}><rect x={-8} y={0} width={16} height={170} rx={8} fill="#2A2E38" /><rect x={-24} y={-70} width={48} height={78} rx={24} fill={['#D6304A', '#1F45B8', '#1E8E3E', '#F2C53D'][i]} /></g>)}
    <Cabezas n={5} x0={90} x1={990} y={1600} r={64} colores={['#1B1D22', '#26406E', '#3A3F4A', '#6E2233']} f={f} />{[230, 850].map((x) => <Camara key={x} x={x} y={1500} s={1.7} />)}{[0, 1].map((k) => <Flash key={k} x={[230, 850][k]} y={1470} f={f} k={k} />)}
  </g>
);
const PactoGobierno: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ministro, b = FIGURAS.diplomatica }) => (
  <g>
    <Fondo c1="#F4F1EA" c2="#CFC7B4" /><rect x={90} y={480} width={900} height={600} fill="#8A5A32" />{[0, 1, 2, 3].map((i) => <rect key={i} x={115 + i * 222} y={510} width={184} height={540} fill="none" stroke="#6B4423" strokeWidth={8} />)}
    <Mastil x={440} y={1240} pais="es" f={f} alto={660} w={150} /><PS fi={a} x={280} y={890} s={0.74} gesto="serio" giro={0.3} f={f} /><PS fi={b} x={800} y={890} s={0.74} gesto="serio" giro={-0.3} f={f + 9} />
    <MesaFrente x={40} y={1220} w={1000} h={330} c="#5C3B22" /><Papel x={190} y={1080} w={150} /><Papel x={740} y={1080} w={150} />
    {[330, 880].map((x, i) => <g key={x} transform={`translate(${x + Math.sin(f / 5 + i) * 10} ${1170}) rotate(35)`}><rect x={-6} y={-110} width={12} height={100} rx={5} fill="#13286B" /><path d="M-6 -10 L0 10 L6 -10Z" fill="#C8A85A" /></g>)}
  </g>
);
const ComisionInvestigacion: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.acusado }) => (
  <g>
    <Fondo c1="#5B6B84" c2="#26304A" /><rect x={0} y={480} width={W} height={430} fill="#7A5232" />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 122} y={480} width={6} height={430} fill="#5C3B22" />)}
    <Cabezas n={7} x0={100} x1={980} y={830} r={36} colores={['#26406E', '#6E2233', '#3A3F4A', '#2F5D50']} f={f} /><MesaFrente x={30} y={920} w={1020} h={130} c="#8A5A32" />
    <path d="M540 470 L240 1500 H840Z" fill="#FFF3C4" opacity={0.16} /><Moqueta y={1330} c="#1B2438" /><PS fi={a} x={540} y={1190} s={0.86} pose="mesa" gesto="tension" f={f} />
  </g>
);
const EstudioPodcast: React.FC<EscenaProps> = ({ f = 0, a = FIGURAS.ciudadano }) => (
  <g>
    <Fondo c1="#2A2440" c2="#0E0D16" />{Array.from({ length: 12 }).map((_, i) => { const x = 40 + (i % 4) * 255, y = 480 + Math.floor(i / 4) * 230; return <g key={i}><rect x={x} y={y} width={235} height={210} fill="#1A1826" stroke="#3A3650" strokeWidth={8} />{i % 3 === 0 ? <circle cx={x + 118} cy={y + 110} r={62} fill={['#E4702A', '#1F8A7A', '#D6304A', '#F2C53D'][i / 3]} /> : i % 3 === 1 ? <g>{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={x + 32 + k * 34} y={y + 60 + (k % 2) * 18} width={26} height={138 - (k % 2) * 18} fill={['#3B7DD8', '#C8A85A', '#8A1C2B', '#2F5D50', '#E9EDF2'][(k + i) % 5]} />)}</g> : <path d={`M${x + 118} ${y + 40} L${x + 180} ${y + 170} H${x + 56}Z`} fill="#5B4A9A" />}</g>; })}
    <path d="M30 474 H1050" stroke="#E45CC0" strokeWidth={10} opacity={0.6 + 0.3 * Math.sin(f / 14)} strokeLinecap="round" />
    <path d="M280 1420 V820 Q280 640 540 640 Q800 640 800 820 V1420Z" fill="#15161C" stroke="#D6304A" strokeWidth={12} /><PS fi={a} x={540} y={930} s={1.02} gesto="habla" f={f} />
    <rect x={0} y={1380} width={W} height={34} fill="#6B4423" /><rect x={0} y={1414} width={W} height={506} fill="#3A2616" />
    <path d="M-10 960 L210 1110 L300 1250" stroke="#2A2E38" strokeWidth={24} fill="none" strokeLinejoin="round" /><circle cx={210} cy={1110} r={20} fill="#8E97A6" /><rect x={262} y={1200} width={92} height={160} rx={40} fill="#14161B" stroke="#5B6B84" strokeWidth={6} /><path d="M270 1250 H346 M270 1280 H346 M270 1310 H346" stroke="#5B6B84" strokeWidth={5} />
    <rect x={770} y={1290} width={130} height={110} rx={14} fill="#E4702A" /><path d="M900 1312 q50 0 50 34 t-50 34" stroke="#E4702A" strokeWidth={16} fill="none" />
  </g>
);

const REC = 'Recreación genérica: con políticos reales, rotular «recreación» y no presentar como ocurrido algo que no conste.';
type Def = { nombre: string; c: React.FC<EscenaProps>; cat: 'INTERIOR' | 'ESCENA'; claves: string[]; emocion: string; funcion: string; registro: string; anim: string; aviso?: string };
const e = (nombre: string, c: React.FC<EscenaProps>, claves: string[], emocion: string, funcion: string, registro: string, anim: string): Def => ({ nombre, c, cat: 'ESCENA', claves: [...claves, 'política española', 'España'], emocion, funcion, registro, anim, aviso: REC });
export const ESCENAS_ES: Record<string, Def> = {
  DEBATE_INVESTIDURA: e('Debate de investidura en el Congreso', DebateInvestidura, ['investidura', 'tribuna', 'Congreso', 'discurso', 'candidato', 'debate'], 'solemnidad, expectación', 'Investiduras, debates y discursos desde la tribuna; el orador va en a.', 'mesa', 'El orador gesticula; acercar la cámara a la tribuna.'),
  VOTACION_CONGRESO: e('Votación en el Congreso con panel de luces', VotacionCongreso, ['votación', 'ley', 'mayoría absoluta', 'panel', 'escaños', 'decreto ley'], 'suspense', 'Aprobación o rechazo de leyes; las luces son de muestra.', 'mesa', 'Las luces del panel se encienden una a una con f.'),
  MOCION_CENSURA: e('Choque parlamentario o moción de censura', MocionCensura, ['moción de censura', 'choque', 'sesión de control', 'bronca', 'oposición'], 'enfrentamiento', 'Sesiones de control, mociones y rupturas; rivales en a y b.', 'mesa', 'El rayo late entre los dos; plano y contraplano.'),
  CARA_A_CARA_TV: e('Cara a cara electoral en televisión', CaraACara, ['debate electoral', 'cara a cara', 'televisión', 'campaña', 'candidatos'], 'competición', 'Debates electorales y comparación de dos programas.', 'marino', 'Focos que se mueven; alternar gesto de habla entre a y b.'),
  CONSULTAS_REY: e('Audiencia en palacio: ronda de consultas', ConsultasRey, ['Zarzuela', 'rey', 'ronda de consultas', 'artículo 99', 'audiencia', 'investidura'], 'protocolo', 'Ronda de consultas del artículo 99 de la Constitución.', 'mesa', 'Las dos figuras se acercan hasta darse la mano.'),
  JURA_CARGO: e('Jura o promesa del cargo', JuraCargo, ['jura', 'promesa', 'toma de posesión', 'ministro', 'Constitución'], 'solemnidad', 'Tomas de posesión y nombramientos.', 'mesa', 'Entrada lenta hacia el libro.'),
  CONSEJO_MINISTROS: e('Consejo de Ministros', ConsejoMinistros, ['Consejo de Ministros', 'Moncloa', 'Gobierno', 'real decreto', 'gabinete'], 'deliberación', 'Decisiones del Gobierno, decretos y remodelaciones.', 'gris', 'Recorrer la mesa hacia quien preside.'),
  NOCHE_ELECTORAL: e('Noche electoral en el balcón', NocheElectoral, ['noche electoral', 'victoria', 'balcón', 'resultados', 'confeti'], 'euforia', 'Resultados electorales y victorias.', 'marino', 'Confeti que cae y banderas que ondean.'),
  COLEGIO_ELECTORAL: e('Votar en un colegio electoral', ColegioElectoral, ['urna', 'votar', 'elecciones', 'colegio electoral', 'papeleta', 'sufragio'], 'participación', 'Elecciones, derecho de sufragio y participación.', 'gris', 'La papeleta entra en la urna con f.'),
  MITIN: e('Mitin de campaña', Mitin, ['mitin', 'campaña electoral', 'promesas', 'militantes', 'partido'], 'entusiasmo', 'Promesas de campaña y actos de partido.', 'marino', 'El público bota y las banderas se agitan.'),
  PASILLOS_CONGRESO: e('Declaraciones en los pasillos del Congreso', PasillosCongreso, ['canutazo', 'periodistas', 'pasillos', 'declaraciones', 'micrófonos'], 'presión mediática', 'Reacciones, declaraciones y polémicas del día.', 'mesa', 'Los micrófonos se acercan; flashes con f.'),
  PACTO_GOBIERNO: e('Firma de un pacto de gobierno', PactoGobierno, ['pacto', 'coalición', 'acuerdo de gobierno', 'negociación', 'socios'], 'acuerdo', 'Pactos y coaliciones entre partidos; firmantes en a y b.', 'mesa', 'Las plumas se mueven a la vez.'),
  COMISION_INVESTIGACION: e('Comparecencia en una comisión de investigación', ComisionInvestigacion, ['comisión de investigación', 'comparecencia', 'interrogatorio', 'Senado', 'corrupción'], 'tensión', 'Comparecencias parlamentarias; no equivale a un juicio.', 'cierre', 'El foco se cierra sobre quien comparece.'),
  ESTUDIO_PODCAST: e('Estudio de pódcast', EstudioPodcast, ['pódcast', 'entrevista', 'estudio', 'micrófono', 'streaming', 'humor'], 'cercanía, humor', 'Entrevistas informales, piezas de humor y redes.', 'cierre', 'Neón que late y boca animada.'),
};
