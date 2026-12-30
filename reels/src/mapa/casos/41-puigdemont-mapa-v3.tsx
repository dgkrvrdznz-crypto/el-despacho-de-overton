// Reel 41, tercera versión: arranque con movimiento, intriga de los siete votos, contador, fotos reales y choque a pantalla partida.
import React from 'react';
import voz from './41-puigdemont-mapa-v3.palabras.json';
import { AMA, COND, NAVY, ROJO, VERDE, Avanza, CasoMapa, Choque, Documento, Foto, Objeto, P, Sello, Tarjeta, lector, sale, tw } from '../ReelMapa';
import { Easing } from 'remotion';

const { en, PAL } = lector(voz as any);
const T = {
  vuelta: en('vuelta'), todo: en('Y todo'), v7a: en('siete votos'),
  dosmil: en('En dos mil diecisiete'), belgica: en('Bruselas'), marcha: en('Y él'), destituye: en('destituye'),
  ale: en('Alemania'), det1: en('lo detiene'), queda: en('Queda'), libre1: en('libre'), eli: en('Lo eligen'), euro: en('eurodiputado'), ita: en('Italia'), det2: en('lo detiene', 1), libre2: en('Libre', 1),
  v24: en('En dos mil veinticuatro'), pisa: en('pisa'), horas: en('unas horas'), ir: en('Y se vuelve'),
  cambia: en('Qué lo cambia'), siete: en('Siete votos', 1), los: en('Los que'), san: en('Sánchez'), acu: en('El acuerdo'), ley: en('una ley'), amn: en('la amnistía'),
  cons: en('Constitucional'), casi: en('casi entera'), lux: en('Luxemburgo'), choque: en('no ve'),
  sup: en('Supremo'), causa: en('causa'), sj: en('Sin juicio'), unos: en('Para unos'), otros: en('Para otros'),
  tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};
/** Abanico de siete papeletas. */
const Votos: React.FC<{ s: number; a: number; b: number; y: number }> = ({ s, a, b, y }) => <>{Array.from({ length: 7 }).map((_, i) => { const q = tw(s, a + i * 0.06, a + 0.3 + i * 0.06, 0, 1, sale) * (1 - tw(s, b, b + 0.25)); return q > 0 ? <div key={i} style={{ position: 'absolute', left: 540 + (i - 3) * 112 - 50, top: y + Math.abs(i - 3) * 9, width: 100, height: 130, background: '#FBF8F0', borderRadius: 6, transform: `scale(${q}) rotate(${(i - 3) * 4}deg)`, boxShadow: '0 12px 26px rgba(0,0,0,.5)', textAlign: 'center', fontFamily: COND, fontWeight: 800, color: NAVY }}><div style={{ fontSize: 28, marginTop: 10 }}>JUNTS</div><div style={{ fontSize: 62, lineHeight: 1 }}>{i + 1}</div></div> : null; })}</>;
const CONGRESO = 'Congreso de los Diputados, 15‑11‑2023';

