// Reel 43: el Supremo archiva la querella contra los jueces del TSJ valenciano que no investigaron a Mazón por la dana.
// Noticia de última hora (DIRECCION.md §9) con víctimas: tono sobrio, sin golpes de tráiler en las cifras de fallecidos.
// Mapa de España: solo se pinta la Comunitat Valenciana (y Madrid cuando habla el Supremo).
import React from 'react';
import voz from './43-noticia-mazon-supremo.palabras.json';
import { AMA, NAVY, PE as E, ROJO, VERDE, CasoMapa, Documento, Foto, Sello, lector, tw } from '../ReelMapa';

const { en, PAL } = lector(voz as any);
const AZUL = '#1C47B8', GRIS = '#4B5563';
const CAT: [number, number] = [E.valencia[0] - 30, E.valencia[1] + 70]; // Catarroja, al sur de València
const T = {
  lo: en('Lo que'), sup: en('Supremo'), cuenta: en('cuenta'),
  val: en('Valencia'), dana: en('La dana'), dosc: en('doscientos'),
  jueza: en('La jueza'), afor: en('aforado'), trib: en('Tribunal Superior'), no: en('no.'),
  una: en('Una asociación'), quer: en('querella'), sup2: en('Supremo', 1), arch: en('archiva'),
  ojo: en('Ojo'), culpa: en('culpa'), dice: en('Dice que', 1), delito: en('delito'),
  su: en('Su razón'), perm: en('permitía'), oblig: en('obligaba'), cada: en('Y cada'), una2: en('una a una'),
  las: en('Las víctimas'), imp: en('impunidad'), piden: en('Piden'), acta: en('acta'), cat2: en('Catarroja', 1),
  causa: en('La causa'), pradas: en('Pradas'),
  tu: en('¿Dónde'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};

export const caso: CasoMapa = {
  mapa: 'espana',
  palabras: PAL,
  numeros: [['dos mil veinticuatro', '2024'], ['doscientos treinta y tres', '233']],
  claves: ['supremo', 'aforado', 'archiva', 'culpa', 'delito', 'permitia', 'obligaba', 'impunidad', 'acta', 'investigada', 'numero'],
  viajes: [
    [-1, 0, 2800, 3950, 0.22, 0],
    [0.1, T.cuenta, 2780, 4000, 0.2, 0],
    [T.val - 0.5, T.val + 0.5, E.valencia[0] - 60, E.valencia[1] + 50, 0.6, 0.05],
    [T.jueza - 0.3, T.jueza + 0.5, CAT[0], CAT[1], 0.8, 0],
    [T.trib - 0.3, T.trib + 0.4, E.valencia[0], E.valencia[1], 0.72, 0],
    [T.sup2 - 0.6, T.sup2 + 0.3, E.madrid[0], E.madrid[1], 0.82, 0.3],
    [T.las - 0.5, T.las + 0.4, E.valencia[0] - 40, E.valencia[1] + 40, 0.7, 0.3],
    [T.causa - 0.3, T.causa + 0.5, CAT[0], CAT[1], 0.8, 0],
    [T.tu - 0.4, T.tu + 0.9, 2800, 4000, 0.2, 0],
  ],
  banderas: [
    { id: 'VC', de: E.valencia, k: (s) => tw(s, T.val - 0.1, T.val + 0.8), op: (s) => 1 - 0.55 * tw(s, T.sup2 - 0.5, T.sup2) + 0.55 * tw(s, T.las - 0.5, T.las) },
    { id: 'MD', de: E.madrid, k: (s) => tw(s, T.sup2, T.sup2 + 0.8), op: (s) => 1 - tw(s, T.las - 0.3, T.las + 0.3) },
  ],
  rutas: [[E.valencia, E.madrid, 0.16, T.sup2 - 0.6, T.sup2 + 0.3, T.las - 0.3], [E.madrid, E.valencia, 0.16, T.las - 0.5, T.las + 0.4, T.tu]],
  puntos: [[E.valencia, T.val, T.tu], [CAT, T.jueza, T.tu], [E.madrid, T.sup2, T.tu]],
  contador: { rotulo: 'fallecidos reconocidos', uno: 'fallecido', fin: T.jueza - 0.1, valores: [[T.dosc, 233]] },
  aviso: 'Dibujos: recreación',
  golpes: [T.no, T.arch, T.oblig, T.imp],
  grandes: [
    { a: T.jueza - 0.3, b: T.afor - 0.3, p: CAT, id: 'FIGURA_JUEZA_BUSTO_01', vb: [600, 800], w: 820, top: 340, corte: true },
    { a: T.sup2 - 0.3, b: T.cada - 0.35, p: E.madrid, id: 'INSTITUCION_TRIBUNAL_SUPREMO_01', vb: [900, 900], w: 960, top: 270 },
  ],
  portada: { seg: 1.2, a: 'El Supremo', b: 'y Mazón', s: 150 },
  gancho: { a: 'El Supremo', b: 'sobre Mazón', fin: T.val - 0.1 },
  cabeceras: [
    [T.val + 0.2, T.jueza - 0.3, 'Dana', '29 de octubre de 2024'],
    [T.jueza, T.afor - 0.3, 'Jueza de Catarroja', 'Pidió investigarle: 24 de febrero'],
    [T.afor - 0.1, T.trib - 0.2, 'Mazón', 'Diputado en Les Corts: aforado'],
    [T.trib, T.una - 0.2, 'TSJ valenciano', '16 de marzo: cinco de cinco, no'],
    [T.una, T.sup2 - 0.4, 'Querella', 'Contra los cinco jueces y el fiscal'],
    [T.sup2 - 0.2, T.ojo - 0.2, 'Tribunal Supremo', 'Auto del 9 de diciembre de 2026'],
    [T.ojo, T.su - 0.2, 'Lo que no hace', 'No se pronuncia sobre la culpa'],
    [T.su, T.las - 0.3, 'El Supremo', 'Ponente: Vicente Magro'],
    [T.las, T.causa - 0.3, 'Asociaciones de víctimas', 'Valencia, 29 de diciembre de 2026'],
    [T.causa, T.tu - 0.3, 'La causa sigue', 'Juzgado de Catarroja'],
  ],
  focos: [[T.val + 0.1, T.val + 0.4, T.jueza - 0.3, T.jueza], [T.trib - 0.1, T.trib + 0.2, T.sup2 - 0.4, T.sup2 - 0.1], [T.cada - 0.4, T.cada - 0.1, T.tu - 0.3, T.tu]],
  piezas: (s) => <>
    <Foto s={s} a={-0.2} b={T.val - 0.3} src="mazon.jpg" y={590} w={420} h={450} pos="50% 25%" pie="Carlos Mazón, 2025" autor="Foto: José Jordan / UE · CC BY 4.0" rot={-1.2} />
    <Foto s={s} a={T.val + 0.1} b={T.jueza - 0.35} src="lluvia.jpg" y={555} w={820} h={505} pos="50% 50%" pie="Previsión de lluvia acumulada, 29‑10‑2024" autor="Pabloruizmasia (Windy) · CC BY‑SA 4.0" rot={1.2} />
    <Sello s={s} a={T.afor} b={T.trib - 0.25} t="AFORADO" c={AZUL} y={1110} z={112} />
    <Foto s={s} a={T.trib - 0.1} b={T.una - 0.25} src="tsj.jpg" y={545} w={760} h={520} pos="50% 45%" pie="Palau de Justícia, València" autor="Foto: Joanbanjo · CC BY‑SA 4.0" />
    <Sello s={s} a={T.no} b={T.una - 0.25} t="NO SE LE INVESTIGA" c={ROJO} y={1110} z={100} />
    <Documento s={s} a={T.una - 0.1} b={T.sup2 - 0.55} rojo={T.quer} cabecera="QUERELLA" fecha="2026" antes="Contra cinco magistrados del TSJ y el fiscal, por" marcado="prevaricación" despues="y encubrimiento" pie="Recreación. Asociación Preeminencia del Derecho" />
    <Sello s={s} a={T.arch} b={T.ojo - 0.2} t="ARCHIVADA" c={ROJO} y={1110} z={118} />
    <Sello s={s} a={T.culpa - 0.1} b={T.dice - 0.15} t="NO JUZGA A MAZÓN" c={AZUL} y={1110} z={104} />
    <Sello s={s} a={T.delito - 0.2} b={T.su - 0.2} t="LOS JUECES, SIN DELITO" c={AZUL} y={1110} z={92} />
    <Sello s={s} a={T.oblig} b={T.cada - 0.3} t="PODÍA, NO DEBÍA" c={NAVY} y={1110} z={104} />
    <Documento s={s} a={T.cada - 0.3} b={T.las - 0.4} rojo={T.una2 - 0.4} cabecera="AUTO DEL SUPREMO" fecha="9 dic. 2026" antes="«La imputación de actos homicidas o lesivos no puede construirse en" marcado="términos estadísticos" despues="»" pie="Recreación. Texto citado por El Debate" />
    <Foto s={s} a={T.las - 0.1} b={T.causa - 0.3} src="victimas.jpg" y={545} w={840} h={470} pos="50% 50%" pie="Concentración en València, 7‑11‑2024" autor="Foto: Aniol · CC0" rot={-1.2} />
    <Sello s={s} a={T.imp} b={T.piden - 0.1} t="«IMPUNIDAD»" c={ROJO} y={1110} z={112} />
    <Sello s={s} a={T.acta - 0.1} b={T.causa - 0.3} t="QUE DEJE EL ACTA" c={ROJO} y={1110} z={100} />
    <Foto s={s} a={T.causa - 0.1} b={T.tu - 0.2} src="pradas.jpg" y={545} w={840} h={520} pos="62% 40%" pie="Salomé Pradas en el Congreso, 15‑12‑2025" autor="Foto: VOX Congreso · CC0" rot={1.2} />
    <Sello s={s} a={T.pradas} b={T.tu - 0.2} t="CAUSA ABIERTA" c={GRIS} y={1110} z={104} />
  </>,
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'EL ARCHIVO DE MAZÓN', pregunta: '¿DÓNDE LO PONES TÚ?' },
  sonidos: [[T.afor - 0.15, 'papel', 0.38], [T.no + 0.25, 'sello', 0.4], [T.quer - 0.2, 'papel', 0.4], [T.arch + 0.35, 'sello', 0.42], [T.culpa - 0.2, 'corte', 0.32], [T.oblig + 0.35, 'golpe-suave', 0.4], [T.cada - 0.25, 'papel', 0.4], [T.imp + 0.4, 'golpe-suave', 0.4], [T.acta - 0.2, 'papel', 0.38], [T.causa - 0.2, 'golpe-overton', 0.3]] as [number, string, number][],
};
void AMA; void VERDE;
