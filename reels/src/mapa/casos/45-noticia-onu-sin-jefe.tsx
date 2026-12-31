// Reel 45 (noticia): la ONU se queda sin secretario general definitivo. Hilo visual: la silla vacía. Primer caso con el mapa del mundo.
import React from 'react';
import { Easing } from 'remotion';
import { Activo } from '../../biblioteca';
import voz from './45-noticia-onu-sin-jefe.palabras.json';
import { AMA, BL, COND, NAVY, PM, ROJO, VERDE, CasoMapa, Foto, Sello, Tarjeta, lector, sale, tw } from '../ReelMapa';

const { en, PAL } = lector(voz as any);
const ONU = '#3E8EDE';
const T = {
  jefe: en('jefe'), nadie: en('nadie'), ant: en('António'), diez: en('diez años'), nohay: en('no hay'),
  cons: en('El Consejo'), vot: en('votado'), once: en('Once', 1), bloq: en('bloqueos'),
  fav: en('La favorita'), reb: en('Rebeca'), tuvo: en('tuvo'), quince: en('quince'), basta: en('No le'),
  cinco: en('Cinco países'), veto: en('veto'), secr: en('El voto'), was: en('Washington'), mos: en('Moscú'), ycon: en('Y contra'), lond: en('Londres'),
  asi: en('Así'), inter: en('interina'), cat: en('Catherine'), prim: en('primera'), solo: en('Solo dos'), quit: en('Quitamos'),
  erd: en('Erdogan'), dice: en('Dice'), krem: en('El Kremlin'), dice2: en('Dice', 1), tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};
const G = '#C9D2E6';
/** Sillón de la presidencia, azul ONU. `t` = lo que hay en él. */
const Silla: React.FC<{ s: number; a: number; b: number; x: number; y: number; w: number; t?: string; ct?: string; tt?: number }> = ({ s, a, b, x, y, w, t, ct = AMA, tt = 0 }) => { const k = tw(s, a, a + 0.35, 0, 1, sale) * (1 - tw(s, b, b + 0.25)); if (k <= 0.01) return null; const q = tw(s, tt, tt + 0.3, 0, 1, sale);
  return <svg viewBox="0 0 400 480" width={w} height={w * 1.2} style={{ position: 'absolute', left: x - w / 2, top: y - w * 0.6, overflow: 'visible', transform: `scale(${k * (1 + 0.012 * Math.max(0, s - Math.max(0, a)))})`, filter: 'drop-shadow(0 26px 30px rgba(0,0,0,.6))' }}>
    <defs><linearGradient id="si" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6FB2F0" /><stop offset="0.55" stopColor={ONU} /><stop offset="1" stopColor="#1F5FA8" /></linearGradient><linearGradient id="ma" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B9803F" /><stop offset="1" stopColor="#7A4E20" /></linearGradient></defs>
    <path d="M186 392h28v40h-28z" fill="#2A2F3C" /><path d="M200 424 L92 462 M200 424 L308 462 M200 424 L200 470" stroke="#2A2F3C" strokeWidth={17} strokeLinecap="round" />{[92, 200, 308].map((c) => <circle key={c} cx={c} cy={468} r={12} fill="#11151F" />)}
    <path d="M74 60 Q78 8 200 8 Q322 8 326 60 L312 300 H88Z" fill="url(#ma)" /><path d="M92 66 Q96 26 200 26 Q304 26 308 66 L296 296 H104Z" fill="url(#si)" />
    <path d="M150 34 L158 292 M250 34 L242 292" stroke="#174E8E" strokeOpacity={0.45} strokeWidth={4} fill="none" />
    <path d="M72 300 Q200 276 328 300 L338 366 Q200 398 62 366Z" fill="url(#si)" /><path d="M62 366 Q200 398 338 366 L334 390 Q200 420 66 390Z" fill="#174E8E" />
    <path d="M36 232 Q34 214 56 214 L98 214 Q108 214 106 232 L104 246 L62 248 L70 340 L48 340Z" fill="url(#ma)" /><path d="M364 232 Q366 214 344 214 L302 214 Q292 214 294 232 L296 246 L338 248 L330 340 L352 340Z" fill="url(#ma)" />
    {t && s >= tt && <text x={200} y={t.length > 1 ? 180 : 222} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={t.length > 1 ? 62 : 190} fill={ct} transform={`translate(200 160) scale(${q}) translate(-200 -160)`} style={{ paintOrder: 'stroke' }} stroke={NAVY} strokeWidth={10} strokeLinejoin="round">{t}</text>}
  </svg>; };
