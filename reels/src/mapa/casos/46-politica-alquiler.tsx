// Reel 46: el alquiler y el tope del 2 %. Hilo visual: dos edificios, el de los padres y el nuestro; cada piso vale 20.000 € de riqueza.
import React from 'react';
import { Easing } from 'remotion';
import voz from './46-politica-alquiler.palabras.json';
import { AMA, BL, COND, NAVY, PE as E, ROJO, VERDE, UI, CasoMapa, Foto, Sello, lector, sale, tw } from '../ReelMapa';

const { en, PAL } = lector(voz as any);
const AZUL = '#1C47B8';
const T = {
  peor: en('peor'), exa: en('Exagerado'), est: en('En estudios'), din: en('En dinero'), no: en('no'), cua: en('A los cuarenta'), ses: en('sesenta'), dosc: en('doscientos'), och: en('ochenta'), cien: en('ciento siete'), mitad: en('mitad'),
  jov: en('Y los más'), alq: en('Alquilar solo'), todo: en('casi todo'), sue: en('sueldo'), nov: en('En noviembre'), voto: en('voto'), sube: en('El alquiler sube'), dos: en('dos por ciento'), pide: en('Y puedes'), dosa: en('dos años'),
  fei: en('Feijóo'), der: en('derogarlo'), dice: en('Dice que perjudica'), plan: en('Su plan'), mill: en('millón'), isa: en('La ministra'), def: en('lo defiende'), prot: en('Dice que protege'), seg: en('seguridad'),
  tu: en('Y tú'), uno: en('Del uno'), seis: en('seis'), num: en('Escribe'),
};
const som = '0 4px 16px rgba(0,0,0,.85)';
const ent = (s: number, a: number, b: number) => tw(s, a, a + 0.3, 0, 1, sale) * (1 - tw(s, b, b + 0.22));
/** Edificio de pisos apilados: la altura es el dato (1 piso = 20.000 €). Base fija en y=1120. */
const Edificio: React.FC<{ s: number; x: number; n: number; c: string; c2: string; t: string; v?: string; o: number }> = ({ s, x, n, c, c2, t, v, o }) => { if (o <= 0.01) return null; const H = 46, W = 330, h = n * H;
  return <div style={{ position: 'absolute', left: x - 190, top: 440, width: 380, height: 770, opacity: Math.min(1, o) }}>
    <svg viewBox="0 0 380 770" width={380} height={770} style={{ position: 'absolute', filter: 'drop-shadow(0 22px 28px rgba(0,0,0,.6))', overflow: 'visible' }}>
      <clipPath id={`ed${x}`}><rect x={0} y={680 - h} width={380} height={h} /></clipPath>
      <g clipPath={`url(#ed${x})`}>{Array.from({ length: 10 }).map((_, i) => { const y = 680 - (i + 1) * H; return <g key={i}><rect x={25} y={y} width={W} height={H} fill={i % 2 ? c : c2} />{[0, 1, 2, 3, 4].map((j) => i === 0 && j === 2 ? <rect key={j} x={168} y={y + 8} width={44} height={38} fill={NAVY} /> : <rect key={j} x={47 + j * 62} y={y + 10} width={38} height={25} rx={2} fill={(i * 7 + j * 3 + Math.floor(s * 0.9 + i)) % 5 ? '#FFE9A8' : '#2b3a5c'} />)}<rect x={25} y={y} width={W} height={4} fill="rgba(0,0,0,.28)" /></g>; })}</g>
      <rect x={10} y={680 - h - 16} width={360} height={18} rx={4} fill="#fff" /><path d={`M70 ${664 - h} v-34 h44 v34`} fill="#fff" />
      <rect x={-6} y={680} width={392} height={9} rx={4} fill="#fff" />
    </svg>
    {v && <div style={{ position: 'absolute', left: -40, right: -40, top: 680 - h - 124, textAlign: 'center', fontFamily: COND, fontWeight: 800, fontSize: 82, lineHeight: 1, color: BL, textShadow: som }}>{v}</div>}
    <div style={{ position: 'absolute', left: -40, right: -40, top: 698, textAlign: 'center', fontFamily: COND, fontWeight: 800, fontSize: 50, lineHeight: 1, color: AMA, textShadow: som }}>{t}</div>
  </div>; };
