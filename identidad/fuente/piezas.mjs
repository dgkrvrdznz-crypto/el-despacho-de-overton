// Fuente única del universo gráfico de El Despacho de Overton.
// Cada pieza se dibuja aquí una sola vez; scripts/identidad.mjs genera a partir
// de este archivo los SVG sueltos, el sprite de iconos y los fondos.
// Reglas: ninguna letra dentro de un dibujo, colores solo por variable,
// trazos de 1,5 / 2 / 4 en la retícula de 120, ángulos de 0, 45 y 90 grados.

// ---------- colores ----------
// Nombre corto en la fuente -> variable CSS pública -> [claro, oscuro]
export const COLORES = {
  p:   ['papel',        '#EAE7DC', '#0B1838'],
  p2:  ['papel-2',      '#E1DDD0', '#12224A'],
  i:   ['tinta',        '#0B1838', '#EAE7DC'],
  m:   ['gris',         '#8A8E98', '#5D6A88'],
  a:   ['azul-inst',    '#15286C', '#EAE7DC'],
  b:   ['azul',         '#3D5BC9', '#8EA2EC'],
  g:   ['oro',          '#CAA328', '#CAA328'],
  t:   ['tinte',        '#C9D0E6', '#20346A'],
  fld: ['campo',        '#15286C', '#3D5BC9'],
  lac: ['lacre',        '#A3352E', '#D2675C'],
  bur: ['burdeos',      '#6E2233', '#B8697A'],
  ter: ['terracota',    '#B5553A', '#D98666'],
  ver: ['verde',        '#2F5D50', '#6FAE96'],
  piz: ['pizarra',      '#5B6B84', '#9AA8C2'],
  est: ['estrasburgo',  '#A9B4C8', '#3A4C78'],
  ocr: ['ocre',         '#D9A441', '#E2B458'],
  pie: ['piedra',       '#8C877C', '#9A9587'],
  sil: ['silicio',      '#0E6B6F', '#5CBDB6'],
};

// ---------- primitivas ----------
const r2 = n => Math.round(n * 100) / 100;
const R = (x, y, w, h, a = '') => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" ${a}/>`;
const L = (x1, y1, x2, y2, a = '') => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" ${a}/>`;
const C = (cx, cy, r, a = '') => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" ${a}/>`;
const P = (d, a = '') => `<path d="${d}" ${a}/>`;
const F = v => `fill="var(--${v})" stroke="none"`;
const S = (v, w) => `stroke="var(--${v})"` + (w != null ? ` stroke-width="${w}"` : '');
const W = w => `stroke-width="${w}"`;
const rng = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const lcg = s => () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);

function hemi(cx, cy, radii, dot, blocs) {
  const tot = blocs.reduce((a, b) => a + b[0], 0), sr = radii.reduce((a, b) => a + b, 0);
  const pts = [];
  radii.forEach(r => { const n = Math.round(tot * r / sr); for (let i = 0; i < n; i++) { const a = Math.PI * (1 - i / (n - 1)); pts.push({ a, x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) }); } });
  pts.sort((p, q) => q.a - p.a);
  let s = '', k = 0, acc = blocs[0][0];
  pts.forEach((p, i) => { while (i >= acc && k < blocs.length - 1) { k++; acc += blocs[k][0]; } s += C(p.x, p.y, dot, F(blocs[k][1])); });
  return s;
}

// ---------- símbolo ----------
const BARS = [5, 21, 37, 53, 69, 85, 101];
const marco = () => BARS.map((x, i) => (i >= 3 && i <= 5) ? R(x, 36, 6, 48, F('i')) : R(x + .75, 36.75, 4.5, 46.5, W(1.5))).join('') + R(48, 28, 48, 64, S('b', 4));
// Simétrica sobre x=16: tres barras macizas dentro, una gris a cada lado, separación de 1,5 con el canto exterior del marco.
const marcoReducido = () => R(1.5, 10, 2.5, 12, F('m')) + R(9.5, 10, 3, 12, F('i')) + R(14.5, 10, 3, 12, F('i')) + R(19.5, 10, 3, 12, F('i')) + R(28, 10, 2.5, 12, F('m')) + R(6.5, 7, 19, 18, S('b', 2));

const EU = [['SE',5,0],['FI',6,0],['EE',7,0],['IE',1,1],['NL',3,1],['DK',4,1],['LV',7,1],['BE',3,2],['DE',4,2],['PL',5,2],['LT',6,2],['FR',2,3],['LU',3,3],['CZ',4,3],['SK',5,3],['PT',0,4],['ES',1,4],['AT',4,4],['HU',5,4],['RO',6,4],['IT',3,5],['SI',4,5],['HR',5,5],['BG',6,5],['MT',3,6],['GR',6,6],['CY',7,6]];
export const CARTOGRAMA = EU; // posiciones (columna, fila) para poner las siglas como texto HTML

const books = [[8,62],[12,74],[6,58],[10,70],[14,80],[7,66],[11,72],[9,60]];
const VN = '0 0 320 180';
const V = '0 0 120 120';

