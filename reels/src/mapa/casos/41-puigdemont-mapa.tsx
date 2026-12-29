// Reel 41: Puigdemont vuelve. Modelo para los demás Reels con mapa: copiar este archivo y cambiar los datos.
import React from 'react';
import voz from './41-puigdemont-mapa.palabras.json';
import { AMA, COND, NAVY, ROJO, VERDE, CasoMapa, Documento, Objeto, P, Sello, Tarjeta, lector, sale, tw } from '../ReelMapa';
import { Easing } from 'remotion';

const { en, PAL } = lector(voz as any);
// Momentos: cada uno es el segundo exacto en que se dice esa frase.
const T = {
  dosmil: en('En dos mil diecisiete'), belgica: en('Bruselas'), marcha: en('Y él'), destituye: en('destituye'),
  ale: en('Alemania'), det1: en('lo detiene'), libre1: en('libre'), eli: en('Lo eligen'), euro: en('eurodiputado'), ita: en('Italia'), det2: en('lo detiene', 1), libre2: en('Libre', 1),
  v24: en('En dos mil veinticuatro'), pisa: en('pisa'), horas: en('unas horas'), ir: en('Y se vuelve'),
  cambia: en('Lo que cambia'), cong: en('Congreso'), amn: en('la amnistía'), nov: en('En noviembre'), sup: en('Supremo'), causa: en('causa'), sj: en('Sin juicio'),
  unos: en('Para unos'), san: en('Sánchez'), siete: en('siete votos'), acu: en('acuerdo'),
  otros: en('Para otros'), cons: en('Constitucional'), casi: en('casi entera'), lux: en('Luxemburgo'), choque: en('no ve'),
  tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};

