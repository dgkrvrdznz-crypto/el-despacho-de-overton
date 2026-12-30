// Reel 40: la «prioridad nacional» valenciana, suspendida por el Constitucional. Mapa de España: solo se pinta la Comunitat Valenciana (y España entera cuando la frase habla de todo el país).
import React from 'react';
import voz from './40-politica-prioridad-nacional.palabras.json';
import { AMA, COND, NAVY, PE as E, ROJO, VERDE, CasoMapa, Documento, Foto, Sello, lector, sale, tw } from '../ReelMapa';

const { en, PAL } = lector(voz as any);
const AZUL = '#1C47B8';
const T = {
  no: en('no te da'), pais: en('país'), suena: en('Suena'), exacto: en('exacto'),
  val: en('Valencia'), pp: en('PP y Vox'), pn: en('prioridad nacional'), opt: en('Para optar'), viv: en('vivienda'), diez: en('diez años'), padron: en('padrón'),
  ojo: en('Ojo'), ser: en('ser español', 1), pide: en('Pide años'),
  gob: en('El Gobierno'), tc: en('Constitucional'), sus: en('suspendida'), auto: en('En automático'), sin: en('Sin sentencia'),
  gen: en('La Generalitat'), prim: en('primero'), aqui: en('aquí'), vale: en('Y vale'), toda: en('toda España'),
  gob2: en('El Gobierno responde'), igual: en('igualdad'), bru: en('Y Bruselas'), tope: en('el tope'), cinco: en('cinco años'),
  tri: en('El tribunal'), meses: en('cinco meses'), sigue: en('si sigue'),
  tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};