export const caso: CasoMapa = {
  palabras: PAL,
  numeros: [['dos mil diecisiete', '2017'], ['dos mil veinticuatro', '2024']],
  claves: ['bruselas', 'eurodiputado', 'supremo', 'constitucional', 'libre', 'horas', 'ley', 'amnistia', 'juicio', 'votos', 'siete', 'luxemburgo', 'impensable', 'numero', 'vuelta', 'impunidad', 'pagina'],
  viajes: [
  [-1, 0, 3480, 2700, 0.42, 0],
  [0.05, T.vuelta - 0.25, P.bcn[0] - 40, P.bcn[1] - 60, 0.8, 0.05],
  [T.marcha - 0.1, T.belgica - 0.15, P.bru[0], P.bru[1], 1.2, 0.5],
  [T.ale - 0.4, T.ale + 0.45, 4450, 2560, 0.5, 0.1],
  [T.eli - 0.3, T.eli + 0.55, P.est[0], P.est[1] + 100, 0.3, 0],
  [T.ita - 0.35, T.ita + 0.5, 4700, 5000, 0.42, 0],
  [T.v24 - 0.3, T.pisa, P.bcn[0] - 60, P.bcn[1] + 20, 0.95, 0.25],
  [T.ir - 0.05, T.ir + 0.85, 3150, 4116, 0.3, 0],
  [T.cambia - 0.25, T.cambia + 0.5, P.mad[0], P.mad[1], 0.62, 0.05],
  [T.cons - 0.5, T.cons + 0.1, P.mad[0] + 60, P.mad[1] + 60, 0.9, 0.1],
  [T.casi + 0.4, T.lux + 0.2, 3700, 3380, 0.47, 0.1],
  [T.sup - 0.45, T.sup + 0.15, P.mad[0], P.mad[1], 0.8, 0.1],
  [T.unos - 0.3, T.unos + 0.6, P.mad[0] + 150, P.mad[1] - 60, 0.44, 0],
  [T.tu - 0.4, T.tu + 0.9, 3300, 4300, 0.3, 0],
  ],
  banderas: [
    { id: 'ESP', de: P.bcn, k: (s) => s < T.vuelta ? tw(s, 0.2, T.vuelta, 0.1, 0.55, Easing.inOut(Easing.quad)) : tw(s, T.vuelta, T.vuelta + 0.8, 0.55, 1), op: (s) => 1 - 0.6 * tw(s, T.belgica - 0.4, T.belgica + 0.2) + 0.6 * tw(s, T.v24, T.pisa) },
    { id: 'BEL', de: P.bru, k: (s) => s < 3 ? tw(s, -0.5, 0.3) : tw(s, T.belgica - 0.5, T.belgica + 0.3), op: (s) => s < 3 ? 1 - tw(s, 1.2, 1.8) : 1 - tw(s, T.eli, T.eli + 0.5) },
    { id: 'DEU', de: P.sh, k: (s) => tw(s, T.ale - 0.15, T.ale + 0.7), op: (s) => 1 - tw(s, T.eli, T.eli + 0.5) },
    { id: 'UE', de: P.est, k: (s) => tw(s, T.eli - 0.1, T.euro + 0.4), op: (s) => 1 - tw(s, T.ita, T.ita + 0.4) },
    { id: 'ITA', de: P.alg, k: (s) => tw(s, T.ita - 0.05, T.ita + 0.8), op: (s) => 1 - tw(s, T.v24, T.pisa) },
    { id: 'UE', de: P.lux, k: (s) => tw(s, T.lux - 0.1, T.choque + 0.5), op: (s) => 1 - tw(s, T.sup - 0.4, T.sup + 0.1) },
    { id: 'LUX', de: P.lux, k: (s) => tw(s, T.lux - 0.4, T.lux + 0.1), op: (s) => 1 - tw(s, T.sup - 0.4, T.sup + 0.1) },
  ],
  rutas: [
    [P.bru, P.bcn, 0.14, -0.2, T.vuelta - 0.3, T.todo],
    [P.bcn, P.bru, 0.14, T.marcha, T.belgica - 0.1, T.v24 - 0.1], [P.bru, P.sh, 0.16, T.ale - 0.35, T.ale + 0.35, T.v24 - 0.1], [P.sh, P.est, 0.1, T.eli - 0.25, T.eli + 0.45, T.v24 - 0.1], [P.est, P.alg, -0.12, T.ita - 0.3, T.ita + 0.45, T.v24 - 0.1],
    [P.bru, P.bcn, 0.14, T.v24 - 0.2, T.pisa, T.cambia - 0.1], [P.bcn, P.bru, 0.14, T.ir, T.ir + 0.8, T.cambia - 0.1], [P.mad, P.lux, -0.12, T.casi + 0.45, T.lux + 0.15, T.sup - 0.1],
  ],
  puntos: [[P.bcn, -1, T.cambia], [P.bru, T.belgica - 0.3, T.cambia], [P.sh, T.ale, T.v24], [P.est, T.eli, T.v24], [P.alg, T.ita, T.v24], [P.mad, T.cambia, T.tu], [P.lux, T.lux - 0.3, T.sup]],
  anos: [[-9, '2026'], [T.dosmil, '2017'], [T.ale, '2018'], [T.eli, '2019'], [T.ita, '2021'], [T.v24, '2024'], [T.cambia, '2023'], [T.ley, '2024'], [T.cons - 0.2, '2025'], [T.lux - 0.1, '2026'], [T.unos - 0.1, '2023']],
  contador: { rotulo: 'años desde que se fue', uno: 'año desde que se fue', fin: T.unos + 0.1, valores: [[T.belgica, 0], [T.eli + 0.1, 1], [T.ita + 0.1, 3], [T.v24 + 0.3, 6], [T.cons - 0.1, 7], [T.lux, 8], [T.sup, 9]] },
  aviso: 'Dibujos: recreación',
  golpes: [T.vuelta, T.v7a, T.siete, T.sj],
  cara: { quien: 'puigdemont', tramos: [[T.marcha, T.belgica - 0.1, P.bcn, P.bru], [T.v24 - 0.2, T.pisa, P.bru, P.bcn], [T.ir, T.ir + 0.8, P.bcn, P.bru, 0.3]] },
  grandes: [
  { a: T.dosmil + 0.05, b: T.marcha - 0.1, p: P.bcn, id: 'INSTITUCION_PALAU_GENERALITAT_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.belgica - 0.2, b: T.ale - 0.35, p: P.bru, id: 'INSTITUCION_COMISION_BERLAYMONT_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.det1 - 0.1, b: T.queda - 0.1, p: P.sh, id: 'FIGURA_POLICIA_BUSTO_01', vb: [600, 800], w: 660, top: 480, corte: true },
  { a: T.san - 0.25, b: T.ley - 0.3, p: P.mad, id: 'PERSONAJE_SANCHEZ_HABLANDO_01', vb: [600, 800], w: 800, top: 330, corte: true },
  { a: T.cons - 0.25, b: T.lux - 0.4, p: P.mad, id: 'INSTITUCION_TRIBUNAL_CONSTITUCIONAL_01', vb: [900, 900], w: 960, top: 270 },
  { a: T.lux + 0.0, b: T.sup - 0.4, p: P.lux, id: 'INSTITUCION_TJUE_01', vb: [900, 900], w: 920, top: 345 },
  { a: T.sup - 0.15, b: T.unos - 0.35, p: P.mad, id: 'INSTITUCION_TRIBUNAL_SUPREMO_01', vb: [900, 900], w: 960, top: 270 },
  ],
  portada: { seg: 1, a: 'Se fue en 2017.', b: 'Ha vuelto.', s: 156 },
  gancho: { a: 'Se fue en 2017.', b: 'Ha vuelto.', fin: T.todo },
  cabeceras: [
  [T.todo + 0.02, T.dosmil - 0.15, 'Siete votos', 'Y todo cambió'],
  [T.dosmil + 0.1, T.marcha, 'Generalitat', 'Artículo 155'], [T.belgica - 0.05, T.ale - 0.3, 'Bruselas', 'Sede de la Unión Europea'],
  [T.ale + 0.1, T.eli - 0.1, 'Alemania', 'Detenido el 25 de marzo de 2018'], [T.eli + 0.2, T.ita - 0.2, 'Parlamento Europeo', 'Elecciones de 2019'], [T.ita + 0.1, T.v24 - 0.1, 'Italia', 'Detenido el 23 de septiembre de 2021'],
  [T.pisa, T.ir - 0.05, 'Barcelona', '8 de agosto de 2024'], [T.cambia + 0.1, T.san - 0.25, 'Siete votos', 'Investidura de noviembre de 2023'],
  [T.san - 0.15, T.ley - 0.3, 'El acuerdo', '9 de noviembre de 2023'],
  [T.cons - 0.15, T.lux - 0.4, 'Constitucional', '26 de junio de 2025'], [T.lux - 0.05, T.sup - 0.35, 'Tribunal de Justicia UE', '16 de julio de 2026'],
  [T.sup - 0.1, T.unos - 0.3, 'Tribunal Supremo', '23 de noviembre de 2026'],
  ],
  focos: [[T.todo - 0.1, T.todo + 0.2, T.dosmil - 0.3, T.dosmil], [T.queda - 0.1, T.queda + 0.2, T.ita - 0.35, T.ita], [T.libre2 - 0.1, T.libre2 + 0.2, T.v24 - 0.3, T.v24], [T.pisa, T.pisa + 0.3, T.ir - 0.1, T.ir + 0.2], [T.cambia, T.cambia + 0.3, T.san - 0.1, T.san + 0.2], [T.ley - 0.3, T.ley, T.cons - 0.3, T.cons], [T.unos - 0.2, T.unos + 0.1, T.tu - 0.2, T.tu + 0.2]],
  piezas: (s) => <>
    <Avanza s={s} hasta={T.vuelta - 0.2} b={T.todo - 0.2} id="PERSONAJE_PUIGDEMONT_CAMINANDO_01" w={640} top={425} x0={900} e0={0.72} />
    <Sello s={s} a={T.vuelta} b={T.todo - 0.25} t="SIN JUICIO" c={ROJO} y={1105} z={140} />
    <Foto s={s} a={T.todo - 0.1} b={T.dosmil - 0.2} src="vuelta.jpg" y={540} w={780} h={420} pos="50% 30%" pie="Barcelona, 12‑12‑2026" autor="Foto: Aniol · CC0" />
    <Votos s={s} a={T.v7a - 0.05} b={T.dosmil - 0.2} y={1055} />
    <Sello s={s} a={T.destituye} b={T.marcha - 0.15} t="DESTITUIDO" c={ROJO} />
    <Objeto s={s} a={T.det1 + 0.15} b={T.queda - 0.1} id="OBJETO_ESPOSAS_01" w={620} x={540} y={1020} />
    <Foto s={s} a={T.queda - 0.1} b={T.eli - 0.1} src="berlin.jpg" pos="50% 12%" y={540} w={780} h={480} pie="Berlín, 26‑4‑2018" autor="Foto: Lukas Uhde · CC BY‑SA 4.0" de={[600, 700]} />
    <Sello s={s} a={T.libre1} b={T.eli - 0.1} t="LIBRE" c={VERDE} y={925} />
    <Foto s={s} a={T.eli + 0.1} b={T.ita - 0.2} src="estrasburgo.jpg" y={540} w={780} h={480} pos="50% 30%" pie="Estrasburgo, enero de 2020" autor="Foto: Parlamento Europeo · CC BY 2.0" rot={1.2} de={[560, 760]} />
    <Sello s={s} a={T.euro + 0.1} b={T.ita - 0.2} t="EURODIPUTADO" c="#1C47B8" y={925} />
    <Objeto s={s} a={T.det2 - 0.1} b={T.libre2 - 0.15} id="OBJETO_ESPOSAS_01" w={900} x={540} y={860} rot={-6} />
    <Foto s={s} a={T.libre2 - 0.12} b={T.v24 - 0.1} src="alguer.jpg" y={540} w={780} h={480} pie="Alguer, 25‑9‑2021" autor="Foto: Medol · CC BY‑SA 4.0" rot={1.5} de={[480, 800]} />
    <Sello s={s} a={T.libre2 + 0.1} b={T.v24 - 0.1} t="LIBRE OTRA VEZ" c={VERDE} y={925} />
    <Foto s={s} a={T.pisa} b={T.ir - 0.1} src="bcn2024.jpg" y={555} w={600} h={530} pos="55% 32%" pie="Barcelona, 8‑8‑2024" autor="Foto: Beusson · CC0" />
    <Sello s={s} a={T.horas} b={T.ir - 0.1} t="UNAS HORAS" c={ROJO} y={1010} />
    <Foto s={s} a={T.cambia} b={T.san - 0.3} src="congreso.jpg" y={540} w={800} h={420} pie="Congreso, 16‑11‑2023" autor="Fuente: Congreso de los Diputados" rot={1.2} />
    <Votos s={s} a={T.siete - 0.05} b={T.acu - 0.15} y={1055} />
    <Tarjeta s={s} a={T.acu - 0.1} b={T.ley - 0.2} fecha="9 de noviembre de 2023" titulo="Acuerdo PSOE‑Junts" marca="Ley de amnistía" />
    <Documento s={s} a={T.ley - 0.3} b={T.cons - 0.5} rojo={T.amn + 0.1} cabecera="BOLETÍN OFICIAL DEL ESTADO" fecha="11 jun. 2024" antes="Ley Orgánica 1/2024, de 10 de junio," marcado="de amnistía" despues="para la normalización institucional, política y social en Cataluña." pie="Recreación del título de la ley" />
    <Sello s={s} a={T.casi - 0.2} b={T.lux - 0.4} t="AVALADA CASI ENTERA" c="#1C47B8" z={78} />
    <Sello s={s} a={T.choque} b={T.sup - 0.4} t="«NO SE OPONE»" c="#1C47B8" />
    <Objeto s={s} a={T.causa - 0.35} b={T.unos - 0.35} id="OBJETO_MAZO_JUDICIAL_01" w={330} x={835} y={655} />
    <Sello s={s} a={T.sj} b={T.unos - 0.35} t="SIN JUICIO" c={ROJO} z={120} />
    <Choque s={s} a={T.unos - 0.3} b={T.tu - 0.1} fuente={CONGRESO} uno={{ src: 'feijoo.jpg', pos: '51% 40%', nombre: 'Feijóo', partido: 'PP', cita: '«La amnistía no mejora la convivencia, la destruye»', a: T.unos }} otro={{ src: 'sanchez.jpg', pos: '54% 40%', nombre: 'Sánchez', partido: 'PSOE', cita: '«Por un futuro de reconciliación y de concordia»', a: T.otros }} />
  </>,
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'LA AMNISTÍA', pregunta: '¿DÓNDE LA PONES TÚ?' },
  sonidos: [[T.vuelta, 'golpe-overton', 0.5], ...[T.destituye + 0.1, T.libre2 + 0.75, T.choque + 0.35].map((q) => [q, 'sello', 0.34]), ...[T.v7a - 0.3, T.siete - 0.3, T.ley - 0.4].map((q) => [q, 'papel', 0.32]), [T.casi, 'golpe-suave', 0.35], [T.sj, 'mazo', 0.45], [T.unos, 'golpe-overton', 0.35], [T.otros, 'golpe-overton', 0.35]] as [number, string, number][],
};
