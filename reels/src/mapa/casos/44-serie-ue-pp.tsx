// Reel 44: serie «Qué haría cada partido con la UE», 1: el PP. Molde para los demás partidos.
// Hilo visual: el corro de doce estrellas; la de España se descuelga con cada voto y vuelve a su sitio con cada respuesta.
import React from 'react';
import { Easing } from 'remotion';
import { Activo } from '../../biblioteca';
import voz from './44-serie-ue-pp.palabras.json';
import { AMA, BL, COND, NAVY, P, ROJO, CasoMapa, Documento, Foto, Sello, lector, sale, tw } from '../ReelMapa';

const { en, PAL } = lector(voz as any);
const AZUL = '#1C47B8';
const T = {
  peligro: en('peligro'), suena: en('Suena'), mira: en('Mira'), vota: en('vota'), hoy: en('Hoy'),
  promete: en('Promete que'), donde: en('donde se'), pero: en('Pero en'), voto: en('votó contra'), leyen: en('Von der'), quees: en('que es'), familia: en('familia'),
  dic: en('Y en diciembre'), cuatro: en('cuatro'), contra: en('votaron contra'), gib: en('Gibraltar'), vox: en('igual que'),
  resp: en('El PP responde'), su: en('Su no'), ribera: en('Teresa'), noeu: en('no a Europa'), decl: en('Se declara'), eur: en('europeísta'),
  dice: en('Y dice'), desleal: en('desleal'), que: en('Que decida'), cong: en('Congreso'),
  salir: en('Salir'), pide: en('lo pide'), tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};
const ESTRELLA = 'M0 -17 L4.6 -5.6 L16.6 -5.2 L7.2 2.2 L10.4 13.8 L0 7.2 L-10.4 13.8 L-7.2 2.2 L-16.6 -5.2 L-4.6 -5.6Z';
/** Corro de doce estrellas. `cae` de 0 (en su sitio) a 1 (descolgada): la de España cuelga de un hilo y se balancea. */
const Corro: React.FC<{ s: number; a: number; b: number; x: number; y: number; w: number; cae: number; desde: number }> = ({ s, a, b, x, y, w, cae, desde }) => { const k = tw(s, a, a + 0.35, 0, 1, sale) * (1 - tw(s, b, b + 0.25)); if (k <= 0.01) return null;
  const g = 6 * (Math.PI / 6), X0 = 190 * Math.sin(g), Y0 = -190 * Math.cos(g), d = 138 * cae, bal = cae * (7 + 20 * Math.exp(-Math.max(0, s - desde) * 1.3)) * Math.sin((s - desde) * 5.2);
  return <svg viewBox="-300 -300 600 600" width={w} height={w} style={{ position: 'absolute', left: x - w / 2, top: y - w / 2, overflow: 'visible', transform: `scale(${k * (1 + 0.01 * Math.sin(s * 3))})`, filter: 'drop-shadow(0 24px 34px rgba(0,0,0,.6))' }}>
    <defs><radialGradient id="cr" cx="38%" cy="28%"><stop offset="0" stopColor="#3F6BEA" /><stop offset="0.6" stopColor={AZUL} /><stop offset="1" stopColor="#0E2A7A" /></radialGradient></defs>
    <circle r={272} fill="url(#cr)" stroke="#fff" strokeWidth={9} />
    {Array.from({ length: 12 }).map((_, i) => i === 6 ? null : <path key={i} transform={`translate(${190 * Math.sin((i * Math.PI) / 6)} ${-190 * Math.cos((i * Math.PI) / 6)}) scale(2.35)`} d={ESTRELLA} fill="#FFD617" />)}
    <path transform={`translate(${X0} ${Y0}) scale(2.35)`} d={ESTRELLA} fill="none" stroke="#FFD617" strokeOpacity={0.55 * cae} strokeWidth={1.2} strokeDasharray="3 2.4" />
    <g transform={`translate(${X0} ${Y0}) rotate(${bal})`}><line y1={0} y2={d} stroke="#fff" strokeWidth={5} opacity={cae} />
      <g transform={`translate(0 ${d}) scale(${2.35 + 1.9 * cae})`}><clipPath id="es"><path d={ESTRELLA} /></clipPath><g clipPath="url(#es)"><rect x={-20} y={-20} width={40} height={40} fill="#C60B1E" /><rect x={-20} y={-6.5} width={40} height={10} fill="#FFC400" /></g><path d={ESTRELLA} fill="none" stroke="#fff" strokeWidth={1.5} strokeLinejoin="round" /></g></g>
  </svg>; };