/** Documento de identidad inventado, sin datos de nadie. Entra de lado, ya visible en el primer fotograma. */
const Carne: React.FC<{ s: number; a: number; b: number; y: number; x0?: number }> = ({ s, a, b, y, x0 = 420 }) => { const k = tw(s, a, a + 0.5, 0, 1, sale), o = tw(s, a - 0.05, a + 0.1) * (1 - tw(s, b, b + 0.25)); if (o <= 0) return null;
  return <div style={{ position: 'absolute', left: 540 - 360 + (1 - k) * x0, top: y + 8 * Math.sin(s * 1.6), width: 720, height: 454, borderRadius: 34, background: 'linear-gradient(135deg,#F4EFE2,#DCE6EE 60%,#F1E3C4)', opacity: o, transform: `rotate(${-3 + (1 - k) * 9 + 0.8 * Math.sin(s)}deg) scale(${1 + 0.014 * Math.max(0, s - a)})`, boxShadow: '0 30px 70px rgba(0,0,0,.6)', overflow: 'hidden', fontFamily: COND, color: NAVY }}>
    <div style={{ height: 88, background: 'linear-gradient(180deg,#C8102E 0 25%,#F6C318 25% 75%,#C8102E 75%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontWeight: 800, fontSize: 50, letterSpacing: 10, color: NAVY, lineHeight: 1 }}>ESPAÑA</span></div>
    <svg viewBox="0 0 200 250" width={230} height={288} style={{ position: 'absolute', left: 44, top: 126 }}><rect width={200} height={250} rx={12} fill="#B9C7D6" /><circle cx={100} cy={96} r={46} fill={NAVY} /><path d="M18 250 C18 176 60 156 100 156 C140 156 182 176 182 250Z" fill={NAVY} /></svg>
    <div style={{ position: 'absolute', left: 312, top: 122, right: 34 }}><div style={{ fontWeight: 700, fontSize: 30, color: '#5b6678' }}>NACIONALIDAD</div><div style={{ fontWeight: 800, fontSize: 84, lineHeight: 0.95 }}>ESPAÑOLA</div>{[1, 0.8, 0.92].map((w, i) => <div key={i} style={{ height: 16, width: `${w * 88}%`, background: 'rgba(11,24,56,.2)', borderRadius: 8, marginTop: i ? 18 : 26 }} />)}</div>
  </div>; };
/** Diez hojas de padrón, una por año, en dos filas. */
const Hojas: React.FC<{ s: number; a: number; b: number }> = ({ s, a, b }) => <>{Array.from({ length: 10 }).map((_, i) => { const q = tw(s, a + i * 0.06, a + 0.26 + i * 0.06, 0, 1, sale) * (1 - tw(s, b, b + 0.25)); return q <= 0 ? null : <div key={i} style={{ position: 'absolute', left: 540 + ((i % 5) - 2) * 156 - 68, top: 590 + Math.floor(i / 5) * 224, width: 136, height: 196, background: '#FBF8F0', borderRadius: 8, transform: `scale(${q}) rotate(${((i * 37) % 7) - 3}deg)`, boxShadow: '0 14px 30px rgba(0,0,0,.5)', textAlign: 'center', fontFamily: COND, fontWeight: 800, color: NAVY, overflow: 'hidden' }}><div style={{ background: NAVY, color: '#fff', fontSize: 30, padding: '4px 0 6px' }}>PADRÓN</div><div style={{ fontSize: 34, marginTop: 14 }}>AÑO</div><div style={{ fontSize: 88, lineHeight: 0.92 }}>{i + 1}</div></div>; })}</>;

export const caso: CasoMapa = {
  mapa: 'espana',
  palabras: PAL,
  claves: ['exacto', 'prioridad', 'nacional', 'padron', 'anos', 'constitucional', 'suspendida', 'igualdad', 'espana', 'cinco', 'meses', 'impensable', 'numero', 'automatico', 'sentencia', 'primero'],
  viajes: [
    [-1, 0, 2800, 3900, 0.25, 0],
    [0.05, T.suena, 2700, 4000, 0.205, 0],
    [T.val - 0.6, T.val + 0.45, E.valencia[0] - 60, E.valencia[1] + 60, 0.62, 0.05],
    [T.opt - 0.1, T.opt + 0.7, E.valencia[0] - 40, E.valencia[1] - 60, 0.78, 0],
    [T.gob - 0.35, T.tc - 0.1, E.madrid[0], E.madrid[1], 0.85, 0.3],
    [T.gen - 0.4, T.gen + 0.5, E.valencia[0] - 40, E.valencia[1] + 40, 0.7, 0.3],
    [T.vale - 0.05, T.toda + 0.1, 2800, 4000, 0.2, 0],
    [T.gob2 - 0.3, T.gob2 + 0.6, E.madrid[0], E.madrid[1], 0.7, 0],
    [T.bru - 0.2, T.bru + 0.7, 2900, 3000, 0.4, 0],
    [T.tri - 0.35, T.tri + 0.5, E.madrid[0], E.madrid[1], 0.85, 0.1],
    [T.tu - 0.4, T.tu + 0.9, 2800, 4000, 0.2, 0],
  ],
  banderas: [
    { id: 'ESP', de: E.madrid, k: (s) => s < 6 ? 0.3 + 0.7 * tw(s, -0.2, T.pais) : tw(s, T.vale, T.toda + 0.5), op: (s) => s < 6 ? 1 - tw(s, T.val - 0.5, T.val) : 1 - tw(s, T.gob2 - 0.2, T.gob2 + 0.3) },
    { id: 'VC', de: E.valencia, k: (s) => tw(s, T.val - 0.1, T.val + 0.8), op: (s) => 1 - 0.55 * tw(s, T.gob - 0.3, T.gob + 0.3) + 0.55 * tw(s, T.gen - 0.4, T.gen) - tw(s, T.bru, T.bru + 0.4) },
  ],
  rutas: [[E.valencia, E.madrid, 0.16, T.gob - 0.25, T.tc - 0.1, T.gen - 0.3], [E.madrid, E.valencia, 0.16, T.gen - 0.35, T.gen + 0.4, T.vale]],
  puntos: [[E.valencia, T.val, T.tu], [E.madrid, T.gob, T.tu]],
  anos: [[-9, '2026'], [T.val, 'julio 2026'], [T.diez - 0.1, 'desde 2016'], [T.ojo, 'julio 2026'], [T.gob, 'nov. 2026'], [T.sus - 0.1, 'dic. 2026'], [T.gob2, 'nov. 2026'], [T.tope, 'desde 2021'], [T.tri, 'hasta mayo 2027']],
  contador: { rotulo: 'años de padrón, según la ley', uno: 'año', fin: T.sus - 0.1, valores: [[T.diez, 10]] },
  aviso: 'Dibujos: recreación',
  golpes: [T.no, T.exacto, T.sus, T.cinco],
  grandes: [
    { a: T.gob - 0.2, b: T.tc - 0.32, p: E.madrid, id: 'INSTITUCION_MONCLOA_01', vb: [900, 900], w: 960, top: 270 },
    { a: T.tc - 0.3, b: T.gen - 0.35, p: E.madrid, id: 'INSTITUCION_TRIBUNAL_CONSTITUCIONAL_01', vb: [900, 900], w: 960, top: 270 },
    { a: T.gen + 0.75, b: T.vale - 0.05, p: E.valencia, id: 'PERSONAJE_PEREZ_LLORCA_HABLANDO_01', vb: [600, 800], w: 1000, top: 300, corte: true },
    { a: T.gob2 - 0.1, b: T.bru - 0.15, p: E.madrid, id: 'PERSONAJE_SAIZ_HABLANDO_01', vb: [600, 800], w: 1000, top: 300, corte: true },
  ],
  portada: { seg: 1.2, a: 'Ser español', b: 'ya no te da prioridad', s: 108 },
  gancho: { a: 'Ser español', b: 'ya no te da prioridad', fin: T.suena - 0.05 },
  cabeceras: [
    [T.suena + 0.05, T.val - 0.3, 'Suena rotundo', 'Pero hay letra pequeña'],
    [T.val + 0.2, T.opt - 0.1, 'Les Corts', 'Ley 5/2026, de 31 de julio'],
    [T.opt + 0.05, T.diez - 0.2, 'Vivienda protegida', 'Para inscribirse como comprador'],
    [T.ojo + 0.05, T.gob - 0.3, 'La letra pequeña', 'Artículo 45 de la ley'],
    [T.gob - 0.1, T.tc - 0.3, 'El Gobierno', 'Recurso: 10 de noviembre'],
    [T.tc - 0.2, T.gen - 0.4, 'Constitucional', 'Suspensión: 22 de diciembre'],
    [T.gen, T.vale - 0.1, 'La Generalitat', 'Pérez Llorca (PP), 23 de diciembre'],
    [T.vale + 0.05, T.gob2 - 0.3, 'Toda España', 'Suma en cualquier municipio'],
    [T.gob2, T.bru - 0.15, 'El Gobierno', 'Elma Saiz (PSOE), 10 de noviembre'],
    [T.bru + 0.05, T.tri - 0.3, 'Bruselas', 'Límite para extranjeros residentes'],
    [T.tri, T.tu - 0.3, 'Falta la sentencia', 'Todavía no hay decisión de fondo'],
  ],
  focos: [[T.val + 0.1, T.val + 0.5, T.opt - 0.2, T.opt + 0.1], [T.viv - 0.4, T.viv - 0.1, T.gob - 0.3, T.gob], [T.gob - 0.05, T.gob + 0.2, T.tc - 0.3, T.tc], [T.gen, T.gen + 0.3, T.gen + 0.8, T.gen + 1.1], [T.bru - 0.1, T.bru + 0.2, T.tu - 0.2, T.tu + 0.2]],
  piezas: (s) => <>
    <Carne s={s} a={-0.25} b={T.val - 0.45} y={600} />
    <Sello s={s} a={T.no} b={T.suena - 0.05} t="SIN PRIORIDAD" c={ROJO} y={1110} z={118} />
    <Sello s={s} a={T.exacto} b={T.val - 0.45} t="NO EXACTAMENTE" c={AZUL} y={1110} z={112} />
    <Foto s={s} a={T.val + 0.1} b={T.opt - 0.2} src="corts.jpg" y={545} w={800} h={470} pie="València, 6‑12‑2012" autor="Foto: Joanbanjo · CC BY‑SA 3.0" />
    <Sello s={s} a={T.pn} b={T.opt - 0.2} t="PRIORIDAD NACIONAL" c={AZUL} y={965} z={92} />
    <Foto s={s} a={T.opt} b={T.diez - 0.3} src="vivienda.jpg" y={552} w={800} h={490} pie="Aller (Asturias), 2006" autor="Foto: Josemanuel · CC BY‑SA 2.5" rot={1.3} />
    <Documento s={s} a={T.diez - 0.4} b={T.ojo - 0.35} rojo={T.diez + 0.1} cabecera="LEY 5/2026 · ART. 45" fecha="31 jul. 2026" antes="«…un mínimo de" marcado="diez años" despues="de empadronamiento histórico…»" pie="Recreación. Texto citado por elDiario.es" />
    <Carne s={s} a={T.ojo} b={T.pide - 0.2} y={590} x0={-420} />
    <Sello s={s} a={T.ser} b={T.pide - 0.15} t="NO LO PIDE" c={ROJO} y={1110} z={112} />
    <Hojas s={s} a={T.pide - 0.1} b={T.gob - 0.3} />
    <Sello s={s} a={T.sus} b={T.gen - 0.4} t="SUSPENDIDA" c={ROJO} y={1110} z={118} />
    <Foto s={s} a={T.gen - 0.1} b={T.gen + 0.75} src="palau.jpg" y={562} w={800} h={520} pos="60% 40%" pie="València, 31‑7‑2026" autor="Foto: Enric · CC BY‑SA 4.0" />
    <Sello s={s} a={T.prim} b={T.vale - 0.1} t="PRIMERO, MÁS AÑOS" c={AZUL} y={1135} z={94} />
    <Sello s={s} a={T.toda + 0.1} b={T.gob2 - 0.3} t="VALE EN TODA ESPAÑA" c={AZUL} y={1110} z={82} />
    <Sello s={s} a={T.igual} b={T.bru - 0.15} t="ROMPE LA IGUALDAD" c={AZUL} y={1135} z={94} />
    <Foto s={s} a={T.bru - 0.1} b={T.tri - 0.3} src="brunner.jpg" y={545} w={640} h={520} pos="50% 20%" pie="Magnus Brunner, 2020" autor="Foto: BMF Austria · CC BY 2.0" rot={1.3} />
    <Sello s={s} a={T.cinco} b={T.tri - 0.3} t="TOPE: CINCO AÑOS" c={AZUL} y={1000} z={94} />
    <Foto s={s} a={T.tri - 0.1} b={T.tu - 0.2} src="tc.jpg" y={545} w={820} h={470} pie="Madrid, 24‑2‑2013" autor="Foto: K3T0 · CC BY 3.0" />
    <Sello s={s} a={T.meses} b={T.tu - 0.2} t="MÁXIMO CINCO MESES" c={AZUL} y={940} z={92} />
  </>,
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'PRIORIDAD NACIONAL', pregunta: '¿DÓNDE LA PONES TÚ?' },
  sonidos: [...[T.no, T.sus].map((q) => [q, 'sello', 0.42]), [T.exacto, 'corte', 0.35], [T.opt, 'papel', 0.4], [T.diez, 'golpe-suave', 0.42], [T.pide, 'papel', 0.4], ...[T.gen, T.gob2].map((q) => [q, 'golpe-overton', 0.32]), [T.cinco, 'golpe-suave', 0.42], [T.meses, 'papel', 0.4]] as [number, string, number][],
};
void AMA; void VERDE;