const Fila: React.FC<{ s: number; a: number; b: number; y: number; t: string; v: string; sube: boolean }> = ({ s, a, b, y, t, v, sube }) => { const k = ent(s, a, b); return k <= 0.01 ? null : <div style={{ position: 'absolute', left: 120, width: 840, top: y, height: 270, background: NAVY, border: `7px solid ${sube ? VERDE : ROJO}`, borderRadius: 22, transform: `scale(${k})`, boxShadow: '0 24px 54px rgba(0,0,0,.6)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 36px', gap: 34 }}>
  <svg viewBox="0 0 100 120" width={140} height={168} style={{ transform: `translateY(${(sube ? -1 : 1) * 8 * Math.sin(s * 6)}px) rotate(${sube ? 0 : 180}deg)` }}><path d="M50 4 L96 56 H70 V116 H30 V56 H4Z" fill={sube ? VERDE : ROJO} /></svg>
  <div style={{ flex: 1 }}><div style={{ fontFamily: COND, fontWeight: 700, fontSize: 46, lineHeight: 1, color: BL, whiteSpace: 'nowrap' }}>{t}</div><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 92, lineHeight: 1.05, color: AMA, marginTop: 6, whiteSpace: 'nowrap' }}>{v}</div></div></div>; };
/** El sueldo como una barra que se va llenando de alquiler. */
const Sueldo: React.FC<{ s: number; a: number; b: number; lleno: number }> = ({ s, a, b, lleno }) => { const k = ent(s, a, b), p = 98.7 * tw(s, a + 0.25, lleno, 0, 1); return k <= 0.01 ? null : <div style={{ position: 'absolute', left: 110, width: 860, top: 985, transform: `scale(${k})`, background: NAVY, borderRadius: 20, padding: '18px 26px 22px', boxSizing: 'border-box', boxShadow: '0 24px 54px rgba(0,0,0,.6)' }}>
  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: COND, fontWeight: 800, fontSize: 46, lineHeight: 1, color: BL }}><span>SUELDO MEDIO JOVEN</span><span style={{ color: AMA }}>{s > lleno - 0.1 ? '98,7 %' : ''}</span></div>
  <div style={{ marginTop: 14, height: 96, borderRadius: 12, background: VERDE, overflow: 'hidden', position: 'relative', border: '4px solid #fff' }}><div style={{ position: 'absolute', inset: 0, width: `${p}%`, background: ROJO, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: COND, fontWeight: 800, fontSize: 62, color: BL, whiteSpace: 'nowrap', overflow: 'hidden' }}>ALQUILER</div></div></div>; };