// Cada pieza: familia, nombre de archivo, título, viewBox, trazo por defecto, dibujo y uso.
export const PIEZAS = [
  // MARCA
  { fam: 'marca', id: 'el-marco', t: 'El marco', vb: V, d: marco, uso: 'Símbolo principal. Tamaños de 48 px en adelante.', icono: false },
  { fam: 'marca', id: 'el-marco-reducido', t: 'El marco (reducido)', vb: '0 0 32 32', sw: 1, d: marcoReducido, uso: 'Favicon, cabecera y cualquier uso por debajo de 48 px.', icono: true },
  { fam: 'marca', id: 'firma-cierre', t: 'Firma de cierre', vb: V, d: () => R(38,26,44,68,S('b',10)) + R(53,42,14,36,F('i')), uso: 'Final del último párrafo de cada análisis. Trazo grueso para que se lea al tamaño del texto.', icono: true },

  // DERECHO
  { fam: 'derecho', id: 'ponderacion', t: 'Ponderación', vb: V, d: () => `<g transform="rotate(6.5 60 61)">${L(14,61,106,61,W(2.5))+R(20,35,26,26)+R(86,47,14,14,F('b'))}</g>`+P('M60 61 L49 84 H71 Z')+L(38,90,82,90,W(1.2)), uso: 'Conflictos de derechos, sentencias constitucionales. Opinión y debates.' },
  { fam: 'derecho', id: 'piramide-normativa', t: 'Pirámide normativa', vb: V, d: () => rng(5, i => { const w = 20 + i * 16; return R(60 - w / 2, 30 + i * 12, w, 8, i === 0 ? F('g') : W(1.6)); }), uso: 'Jerarquía normativa, primacía del derecho de la UE.' },
  { fam: 'derecho', id: 'esfera-protegida', t: 'Esfera protegida', vb: V, d: () => R(34,34,52,52,W(2.5))+C(60,60,7,F('lac'))+L(60,8,60,24)+P('M55 19 L60 25 L65 19')+L(8,60,24,60)+P('M19 55 L25 60 L19 65')+L(112,60,96,60)+P('M101 55 L95 60 L101 65'), uso: 'Derechos fundamentales.' },
  { fam: 'derecho', id: 'dialogo-prejudicial', t: 'Diálogo prejudicial', vb: V, d: () => L(8,96,112,96,S('m',1))+R(14,72,24,24)+R(80,48,30,48)+rng(3,i=>L(88+i*7,58,88+i*7,86,W(1.4)))+P('M27 68 Q58 8 92 44',`stroke-dasharray="4 3" ${W(1.6)}`)+P('M86 38 L92 44 L84 46',W(1.6))+P('M92 102 Q60 120 27 102',S('g',2.2))+P('M34 98 L27 102 L33 108',S('g',2.2)), uso: 'Cuestiones prejudiciales, Derecho europeo.' },
  { fam: 'derecho', id: 'instancias', t: 'Instancias', vb: V, d: () => P('M16 96 H44 V74 H72 V52 H100 V96 Z',W(2))+R(26,84,8,8,W(1.4))+R(54,62,8,8,W(1.4))+R(82,40,10,10,F('g')), uso: 'Recorrido de un caso, recursos.' },
  { fam: 'derecho', id: 'sala-de-vistas', t: 'Sala de vistas', vb: V, d: () => R(18,28,84,10,F('i'))+R(46,18,28,10,F('b'))+R(24,70,22,12,W(2.5))+R(74,70,22,12,W(2.5))+L(60,46,60,90,`${S('m',1.5)} stroke-dasharray="4 4"`)+L(12,100,108,100,S('m',1.5)), uso: 'Símbolo de la sección Sentencias: planta de una sala, con el estrado del tribunal arriba y las dos partes abajo.' },
  { fam: 'derecho', id: 'diario-oficial', t: 'Diario oficial', vb: V, d: () => P('M30 18 H78 L92 32 V102 H30 Z',W(1.6))+P('M78 18 V32 H92',W(1.2))+L(40,34,66,34,W(3))+rng(6,i=>L(40,46+i*6,i===5?62:82,46+i*6,W(1.2)))+`<g transform="rotate(-12 82 90)">${C(82,90,15,S('lac',2))+C(82,90,11,S('lac',1))+L(74,90,90,90,S('lac',1.5))}</g>`, uso: 'Símbolo de la sección Directivas; publicación en BOE o DOUE.' },

  // INSTITUCIONES
  { fam: 'instituciones', id: 'hemiciclo', t: 'Hemiciclo', vb: '0 0 200 110', d: () => hemi(100,100,[34,45.2,56.4,67.6,78.8,90],2.8,[[18,'bur'],[24,'ter'],[10,'ver'],[30,'b'],[22,'piz'],[13,'ocr']])+L(60,104,140,104,S('m',1)), uso: 'Votaciones del Parlamento. Composición de ejemplo: para datos reales se genera con los escaños de cada grupo.' },
  { fam: 'instituciones', id: 'voto', t: 'Voto', vb: V, d: () => R(30,18,60,84,W(1.6))+L(40,30,78,30,W(3))+[46,62,78].map(y=>R(38,y,9,9,W(1.4))+L(54,y+4.5,82,y+4.5,W(1.2))).join('')+P('M36 59 Q42 66 49 73',S('b',2.6))+P('M48 59 Q43 66 37 72',S('b',2.6)), uso: 'Símbolo de Pregunta del día; elecciones y referendos.' },
  { fam: 'instituciones', id: 'tres-poderes', t: 'Tres poderes', vb: V, d: () => R(18,40,20,48)+P('M18 40 A10 10 0 0 1 38 40')+R(50,40,20,48)+R(48,33,24,6,F('i'))+R(82,40,20,48)+P('M82 40 L92 30 L102 40')+L(10,96,110,96,S('g',3)), uso: 'Separación de poderes, Estado de derecho.' },
  { fam: 'instituciones', id: 'doble-mayoria', t: 'Doble mayoría', vb: '0 0 220 64', d: () => rng(27,i=>R(10+i*7.4,8,5.8,14,i<15?F('i'):W(.8)))+L(10+200*.55,2,10+200*.55,28,S('g',1.6))+R(10,40,200,14,W(.8))+R(10,40,200*.65,14,F('b'))+L(10+200*.65,34,10+200*.65,60,S('g',1.6)), uso: 'Votaciones del Consejo. Las etiquetas «Estados 55 %» y «Población 65 %» van como texto de la página.' },
  { fam: 'instituciones', id: 'unanimidad', t: 'Unanimidad', vb: V, d: () => rng(27,i=>{const x=8+(i%9)*12,y=42+Math.floor(i/9)*12;return i===15?R(x+.7,y+.7,7.6,7.6,S('lac',1.4))+P(`M${x+1} ${y+1} L${x+8} ${y+8}`,S('lac',1.4)):R(x,y,9,9,F('i'))}), uso: 'Veto, política exterior, fiscalidad.' },

  // EUROPA
  { fam: 'europa', id: 'cartograma', t: 'Cartograma de la Unión', vb: '0 0 240 210', d: () => EU.map(([c,x,y])=>R(4+x*29,4+y*29,26,26,c==='ES'?F('b'):F('t'))).join(''), uso: 'Bloque Derecho europeo. Las siglas de país se superponen como texto HTML (ver CARTOGRAMA en la fuente). El país destacado se cambia con la clase o en el generador.' },
  { fam: 'europa', id: 'red-institucional', t: 'Red institucional', vb: '0 0 200 130', d: () => L(40,40,160,40,W(1.6))+L(100,40,40,100,W(1.6))+L(100,40,160,100,W(1.6))+[[40,40,0],[160,40,0],[100,40,1],[40,100,0],[160,100,0]].map(([x,y,h])=>R(x-9,y-9,18,18,h?F('i'):F('p'))+(h?'':R(x-9,y-9,18,18,W(1.6)))).join(''), uso: 'Cómo se hace una norma europea. Nodos: Parlamento, Comisión (centro), Consejo, TJUE, BCE; los nombres como texto HTML.' },
  { fam: 'europa', id: 'tratado', t: 'Tratado', vb: V, d: () => R(32,16,56,74,F('p'))+R(32,16,56,74,W(1.4))+R(26,22,56,74,F('p'))+R(26,22,56,74,W(1.8))+rng(5,i=>L(34,34+i*7,i===4?58:74,34+i*7,W(1.2)))+L(68,78,58,108,S('lac',3))+L(74,78,84,108,S('lac',3))+C(70,78,12,F('lac'))+C(70,78,7.5,S('p',1.2)), uso: 'Símbolo de Medio ambiente (acuerdos); tratados internacionales.' },

  // CULTURA
  { fam: 'cultura', id: 'texto-glosado', t: 'Texto glosado', vb: V, d: () => R(40,22,40,76,W(1.6))+R(48,32,6,6,F('lac'))+rng(7,i=>L(48,44+i*7,i===6?64:72,44+i*7,W(2.2)))+rng(3,i=>L(16,30+i*7,i===2?26:32,30+i*7,W(1.4)))+rng(3,i=>L(88,66+i*7,i===2?98:104,66+i*7,W(1.4))), uso: 'Símbolo del Glosario: un texto en el centro con sus glosas en los márgenes.' },
  { fam: 'cultura', id: 'biblioteca', t: 'Biblioteca', vb: V, d: () => { let x = 16, s = ''; books.forEach((b, i) => { s += R(x,100-b[1],b[0],b[1],i===4?F('bur'):W(1.4)); if(i===1) s += R(x,100-b[1]+10,b[0],4,F('g')); if(i===3||i===6) s += L(x,100-b[1]+8,x+b[0],100-b[1]+8,W(1))+L(x,100-b[1]+12,x+b[0],100-b[1]+12,W(1)); x += b[0]+2; }); return s+`<g transform="rotate(-16 ${x} 100)">${R(x,30,10,70,W(1.4))}</g>`+L(10,100,110,100,W(1.6)); }, uso: 'Símbolo de Otros; lecturas y bibliografía.' },
  { fam: 'cultura', id: 'hemeroteca', t: 'Hemeroteca', vb: V, d: () => R(18,18,84,84,W(1.6))+L(28,30,92,30,W(4))+L(28,36,92,36,W(.8))+L(28,38.5,92,38.5,W(.8))+L(28,46,80,46,W(3))+R(76,52,16,14,F('t'))+rng(11,i=>L(28,54+i*4,48,54+i*4,W(1))+L(52,54+i*4,72,54+i*4,W(1)))+rng(7,i=>L(76,70+i*4,92,70+i*4,W(1))), uso: 'Lámina neutra de Noticias cuando no se reconoce el tema.' },

  // INSTRUMENTOS (bases sin texto; las etiquetas van en HTML)
  { fam: 'instrumentos', id: 'indicador-overton', t: 'Indicador Overton', vb: '0 0 360 40', d: () => L(30,20,330,20,S('m',1.2))+rng(6,i=>L(30+i*60,14,30+i*60,26,W(1.4)))+R(120,6,180,28,S('b',3))+C(210,20,6,F('g')), uso: 'Escala de seis grados (Impensable, Radical, Aceptable, Sensata, Popular, Política). Marco y punto se colocan por CSS en la fase 2.' },
  { fam: 'instrumentos', id: 'procedimiento', t: 'Estado del procedimiento', vb: '0 0 360 44', d: () => L(40,22,320,22,S('m',1))+[0,1,2,3,4,5].map(i=>{const x=40+i*56;return i===2?R(x-9,17,7,7,F('b'))+R(x+2,17,7,7,F('b'))+R(x-3.5,8,7,7,F('b')):R(x-8,14,16,16,i<2?F('i'):i===3?S('b',2):W(1.4))}).join(''), uso: 'Propuesta, 1.ª lectura, Trílogo, Adopción, DOUE, En vigor; etiquetas en HTML.' },
  { fam: 'instrumentos', id: 'fuente-primaria', t: 'Fuente primaria', vb: '0 0 40 40', sw: 1.6, d: () => R(4,4,32,32,W(2))+R(9,9,22,22,W(1))+R(16,16,8,8,F('i')), uso: 'Dato tomado de la fuente original (sentencia, norma, nota oficial).', icono: true },
  { fam: 'instrumentos', id: 'fuente-secundaria', t: 'Fuente secundaria', vb: '0 0 40 40', sw: 1.6, d: () => R(4,4,32,32,W(1.6))+R(16,16,8,8,W(1.4)), uso: 'Dato tomado de prensa o de otro análisis.', icono: true },
  { fam: 'instrumentos', id: 'por-verificar', t: 'Por verificar', vb: '0 0 40 40', sw: 1.6, d: () => R(4,4,32,32,`stroke-dasharray="4 3" ${S('lac',1.6)}`)+C(20,20,3,F('lac')), uso: 'Dato pendiente de comprobación.', icono: true },

  // EDITORIAL: pictogramas de tipo de pieza (retícula 24)
  ...[
    ['analisis','Análisis',R(4,4,16,16)+P('M12 4V20M12 12H20')],
    ['noticia','Noticia',L(3,12,21,12)+C(7,12,2.5,F('i'))+L(3,7,14,7)+L(10,17,19,17)],
    ['entrevista','Entrevista',R(3.75,4.75,10,10)+R(10,9,10.5,10.5,F('i'))],
    ['debate','Debate',P('M10 5H4V19H10M14 5H20V19H14')],
    ['glosario','Glosario',L(4,6,11,6,W(3))+L(4,11,20,11)+L(4,15,20,15)+L(4,19,14,19)],
    ['opinion','Opinión',L(6,4,6,20)+L(10,7,20,7)+L(10,11,20,11)+L(10,15,17,15)],
    ['ia','IA y Trabajo',rng(3,i=>R(3.5,5+i*5.5,3,3,F('i')))+R(11.75,3.75,8.5,16.5)+R(14,6.5,4,4,F('i'))+R(14,12.5,4,5,F('i'))],
  ].map(([id,t,d])=>({ fam:'editorial', id:'tipo-'+id, t:'Tipo de pieza: '+t, vb:'0 0 24 24', sw:1.5, d:()=>d, uso:'Meta de tarjetas y artículos, menús, buscador. Mínimo 16 px.', icono:true })),

  // TRABAJO Y TECNOLOGÍA (sección IA y Trabajo)
  { fam: 'trabajo', id: 'ia-y-trabajo', t: 'IA y trabajo', vb: V, d: () => rng(16,k=>{const i=k%4,j=Math.floor(k/4);return R(12+i*12,30+j*12,8,8,(i+j===3||k===5)?F('i'):W(1.4))})+L(60,54,70,54,S('m',1.5))+R(76,32,32,44,S('b',3))+R(85,40,14,14,F('sil'))+R(82,58,20,12,F('i'))+L(10,90,110,90,W(2))+L(10,96,74,96,S('m',1)), uso: 'Símbolo de la sección IA y Trabajo: la matriz del algoritmo a la izquierda y, dentro del marco de la ley, la persona que trabaja.' },
  { fam: 'trabajo', id: 'calendario-aplicacion', t: 'Calendario de aplicación', vb: '0 0 360 44', d: () => L(20,22,340,22,S('m',1.2))+[0,1,2,3,4,5].map(i=>{const x=20+i*64;return i<3?R(x-7,15,14,14,F('i')):i===3?R(x-8,14,16,16,F('sil')):R(x-7,15,14,14,W(1.4))}).join(''), uso: 'Hitos del Reglamento de IA; las fechas y los nombres van como texto HTML.' },

  // NOTICIAS (láminas 16:9)
  { fam: 'noticias', id: 'comercio', t: 'Comercio y aranceles', vb: VN, d: () => R(0,0,320,180,F('p2'))+[[20,112,'ter'],[78,112,'piz'],[136,112,'ocr'],[40,88,'piz'],[98,88,'b'],[60,64,'ter']].map(([x,y,c])=>R(x,y,56,22,F(c))+rng(7,i=>L(x+7+i*7,y+3,x+7+i*7,y+19,S('p',.8)))).join('')+L(0,134,320,134,W(1.5))+R(214,56,8,78,F('i'))+R(222,66,98,10,F('p'))+rng(5,i=>R(222+i*20,66,10,10,F('lac')))+R(222,66,98,10,W(1.2)), uso: 'Política comercial, aranceles.' },
  { fam: 'noticias', id: 'energia', t: 'Energía y clima', vb: VN, d: () => R(0,0,320,180,F('p2'))+C(220,128,66,F('ocr'))+R(0,128,320,52,F('fld'))+rng(9,i=>P(`M${20+i*34} 176 L${32+i*34} 140 L${56+i*34} 140 L${44+i*34} 176`,S('p',1.2)))+L(0,158,320,158,S('p',.8))+L(80,128,80,52,W(2))+L(80,52,80,22,W(1.6))+L(80,52,106,66,W(1.6))+L(80,52,54,66,W(1.6))+C(80,52,2.5,F('i')), uso: 'Transición energética, clima, Pacto Verde.' },
  { fam: 'noticias', id: 'migracion', t: 'Migración y fronteras', vb: VN, d: () => { const r = lcg(11); let s = R(0,0,320,180,F('p2'))+R(0,0,172,180,F('t')); for (let k=0;k<70;k++){const x=r()*160+4,y=30+r()*120+(x-80)*.15;s+=R(x,y,6,6,F(k%9?'i':'b'))} for (let k=0;k<12;k++){const x=180+r()*120,y=60+r()*70;s+=R(x,y,6,6,F('i'))} return s+L(172,0,172,180,`stroke-dasharray="7 5" ${W(2)}`); }, uso: 'Asilo, migración, fronteras exteriores.' },
  { fam: 'noticias', id: 'sentencia', t: 'Sentencia', vb: VN, d: () => R(0,0,320,180,F('fld'))+P('M96 180 V96 A64 64 0 0 1 224 96 V180 Z',F('p'))+L(160,16,160,180,S('g',3))+R(146,160,8,20,F('i')), uso: 'Sentencias del TJUE, del TEDH y del Constitucional.' },
  { fam: 'noticias', id: 'elecciones', t: 'Elecciones', vb: VN, d: () => R(0,0,320,180,F('p'))+hemi(160,214,[90,112,134,156,178,200],6,[[30,'bur'],[44,'ter'],[16,'ver'],[58,'b'],[40,'piz'],[22,'ocr']]), uso: 'Elecciones europeas y nacionales, votaciones.' },
  { fam: 'noticias', id: 'diplomacia', t: 'Diplomacia', vb: VN, d: () => R(0,0,320,180,F('p2'))+R(40,58,240,72,`rx="36" ${F('ver')}`)+rng(7,i=>R(66+i*28,44,14,8,F('i'))+R(66+i*28,136,14,8,F('i')))+R(22,86,8,16,F('g'))+R(290,86,8,16,F('g'))+R(70,84,26,20,F('p'))+R(224,84,26,20,F('p')), uso: 'Cumbres, OTAN, ONU, Consejo Europeo.' },
  { fam: 'noticias', id: 'economia', t: 'Economía y tipos', vb: VN, d: () => R(0,0,320,180,F('p'))+rng(9,i=>L(0,20+i*20,320,20+i*20,S('m',.5)))+rng(16,i=>L(i*20+10,0,i*20+10,180,S('m',.5)))+P('M0 140 H60 V120 H110 V90 H170 V70 H230 V100 H320',S('b',5))+C(250,58,40,S('g',3))+C(250,58,32,S('g',1)), uso: 'BCE, tipos de interés, inflación, presupuestos.' },
  { fam: 'noticias', id: 'datos', t: 'Datos y privacidad', vb: VN, d: () => { const r = lcg(5); let s = R(0,0,320,180,F('p2')); for (let y=0;y<11;y++) for (let x=0;x<20;x++) s += R(4+x*16,4+y*16,12,12,F(r()<.14?'i':'t')); return s+R(130,50,116,84,S('b',4)); }, uso: 'RGPD, inteligencia artificial, regulación digital.' },

  // FORO
  ...[
    ['oyente','Oyente',R(10.5,7,3,10,W(1))],
    ['interviniente','Interviniente',R(10.5,7,3,10,F('i'))],
    ['ponente','Ponente',R(6.5,7,3,10,F('i'))+R(10.5,7,3,10,F('i'))+R(14.5,7,3,10,F('i'))],
    ['relator','Relator',R(7,8,2.5,8,F('i'))+R(10.75,8,2.5,8,F('i'))+R(14.5,8,2.5,8,F('i'))+R(5,5.5,14,13,S('b',1.6))],
    ['firma-invitada','Firma invitada',R(7,8,2.5,8,F('i'))+R(10.75,8,2.5,8,F('i'))+R(14.5,8,2.5,8,F('i'))+R(5,5.5,14,13,S('b',1.6))+C(19,5,2.4,F('g'))],
  ].map(([id,t,d])=>({ fam:'foro', id:'insignia-'+id, t:'Insignia: '+t, vb:'0 0 24 24', sw:1, d:()=>R(2.5,2.5,19,19,S('m',1))+d, uso:'Junto al nombre en el foro. Tamaño 16 a 24 px.', icono:true })),
  { fam:'foro', id:'insignia-presidencia', t:'Insignia: Presidencia de sala', vb:'0 0 24 24', sw:1, d:()=>R(2,2,20,20,F('i'))+R(7,8,2.5,8,F('p'))+R(10.75,8,2.5,8,F('p'))+R(14.5,8,2.5,8,F('p'))+R(5,5.5,14,13,S('g',1.6)), uso:'Moderación. Tamaño 16 a 24 px.', icono:true },
  { fam:'foro', id:'distintivo-primera', t:'Distintivo: Primera intervención', vb:'0 0 40 40', sw:1.4, d:()=>R(8,8,24,24,W(1.4))+R(18,13,4,14,F('g')), uso:'Perfil del miembro.', icono:true },
  { fam:'foro', id:'distintivo-fuente', t:'Distintivo: Fuente aportada', vb:'0 0 40 40', sw:1.4, d:()=>R(8,8,24,24,W(1.4))+P('M15 13H22L26 17V28H15Z',W(1.2))+L(18,21,23,21,W(1))+L(18,24,23,24,W(1)), uso:'Perfil del miembro.', icono:true },
  { fam:'foro', id:'distintivo-cambie-de-opinion', t:'Distintivo: Cambié de opinión', vb:'0 0 40 40', sw:1.4, d:()=>R(5,9,20,22,`stroke-dasharray="2.5 2" ${S('m',1.2)}`)+R(15,9,20,22,S('b',2))+R(23,14,4,12,F('i')), uso:'Perfil del miembro.', icono:true },
  ...[
    ['conforme','Conforme',P('M5 9H19M5 15H19')],
    ['disiente','Disiente',P('M5 9H19M5 15H19M15.5 4.5L8.5 19.5')],
    ['matiza','Matiza',P('M4.5 9.5q3.6-3.4 7.4 0t7.6 0M4.5 15.5q3.6-3.4 7.4 0t7.6 0')],
    ['pregunta','Pregunta',C(12,5,1.4,F('i'))+P('M12 9V12.5C12 14.5 8 14.8 8 17.2C8 19.6 10.5 20.5 12.5 20C14 19.6 15.5 18.6 16 17')],
    ['fuente','Aporta fuente',P('M7 4H14L18 8V20H7Z')+P('M14 4V8H18')+L(10,13,15,13)+L(10,16,15,16)],
    ['dato','Aporta dato',L(4,20,20,20)+R(6,13,3,7,F('i'))+R(11,9,3,11,F('i'))+R(16,5,3,15,F('i'))],
  ].map(([id,t,d])=>({ fam:'foro', id:'argumento-'+id, t:'Argumento: '+t, vb:'0 0 24 24', sw:1.6, d:()=>d, uso:'Al responder en el foro, siempre con su nombre escrito al lado.', icono:true })),
  ...[
    ['responder','Responder',P('M10 6 L4 12 L10 18M4 12 H14 Q20 12 20 18')],
    ['citar','Citar',P('M5 5V19M9 8H19M9 12H19M9 16H15')],
    ['guardar','Guardar',P('M6 4H18V20L12 15L6 20Z')],
    ['denunciar','Denunciar',P('M6 21V4H17L14.5 8L17 12H6')],
  ].map(([id,t,d])=>({ fam:'foro', id:'accion-'+id, t:'Acción: '+t, vb:'0 0 24 24', sw:1.5, d:()=>d, uso:'Barra de acciones de cada mensaje, con su nombre escrito al lado.', icono:true })),

  // ABSTRACTA (imágenes para compartir)
  { fam:'abstracta', id:'asimetria', t:'Asimetría', vb:V, d:()=>R(22,16,62,62,F('i'))+rng(5,i=>R(22+i*14,88,8,8,i===3?F('g'):W(1.4))), uso:'Imagen para compartir: poder, grandes potencias.' },
  { fam:'abstracta', id:'friccion', t:'Fricción', vb:V, d:()=>P('M10 36 L54 60 L10 84 Z',F('i'))+P('M110 36 L66 60 L110 84 Z',F('lac')), uso:'Imagen para compartir: conflictos, bloqueos.' },
  { fam:'abstracta', id:'interseccion', t:'Intersección', vb:V, d:()=>R(16,22,56,56,'class="ov" '+F('est'))+R(46,32,56,56,'class="ov" '+F('ocr'))+R(30,48,56,56,'class="ov" '+F('ter')), uso:'Imagen para compartir: acuerdos, coaliciones.' },
  { fam:'abstracta', id:'reforma', t:'Reforma', vb:V, d:()=>[0,2.5,5,7.5,9].map((rx,i)=>R(4+i*23,51,18,18,`rx="${rx}" `+(i===4?F('b'):W(1.6)))).join(''), uso:'Imagen para compartir: reformas, cambios legislativos.' },
];