/** Cuánto cuelga la estrella: baja con cada voto y sube lo mismo con cada respuesta. */
const caida = (s: number): [number, number] => {
  const m = Easing.out(Easing.back(1.8));
  if (s < T.pero) return s < T.peligro ? [0.2 * tw(s, 0.2, T.peligro - 0.5), 0] : [tw(s, T.peligro, T.peligro + 0.35, 0.2, 1, Easing.in(Easing.quad)), T.peligro + 0.35];
  if (s < T.resp) return [s < T.dic ? 0.5 * tw(s, T.voto, T.voto + 0.35, 0, 1, m) : 0.5 + 0.5 * tw(s, T.contra, T.contra + 0.35, 0, 1, m), s < T.contra ? T.voto : T.contra];
  return [1 - 0.5 * tw(s, T.noeu, T.noeu + 0.4) - 0.5 * tw(s, T.que, T.que + 0.4), T.contra]; };
const Cita: React.FC<{ s: number; a: number; b: number; y: number; t: string; q: string }> = ({ s, a, b, y, t, q }) => { const o = tw(s, a, a + 0.25) * (1 - tw(s, b, b + 0.2)); return o <= 0 ? null : <div style={{ position: 'absolute', left: 150, width: 780, top: y, opacity: o, transform: `translateY(${(1 - o) * 24}px)`, background: NAVY, border: `5px solid ${AMA}`, borderRadius: 14, padding: '12px 20px 14px', boxSizing: 'border-box', boxShadow: '0 20px 46px rgba(0,0,0,.55)', textAlign: 'center' }}><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 50, lineHeight: 1.02, color: BL }}>{t}</div><div style={{ fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 24, color: '#C9D2E6', marginTop: 5 }}>{q}</div></div>; };
/** Los partidos de la serie, por orden de escaños: retratos en círculo que entran uno a uno. */
const LISTA = [['PERSONAJE_FEIJOO_RETRATO_SERIO_01', 'PP', '134'], ['PERSONAJE_SANCHEZ_RETRATO_SERIO_01', 'PSOE', '116'], ['PERSONAJE_ABASCAL_RETRATO_SERIO_01', 'Vox', '52']];
const Trio: React.FC<{ s: number; a: number; b: number }> = ({ s, a, b }) => <>{LISTA.map(([id, n, e], i) => { const k = tw(s, a + i * 0.28, a + i * 0.28 + 0.35, 0, 1, sale) * (1 - tw(s, b, b + 0.22)); return k <= 0.01 ? null : <div key={id} style={{ position: 'absolute', left: 60 + i * 325, top: 610, width: 310, textAlign: 'center', transform: `scale(${k})` }}>
  <div style={{ width: 298, height: 298, margin: '0 auto', borderRadius: 160, overflow: 'hidden', border: '7px solid #fff', background: AZUL, boxShadow: '0 20px 40px rgba(0,0,0,.55)', boxSizing: 'border-box' }}><svg viewBox="90 125 420 420" width={284} height={284} style={{ display: 'block' }}><Activo id={id} f={Math.round(s * 30)} /></svg></div>
  <div style={{ fontFamily: COND, fontWeight: 800, fontSize: 84, lineHeight: 1, color: BL, marginTop: 18, textShadow: '0 4px 16px rgba(0,0,0,.8)' }}>{n}</div><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 42, lineHeight: 1, color: AMA, marginTop: 8, textShadow: '0 4px 16px rgba(0,0,0,.8)' }}>{e} escaños</div></div>; })}</>;
const MINI = { x: 235, y: 1010, w: 250 };