/** Guterres se levanta y se va por la derecha. */
const SeVa: React.FC<{ s: number }> = ({ s }) => { const k = tw(s, T.jefe - 0.5, T.jefe + 0.4, 0, 1, Easing.in(Easing.quad)); if (k >= 1) return null; const e = 1 + 0.03 * s;
  return <svg viewBox="0 0 600 1200" width={330} height={660} style={{ position: 'absolute', left: 375 + 760 * k, top: 505, overflow: 'visible', transform: `scale(${e}) rotate(${4 * Math.sin(k * 9) * (k > 0 ? 1 : 0)}deg)`, transformOrigin: '50% 90%', filter: 'drop-shadow(0 22px 30px rgba(0,0,0,.6))' }}><Activo id="PERSONAJE_GUTERRES_CAMINANDO_01" f={Math.round(s * 38) + 6} /></svg>; };
/** Once papeletas que se van tachando. */
const Papeletas: React.FC<{ s: number; a: number; b: number; y: number }> = ({ s, a, b, y }) => { const o = 1 - tw(s, b, b + 0.22); if (s < a || o <= 0) return null; return <>{Array.from({ length: 11 }).map((_, i) => { const t0 = a + i * 0.105, k = tw(s, t0, t0 + 0.22, 0, 1, sale), x = tw(s, t0 + 0.3, t0 + 0.45), f = i < 6 ? 0 : 1, n = f ? 5 : 6, c = f ? i - 6 : i;
  return <svg key={i} viewBox="0 0 100 120" width={116} height={139} style={{ position: 'absolute', left: 540 + (c - (n - 1) / 2) * 134 - 58, top: y + f * 152, opacity: o, transform: `scale(${k}) rotate(${((i * 37) % 9) - 4}deg)`, filter: 'drop-shadow(0 10px 14px rgba(0,0,0,.5))', overflow: 'visible' }}><rect width={100} height={120} rx={7} fill="#FBF8F0" /><text x={50} y={84} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={76} fill={NAVY}>{i + 1}</text><path d="M12 18 L88 104 M88 18 L12 104" stroke={ROJO} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${x} 2`} opacity={x > 0 ? 0.92 : 0} /></svg>; })}</>; };
/** Los quince asientos del Consejo en herradura: diez a favor, cinco en contra (dos de ellos con veto). */
const Asientos: React.FC<{ s: number; a: number; b: number; y: number }> = ({ s, a, b, y }) => { const o = tw(s, a, a + 0.25) * (1 - tw(s, b, b + 0.22)); if (o <= 0) return null; const n = Math.round(tw(s, T.tuvo, T.tuvo + 0.6, 0, 10)), r = tw(s, T.quince - 0.1, T.quince + 0.25), v = tw(s, T.basta, T.basta + 0.25, 0, 1, sale);
  return <svg viewBox="-450 -470 900 620" width={900} height={620} style={{ position: 'absolute', left: 90, top: y, opacity: o, overflow: 'visible', filter: 'drop-shadow(0 20px 26px rgba(0,0,0,.55))' }}>
    <path d="M-352 60 A352 352 0 0 1 352 60" fill="none" stroke="#C98B3C" strokeWidth={112} /><path d="M-352 60 A352 352 0 0 1 352 60" fill="none" stroke="#E7B265" strokeWidth={92} />
    {Array.from({ length: 15 }).map((_, i) => { const an = Math.PI * (1 - i / 14) , x = 352 * Math.cos(an), yy = 40 - 352 * Math.sin(an), si = i < 10, on = si ? i < n : r > 0.5, ve = i >= 13; return <g key={i} transform={`translate(${x} ${yy}) scale(${ve ? 1 + 0.28 * v : 1})`}><circle r={33} fill={on ? (si ? VERDE : ROJO) : '#23304F'} stroke={ve && v > 0 ? AMA : '#fff'} strokeWidth={ve && v > 0 ? 8 : 5} />{on && <path d={si ? 'M-14 1 L-4 12 L15 -11' : 'M-11 -11 L11 11 M11 -11 L-11 11'} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}</g>; })}
    <text y={-40} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={250} fill={BL} stroke={NAVY} strokeWidth={14} style={{ paintOrder: 'stroke' }}>{n}</text><text y={34} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={66} fill={AMA} stroke={NAVY} strokeWidth={8} style={{ paintOrder: 'stroke' }} opacity={r}>DE 15</text>
  </svg>; };
const EST = 'M0 -10 L2.9 -3.1 L9.5 -3.1 L4.2 1.2 L6.2 8.1 L0 4 L-6.2 8.1 L-4.2 1.2 L-9.5 -3.1 L-2.9 -3.1Z';
const BAND: Record<string, React.ReactNode> = {
  us: <><rect x={-80} y={-55} width={160} height={110} fill="#fff" />{[0, 2, 4, 6].map((i) => <rect key={i} x={-80} y={-55 + i * 15.7} width={160} height={15.7} fill="#B22234" />)}<rect x={-80} y={-55} width={78} height={63} fill="#3C3B6E" />{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <path key={`${r}${c}`} transform={`translate(${-50 + c * 19} ${-43 + r * 19}) scale(.75)`} d={EST} fill="#fff" />))}</>,
  ru: <><rect x={-80} y={-55} width={160} height={37} fill="#fff" /><rect x={-80} y={-18} width={160} height={37} fill="#0039A6" /><rect x={-80} y={19} width={160} height={37} fill="#D52B1E" /></>,
  cn: <><rect x={-80} y={-55} width={160} height={110} fill="#EE1C25" /><path transform="translate(-24 -8) scale(1.9)" d={EST} fill="#FFFF00" />{[[4, -34], [16, -18], [16, 2], [4, 18]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(.65)`} d={EST} fill="#FFFF00" />)}</>,
  fr: <><rect x={-80} y={-55} width={62} height={110} fill="#0055A4" /><rect x={-18} y={-55} width={36} height={110} fill="#fff" /><rect x={18} y={-55} width={62} height={110} fill="#EF4135" /></>,
  gb: <><rect x={-80} y={-55} width={160} height={110} fill="#012169" /><path d="M-80 -55 L80 55 M80 -55 L-80 55" stroke="#fff" strokeWidth={22} /><path d="M-80 -55 L80 55 M80 -55 L-80 55" stroke="#C8102E" strokeWidth={8} /><path d="M0 -55 V55 M-80 0 H80" stroke="#fff" strokeWidth={36} /><path d="M0 -55 V55 M-80 0 H80" stroke="#C8102E" strokeWidth={21} /></>,
};
/** Los cinco con veto. `luz` = a quién señala la prensa y desde cuándo. */
const Cinco: React.FC<{ s: number; a: number; b: number; y: number; w?: number; luz?: [string, number, number][]; paso?: number }> = ({ s, a, b, y, w = 158, luz = [], paso = 0.12 }) => <>{[['us', 'EE. UU.'], ['ru', 'Rusia'], ['cn', 'China'], ['fr', 'Francia'], ['gb', 'R. Unido']].map(([id, n], i) => { const k = tw(s, a + i * paso, a + i * paso + 0.28, 0, 1, sale) * (1 - tw(s, b, b + 0.2)); if (k <= 0.01) return null; const l = luz.find(([q, d, h]) => q === id && s >= d && s < h), hay = luz.some(([, d, h]) => s >= d && s < h), e = l ? tw(s, l[1], l[1] + 0.22, 0, 1, sale) : 0;
  return <div key={id} style={{ position: 'absolute', left: 540 + (i - 2) * (w + 12) - w / 2, top: y, width: w, textAlign: 'center', transform: `scale(${k * (1 + 0.1 * e)})`, opacity: hay && !l ? 0.5 : 1, zIndex: l ? 2 : 1 }}><svg viewBox="-56 -56 112 112" width={w - 14} height={w - 14} style={{ display: 'block', margin: '0 auto', overflow: 'visible', filter: 'drop-shadow(0 12px 16px rgba(0,0,0,.55))' }}><clipPath id={'b' + id + a}><circle r={50} /></clipPath><g clipPath={`url(#b${id + a})`}>{BAND[id]}</g><circle r={50} fill="none" stroke={l ? AMA : '#fff'} strokeWidth={l ? 9 : 5} />{l && <text y={27} textAnchor="middle" fontFamily={COND} fontWeight={800} fontSize={82} fill={AMA} stroke={NAVY} strokeWidth={10} style={{ paintOrder: 'stroke' }}>?</text>}</svg><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 40, lineHeight: 1, marginTop: 6, color: l ? AMA : BL, textShadow: '0 3px 12px rgba(0,0,0,.9)' }}>{n}</div></div>; })}</>;