// ---------- banderas (proporciones y colores oficiales; sin escudo) ----------
export const BANDERAS = {
  eu: { n:'Unión Europea', r:[300,200], d:()=>{ const star=(cx,cy,r)=>{let d='';for(let k=0;k<10;k++){const rr=k%2?r*.381966:r;const a=-Math.PI/2+k*Math.PI/5;d+=(k?'L':'M')+r2(cx+rr*Math.cos(a))+' '+r2(cy+rr*Math.sin(a))}return d+'Z'}; return R(0,0,300,200,'fill="#003399"')+rng(12,k=>{const a=k*Math.PI/6;return P(star(150+66.667*Math.sin(a),100-66.667*Math.cos(a),11.111),'fill="#FFCC00"')}); } },
  es: { n:'España (sin escudo, uso civil)', r:[3,2], d:()=>R(0,0,3,2,'fill="#AA151B"')+R(0,.5,3,1,'fill="#F1BF00"') },
  fr: { n:'Francia', r:[3,2], d:()=>R(0,0,1,2,'fill="#000091"')+R(1,0,1,2,'fill="#FFFFFF"')+R(2,0,1,2,'fill="#E1000F"') },
  de: { n:'Alemania', r:[5,3], d:()=>R(0,0,5,1,'fill="#000000"')+R(0,1,5,1,'fill="#DD0000"')+R(0,2,5,1,'fill="#FFCE00"') },
  it: { n:'Italia', r:[3,2], d:()=>R(0,0,1,2,'fill="#008C45"')+R(1,0,1,2,'fill="#F4F5F0"')+R(2,0,1,2,'fill="#CD212A"') },
  nl: { n:'Países Bajos', r:[3,2], d:()=>R(0,0,3,.6667,'fill="#AE1C28"')+R(0,.6667,3,.6667,'fill="#FFFFFF"')+R(0,1.3333,3,.6667,'fill="#21468B"') },
  be: { n:'Bélgica', r:[15,13], d:()=>R(0,0,5,13,'fill="#000000"')+R(5,0,5,13,'fill="#FDDA24"')+R(10,0,5,13,'fill="#EF3340"') },
  ie: { n:'Irlanda', r:[2,1], d:()=>R(0,0,.6667,1,'fill="#169B62"')+R(.6667,0,.6667,1,'fill="#FFFFFF"')+R(1.3333,0,.6667,1,'fill="#FF883E"') },
  at: { n:'Austria', r:[3,2], d:()=>R(0,0,3,2,'fill="#C8102E"')+R(0,.6667,3,.6667,'fill="#FFFFFF"') },
  pl: { n:'Polonia', r:[8,5], d:()=>R(0,0,8,2.5,'fill="#FFFFFF"')+R(0,2.5,8,2.5,'fill="#DC143C"') },
  se: { n:'Suecia', r:[16,10], d:()=>R(0,0,16,10,'fill="#006AA7"')+R(5,0,2,10,'fill="#FECC00"')+R(0,4,16,2,'fill="#FECC00"') },
  dk: { n:'Dinamarca', r:[37,28], d:()=>R(0,0,37,28,'fill="#C8102E"')+R(12,0,4,28,'fill="#FFFFFF"')+R(0,12,37,4,'fill="#FFFFFF"') },
  fi: { n:'Finlandia', r:[18,11], d:()=>R(0,0,18,11,'fill="#FFFFFF"')+R(5,0,3,11,'fill="#002F6C"')+R(0,4,18,3,'fill="#002F6C"') },
  gr: { n:'Grecia', r:[27,18], d:()=>rng(9,i=>R(0,i*2,27,2,`fill="${i%2?'#FFFFFF':'#0D5EAF'}"`))+R(0,0,10,10,'fill="#0D5EAF"')+R(4,0,2,10,'fill="#FFFFFF"')+R(0,4,10,2,'fill="#FFFFFF"') },
  lu: { n:'Luxemburgo', r:[5,3], d:()=>R(0,0,5,1,'fill="#EF3340"')+R(0,1,5,1,'fill="#FFFFFF"')+R(0,2,5,1,'fill="#00A3E0"') },
  ee: { n:'Estonia', r:[11,7], d:()=>R(0,0,11,2.3333,'fill="#0072CE"')+R(0,2.3333,11,2.3334,'fill="#000000"')+R(0,4.6667,11,2.3333,'fill="#FFFFFF"') },
  lv: { n:'Letonia', r:[20,10], d:()=>R(0,0,20,10,'fill="#9E3039"')+R(0,4,20,2,'fill="#FFFFFF"') },
  lt: { n:'Lituania', r:[5,3], d:()=>R(0,0,5,1,'fill="#FDB913"')+R(0,1,5,1,'fill="#006A44"')+R(0,2,5,1,'fill="#C1272D"') },
  hu: { n:'Hungría', r:[2,1], d:()=>R(0,0,2,.3333,'fill="#CE2939"')+R(0,.3333,2,.3334,'fill="#FFFFFF"')+R(0,.6667,2,.3333,'fill="#477050"') },
  bg: { n:'Bulgaria', r:[5,3], d:()=>R(0,0,5,1,'fill="#FFFFFF"')+R(0,1,5,1,'fill="#00966E"')+R(0,2,5,1,'fill="#D62612"') },
  ro: { n:'Rumanía', r:[3,2], d:()=>R(0,0,1,2,'fill="#002B7F"')+R(1,0,1,2,'fill="#FCD116"')+R(2,0,1,2,'fill="#CE1126"') },
  cz: { n:'Chequia', r:[6,4], d:()=>R(0,0,6,2,'fill="#FFFFFF"')+R(0,2,6,2,'fill="#D7141A"')+P('M0 0 L3 2 L0 4 Z','fill="#11457E"') },
};
// Franjas para los «filetes nacionales» (etiqueta de país en Noticias)
export const FILETES = {
  eu:['#003399','#FFCC00','#003399'], es:['#AA151B','#F1BF00','#AA151B'], fr:['#000091','#FFFFFF','#E1000F'], de:['#000000','#DD0000','#FFCE00'],
  it:['#008C45','#F4F5F0','#CD212A'], nl:['#AE1C28','#FFFFFF','#21468B'], be:['#000000','#FDDA24','#EF3340'], ie:['#169B62','#FFFFFF','#FF883E'],
  at:['#C8102E','#FFFFFF','#C8102E'], pl:['#FFFFFF','#DC143C'], se:['#006AA7','#FECC00','#006AA7'], dk:['#C8102E','#FFFFFF','#C8102E'],
  fi:['#FFFFFF','#002F6C','#FFFFFF'], gr:['#0D5EAF','#FFFFFF','#0D5EAF'], lu:['#EF3340','#FFFFFF','#00A3E0'], ee:['#0072CE','#000000','#FFFFFF'],
  lv:['#9E3039','#FFFFFF','#9E3039'], lt:['#FDB913','#006A44','#C1272D'], hu:['#CE2939','#FFFFFF','#477050'], bg:['#FFFFFF','#00966E','#D62612'],
  ro:['#002B7F','#FCD116','#CE1126'], cz:['#FFFFFF','#11457E','#D7141A'],
  // simplificados: solo los colores de la bandera, sin escudo
  pt:['#006600','#FF0000','#FF0000'], sk:['#FFFFFF','#0B4EA2','#EE1C25'], si:['#FFFFFF','#005DA4','#ED1C24'], hr:['#FF0000','#FFFFFF','#171796'],
  mt:['#FFFFFF','#CF142B'], cy:['#FFFFFF','#D57800','#FFFFFF'],
};