const Votos: React.FC<{ s: number; a: number; b: number; gana: number }> = ({ s, a, b, gana }) => <>{([['SÍ', 35, 'PSOE, Sumar, ERC, PNV, EH Bildu, Podemos', VERDE], ['NO', 34, 'PP, Vox, Junts', ROJO]] as [string, number, string, string][]).map(([t, n, q, c], i) => { const k = ent(s, a + i * 0.18, b); return k <= 0.01 ? null : <div key={t} style={{ position: 'absolute', left: 110 + i * 440, top: 996, width: 420, height: 206, background: NAVY, border: `7px solid ${c}`, borderRadius: 18, boxSizing: 'border-box', transform: `scale(${k * (i === 0 ? 1 + 0.05 * tw(s, gana, gana + 0.15) : 1)})`, textAlign: 'center', boxShadow: '0 20px 44px rgba(0,0,0,.6)' }}><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 118, lineHeight: 0.98, color: BL, marginTop: 4 }}><span style={{ fontSize: 62, color: c === ROJO ? '#FF8796' : '#6FE296' }}>{t} </span>{n}</div><div style={{ fontFamily: UI, fontWeight: 600, fontSize: 25, lineHeight: 1.2, color: '#DCE3F2', padding: '4px 16px 0' }}>{q}</div></div>; })}</>;
/** La flecha del precio sube y choca con el tope. */
const Tope: React.FC<{ s: number; a: number; b: number; choca: number }> = ({ s, a, b, choca }) => { const k = ent(s, a, b), p = tw(s, a + 0.25, choca, 0, 1), g = s > choca ? Math.exp(-(s - choca) * 5) * Math.sin((s - choca) * 40) * 9 : 0; return k <= 0.01 ? null : <svg viewBox="0 0 860 640" width={860} height={640} style={{ position: 'absolute', left: 110, top: 545, transform: `scale(${k})`, overflow: 'visible', filter: 'drop-shadow(0 24px 34px rgba(0,0,0,.6))' }}>
  <rect width={860} height={640} rx={26} fill={NAVY} /><g stroke="rgba(255,255,255,.14)" strokeWidth={3}>{[1, 2, 3, 4].map((i) => <line key={i} x1={40} x2={820} y1={i * 120 + 60} y2={i * 120 + 60} />)}</g>
  {[0, 1, 2, 3, 4, 5].map((i) => { const q = tw(p, i / 6, (i + 1) / 6), h = 90 + i * 52; return <rect key={i} x={70 + i * 122} y={600 - h * q} width={94} height={h * q} rx={8} fill={i === 5 ? AMA : '#5C86F2'} />; })}
  <g transform={`translate(0 ${g})`}><rect x={30} y={212} width={800} height={26} rx={8} fill={ROJO} /><text x={50} y={176} fontFamily="Barlow Condensed" fontWeight={800} fontSize={150} fill="#fff" opacity={tw(s, choca - 0.15, choca + 0.05)}>MÁX. 2 %</text><text x={640} y={170} fontFamily="Barlow Condensed" fontWeight={800} fontSize={60} fill="#fff" opacity={tw(s, choca - 0.15, choca + 0.05)}>al año</text></g></svg>; };
/** Contrato con dos hojas de año que se enganchan debajo. */
const Contrato: React.FC<{ s: number; a: number; b: number; suma: number }> = ({ s, a, b, suma }) => { const k = ent(s, a, b); return k <= 0.01 ? null : <div style={{ position: 'absolute', left: 120, top: 560, width: 840, height: 600, transform: `scale(${k})` }}>
  <div style={{ position: 'absolute', left: 0, top: 0, width: 400, height: 560, background: '#FBF8F0', borderRadius: 10, boxShadow: '0 24px 50px rgba(0,0,0,.6)', transform: 'rotate(-3deg)', padding: '38px 36px', boxSizing: 'border-box', color: NAVY }}><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 62, lineHeight: 0.95 }}>CONTRATO DE ALQUILER</div>{[1, 0.86, 0.95, 0.7, 0.9].map((w, i) => <div key={i} style={{ height: 15, width: `${w * 100}%`, background: 'rgba(11,24,56,.18)', borderRadius: 8, marginTop: i ? 24 : 40 }} />)}<svg viewBox="0 0 200 60" width={230} style={{ marginTop: 34 }}><path d="M6 44 C30 4 44 8 40 34 C36 60 70 12 86 22 C100 32 90 50 118 34 S170 20 192 30" fill="none" stroke={AZUL} strokeWidth={5} strokeLinecap="round" /></svg></div>
  {[0, 1].map((i) => { const q = tw(s, suma + i * 0.22, suma + 0.3 + i * 0.22, 0, 1, sale); return <div key={i} style={{ position: 'absolute', left: 440, top: 20 + i * 280, width: 380, height: 250, background: '#FBF8F0', borderRadius: 14, overflow: 'hidden', textAlign: 'center', color: NAVY, fontFamily: COND, fontWeight: 800, boxShadow: '0 22px 46px rgba(0,0,0,.6)', transform: `translateX(${(1 - q) * 500}px) rotate(${(1 - q) * 20 + (i ? -2 : 2)}deg)`, opacity: Math.min(1, q * 2) }}><div style={{ background: VERDE, height: 54 }} /><div style={{ fontSize: 158, lineHeight: 1.1 }}>+1<span style={{ fontSize: 76 }}> AÑO</span></div></div>; })}</div>; };