export const caso: CasoMapa = {
  palabras: PAL,
  claves: ['peligro', 'vota', 'pp', 'europa', 'familia', 'vox', 'ribera', 'europeista', 'desleal', 'congreso', 'pide', 'impensable', 'ley', 'numero', 'psoe'],
  viajes: [
    [-1, 0, 2500, 4700, 0.36, 0],
    [0.05, T.peligro, P.mad[0] + 100, P.mad[1] - 150, 0.5, 0],
    [T.hoy - 0.3, T.hoy + 0.4, P.mad[0], P.mad[1], 0.7, 0],
    [T.promete - 0.2, T.promete + 0.9, P.bru[0], P.bru[1], 0.6, 0.15],
    [T.pero - 0.3, T.pero + 0.5, P.est[0], P.est[1], 0.8, 0.05],
    [T.dic - 0.3, T.dic + 0.9, P.gib[0], P.gib[1] - 60, 0.95, 0.25],
    [T.resp - 0.3, T.resp + 0.8, P.est[0] - 100, P.est[1], 0.55, 0.2],
    [T.dice - 0.3, T.dice + 0.8, P.gib[0] + 60, P.gib[1] - 260, 0.7, 0.2],
    [T.que - 0.3, T.que + 0.4, P.mad[0], P.mad[1], 0.8, 0],
    [T.salir - 0.3, T.salir + 0.5, 3000, 4300, 0.32, 0],
    [T.tu - 0.3, T.tu + 0.9, 3300, 4300, 0.3, 0],
  ],
  banderas: [
    { id: 'ESP', de: P.mad, k: (s) => tw(s, -0.4, T.peligro), op: (s) => 1 - tw(s, T.promete, T.promete + 0.4) + tw(s, T.dic, T.dic + 0.4) * (1 - tw(s, T.resp - 0.2, T.resp + 0.2)) + tw(s, T.dice, T.dice + 0.4) * (1 - tw(s, T.salir - 0.2, T.salir + 0.1)) },
    { id: 'UE', de: P.bru, k: (s) => tw(s, T.promete + 0.1, T.promete + 1), op: (s) => tw(s, T.promete, T.promete + 0.2) * (1 - tw(s, T.pero - 0.2, T.pero + 0.2)) + tw(s, T.resp, T.resp + 0.3) * (1 - tw(s, T.dice - 0.2, T.dice + 0.1)) + tw(s, T.salir - 0.1, T.salir + 0.4) },
    { id: 'FRA', de: P.est, k: (s) => tw(s, T.pero - 0.1, T.pero + 0.6), op: (s) => 1 - tw(s, T.dic - 0.2, T.dic + 0.2) },
  ],
  rutas: [[P.mad, P.bru, 0.14, T.promete - 0.1, T.promete + 0.8, T.pero], [P.bru, P.est, 0.12, T.pero - 0.3, T.pero + 0.4, T.dic - 0.1], [P.est, P.gib, -0.1, T.dic - 0.3, T.dic + 0.8, T.resp - 0.1]],
  puntos: [[P.mad, -1, T.promete], [P.bru, T.promete, T.pero], [P.est, T.pero, T.dic], [P.gib, T.dic, T.resp], [P.est, T.resp, T.dice], [P.gib, T.dice, T.que], [P.mad, T.que, T.salir]],
  aviso: 'Dibujos: recreación',
  golpes: [T.peligro, T.voto, T.contra, T.noeu],
  grandes: [
    { a: T.hoy - 0.25, b: T.promete + 0.15, p: P.mad, id: 'PERSONAJE_FEIJOO_HABLANDO_01', vb: [600, 800], w: 800, top: 480, corte: true },
    { a: T.pero - 0.05, b: T.leyen - 0.45, p: P.est, id: 'INSTITUCION_PARLAMENTO_EUROPEO_01', vb: [900, 900], w: 960, top: 270 },
    { a: T.leyen - 0.3, b: T.quees - 0.05, p: P.est, id: 'PERSONAJE_VON_DER_LEYEN_DISCURSO_ATRIL_01', vb: [600, 960], w: 740, top: 480, corte: true },
    { a: T.que - 0.15, b: T.salir - 0.3, p: P.mad, id: 'INSTITUCION_CONGRESO_DIPUTADOS_01', vb: [900, 900], w: 960, top: 270 },
  ],
  portada: { seg: T.peligro + 0.75, a: 'España en la UE,', b: 'en peligro', s: 146 },
  gancho: { a: 'España en la UE,', b: 'en peligro', fin: T.suena },
  cabeceras: [
    [T.suena, T.hoy - 0.25, '¿Exagerado?', 'Lo que prometen y lo que votan'],
    [T.hoy - 0.05, T.promete - 0.1, 'Hoy, el PP', '134 escaños, primera fuerza'],
    [T.pero, T.leyen - 0.35, 'Estrasburgo', '27 de noviembre de 2024'],
    [T.leyen - 0.15, T.dic - 0.3, 'La Comisión', 'Aprobada por 370 a 282'],
    [T.dic, T.resp - 0.3, 'Tratado de Gibraltar', 'Voto en comisiones, 1‑12‑2026'],
    [T.resp, T.decl - 0.2, 'El PP responde', 'El «no» de 2024'],
    [T.decl - 0.05, T.dice - 0.3, 'El PP responde', 'Dolors Montserrat, 27‑11‑2024'],
    [T.dice, T.que - 0.25, 'El PP responde', 'Sobre el tratado de Gibraltar'],
    [T.que - 0.05, T.salir - 0.3, 'Que decida el Congreso', 'Lo que pide el PP'],
    [T.salir, T.tu - 0.3, 'Salir de la UE', 'No lo pide'],
  ],
  focos: [[-1, -0.5, T.hoy - 0.3, T.hoy], [T.promete + 0.4, T.promete + 0.7, T.pero - 0.3, T.pero], [T.dic + 0.7, T.dic + 1, T.resp - 0.3, T.resp], [T.resp, T.resp + 0.3, T.que - 0.3, T.que], [T.salir, T.salir + 0.3, T.tu - 0.2, T.tu]],
  piezas: (s) => { const [c, d] = caida(s); return <>
    <Corro s={s} a={-1} b={T.mira - 0.15} x={540} y={830} w={550} cae={c} desde={d} />
    <Trio s={s} a={T.mira} b={T.hoy - 0.3} />
    <Documento s={s} a={T.promete + 0.1} b={T.pero - 0.75} rojo={T.donde + 0.1} cabecera="PROGRAMA ELECTORAL DEL PP" fecha="2026" antes="«España volverá a estar donde" marcado="se decide Europa" despues="»" pie="Recreación. Programa, pág. 73" />
    <Sello s={s} a={T.voto} b={T.leyen - 0.4} t="VOTÓ EN CONTRA" c={ROJO} y={1110} z={108} />
    <Foto s={s} a={T.quees - 0.1} b={T.dic - 0.3} src="ppe.jpg" y={552} w={800} h={470} pos="62% 40%" pie="Feijóo, Zagreb, 30‑1‑2026" autor="Foto: EPP · CC BY 4.0" />
    <Sello s={s} a={T.familia} b={T.dic - 0.3} t="PARTIDO POPULAR EUROPEO" c={AZUL} y={930} z={64} />
    <Foto s={s} a={T.dic + 0.35} b={T.resp - 0.3} src="verja.jpg" y={552} w={820} h={470} pie="Gibraltar, 23‑4‑2001" autor="Foto: NASA (ISS)" />
    <Sello s={s} a={T.contra} b={T.vox - 0.15} t="4 DEL PP, EN CONTRA" c={ROJO} y={925} z={96} />
    <Sello s={s} a={T.vox} b={T.resp - 0.3} t="Y 1 DE VOX" c={ROJO} y={925} z={96} />
    <Foto s={s} a={T.su - 0.1} b={T.decl - 0.3} src="ribera.jpg" y={552} w={780} h={370} pos="50% 60%" pie="Ribera, 27‑11‑2024" autor="Foto: Comisión Europea · CC BY 4.0" rot={1.2} />
    <Cita s={s} a={T.noeu - 0.05} b={T.decl - 0.3} y={1040} t="«No a Teresa Ribera»" q="Comunicado del PP, 27‑11‑2024" />
    <Foto s={s} a={T.decl - 0.1} b={T.dice - 0.3} src="mont.jpg" y={552} w={680} h={370} pos="50% 25%" pie="Montserrat, 26‑7‑2017" autor="Foto: C. Cifuentes · CC BY 2.0" />
    <Cita s={s} a={T.eur - 0.35} b={T.dice - 0.3} y={1040} t="«Somos profundamente europeístas»" q="Comunicado del PP, 27‑11‑2024" />
    <Foto s={s} a={T.dice + 0.1} b={T.que - 0.3} src="penon.jpg" y={552} w={780} h={370} pie="El Peñón, 23‑4‑2001" autor="Foto: NASA (ISS)" rot={1.2} />
    <Cita s={s} a={T.desleal - 0.45} b={T.que - 0.3} y={1040} t="«Crea competencia desleal»" q="F. Millán Mon, eurodiputado del PP" />
    <Corro s={s} a={T.salir - 0.1} b={T.tu - 0.1} x={540} y={850} w={600} cae={0} desde={0} />
    <Corro s={s} a={T.voto - 0.1} b={T.leyen - 0.4} {...MINI} y={700} x={840} cae={c} desde={d} />
  </>; },
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'ESPAÑA FUERA DE LA UE', pregunta: '¿DÓNDE LA PONES TÚ?' },
  sonidos: [[T.peligro + 0.35, 'golpe', 0.4], [T.promete + 0.1, 'papel', 0.35], [T.voto, 'sello', 0.36], [T.familia, 'golpe-suave', 0.35], [T.contra, 'sello', 0.36], [T.noeu, 'sello', 0.36], [T.eur, 'golpe-suave', 0.35], [T.que, 'golpe-suave', 0.35], [T.pide, 'golpe-overton', 0.35]] as [number, string, number][],
};