// ---------- fondos (teselas para background-image) ----------
export const FONDOS = [
  { id:'trama', t:'Trama de grabado', w:7, h:7, d:c=>`<line x1="0" y1="7" x2="7" y2="0" stroke="${c}" stroke-width=".7"/>`, uso:'Recuadros destacados. Nunca detrás de texto largo.' },
  { id:'catastral', t:'Retícula catastral', w:64, h:64, d:c=>`<path d="M0 .5H64M.5 0V64M0 32.5H64M32.5 0V64" stroke="${c}" stroke-width=".5" fill="none"/>`+rng(6,i=>`<line x1="${r2(33+i*5.3)}" y1="64" x2="64" y2="${r2(33+i*5.3)}" stroke="${c}" stroke-width=".5"/>`), uso:'Cabecera de la sección Sentencias.' },
  { id:'matriz', t:'Matriz', w:18, h:18, d:c=>`<rect x="8" y="8" width="2" height="2" fill="${c}"/>`, uso:'Cabecera de IA y Trabajo.' },
  { id:'papel-oficio', t:'Papel de oficio', w:240, h:12, d:c=>`<line x1="0" y1="11.5" x2="240" y2="11.5" stroke="${c}" stroke-width=".5"/>`, uso:'Cabecera de Directivas y Glosario.' },
];
// Color del trazo de los fondos, en claro y en oscuro (presencia baja a propósito)
export const FONDO_COLOR = ['#C2BDB0', '#24345C'];