const Cita: React.FC<{ s: number; a: number; b: number; y: number; t: string; q: string }> = ({ s, a, b, y, t, q }) => { const o = tw(s, a, a + 0.25) * (1 - tw(s, b, b + 0.2)); return o <= 0 ? null : <div style={{ position: 'absolute', left: 150, width: 780, top: y, opacity: o, transform: `translateY(${(1 - o) * 24}px)`, background: NAVY, border: `5px solid ${AMA}`, borderRadius: 14, padding: '10px 20px 12px', boxSizing: 'border-box', boxShadow: '0 20px 46px rgba(0,0,0,.55)', textAlign: 'center' }}><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 46, lineHeight: 1.02, color: BL, textWrap: 'balance' as any }}>{t}</div><div style={{ fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 24, color: G, marginTop: 5 }}>{q}</div></div>; };
const en_ = (a: number, b: number) => (s: number) => tw(s, a, a + 0.25) * (1 - tw(s, b - 0.2, b + 0.1));

export const caso: CasoMapa = {
  mapa: 'mundo', palabras: PAL,
  claves: ['jefe', 'guterres', 'once', 'bloqueos', 'grynspan', 'diez', 'veto', 'secreto', 'washington', 'moscu', 'londres', 'interina', 'pollard', 'mujer', 'erdogan', 'abolirlo', 'kremlin', 'mantenerlo', 'impensable', 'ley', 'numero'],
  numeros: [['ciento noventa', '190']],
  viajes: [
    [-1, 0, 2600, 2300, 0.42, 0], [0.05, T.jefe + 0.6, PM.ny[0], PM.ny[1], 0.8, 0],
    [T.ant - 0.3, T.ant + 0.6, PM.lis[0], PM.lis[1], 0.9, 0.3], [T.cons - 0.3, T.cons + 0.6, PM.ny[0], PM.ny[1], 1.0, 0.3],
    [T.fav - 0.3, T.fav + 0.6, PM.sj[0], PM.sj[1], 1.3, 0.2], [T.cinco - 0.3, T.cinco + 0.6, 2600, 2300, 0.42, 0],
    [T.was - 0.5, T.was + 0.1, PM.was[0], PM.was[1], 0.7, 0], [T.mos - 0.35, T.mos + 0.2, PM.mos[0], PM.mos[1], 0.6, 0.1],
    [T.ycon, T.ycon + 0.7, PM.adis[0], PM.adis[1] - 200, 0.8, 0.1], [T.lond - 0.5, T.lond + 0.2, PM.lon[0], PM.lon[1], 0.9, 0.1],
    [T.asi - 0.2, T.asi + 0.8, PM.geo[0], PM.geo[1] - 150, 1.1, 0.2], [T.solo - 0.3, T.solo + 0.5, PM.ny[0], PM.ny[1], 0.9, 0.2],
    [T.quit - 0.3, T.quit + 0.4, 5000, 2300, 0.42, 0], [T.erd - 0.25, T.erd + 0.4, PM.ank[0], PM.ank[1] - 60, 0.85, 0], [T.krem - 0.3, T.krem + 0.4, PM.mos[0], PM.mos[1], 0.6, 0.1],
    [T.tu - 0.3, T.tu + 0.9, 4300, 2500, 0.4, 0],
  ],
  banderas: [
    { id: 'USA', de: PM.ny, k: (s) => tw(s, -0.4, T.nadie), op: (s) => 1 - tw(s, T.ant - 0.1, T.ant + 0.3) + en_(T.was - 0.3, T.mos)(s) },
    { id: 'PRT', de: PM.lis, k: (s) => tw(s, T.ant, T.ant + 0.8), op: en_(T.ant, T.cons) },
    { id: 'CRI', de: PM.sj, k: (s) => tw(s, T.fav, T.fav + 0.7), op: en_(T.fav, T.cinco) },
    { id: 'ARE', de: PM.adis, k: (s) => tw(s, T.ycon + 0.2, T.ycon + 0.8), op: en_(T.ycon, T.lond) },
    { id: 'GBR', de: PM.lon, k: (s) => tw(s, T.lond - 0.2, T.lond + 0.3), op: en_(T.lond - 0.2, T.asi) },
    { id: 'GUY', de: PM.geo, k: (s) => tw(s, T.asi + 0.2, T.asi + 1), op: en_(T.asi, T.solo) },
    { id: 'TUR', de: PM.ank, k: (s) => tw(s, T.erd - 0.1, T.erd + 0.6), op: en_(T.erd - 0.1, T.krem) },
    { id: 'RUS', de: PM.mos, k: (s) => (s < T.quit ? tw(s, T.mos - 0.2, T.mos + 0.3) : tw(s, T.krem - 0.1, T.krem + 0.7)), op: (s) => en_(T.mos - 0.2, T.ycon + 0.1)(s) + en_(T.krem - 0.1, T.tu)(s) },
  ],
  rutas: [[PM.ny, PM.lis, 0.16, T.ant - 0.3, T.ant + 0.6, T.cons], [PM.was, PM.mos, 0.16, T.was, T.mos + 0.1, T.ycon], [PM.adis, PM.lon, -0.14, T.lond - 0.5, T.lond + 0.1, T.asi], [PM.geo, PM.ny, 0.14, T.solo - 0.4, T.solo + 0.4, T.quit]],
  puntos: [[PM.ny, -1, T.ant], [PM.lis, T.ant, T.cons], [PM.ny, T.cons, T.fav], [PM.sj, T.fav, T.cinco], [PM.was, T.was - 0.2, T.mos], [PM.mos, T.mos - 0.1, T.ycon], [PM.adis, T.ycon, T.lond], [PM.lon, T.lond - 0.1, T.asi], [PM.geo, T.asi, T.solo], [PM.ny, T.solo, T.quit], [PM.ank, T.erd, T.krem], [PM.mos, T.krem, T.tu]],
  aviso: 'Dibujos: recreación',
  golpes: [T.jefe + 0.3, T.bloq, T.basta, T.veto],
  grandes: [
    { a: T.erd - 0.15, b: T.krem - 0.3, p: PM.ank, id: 'PERSONAJE_ERDOGAN_HABLANDO_01', vb: [600, 800], w: 800, top: 345, corte: true },
    { a: T.krem - 0.1, b: T.tu - 0.3, p: PM.mos, id: 'INSTITUCION_KREMLIN_01', vb: [900, 900], w: 900, top: 290 },
  ],
  portada: { seg: T.jefe - 0.42, a: 'La ONU se queda', b: 'sin jefe', s: 146 },
  gancho: { a: 'La ONU se queda', b: 'sin jefe', fin: T.ant - 0.35 },
  cabeceras: [
    [T.ant - 0.1, T.cons - 0.3, 'António Guterres', '2017‑2026, dos mandatos'],
    [T.cons, T.fav - 0.3, 'Consejo de Seguridad', '11 votaciones, la última el 16‑12‑2026'],
    [T.fav, T.cinco - 0.3, 'Rebeca Grynspan', 'Costa Rica, la más votada'],
    [T.cinco, T.secr - 0.25, 'Los cinco con veto', 'Miembros permanentes del Consejo'],
    [T.secr - 0.05, T.ycon - 0.2, 'Voto secreto', 'Lo que dice la prensa, sin confirmar'],
    [T.ycon, T.asi - 0.3, 'Lana Nusseibeh', 'Emiratos: 8 apoyos y un posible veto'],
    [T.asi, T.solo - 0.3, 'Catherine Pollard', 'Guyana, interina desde el 1‑1‑2027'],
    [T.solo - 0.05, T.quit - 0.3, 'Solo dos meses', 'Y no puede ser candidata'],
    [T.quit - 0.05, T.erd - 0.25, '¿Quitar el veto?', 'Los cinco tendrían que aceptarlo'],
    [T.erd - 0.05, T.krem - 0.3, 'Erdogan: abolirlo', 'Presidente de Turquía'],
    [T.krem - 0.05, T.tu - 0.3, 'Kremlin: mantenerlo', 'Dmitri Peskov, portavoz'],
  ],
  focos: [[-1, -0.5, T.ant - 0.3, T.ant], [T.ant + 0.4, T.ant + 0.7, T.asi - 0.2, T.asi + 0.1], [T.asi + 0.5, T.asi + 0.9, T.quit, T.quit + 0.3]],
  piezas: (s) => <>
    <Silla s={s} a={-1} b={T.ant - 0.3} x={540} y={878} w={510} t="?" tt={T.nadie - 0.25} />
    <SeVa s={s} />
    <Foto s={s} a={T.ant - 0.05} b={T.cons - 0.3} src="asamblea.jpg" y={552} w={840} h={470} pos="50% 30%" pie="Guterres en la ONU, 19‑9‑2017" autor="Foto: John Gillespie · CC BY‑SA 2.0" />
    <Sello s={s} a={T.diez} b={T.nohay - 0.15} t="10 AÑOS" c={ONU} y={935} z={104} />
    <Sello s={s} a={T.nohay} b={T.cons - 0.3} t="SIN SUCESOR" c={ROJO} y={935} z={104} />
    <Foto s={s} a={T.cons - 0.05} b={T.vot - 0.2} src="consejo.jpg" y={552} w={840} h={470} pos="40% 70%" pie="El Consejo, 23‑9‑2016" autor="Foto: Dpto. de Estado de EE. UU." rot={1.2} />
    <Papeletas s={s} a={T.vot} b={T.fav - 0.3} y={600} />
    <Sello s={s} a={T.bloq - 0.05} b={T.fav - 0.3} t="11 BLOQUEOS" c={ROJO} y={1040} z={118} />
    <Foto s={s} a={T.fav - 0.05} b={T.tuvo - 0.25} src="grynspan.jpg" y={552} w={840} h={470} pos="55% 45%" pie="Grynspan, 14‑6‑2024" autor="Foto: UNCTAD · CC BY‑SA 2.0" />
    <Asientos s={s} a={T.tuvo - 0.15} b={T.cinco - 0.3} y={560} />
    <Sello s={s} a={T.basta} b={T.cinco - 0.3} t="2 CON VETO, EN CONTRA" c={ROJO} y={1150} z={76} />
    <Cinco s={s} a={T.cinco} b={T.secr - 0.25} y={690} />
    <Sello s={s} a={T.veto} b={T.secr - 0.25} t="DERECHO DE VETO" c={ROJO} y={1010} z={104} />
    <Foto s={s} a={T.secr - 0.05} b={T.asi - 0.3} src="asientos.jpg" y={552} w={800} h={370} pos="35% 60%" pie="El Consejo, 23‑9‑2016" autor="Foto: Dpto. de Estado de EE. UU." rot={1} />
    <Cinco s={s} a={T.secr + 0.1} b={T.asi - 0.3} y={1006} w={146} paso={0.04} luz={[['us', T.was, T.ycon], ['ru', T.mos, T.ycon], ['gb', T.lond, T.asi]]} />
    <Silla s={s} a={T.asi + 0.05} b={T.cat - 0.2} x={540} y={820} w={470} t="INTERINA" ct={BL} tt={T.inter} />
    <Foto s={s} a={T.cat - 0.1} b={T.solo - 0.25} src="pollard.jpg" y={552} w={740} h={425} pos="50% 0%" pie="Pollard, 2025" autor="Foto: D. Calma / OIEA · CC BY 4.0" rot={1.2} />
    <Sello s={s} a={T.prim} b={T.solo - 0.25} t="PRIMERA MUJER EN EL CARGO" c={ONU} y={1125} z={66} />
    <Silla s={s} a={T.solo - 0.05} b={T.quit - 0.3} x={540} y={715} w={330} t="2 MESES" ct={AMA} tt={T.solo + 0.1} />
    <Tarjeta s={s} a={T.solo - 0.05} b={T.quit - 0.3} fecha="Consejo de Seguridad · Res. 2846" titulo="Del 1 de enero" marca="al 28 de febrero" />
    <Cinco s={s} a={T.quit - 0.1} b={T.erd - 0.2} y={760} paso={0.03} />
    <Sello s={s} a={T.quit + 0.3} b={T.erd - 0.2} t="¿FUERA EL VETO?" c={ROJO} y={1050} z={104} />
    <Cita s={s} a={T.dice - 0.15} b={T.krem - 0.3} y={1010} t="«La voluntad de más de 190 países está sujeta al capricho de cinco»" q="Recep Tayyip Erdogan, 22‑9‑2026" />
    <Cita s={s} a={T.dice2 - 0.15} b={T.tu - 0.3} y={1010} t="«Un elemento muy importante de toda la estructura de Naciones Unidas»" q="Dmitri Peskov, 22‑9‑2026" />
  </>,
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'UNA ONU SIN VETO', pregunta: '¿DÓNDE LA PONES TÚ?' },
  sonidos: [[T.jefe + 0.3, 'golpe', 0.4], [T.diez, 'sello', 0.34], [T.nohay, 'sello', 0.34], [T.bloq, 'golpe', 0.36], [T.basta, 'sello', 0.36], [T.veto, 'sello', 0.36], [T.was, 'golpe-suave', 0.32], [T.mos, 'golpe-suave', 0.32], [T.lond, 'golpe-suave', 0.32], [T.prim, 'golpe-suave', 0.35], [T.solo, 'papel', 0.35]] as [number, string, number][],
};