export const caso: CasoMapa = {
  palabras: PAL,
  numeros: [['dos mil diecisiete', '2017'], ['dos mil veinticuatro', '2024']],
  claves: ['bruselas', 'eurodiputado', 'congreso', 'supremo', 'constitucional', 'libre', 'horas', 'ley', 'amnistia', 'juicio', 'votos', 'siete', 'luxemburgo', 'impensable', 'numero', 'vuelta'],
  viajes: [
  [-1, 0, P.bcn[0] - 40, P.bcn[1] - 60, 0.8, 0],
  [T.marcha - 0.1, T.belgica - 0.15, P.bru[0], P.bru[1], 1.2, 0.5],
  [T.ale - 0.4, T.ale + 0.45, 4450, 2560, 0.5, 0.1],
  [T.eli - 0.3, T.eli + 0.55, P.est[0], P.est[1] + 100, 0.3, 0],
  [T.ita - 0.35, T.ita + 0.5, 4700, 5000, 0.42, 0],
  [T.v24 - 0.3, T.pisa, P.bcn[0] - 60, P.bcn[1] + 20, 0.95, 0.25],
  [T.ir - 0.05, T.ir + 0.85, 3150, 4116, 0.3, 0],
  [T.cambia - 0.25, T.cong - 0.35, P.mad[0], P.mad[1], 0.62, 0.05],
  [T.nov - 0.2, T.sup - 0.1, P.mad[0] + 60, P.mad[1] + 60, 0.9, 0.2],
  [T.unos - 0.3, T.unos + 0.6, P.mad[0] + 150, P.mad[1] - 60, 0.44, 0],
  [T.casi + 0.4, T.lux + 0.2, 3700, 3380, 0.47, 0.1],
  [T.tu - 0.4, T.tu + 0.9, 3300, 4300, 0.3, 0],
  ],
  banderas: [
    { id: 'ESP', de: P.bcn, k: (s) => s < 1.3 ? tw(s, 0, 1.3, 0.13, 0.5, Easing.inOut(Easing.quad)) : tw(s, 1.3, 2.4, 0.5, 1), op: (s) => 1 - 0.6 * tw(s, T.belgica - 0.4, T.belgica + 0.2) + 0.6 * tw(s, T.v24, T.pisa) },
    { id: 'BEL', de: P.bru, k: (s) => tw(s, T.belgica - 0.5, T.belgica + 0.3), op: (s) => 1 - tw(s, T.eli, T.eli + 0.5) },
    { id: 'DEU', de: P.sh, k: (s) => tw(s, T.ale - 0.15, T.ale + 0.7), op: (s) => 1 - tw(s, T.eli, T.eli + 0.5) },
    { id: 'UE', de: P.est, k: (s) => tw(s, T.eli - 0.1, T.euro + 0.4), op: (s) => 1 - tw(s, T.ita, T.ita + 0.4) },
    { id: 'ITA', de: P.alg, k: (s) => tw(s, T.ita - 0.05, T.ita + 0.8), op: (s) => 1 - tw(s, T.v24, T.pisa) },
    { id: 'UE', de: P.lux, k: (s) => tw(s, T.lux - 0.1, T.choque + 0.6), op: (s) => 1 - tw(s, T.tu - 0.1, T.tu + 0.6) },
    { id: 'LUX', de: P.lux, k: (s) => tw(s, T.lux - 0.4, T.lux + 0.1) },
  ],
  rutas: [
    [P.bcn, P.bru, 0.14, T.marcha, T.belgica - 0.1, T.v24 - 0.1], [P.bru, P.sh, 0.16, T.ale - 0.35, T.ale + 0.35, T.v24 - 0.1], [P.sh, P.est, 0.1, T.eli - 0.25, T.eli + 0.45, T.v24 - 0.1], [P.est, P.alg, -0.12, T.ita - 0.3, T.ita + 0.45, T.v24 - 0.1],
    [P.bru, P.bcn, 0.14, T.v24 - 0.2, T.pisa, T.cambia - 0.1], [P.bcn, P.bru, 0.14, T.ir, T.ir + 0.8, T.cambia - 0.1], [P.mad, P.lux, -0.12, T.casi + 0.45, T.lux + 0.15, T.tu],
  ],
  puntos: [[P.bcn, -1, T.cambia], [P.bru, T.belgica - 0.3, T.cambia], [P.sh, T.ale, T.v24], [P.est, T.eli, T.v24], [P.alg, T.ita, T.v24], [P.mad, T.cambia, T.tu], [P.lux, T.lux - 0.3, T.tu]],
  anos: [[-9, '2026'], [T.dosmil, '2017'], [T.ale, '2018'], [T.eli, '2019'], [T.ita, '2021'], [T.v24, '2024'], [T.nov, '2026'], [T.unos, '2023'], [T.otros, '2025'], [T.lux - 0.1, '2026']],
  cara: { quien: 'puigdemont', tramos: [[T.marcha, T.belgica - 0.1, P.bcn, P.bru], [T.v24 - 0.2, T.pisa, P.bru, P.bcn], [T.ir, T.ir + 0.8, P.bcn, P.bru, 0.3]] },
  grandes: [
  { a: -1, b: T.dosmil - 0.05, p: P.bcn, id: 'PERSONAJE_PUIGDEMONT_SALUDANDO_01', vb: [600, 800], w: 850, top: 350, corte: true },
  { a: T.dosmil + 0.05, b: T.marcha - 0.1, p: P.bcn, id: 'INSTITUCION_PALAU_GENERALITAT_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.belgica - 0.2, b: T.ale - 0.35, p: P.bru, id: 'INSTITUCION_COMISION_BERLAYMONT_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.det1 - 0.1, b: T.eli - 0.25, p: P.sh, id: 'FIGURA_POLICIA_BUSTO_01', vb: [600, 800], w: 660, top: 480, corte: true },
  { a: T.euro - 0.3, b: T.ita - 0.3, p: P.est, id: 'INSTITUCION_PARLAMENTO_EUROPEO_01', vb: [900, 900], w: 960, top: 290 },
  { a: T.pisa + 0.05, b: T.ir, p: P.bcn, id: 'PERSONAJE_PUIGDEMONT_DISCURSO_ATRIL_01', vb: [600, 960], w: 740, top: 350, corte: true },
  { a: T.cong - 0.45, b: T.nov - 0.2, p: P.mad, id: 'INSTITUCION_CONGRESO_DIPUTADOS_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.sup - 0.35, b: T.unos - 0.25, p: P.mad, id: 'INSTITUCION_TRIBUNAL_SUPREMO_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.san - 0.3, b: T.otros - 0.25, p: P.mad, id: 'PERSONAJE_SANCHEZ_HABLANDO_01', vb: [600, 800], w: 800, top: 330, corte: true },
  { a: T.cons - 0.3, b: T.lux - 0.4, p: P.mad, id: 'INSTITUCION_TRIBUNAL_CONSTITUCIONAL_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.lux + 0.0, b: T.tu - 0.2, p: P.lux, id: 'INSTITUCION_TJUE_01', vb: [900, 900], w: 920, top: 345 },
  ],
  gancho: { a: 'Se fue en 2017.', b: 'Vuelve sin juicio.', fin: T.dosmil },
  cabeceras: [
  [T.dosmil + 0.1, T.marcha, 'Generalitat', 'Artículo 155'], [T.belgica - 0.05, T.ale - 0.3, 'Bruselas', 'Sede de la Unión Europea'],
  [T.ale + 0.1, T.eli - 0.25, 'Alemania', '25 de marzo de 2018'], [T.eli + 0.15, T.ita - 0.3, 'Parlamento Europeo', 'Elecciones de 2019'], [T.ita + 0.1, T.v24 - 0.25, 'Italia', '23 de septiembre de 2021'],
  [T.pisa, T.ir - 0.05, 'Barcelona', '8 de agosto de 2024'], [T.cong - 0.3, T.amn - 0.3, 'Congreso', '177 votos a favor, 172 en contra'],
  [T.sup - 0.2, T.unos - 0.3, 'Tribunal Supremo', '23 de noviembre de 2026'],
  [T.unos - 0.05, T.san - 0.25, 'Impunidad', 'Lo que dicen unos'], [T.san - 0.15, T.otros - 0.25, 'Siete votos', 'Investidura de noviembre de 2023'],
  [T.otros - 0.05, T.cons - 0.25, 'Pasar página', 'Lo que dicen otros'], [T.cons - 0.15, T.lux - 0.4, 'Constitucional', '26 de junio de 2025'], [T.lux - 0.05, T.tu - 0.3, 'Tribunal de Justicia UE', '16 de julio de 2026'],
  ],
  focos: [[T.amn - 0.3, T.amn, T.nov - 0.2, T.nov + 0.3]],
  piezas: (s) => <>
    <Sello s={s} a={T.destituye} b={T.marcha - 0.15} t="DESTITUIDO" c={ROJO} />
    <Objeto s={s} a={T.det1 + 0.15} b={T.libre1 - 0.05} id="OBJETO_ESPOSAS_01" w={620} x={540} y={1020} />
    <Sello s={s} a={T.libre1} b={T.eli - 0.3} t="LIBRE" c={VERDE} />
    <Sello s={s} a={T.euro + 0.1} b={T.ita - 0.35} t="EURODIPUTADO" c="#1C47B8" />
    <Objeto s={s} a={T.det2 - 0.1} b={T.libre2 - 0.05} id="OBJETO_ESPOSAS_01" w={900} x={540} y={860} rot={-6} />
    <Sello s={s} a={T.libre2} b={T.v24 - 0.3} t="LIBRE OTRA VEZ" c={VERDE} y={860} z={112} />
    <Sello s={s} a={T.horas} b={T.ir - 0.1} t="UNAS HORAS" c={ROJO} />
    <Objeto s={s} a={T.causa - 0.35} b={T.unos - 0.3} id="OBJETO_MAZO_JUDICIAL_01" w={330} x={835} y={655} />
    <Sello s={s} a={T.sj} b={T.unos - 0.3} t="SIN JUICIO" c={ROJO} />
    {Array.from({ length: 7 }).map((_, i) => { const q = tw(s, T.siete + i * 0.06, T.siete + 0.3 + i * 0.06, 0, 1, sale) * (1 - tw(s, T.acu - 0.15, T.acu + 0.1)); return q > 0 ? <div key={i} style={{ position: 'absolute', left: 540 + (i - 3) * 112 - 50, top: 1010 - Math.abs(i - 3) * -9, width: 100, height: 130, background: '#FBF8F0', borderRadius: 6, transform: `scale(${q}) rotate(${(i - 3) * 4}deg)`, boxShadow: '0 12px 26px rgba(0,0,0,.5)', textAlign: 'center', fontFamily: COND, fontWeight: 800, color: NAVY }}><div style={{ fontSize: 28, marginTop: 10 }}>JUNTS</div><div style={{ fontSize: 62, lineHeight: 1 }}>{i + 1}</div></div> : null; })}
    <Tarjeta s={s} a={T.acu - 0.15} b={T.otros - 0.3} fecha="9 de noviembre de 2023" titulo="Acuerdo PSOE‑Junts" marca="Ley de amnistía" />
    <Sello s={s} a={T.casi - 0.2} b={T.lux - 0.4} t="AVALADA CASI ENTERA" c="#1C47B8" z={78} />
    <Sello s={s} a={T.choque} b={T.tu - 0.3} t="«NO SE OPONE»" c="#1C47B8" />
    <Documento s={s} a={T.amn - 0.3} b={T.nov - 0.35} rojo={T.amn + 0.3} cabecera="BOLETÍN OFICIAL DEL ESTADO" fecha="11 jun. 2024" antes="Ley Orgánica 1/2024, de 10 de junio," marcado="de amnistía" despues="para la normalización institucional, política y social en Cataluña." pie="Recreación del título de la ley" />
  </>,
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'LA AMNISTÍA', pregunta: '¿DÓNDE LA PONES TÚ?' },
  sonidos: [...[T.destituye, T.libre1, T.euro + 0.1, T.libre2, T.horas, T.sj, T.casi - 0.2, T.choque].map((q) => [q, 'sello', 0.42]), ...[T.amn - 0.2, T.siete, T.acu].map((q) => [q, 'papel', 0.45])] as [number, string, number][],
};
