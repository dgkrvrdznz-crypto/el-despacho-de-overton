// Reel 47 (noticia, 2-01-2027): EE. UU. e Israel vuelven a bombardear Irán. Hilo visual: la Carta de la ONU y sus dos únicas excepciones.
import React from 'react';
import voz from './47-noticia-iran.palabras.json';
import { AMA, BL, COND, NAVY, PM, ROJO, UI, VERDE, CasoMapa, Foto, Objeto, Sello, lector, sale, tw } from '../ReelMapa';

const { en, PAL } = lector(voz as any);
const ONU = '#3E8EDE', G = '#C9D2E6';
const T = {
  trump: en('Trump'), iran: en('Irán'), casi: en('y casi'), alli: en('Allí'), jul: en('julio'), col: en('ningún'), pres: en('presencial'),
  mad: en('Esta madrugada'), eeuu: en('Estados'), isr: en('Israel'), bomb: en('bombardeado'), juntos: en('juntos'), media: en('La Media'), v27: en('veintisiete'),
  resp: en('ha respondido'), is2: en('Israel', 1), golfo: en('Golfo'), obj: en('El objetivo'), lid: en('líder'), moj: en('Mojtaba'),
  legal: en('Es legal'), carta: en('La Carta'), proh: en('prohíbe'), salvo: en('Salvo'), perm: en('Con permiso'), def: en('O para'), arm: en('armado'),
  tr2: en('Trump', 1), deber: en('deber'), sem: en('semanas'), quim: en('misil'), ir2: en('Irán lo'), agr: en('agresión'), pide: en('pide'), urg: en('urgente'),
  tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};