/** Casitas que llenan la pantalla: el plan del millón. */
const Millon: React.FC<{ s: number; a: number; b: number; n: number }> = ({ s, a, b, n }) => { const o = 1 - tw(s, b, b + 0.22); if (s < a || o <= 0) return null; return <div style={{ opacity: o }}>{Array.from({ length: 32 }).map((_, i) => { const c = i % 8, f = Math.floor(i / 8), q = tw(s, a + ((i * 7) % 32) * 0.025, a + 0.25 + ((i * 7) % 32) * 0.025, 0, 1, sale); return <svg key={i} viewBox="0 0 100 100" width={104} height={104} style={{ position: 'absolute', left: 104 + c * 110, top: 560 + f * 110, transform: `scale(${q})`, filter: 'drop-shadow(0 8px 10px rgba(0,0,0,.5))' }}><path d="M50 6 L96 46 H4Z" fill={['#E5584F', '#F0A63B', '#4B78E8', '#33A46B'][(i * 5 + f) % 4]} /><rect x={14} y={46} width={72} height={48} fill="#FBF3E0" /><rect x={42} y={62} width={18} height={32} fill={NAVY} /><rect x={22} y={56} width={14} height={14} fill="#7FB3F5" /><rect x={66} y={56} width={14} height={14} fill="#7FB3F5" /></svg>; })}
  <div style={{ position: 'absolute', left: 130, width: 820, top: 1030, textAlign: 'center', background: NAVY, borderRadius: 16, border: `6px solid ${AMA}`, boxSizing: 'border-box', fontFamily: COND, fontWeight: 800, color: BL, fontSize: 96, lineHeight: 1, padding: '16px 0 20px', transform: `scale(${tw(s, n, n + 0.25, 0, 1, sale)})` }}>1.000.000 <span style={{ fontSize: 58, color: AMA }}>VIVIENDAS</span></div></div>; };
const Cita: React.FC<{ s: number; a: number; b: number; y: number; t: string; q: string; z?: number }> = ({ s, a, b, y, t, q, z = 50 }) => { const o = tw(s, a, a + 0.25) * (1 - tw(s, b, b + 0.2)); return o <= 0 ? null : <div style={{ position: 'absolute', left: 130, width: 820, top: y, opacity: o, transform: `translateY(${(1 - o) * 24}px)`, background: NAVY, border: `5px solid ${AMA}`, borderRadius: 14, padding: '12px 20px 14px', boxSizing: 'border-box', boxShadow: '0 20px 46px rgba(0,0,0,.55)', textAlign: 'center' }}><div style={{ fontFamily: COND, fontWeight: 800, fontSize: z, lineHeight: 1.04, color: BL }}>{t}</div><div style={{ fontFamily: UI, fontWeight: 600, fontSize: 24, color: '#C9D2E6', marginTop: 6 }}>{q}</div></div>; };

const TODAS: [string, [number, number]][] = [['AN', E.sevilla], ['AR', E.zaragoza], ['AS', E.oviedo], ['IB', E.palma], ['CN', E.laspalmas], ['CB', E.santander], ['CM', E.toledo], ['CL', E.valladolid], ['CT', E.barcelona], ['EX', E.merida], ['GA', E.santiago], ['RI', E.logrono], ['MD', E.madrid], ['MC', E.murcia], ['NC', E.pamplona], ['PV', E.vitoria], ['VC', E.valencia]] as any;

export const caso: CasoMapa = {
  mapa: 'espana',
  palabras: PAL,
  claves: ['peor', 'padres', 'exagerado', 'mejor', 'sesenta', 'ochenta', 'mitad', 'sueldo', 'voto', 'feijoo', 'derogarlo', 'viviendas', 'rodriguez', 'inquilino', 'propietario', 'impensable', 'ley', 'numero'],
  viajes: [
    [-1, 0, 2800, 3900, 0.235, 0], [0.05, T.exa, 2800, 4000, 0.2, 0], [T.cua - 0.3, T.cua + 0.6, E.madrid[0], E.madrid[1], 0.45, 0],
    [T.jov - 0.3, T.jov + 0.6, E.barcelona[0] - 200, E.barcelona[1] + 60, 0.6, 0.15], [T.nov - 0.3, T.nov + 0.5, E.madrid[0], E.madrid[1], 0.9, 0.2],
    [T.sube - 0.2, T.sube + 0.6, 2800, 4000, 0.2, 0], [T.fei - 0.3, T.fei + 0.4, E.madrid[0], E.madrid[1], 0.7, 0], [T.plan - 0.2, T.plan + 0.5, 2800, 3900, 0.24, 0],
    [T.isa - 0.3, T.isa + 0.4, E.madrid[0], E.madrid[1], 0.7, 0], [T.tu - 0.4, T.tu + 0.9, 2800, 4000, 0.2, 0],
  ],
  banderas: TODAS.map(([id, de], i) => ({ id, de, k: (s: number) => s < T.sube - 0.5 ? tw(s, -0.5 + (i % 6) * 0.06, 0.5 + (i % 6) * 0.06) : tw(s, T.sube - 0.1 + (i % 6) * 0.06, T.sube + 0.6 + (i % 6) * 0.06), op: (s: number) => s < T.sube - 0.5 ? 1 - tw(s, T.cua - 0.2, T.cua + 0.3) : 1 - tw(s, T.fei - 0.3, T.fei) + 0.999 * tw(s, T.tu + 0.5, T.tu + 1.1) })),
  rutas: [],
  puntos: [[E.madrid, T.nov, T.sube], [E.madrid, T.fei, T.plan], [E.madrid, T.isa, T.tu]],
  aviso: 'Dibujos: recreación',
  golpes: [T.peor, T.exa, T.mitad, T.voto, T.dos],
  grandes: [],
  portada: { seg: 2.9, a: 'Vivimos peor', b: 'que nuestros padres', s: 120 },
  gancho: { a: 'Vivimos peor', b: 'que nuestros padres', fin: T.exa - 0.05 },
  cabeceras: [
    [T.exa + 0.05, T.cua - 0.25, '¿Exagerado?', 'Depende de lo que midas'],
    [T.cua, T.jov + 0.2, 'Riqueza a los 45', 'Hogar típico · Banco de España'],
    [T.jov + 0.35, T.nov - 0.3, 'Alquilar solo', 'Consejo de la Juventud, mayo de 2026'],
    [T.nov, T.sube - 0.25, 'Salvado por un voto', 'Diputación Permanente, 12‑11‑2026'],
    [T.sube, T.pide - 0.25, 'El tope', 'Subida anual, hasta el 31‑12‑2027'],
    [T.pide, T.fei - 0.3, 'Dos años más', 'Si lo pide el inquilino, con condiciones'],
    [T.fei - 0.05, T.plan - 0.2, 'Feijóo, en contra', 'Presidente del PP'],
    [T.plan, T.isa - 0.3, 'El plan de Feijóo', 'Promesa del PP'],
    [T.isa, T.tu - 0.3, 'Rodríguez, a favor', 'Ministra de Vivienda en funciones, PSOE'],
  ],
  focos: [[-1, -0.5, T.jov - 0.3, T.jov], [T.jov, T.jov + 0.3, T.tu - 0.2, T.tu + 0.2]],
  piezas: (s) => { const nos = 10 - [0.25, 0.7, 1.15, 1.6].reduce((q, x) => q + tw(s, x, x + 0.16, 0, 0.6, Easing.in(Easing.quad)), 0) - 2.25 * tw(s, T.peor, T.peor + 0.3, 0, 1, Easing.in(Easing.quad)), o1 = 1 - tw(s, T.est - 0.2, T.est), p = tw(s, T.cua + 0.1, T.dosc + 0.3), q = tw(s, T.och - 0.2, T.cien + 0.3), fin = 1 - tw(s, T.jov + 0.25, T.jov + 0.45); return <>
    <Edificio s={s} x={300} n={10} c="#C9733F" c2="#D98650" t="NUESTROS PADRES" o={o1} />
    <Edificio s={s} x={780} n={nos} c="#3E66C9" c2="#5279DC" t="NOSOTROS" o={o1} />
    <Sello s={s} a={T.exa} b={T.est - 0.2} t="EXAGERADO" c={ROJO} y={830} z={140} />
    <Fila s={s} a={T.est} b={T.cua - 0.25} y={560} t="Estudios superiores, 2005‑2025" v="40,7 → 52,5 %" sube />
    <Fila s={s} a={T.din} b={T.cua - 0.25} y={865} t="Riqueza a los 45 años" v="Casi la mitad" sube={false} />
    <Edificio s={s} x={300} n={10 * p} c="#C9733F" c2="#D98650" t="NACIDOS HACIA 1960" v={s > T.dosc ? '+200.000 €' : undefined} o={Math.min(tw(s, T.cua, T.cua + 0.2), fin)} />
    <Edificio s={s} x={780} n={5.35 * q} c="#3E66C9" c2="#5279DC" t="HACIA 1980" v={s > T.cien ? '107.031 €' : undefined} o={Math.min(tw(s, T.och - 0.25, T.och - 0.05), fin)} />
    <Sello s={s} a={T.mitad - 0.1} b={T.jov + 0.25} t="CASI LA MITAD" c={ROJO} y={985} z={112} />
    <Foto s={s} a={T.jov + 0.3} b={T.alq - 0.05} src="aravaca.jpg" y={552} w={820} h={520} pie="Madrid, 9‑5‑2009" autor="Foto: M. Peinado · CC BY 2.0" />
    <Foto s={s} a={T.alq - 0.05} b={T.nov - 0.3} src="pisos.jpg" y={545} w={800} h={370} pie="Madrid, 23‑4‑2008" autor="Foto: M. Peinado · CC BY 2.0" rot={1.2} />
    <Sueldo s={s} a={T.alq} b={T.nov - 0.3} lleno={T.sue + 0.05} />
    <Foto s={s} a={T.nov - 0.05} b={T.sube - 0.25} src="congreso.jpg" y={545} w={800} h={370} pie="Congreso, 16‑11‑2023" autor="Fuente: Congreso de los Diputados" />
    <Votos s={s} a={T.voto - 0.75} b={T.sube - 0.25} gana={T.voto - 0.1} />
    <Tope s={s} a={T.sube} b={T.pide - 0.2} choca={T.dos} />
    <Contrato s={s} a={T.pide} b={T.fei - 0.3} suma={T.dosa - 0.1} />
    <Foto s={s} a={T.fei - 0.1} b={T.dice - 0.3} src="feijoo.jpg" y={545} w={690} h={552} pos="51% 40%" pie="Feijóo, 2023" autor="Congreso de los Diputados" />
    <Foto s={s} a={T.dice - 0.25} b={T.plan - 0.2} src="feijoo.jpg" y={545} w={500} h={400} pos="51% 40%" pie="Feijóo, 2023" autor="Congreso de los Diputados" />
    <Cita s={s} a={T.dice - 0.1} b={T.plan - 0.2} y={1025} t="«Los decretos perjudican a los inquilinos y a los propietarios»" q="Feijóo, El País, 8‑11‑2026" />
    <Millon s={s} a={T.plan - 0.3} b={T.isa - 0.3} n={T.mill} />
    <Foto s={s} a={T.isa - 0.1} b={T.prot - 0.3} src="isabel.jpg" y={545} w={690} h={552} pos="50% 13%" pie="Toledo, 2020" autor="E. García‑Page · CC BY‑SA 2.0" rot={1.2} />
    <Foto s={s} a={T.prot - 0.25} b={T.tu - 0.3} src="isabel.jpg" y={545} w={500} h={400} pos="50% 13%" pie="Toledo, 2020" autor="E. García‑Page · CC BY‑SA 2.0" rot={1.2} />
    <Cita s={s} a={T.prot - 0.1} b={T.tu - 0.3} y={1026} z={40} t="«Proteger al inquilino y dar seguridad al pequeño propietario no es contradictorio, sino una necesidad»" q="Isabel Rodríguez, 12‑11‑2026" />
  </>; },
  cierre: { entra: T.tu, uno: T.uno, seis: T.seis, pide: T.num, tema: 'UN TOPE AL ALQUILER', pregunta: '¿DÓNDE LO PONES TÚ?' },
  sonidos: [[T.peor + 0.3, 'golpe', 0.4], [T.exa, 'sello', 0.38], [T.dosc, 'golpe-suave', 0.35], [T.mitad, 'sello', 0.38], [T.alq, 'papel', 0.35], [T.voto - 0.1, 'golpe-overton', 0.35], [T.dos, 'golpe', 0.38], [T.dosa, 'papel', 0.38], [T.plan, 'golpe-suave', 0.32], [T.isa, 'golpe-suave', 0.32], [T.prot, 'papel', 0.35]] as [number, string, number][],
};