const ent = (s: number, a: number, b: number) => tw(s, a, a + 0.3, 0, 1, sale) * (1 - tw(s, b, b + 0.22));
const sombra = 'drop-shadow(0 24px 32px rgba(0,0,0,.6))';
/** Pizarra con pupitres vacíos. */
const Aula: React.FC<{ s: number; a: number; b: number; cierra: number }> = ({ s, a, b, cierra }) => { const k = ent(s, a, b); if (k <= 0.01) return null; const q = tw(s, cierra, cierra + 0.25, 0, 1, sale);
  return <svg viewBox="0 0 860 660" width={860} height={660} style={{ position: 'absolute', left: 110, top: 530, transform: `scale(${k * (1 + 0.012 * Math.max(0, s - a))})`, overflow: 'visible', filter: sombra }}>
    <rect width={860} height={400} rx={16} fill="#8A5A2B" /><rect x={20} y={20} width={820} height={360} rx={8} fill="#1F4D3D" /><path d="M60 330 Q300 300 520 336 T800 320" stroke="#fff" strokeOpacity={0.1} strokeWidth={40} fill="none" />
    <text x={430} y={160} textAnchor="middle" fontFamily={COND} fontWeight={700} fontSize={84} fill="#fff" opacity={0.95}>Irán, 2 de enero</text>
    <g transform={`translate(430 272) scale(${q})`}><text textAnchor="middle" y={42} fontFamily={COND} fontWeight={800} fontSize={138} fill={AMA}>SIN CLASE</text></g>
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${34 + i * 206} 430)`}><path d="M26 40 L12 210 M148 40 L162 210" stroke="#3A4254" strokeWidth={13} strokeLinecap="round" /><rect x={0} y={16} width={174} height={34} rx={7} fill="#D99A4E" /><rect x={0} y={44} width={174} height={12} rx={5} fill="#A96F2D" /><path d="M46 96 H128 V150 H46Z" fill="#4B78E8" /><path d="M52 150 V214 M122 150 V214" stroke="#2A2F3C" strokeWidth={10} strokeLinecap="round" /></g>)}
  </svg>; };
/** Las 31 provincias: se encienden 27. */
const Provincias: React.FC<{ s: number; a: number; b: number; t: number }> = ({ s, a, b, t }) => { const k = ent(s, a, b); if (k <= 0.01) return null; const c = tw(s, t, t + 0.25);
  return <div style={{ position: 'absolute', left: 110, top: 560, width: 860, height: 640, background: NAVY, borderRadius: 24, border: `5px solid ${ROJO}`, boxSizing: 'border-box', transform: `scale(${k})`, boxShadow: '0 24px 54px rgba(0,0,0,.6)', textAlign: 'center' }}>
    <div style={{ fontFamily: COND, fontWeight: 800, fontSize: 196, lineHeight: 1, color: BL, marginTop: 14 }}><span style={{ color: ROJO, opacity: c }}>27</span><span style={{ fontSize: 92 }}> de 31</span></div>
    <div style={{ fontFamily: COND, fontWeight: 800, fontSize: 58, lineHeight: 1, color: AMA }}>PROVINCIAS ALCANZADAS</div>
    <svg viewBox="0 0 800 260" width={800} height={260} style={{ marginTop: 26 }}>{Array.from({ length: 31 }).map((_, i) => { const f = i < 11 ? 0 : i < 21 ? 1 : 2, n = f ? 10 : 11, j = f === 0 ? i : f === 1 ? i - 11 : i - 21, on = i < 27 ? tw(s, t + i * 0.018, t + 0.12 + i * 0.018) : 0; return <g key={i} transform={`translate(${400 + (j - (n - 1) / 2) * 70} ${42 + f * 86}) scale(${1 + 0.25 * on * (1 - tw(s, t + 0.12 + i * 0.018, t + 0.4 + i * 0.018))})`}><rect x={-29} y={-33} width={58} height={66} rx={10} fill="#3C4C74" /><rect x={-29} y={-33} width={58} height={66} rx={10} fill={ROJO} opacity={on} /></g>; })}</svg></div>; };
/** Estela de misil sobre el mapa, de un lado a otro de la pantalla. */
const Estela: React.FC<{ s: number; a: number; y: number; izq?: boolean; d?: number }> = ({ s, a, y, izq, d = 0.75 }) => { const k = tw(s, a, a + d, 0, 1, (n) => n); if (s < a || k >= 1) return null; const x = izq ? 1200 - 1400 * k : -120 + 1400 * k, yy = y - 190 * Math.sin(Math.PI * k), an = (izq ? 180 : 0) + (izq ? 1 : -1) * 30 * Math.cos(Math.PI * k);
  return <div style={{ position: 'absolute', left: x, top: yy, transform: `rotate(${an}deg) scale(1.5)` }}><svg viewBox="-330 -40 420 80" width={420} height={80} style={{ position: 'absolute', left: -330, top: -40, overflow: 'visible' }}><defs><linearGradient id="es" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.75" stopColor="#FFD9A0" stopOpacity=".8" /><stop offset="1" stopColor="#FF8A2B" /></linearGradient></defs><path d="M-330 0 L-20 -13 V13Z" fill="url(#es)" /><path d="M-20 -14 H46 L82 0 L46 14 H-20Z" fill="#E9ECF3" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" /><path d="M-20 -14 L-38 -30 H-12 L4 -14Z M-20 14 L-38 30 H-12 L4 14Z" fill={ROJO} stroke={NAVY} strokeWidth={4} strokeLinejoin="round" /></svg></div>; };
/** La Carta de la ONU: prohibición y dos excepciones que se abren. */
const Carta: React.FC<{ s: number; a: number; b: number }> = ({ s, a, b }) => { const k = ent(s, a, b); if (k <= 0.01) return null; const p = tw(s, T.proh, T.proh + 0.2, 0, 1, sale);
  const llave = (t0: number, n: string, t1: string, t2: string, art: string, y: number) => { const q = tw(s, t0, t0 + 0.3, 0, 1, sale), v = tw(s, T.salvo + 0.1, T.salvo + 0.4, 0, 1, sale); return <div style={{ position: 'absolute', left: 30, width: 800, top: y, height: 178, borderRadius: 18, background: q > 0.02 ? VERDE : '#24365F', transform: `scale(${v * (1 + 0.04 * q * (1 - tw(s, t0 + 0.3, t0 + 0.6)))})`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px', boxSizing: 'border-box' }}><div style={{ width: 108, height: 108, borderRadius: 60, background: BL, color: NAVY, fontFamily: COND, fontWeight: 800, fontSize: 92, lineHeight: '104px', textAlign: 'center', flex: 'none' }}>{n}</div><div style={{ opacity: q, color: BL, fontFamily: COND, fontWeight: 800, lineHeight: 0.98 }}><div style={{ fontSize: 66, whiteSpace: 'nowrap' }}>{t1}</div><div style={{ fontSize: 50, whiteSpace: 'nowrap', color: '#E5FBEA' }}>{t2} <span style={{ fontFamily: UI, fontWeight: 600, fontSize: 27 }}>{art}</span></div></div></div>; };
  return <div style={{ position: 'absolute', left: 110, top: 545, width: 860, height: 660, borderRadius: 24, background: NAVY, border: `6px solid ${ONU}`, boxSizing: 'border-box', transform: `scale(${k})`, boxShadow: '0 26px 60px rgba(0,0,0,.6)' }}>
    <div style={{ textAlign: 'center', fontFamily: COND, fontWeight: 800, fontSize: 60, color: '#9CCBFA', marginTop: 20, lineHeight: 1 }}>CARTA DE LA ONU</div>
    <div style={{ position: 'absolute', left: 30, width: 800, top: 96, height: 156, borderRadius: 18, background: ROJO, transform: `scale(${p})`, textAlign: 'center', fontFamily: COND, fontWeight: 800, color: BL, lineHeight: 1 }}><div style={{ fontSize: 76, marginTop: 20, whiteSpace: 'nowrap' }}>PROHIBIDO USAR LA FUERZA</div><div style={{ fontFamily: UI, fontWeight: 600, fontSize: 27, marginTop: 4 }}>Artículo 2.4</div></div>
    {llave(T.perm, '1', 'PERMISO DEL CONSEJO', 'de Seguridad', 'art. 42', 272)}{llave(T.def, '2', 'LEGÍTIMA DEFENSA', 'ante un ataque armado', 'art. 51', 466)}</div>; };
const Cita: React.FC<{ s: number; a: number; b: number; y: number; t: string; q: string }> = ({ s, a, b, y, t, q }) => { const o = tw(s, a, a + 0.25) * (1 - tw(s, b, b + 0.2)); return o <= 0 ? null : <div style={{ position: 'absolute', left: 130, width: 820, top: y, opacity: o, transform: `translateY(${(1 - o) * 24}px)`, background: NAVY, border: `5px solid ${AMA}`, borderRadius: 14, padding: '12px 20px 14px', boxSizing: 'border-box', boxShadow: '0 20px 46px rgba(0,0,0,.55)', textAlign: 'center' }}><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 52, lineHeight: 1.04, color: BL, textWrap: 'balance' as any }}>{t}</div><div style={{ fontFamily: UI, fontWeight: 600, fontSize: 24, color: G, marginTop: 6 }}>{q}</div></div>; };
const en_ = (a: number, b: number) => (s: number) => tw(s, a, a + 0.25) * (1 - tw(s, b - 0.2, b + 0.1));
const TE = PM.teheran, TA = PM.telaviv, DU = PM.dubai;

export const caso: CasoMapa = {
  mapa: 'mundo', palabras: PAL,
  claves: ['trump', 'iran', 'explica', 'julio', 'presencial', 'israel', 'juntos', 'veintisiete', 'provincias', 'misiles', 'golfo', 'lider', 'supremo', 'jamenei', 'legal', 'prohibe', 'dos', 'permiso', 'defenderse', 'armado', 'deber', 'quimico', 'semanas', 'agresion', 'flagrante', 'urgente', 'impensable', 'ley', 'numero'],
  numeros: [['veintisiete', '27']],
  viajes: [
    [-1, 0, 7250, 2900, 0.62, 0], [0.05, T.alli, 7480, 2960, 0.85, 0], [T.alli - 0.2, T.alli + 0.6, TE[0], TE[1], 1.15, 0.1],
    [T.mad - 0.3, T.mad + 0.5, 7100, 2960, 0.8, 0], [T.media - 0.2, T.media + 0.5, 7560, 3000, 0.9, 0],
    [T.resp - 0.5, T.resp + 0.2, 7180, 3130, 0.8, 0], [T.obj - 0.3, T.obj + 0.5, TE[0], TE[1], 1.2, 0.1],
    [T.legal - 0.3, T.legal + 0.6, PM.ny[0], PM.ny[1], 0.8, 0.2], [T.tr2 - 0.3, T.tr2 + 0.4, PM.was[0], PM.was[1], 0.9, 0],
    [T.ir2 - 0.3, T.ir2 + 0.5, TE[0], TE[1], 0.95, 0.2], [T.tu - 0.3, T.tu + 0.8, 6900, 2800, 0.45, 0],
  ],
  banderas: [
    { id: 'IRN', de: TE, k: (s) => tw(s, -0.4, T.casi), op: (s) => 1 - tw(s, T.legal - 0.2, T.legal + 0.1) + en_(T.ir2 - 0.1, T.tu)(s) },
    { id: 'ISR', de: TA, k: (s) => tw(s, T.isr - 0.2, T.isr + 0.4), op: (s) => en_(T.isr - 0.2, T.media)(s) + en_(T.resp, T.obj)(s) },
    { id: 'USA', de: PM.was, k: (s) => tw(s, T.legal, T.legal + 0.6), op: en_(T.tr2 - 0.2, T.ir2) },
  ],
  rutas: [[TA, TE, 0.2, T.bomb - 0.1, T.bomb + 0.7, T.media], [TE, TA, 0.2, T.resp, T.is2 + 0.1, T.obj], [TE, DU, 0.2, T.is2, T.golfo + 0.2, T.obj]],
  puntos: [[TE, T.casi, T.media], [TA, T.isr, T.media], [TE, T.resp - 0.2, T.legal], [TA, T.resp, T.obj], [DU, T.is2, T.obj], [PM.ny, T.legal, T.tr2], [PM.was, T.tr2, T.ir2], [TE, T.ir2, T.tu]],
  aviso: 'Dibujos: recreación',
  golpes: [T.iran, T.juntos, T.proh, T.agr],
  grandes: [{ a: -1, b: T.alli - 0.35, p: TE, id: 'PERSONAJE_TRUMP_HABLANDO_01', vb: [600, 800], w: 720, top: 395, corte: true }],
  portada: { seg: T.iran + 0.15, a: 'Lo que Trump', b: 'ha hecho en Irán', s: 142 },
  gancho: { a: 'Lo que Trump', b: 'ha hecho en Irán', fin: T.alli - 0.35 },
  cabeceras: [
    [T.alli - 0.1, T.mad - 0.3, 'Irán, antes de hoy', 'Guerra desde el 28‑2‑2026, tregua en abril'],
    [T.mad - 0.05, T.media - 0.25, 'Esta madrugada', '2 de enero de 2027, hora de España'],
    [T.media - 0.05, T.resp - 0.5, '27 de 31 provincias', 'Dato de la Media Luna Roja iraní'],
    [T.resp - 0.25, T.obj - 0.3, 'Irán responde', 'Misiles contra Israel y países del Golfo'],
    [T.obj, T.legal - 0.3, 'Mojtaba Jamenei', 'Líder supremo, a primera hora del 2‑1‑2027'],
    [T.legal - 0.05, T.tr2 - 0.3, '¿Es legal?', 'Lo que dice la Carta de la ONU'],
    [T.tr2 - 0.05, T.ir2 - 0.3, 'Lo que dice Trump', 'Presidente de Estados Unidos'],
    [T.ir2 - 0.05, T.tu - 0.3, 'Lo que dice Irán', 'Misión iraní ante la ONU'],
  ],
  focos: [[-1, -0.5, T.ir2 - 0.3, T.ir2], [T.ir2 + 0.3, T.ir2 + 0.5, T.tu - 0.2, T.tu + 0.1]],
  piezas: (s) => <>
    <Foto s={s} a={T.alli - 0.05} b={T.col - 0.3} src="teheran.jpg" y={552} w={840} h={440} pos="30% 30%" pie="Teherán desde el espacio, 21‑7‑2013" autor="Foto: NASA" />
    <Sello s={s} a={T.jul - 0.05} b={T.col - 0.35} t="TREGUA ROTA" c={ROJO} y={1140} z={104} />
    <Aula s={s} a={T.col - 0.1} b={T.mad - 0.3} cierra={T.pres - 0.1} />
    <Objeto s={s} a={T.mad + 0.1} b={T.media - 0.25} id="BANDERA_US_01" w={640} x={310} y={850} />
    <Objeto s={s} a={T.isr - 0.05} b={T.media - 0.25} id="BANDERA_IL_01" w={640} x={770} y={850} />
    {[0, 0.22, 0.44].map((d, i) => <Estela key={i} s={s} a={T.bomb - 0.15 + d} y={1060 + i * 40} />)}
    <Sello s={s} a={T.juntos - 0.05} b={T.media - 0.25} t="ATAQUE CONJUNTO" c={ROJO} y={1120} z={112} />
    <Provincias s={s} a={T.media - 0.05} b={T.resp - 0.45} t={T.v27} />
    {[0, 0.3, 0.6, 0.9, 1.25].map((d, i) => <Estela key={i} s={s} a={T.resp + 0.1 + d} y={840 + i * 70} izq />)}
    <Sello s={s} a={T.golfo - 0.05} b={T.obj - 0.3} t="ISRAEL Y EL GOLFO" c={ROJO} y={1130} z={104} />
    <Foto s={s} a={T.obj} b={T.legal - 0.3} src="mojtaba.jpg" y={552} w={450} h={415} pos="50% 28%" pie="Octubre de 2023" autor="Tasnim · CC BY 4.0" rot={1.2} />
    <Sello s={s} a={T.moj} b={T.legal - 0.3} t="ESTADO SIN CONFIRMAR" c={NAVY} y={1128} z={72} />
    <Foto s={s} a={T.legal - 0.05} b={T.carta + 0.25} src="consejo.jpg" y={600} w={840} h={500} pos="40% 70%" pie="Consejo de Seguridad, 23‑9‑2016" autor="Foto: Dpto. de Estado de EE. UU." rot={1} />
    <Carta s={s} a={T.carta + 0.3} b={T.tr2 - 0.3} />
    <Foto s={s} a={T.tr2 - 0.05} b={T.ir2 - 0.3} src="trump.jpg" y={552} w={460} h={385} pos="50% 10%" pie="Trump, 2‑12‑2026" autor="Foto: Casa Blanca" />
    <Cita s={s} a={T.deber - 0.15} b={T.quim - 0.45} y={1030} t="Tenía «el deber absoluto de actuar»" q="Donald Trump, Truth Social, 1‑1‑2027" />
    <Cita s={s} a={T.quim - 0.2} b={T.ir2 - 0.3} y={1030} t="Irán podría armar un misil químico o biológico en semanas" q="Informe difundido por la Casa Blanca, 1‑1‑2027" />
    <Foto s={s} a={T.ir2 - 0.05} b={T.tu - 0.3} src="sala.jpg" y={552} w={800} h={385} pos="50% 50%" pie="Sala del Consejo, abril de 2016" autor="Foto: R. Cogswell · CC BY 2.0" />
    <Cita s={s} a={T.agr - 0.15} b={T.pide - 0.3} y={1030} t="«Agresión» y «flagrante violación de la paz»" q="Misión de Irán ante la ONU, 2‑1‑2027" />
    <Cita s={s} a={T.pide - 0.05} b={T.tu - 0.3} y={1030} t="Pide una reunión de emergencia del Consejo" q="Misión de Irán ante la ONU, 2‑1‑2027" />
  </>,
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'ATACAR PRIMERO', pregunta: '¿DÓNDE LO PONES TÚ?' },
  sonidos: [[T.iran, 'golpe', 0.4], [T.jul, 'sello', 0.34], [T.pres, 'papel', 0.35], [T.juntos, 'golpe', 0.38], [T.v27, 'golpe-suave', 0.35], [T.golfo, 'sello', 0.34], [T.moj, 'golpe-suave', 0.32], [T.proh, 'sello', 0.38], [T.perm, 'golpe-suave', 0.34], [T.def, 'golpe-suave', 0.34], [T.deber, 'papel', 0.32], [T.agr, 'papel', 0.32]] as [number, string, number][],
};
