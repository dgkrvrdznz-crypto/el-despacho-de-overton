// Motor de los Reels con mapa (norma de Bitan, 29-12-2026). Aquí va lo común; los datos de cada vídeo, en casos/<id>.tsx. Guía: reels/MAPA.md
import React from 'react';
import { AbsoluteFill, Audio, Freeze, Img, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { Activo, Persona, PERSONAS } from '../biblioteca';
import { Marco } from '../Reel';
import datosEU from './mapa.json';
import datosES from './mapa-es.json';
import datosMU from './mapa-mundo.json';

export const FPS_P = 30;
export type Pal = { w: string; s: number; e: number };
const nrm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
/** Lee palabras.json: `en('frase', n)` da el segundo en que empieza la frase (n = aparición, desde 0) y falla si no está. */
export const lector = (voz: { palabras: Pal[] }) => {
  const PAL = voz.palabras, NN = PAL.map((p) => nrm(p.w));
  const en = (t: string, n = 0) => { const q = nrm(t).split(' '); let k = 0; for (let i = 0; i <= NN.length - q.length; i++) if (q.every((x, j) => NN[i + j] === x) && k++ === n) return PAL[i].s; throw new Error('Ancla no encontrada: ' + t); };
  return { en, PAL };
};
export const TINTA = '#0E1116', NAVY = '#0B1838', AMA = '#F5E84B', ROJO = '#E5384F', VERDE = '#2FB45A', BL = '#FFFFFF';
export const COND = "'Barlow Condensed',sans-serif", UI = "'Inter',sans-serif", SERIF = "'Instrument Serif',serif";
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const io = Easing.inOut(Easing.cubic), sale = Easing.out(Easing.back(1.4)), suave = Easing.out(Easing.cubic);
export const tw = (s: number, a: number, b: number, x = 0, y = 1, e: (n: number) => number = io) => interpolate(s, [a, b], [x, y], { ...cl, easing: e });

export type XY = [number, number];
/** Puntos del mapa por nombre (mapa.json > pts). Uno nuevo: mapa-fuente/pais.py --punto. */
export const P = datosEU.pts as unknown as Record<string, XY>;
/** Lo mismo en el mapa de España (`mapa: 'espana'`): capitales de comunidad, ceuta, melilla… */
/** Y en el del mundo (`mapa: 'mundo'`; mapa-fuente/mundo.py): Nueva York, Moscú, Washington… */
export const PM = datosMU.pts as unknown as Record<string, XY>;
export const PE = datosES.pts as unknown as Record<string, XY>;
type Pais = { x: number; y: number; w: number; h: number; d: string };
type Mapa = { dir: string; paises: Record<string, Pais>; bordes: string; W: number; H: number; min: number; trazo: number };
const MAPAS: Record<'europa' | 'espana' | 'mundo', Mapa> = {
  europa: { dir: 'mapa', paises: datosEU.paises as any, bordes: datosEU.bordes, W: 6400, H: 9728, min: 0.27, trazo: 1.8 },
  espana: { dir: 'mapa-es', paises: datosES.paises as any, bordes: datosES.bordes, W: datosES.ancho, H: datosES.alto, min: 0.192, trazo: 2 },
  mundo: { dir: 'mapa-mu', paises: datosMU.paises as any, bordes: datosMU.bordes, W: datosMU.ancho, H: datosMU.alto, min: 0.38, trazo: 1.3 },
};
const FX = 540, FY = 800;

/** Cámara: [sale, llega, x, y, zoom, bajada]. Se aleja a mitad de viaje (bajada 0 a 0,5) y vuelve a bajar. */
export type V = [number, number, number, number, number, number];
const camara = (VIAJES: V[], s: number, { W: MW, H: MH, min }: Mapa): [number, number, number] => {
  let [, , x, y, z] = VIAJES[0]; let quieta = 0;
  for (let i = 1; i < VIAJES.length; i++) {
    const [a, b, x1, y1, z1, d] = VIAJES[i]; if (s < a) break;
    const e = tw(s, a, b), zz = Math.exp(Math.log(z) * (1 - e) + Math.log(z1) * e) * (1 - d * Math.sin(Math.PI * e));
    x += (x1 - x) * e; y += (y1 - y) * e; z = zz; quieta = Math.max(0, s - b);
    if (e < 1) { quieta = 0; break; }
  }
  if (!VIAJES[1] || s < VIAJES[1][0]) quieta = s;
  z *= 1 + 0.045 * (1 - Math.exp(-quieta / 3)); // deriva lenta: nunca se queda congelada
  z = Math.max(z, min);
  y = Math.min(Math.max(y, FY / z), MH - (1920 - FY) / z); x = Math.min(Math.max(x, FX / z), MW - (1080 - FX) / z);
  return [x, y, z];
};

/** Bandera que se pinta sobre el país desde un punto. */
const Bandera: React.FC<{ id: string; de: XY; k: number; op?: number; z: number; mp: Mapa }> = ({ id, de, k, op = 1, z, mp }) => {
  if (k <= 0 || op <= 0) return null;
  const p = mp.paises[id]; if (!p) throw new Error(`Falta la bandera ${id} en ${mp.dir}: mapa-fuente/pais.py o comunidades.py ${id}`);
  const cx = de[0] - p.x, cy = de[1] - p.y, max = Math.hypot(Math.max(cx, p.w - cx), Math.max(cy, p.h - cy)) + 120, r = k * max, bl = 0.1 * max;
  const m = k >= 1 ? undefined : `radial-gradient(circle at ${cx}px ${cy}px, #000 ${Math.max(0, r - bl)}px, transparent ${r}px)`;
  return <div style={{ position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, opacity: op, WebkitMaskImage: m, maskImage: m }}>
    <Img src={staticFile(`${mp.dir}/${id}.webp`)} style={{ width: p.w, height: p.h, display: 'block' }} />
    <svg width={p.w} height={p.h} viewBox={`${p.x} ${p.y} ${p.w} ${p.h}`} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}><path d={p.d} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={2.6 / z} strokeLinejoin="round" /></svg>
  </div>;
};

/** Cara redonda que viaja por la ruta. */
const Cara: React.FC<{ p: XY; r?: number; quien: keyof typeof PERSONAS; f: number; op: number }> = ({ p, r = 92, quien, f, op }) => op <= 0 ? null : <g transform={`translate(${p[0]} ${p[1]})`} opacity={op}>
  <ellipse cy={r * 0.16} rx={r * 1.12} ry={r * 1.12} fill="#000" opacity={0.35} filter="url(#desenf)" /><clipPath id="cara"><circle r={r} /></clipPath><circle r={r + 7} fill="#fff" />
  <g clipPath="url(#cara)"><rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#C9B88F" /><g transform={`translate(0 ${r * 0.12}) scale(${r / 104})`}><Persona fi={PERSONAS[quien]} pose={'parado' as any} gesto="sonrisa" f={f * 2} primerPlano /></g></g>
  <circle r={r} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={3} /></g>;

/** Titular de dos líneas, condensado, con sombra: arriba. */
export const Titular: React.FC<{ a: string; b?: string; ca?: string; cb?: string; k: number; y?: number; s?: number; sb?: number }> = ({ a, b, ca = AMA, cb = BL, k, y = 344, s = 104, sb }) => k <= 0 ? null : <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: COND, fontWeight: 800, fontSize: s, lineHeight: 0.98, letterSpacing: 0.5, textTransform: 'uppercase', opacity: Math.min(1, k), transform: `translateY(${(1 - Math.min(1, k)) * 26}px)`, textShadow: '0 4px 22px rgba(0,0,0,.75), 0 2px 4px rgba(0,0,0,.8)' }}><div style={{ color: ca }}>{a}</div>{b && <div style={{ color: cb, fontSize: sb, marginTop: sb ? 10 : 0, lineHeight: 1 }}>{b}</div>}</div>;

// ── Subtítulos: dos líneas, lo que falta en gris ──
type Tr = { ps: Pal[]; s: number; e: number };
const trocea = (PAL: Pal[], NUM: [string, string][]): Tr[] => {
  const ps: Pal[] = []; for (let i = 0; i < PAL.length; i++) { const m = NUM.find(([t]) => nrm(PAL.slice(i, i + t.split(' ').length).map((p) => p.w).join(' ')) === nrm(t)); if (m) { const n = m[0].split(' ').length, u = PAL[i + n - 1]; ps.push({ w: m[1] + (u.w.match(/[.,:;?!…]+$/)?.[0] ?? ''), s: PAL[i].s, e: u.e }); i += n - 1; } else ps.push(PAL[i]); }
  // Frases enteras; si no caben en dos líneas se parten cerca del centro, mejor en coma y nunca tras una palabra de enlace.
  const largo = (c: Pal[]) => c.map((x) => x.w).join(' ').length, ENLACE = /^(es|una|un|la|el|del|de|lo|los|y|no|con|su|en|a|al|se|que|para|casi)$/;
  const parte = (c: Pal[]): Pal[][] => { if (largo(c) <= 46) return [c]; const L = largo(c); let best = 1, nota = 1e9;
    for (let k = 1; k < c.length; k++) { const n = Math.abs(largo(c.slice(0, k)) - L / 2) - (/[,:]$/.test(c[k - 1].w) ? 9 : 0) + (ENLACE.test(nrm(c[k - 1].w)) ? 20 : 0); if (n < nota) { nota = n; best = k; } }
    return [...parte(c.slice(0, best)), ...parte(c.slice(best))]; };
  const frases: Pal[][] = [[]]; ps.forEach((p) => { frases[frases.length - 1].push(p); if (/[.?!]$/.test(p.w)) frases.push([]); });
  return frases.filter((c) => c.length).flatMap(parte).map((c) => ({ ps: c, s: c[0].s, e: c[c.length - 1].e }));
};
const Subs: React.FC<{ s: number; TROZOS: Tr[]; CLAVE: Set<string> }> = ({ s, TROZOS, CLAVE }) => { const i = TROZOS.findIndex((t, j) => s >= t.s - 0.12 && s < (TROZOS[j + 1] ? Math.min(TROZOS[j + 1].s - 0.12, t.e + 0.7) : t.e + 0.8)); if (i < 0) return null; const t = TROZOS[i];
  return <div style={{ position: 'absolute', left: 130, right: 130, top: 1218, textAlign: 'center', fontFamily: UI, fontWeight: 800, fontSize: 54, lineHeight: 1.18, letterSpacing: -0.9, textShadow: '0 3px 14px rgba(0,0,0,.85)', textWrap: 'balance' as any }}>{t.ps.map((p, j) => { const ya = s >= p.s - 0.05, cv = CLAVE.has(nrm(p.w)); return <span key={j} style={{ color: ya ? (cv ? AMA : BL) : 'rgba(255,255,255,.42)' }}>{p.w}{j < t.ps.length - 1 ? ' ' : ''}</span>; })}</div>; };

export const Sfx: React.FC<{ en: number; s: string; v: number }> = ({ en: t, s, v }) => <Sequence from={Math.max(0, Math.round(t * FPS_P))} durationInFrames={90}><Audio src={staticFile(`sonidos/${s}.wav`)} volume={v} /></Sequence>;

/** Protagonista: nace en su punto del mapa, crece hasta llenar la pantalla y vuelve a él. */
export type G = { a: number; b: number; p: XY; id: string; vb: [number, number]; w: number; top: number; corte?: boolean };
const kG = (s: number, g: G) => Math.max(0, tw(s, g.a, g.a + 0.5, 0, 1, sale) * (1 - tw(s, g.b, g.b + 0.32)));
const Grande: React.FC<{ s: number; f: number; g: G; X: (p: XY) => XY }> = ({ s, f, g, X }) => {
  const k = kG(s, g); if (k <= 0.01) return null; const h = (g.w * g.vb[1]) / g.vb[0], alto = g.corte ? 1205 - g.top : h, o = X(g.p), cy = g.top + alto / 2, q = Math.min(1, k);
  const m = g.corte ? 260 : 0; // margen para que ningún brazo se corte
  const deriva = 1 + 0.018 * Math.max(0, s - g.a);
  return <div style={{ position: 'absolute', left: 540 - g.w / 2 - m + (o[0] - 540) * (1 - q), top: g.top + (o[1] - cy) * (1 - q), width: g.w + 2 * m, height: alto, overflow: g.corte ? 'hidden' : 'visible', opacity: Math.min(1, k * 3), transform: `scale(${(0.05 + 0.95 * k) * deriva})`, transformOrigin: g.corte ? '50% 100%' : '50% 60%', filter: 'drop-shadow(0 26px 34px rgba(0,0,0,.55))', WebkitMaskImage: g.corte ? 'linear-gradient(#000 88%, transparent)' : undefined }}>
    <svg viewBox={`0 0 ${g.vb[0]} ${g.vb[1]}`} width={g.w} height={h} style={{ display: 'block', overflow: 'visible', marginLeft: m }}><Activo id={g.id} f={Math.max(0, Math.round((s - g.a) * 30)) + 6} /></svg></div>;
};
export const Objeto: React.FC<{ s: number; a: number; b: number; id: string; w: number; x: number; y: number; rot?: number; f?: number }> = ({ s, a, b, id, w, x, y, rot = 0, f = 60 }) => { const k = tw(s, a, a + 0.35, 0, 1, sale) * (1 - tw(s, b, b + 0.25)); return k <= 0.01 ? null : <svg viewBox="0 0 600 600" width={w} height={w} style={{ position: 'absolute', left: x - w / 2, top: y - w / 2, transform: `scale(${k}) rotate(${rot}deg)`, overflow: 'visible', filter: 'drop-shadow(0 16px 20px rgba(0,0,0,.5))' }}><Activo id={id} f={f} /></svg>; };
/** Sello que golpea: rojo o verde. */
export const Sello: React.FC<{ s: number; a: number; b: number; t: string; c: string; y?: number; z?: number }> = ({ s, a, b, t, c, y = 1080, z = 92 }) => { const k = tw(s, a, a + 0.16, 0, 1, Easing.in(Easing.quad)), o = k * (1 - tw(s, b, b + 0.2)); return o <= 0 ? null : <div style={{ position: 'absolute', left: 0, right: 0, top: y - z * 0.7, display: 'flex', justifyContent: 'center', opacity: o, transform: `scale(${1.7 - 0.7 * k}) rotate(-5deg)` }}><span style={{ fontFamily: COND, fontWeight: 800, fontSize: z, lineHeight: 1, letterSpacing: 2, color: BL, background: c, border: '7px solid #fff', padding: '8px 34px 14px', boxShadow: '0 16px 40px rgba(0,0,0,.5)', whiteSpace: 'nowrap' }}>{t}</span></div>; };
/** Tarjeta de papel pequeña (acuerdo, carta, factura). */
export const Tarjeta: React.FC<{ s: number; a: number; b: number; fecha: string; titulo: string; marca: string }> = ({ s, a, b, fecha, titulo, marca }) => { const k = tw(s, a, a + 0.45, 0, 1, sale) * (1 - tw(s, b, b + 0.3)); return k <= 0 ? null : <div style={{ position: 'absolute', left: 270, top: 905, width: 540, height: 300, background: '#FBF8F0', transform: `scale(${k}) rotate(-2deg)`, boxShadow: '0 26px 60px rgba(0,0,0,.6)', padding: '24px 42px', boxSizing: 'border-box', color: '#1c1c1c', fontFamily: SERIF }}><div style={{ fontSize: 30, borderBottom: '3px solid #1c1c1c', paddingBottom: 10 }}>{fecha}</div><div style={{ fontSize: 66, lineHeight: 1.02, marginTop: 22 }}>{titulo}</div><div style={{ fontSize: 48, marginTop: 20 }}><span style={{ background: AMA, padding: '2px 12px' }}>{marca}</span></div><div style={{ position: 'absolute', left: 42, bottom: 10, fontFamily: UI, fontSize: 19, color: '#857F70' }}>Recreación</div></div>; };
/** Foto real impresa, con borde blanco, lugar y fecha a la izquierda y autor y licencia a la derecha. Nace en `de` (en pantalla), crece y respira. */
export const Foto: React.FC<{ s: number; a: number; b: number; src: string; x?: number; y: number; w: number; h: number; pie: string; autor: string; pos?: string; rot?: number; de?: XY }> = ({ s, a, b, src, x = 540, y, w, h, pie, autor, pos = '50% 40%', rot = -1.5, de = [540, 800] }) => {
  const k = tw(s, a, a + 0.42, 0, 1, sale) * (1 - tw(s, b, b + 0.28)); if (k <= 0.01) return null; const q = Math.min(1, k), z = 1.03 + 0.05 * Math.max(0, s - a);
  return <div style={{ position: 'absolute', left: x - w / 2 + (de[0] - x) * (1 - q), top: y + (de[1] - y - h / 2) * (1 - q), width: w, background: '#FBF8F0', padding: 12, boxSizing: 'border-box', transform: `scale(${0.05 + 0.95 * k}) rotate(${rot}deg)`, opacity: Math.min(1, k * 3), boxShadow: '0 26px 60px rgba(0,0,0,.6)' }}>
    <div style={{ height: h, overflow: 'hidden', background: '#222' }}><Img src={staticFile(`fotos/${src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${z})`, transformOrigin: pos }} /></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '9px 6px 0', color: '#1c1c1c', whiteSpace: 'nowrap' }}><span style={{ fontFamily: COND, fontWeight: 800, fontSize: 36 }}>{pie}</span><span style={{ fontFamily: UI, fontWeight: 500, fontSize: 19, color: '#5d584c' }}>{autor}</span></div>
  </div>;
};
/** Choque: dos posturas a pantalla partida, con el mismo tamaño y el mismo tiempo. Habla una (en color), la otra espera (en gris). */
export type Bando = { src: string; pos: string; nombre: string; partido: string; cita: string; a: number };
export const Choque: React.FC<{ s: number; a: number; b: number; uno: Bando; otro: Bando; fuente: string }> = ({ s, a, b, uno, otro, fuente }) => { const o = 1 - tw(s, b, b + 0.3); if (s < a || o <= 0) return null;
  return <>{[uno, otro].map((p, i) => { const k = tw(s, a, a + 0.38, 0, 1, suave), on = i ? tw(s, p.a - 0.12, p.a + 0.12) : 1 - tw(s, otro.a - 0.12, otro.a + 0.12);
    return <div key={i} style={{ position: 'absolute', left: 135 + (i ? 1 : -1) * (1 - k) * 1000, top: 330 + i * 424, width: 810, height: 404, display: 'flex', background: NAVY, opacity: o, overflow: 'hidden', outline: `${3 + 6 * on}px solid ${on > 0.5 ? AMA : 'rgba(255,255,255,.4)'}`, boxShadow: '0 24px 54px rgba(0,0,0,.6)' }}>
      <div style={{ width: 330, height: '100%', overflow: 'hidden', filter: `grayscale(${1 - on}) brightness(${0.62 + 0.38 * on})` }}><Img src={staticFile(`fotos/${p.src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos, transform: `scale(${1.02 + 0.02 * Math.max(0, s - a)})` }} /></div>
      <div style={{ flex: 1, padding: '24px 26px 18px 30px', boxSizing: 'border-box', color: BL, display: 'flex', flexDirection: 'column' }}><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 54, lineHeight: 1, color: on > 0.5 ? AMA : BL }}>{p.nombre} <span style={{ color: BL, fontWeight: 700, fontSize: 38 }}>{p.partido}</span></div>
        <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 41, lineHeight: 1.18, letterSpacing: -0.6, marginTop: 18, flex: 1, opacity: 0.72 + 0.28 * on }}>{p.cita}</div><div style={{ fontFamily: UI, fontWeight: 500, fontSize: 21, color: '#C9D2E6' }}>{fuente}</div></div>
    </div>; })}</>;
};
/** Personaje que avanza hacia la cámara desde un lado (arranque con movimiento). Ya se ve en el primer fotograma. */
export const Avanza: React.FC<{ s: number; hasta: number; b: number; id: string; w: number; top: number; x0: number; e0?: number }> = ({ s, hasta, b, id, w, top, x0, e0 = 0.62 }) => { const o = 1 - tw(s, b, b + 0.25); if (o <= 0) return null; const k = tw(s, -0.35, hasta, 0, 1, Easing.out(Easing.quad)), e = e0 + (1 - e0) * k + 0.012 * Math.max(0, s - hasta), m = 260;
  return <div style={{ position: 'absolute', left: 540 - w / 2 - m + (x0 - 540) * (1 - k), top, width: w + 2 * m, height: 1205 - top, overflow: 'hidden', opacity: o, WebkitMaskImage: 'linear-gradient(#000 88%, transparent)', filter: 'drop-shadow(0 26px 34px rgba(0,0,0,.55))' }}><svg viewBox="0 0 600 800" width={w} height={(w * 8) / 6} style={{ display: 'block', overflow: 'visible', marginLeft: m, transform: `scale(${e})`, transformOrigin: '50% 12%' }}><Activo id={id} f={Math.round(s * 34) + 6} /></svg></div>; };
/** Documento grande con un círculo rojo dibujado sobre lo importante. a = entra, b = se va, rojo = cuándo se rodea. */
export const Documento: React.FC<{ s: number; a: number; b: number; rojo: number; cabecera: string; fecha: string; antes: string; marcado: string; despues: string; pie: string }> = ({ s, a, b, rojo, cabecera, fecha, antes, marcado, despues, pie }) => {
  const k = tw(s, a, a + 0.55), v = tw(s, b, b + 0.8); if (k <= 0 || v >= 1) return null; const c = tw(s, rojo, rojo + 0.5);
  return <div style={{ position: 'absolute', left: 170, top: 348, width: 740, height: 770, background: '#FBF8F0', boxShadow: '0 30px 80px rgba(0,0,0,.6)', opacity: k * (1 - tw(s, b + 0.55, b + 0.8)), transform: `translate(${v * -10}px, ${(1 - k) * 160 + v * 120}px) scale(${(0.3 + 0.7 * k + 0.03 * tw(s, a + 0.3, b + 0.35)) * (1 - 0.86 * v)})`, padding: '52px 58px', boxSizing: 'border-box', color: '#1c1c1c' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: SERIF, fontSize: 30, borderBottom: '3px solid #1c1c1c', paddingBottom: 14 }}><span>{cabecera}</span><span>{fecha}</span></div>
    <div style={{ fontFamily: SERIF, fontSize: 60, lineHeight: 1.12, marginTop: 36, position: 'relative' }}>{antes} <span style={{ position: 'relative', whiteSpace: 'nowrap' }}>{marcado}<svg viewBox="0 0 300 90" preserveAspectRatio="none" style={{ position: 'absolute', left: -18, top: -10, width: 'calc(100% + 36px)', height: 92, overflow: 'visible' }}><path d="M40 20 C120 -8 290 0 292 44 C292 88 60 96 14 62 C-14 36 60 4 180 8" fill="none" stroke={ROJO} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${c} 2`} /></svg></span> {despues}</div>
    {[1, 0.94, 0.98, 0.9, 0.55].map((w, i) => <div key={i} style={{ height: 11, width: `${w * 100}%`, background: '#D9D3C4', marginTop: i ? 17 : 40 }} />)}
    <div style={{ position: 'absolute', left: 58, bottom: 26, fontFamily: UI, fontSize: 21, color: '#857F70' }}>{pie}</div>
  </div>;
};

/** Cierre fijo: ventana de Overton del 1 al 6. */
export type Cierre = { entra: number; uno: number; seis: number; pide: number; tema: string; pregunta: string;
  /** Lo que votó la gente en un Reel anterior (solo con datos reales de pipeline/votos: 10 votos o más). `votos` = cuántos pusieron cada número, del 1 al 6. */
  antes?: { tema: string; votos: number[] } };
const Votos: React.FC<{ tema: string; votos: number[]; k: number }> = ({ tema, votos, k }) => { const n = votos.reduce((x, y) => x + y, 0), M = Math.max(...votos), gana = votos.indexOf(M) + 1; if (n < 10) throw new Error('Votos: hacen falta 10 o más'); if (votos.filter((v) => v === M).length > 1) throw new Error('Votos: hay empate, no se puede decir cuál ganó');
  return <div style={{ marginTop: 34, height: 266 }}><div style={{ fontFamily: COND, fontWeight: 800, fontSize: 46, color: BL }}>{tema}: LO MÁS VOTADO, <span style={{ color: AMA }}>UN {gana}</span></div>
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 16, height: 130, marginTop: 8 }}>{votos.map((v, i) => <div key={i} style={{ width: 74 }}><div style={{ height: Math.max(4, (84 * v * k) / M), background: i + 1 === gana ? AMA : '#5C75B8', borderRadius: 6 }} /><div style={{ fontFamily: COND, fontWeight: 700, fontSize: 32, color: BL }}>{i + 1}</div></div>)}</div>
    <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 25, color: '#C9D2E6', marginTop: 10 }}>{n} votos en los comentarios. No es una encuesta.</div></div>; };
const Ventana: React.FC<{ s: number; c: Cierre }> = ({ s, c }) => {
  const k = tw(s, c.entra - 0.1, c.entra + 0.5); if (k <= 0) return null; const G = ['Impensable', 'Radical', 'Aceptable', 'Sensato', 'Popular', 'Ley'];
  const m = interpolate(s, [c.uno, c.uno + 0.3, c.seis, c.seis + 0.3], [0, 0, 5, 5], { ...cl, easing: io }), todo = tw(s, c.pide - 0.1, c.pide + 0.4), kf = tw(s, c.pide, c.pide + 0.5), A = 134;
  return <AbsoluteFill style={{ opacity: k }}>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,rgba(8,14,30,.66),rgba(8,14,30,.80))' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: COND, fontWeight: 800, fontSize: 104, lineHeight: 0.98, color: BL }}>{c.tema}<div style={{ color: AMA }}>{c.pregunta}</div></div>
    <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: 'absolute', left: 0, top: 640 }}>
      {G.map((g, i) => { const q = tw(s, c.entra + 0.3 + i * 0.09, c.entra + 0.65 + i * 0.09, 0, 1, sale), on = todo > 0 || Math.round(m) === i; return <g key={g} transform={`translate(${540 + (i - 2.5) * A} 110) scale(${q})`}><rect x={-60} y={-86} width={120} height={172} rx={10} fill={on ? '#1C3488' : '#13204A'} stroke="#5C75B8" strokeWidth={2.5} /><text textAnchor="middle" y={32} fontFamily={COND} fontWeight={800} fontSize={92} fill={BL}>{i + 1}</text><text textAnchor="middle" y={128} fontFamily={COND} fontWeight={700} fontSize={31} fill={on ? AMA : '#C9D2E6'}>{g}</text></g>; })}
      {s > c.uno - 0.1 && <rect x={540 + (m - 2.5) * A * (1 - todo) - 68 - 335 * todo} y={16} width={136 + 670 * todo} height={188} rx={14} fill="none" stroke={AMA} strokeWidth={9} />}
    </svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 950, textAlign: 'center', opacity: kf, transform: `translateY(${(1 - kf) * 20}px)` }}><span style={{ fontFamily: COND, fontWeight: 800, fontSize: 58, background: AMA, color: NAVY, padding: '8px 30px 12px' }}>COMENTA TU NÚMERO</span>
      {c.antes && <Votos {...c.antes} k={kf} />}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, marginTop: c.antes ? 40 : 340 }}><Marco tam={62} tinta="#fff" azul={AMA} /><span style={{ fontFamily: SERIF, fontSize: 50, color: BL }}>El Despacho de Overton</span></div>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 25, color: '#C9D2E6', marginTop: 12 }}>Medio neutral · Sin afiliación a partidos · Solo datos</div></div>
  </AbsoluteFill>;
};

/** Años de la esquina ya leídos: [segundo en que empieza a correr, segundo en que llega, año de antes, año, rótulo]. */
type Ano = [number, number, number, number, string];
const leeAnos = (a: [number, string][]): Ano[] => { let antes = 0; return a.map(([q, t], i) => { const y = +(t.match(/\d{4}/)?.[0] ?? antes), de = i ? antes : y - 6, d = Math.min(0.95, 0.5 + 0.06 * Math.abs(y - de)), t0 = i ? q - 0.12 : 0.05; antes = y; return [t0, t0 + d, de, y, t.replace(/\d{4}/, '').trim()] as Ano; }); };
/** Años en hojas (Bitan, 30-12-2026): un marcador de mesa con cuatro taquitos de hojas; la hoja se levanta por delante, pasa por encima de las anillas y deja ver el número siguiente. */
const HW = 80, HH = 116;
const Cifra: React.FC<{ n: number; mitad: 'a' | 'b'; sombra?: number }> = ({ n, mitad, sombra = 0 }) => <div style={{ position: 'absolute', left: 0, top: 0, width: HW, height: HH / 2, overflow: 'hidden', background: mitad === 'a' ? 'linear-gradient(180deg,#FFFDF6,#F1EBDC)' : 'linear-gradient(180deg,#FBF7EC,#FFFDF6)', borderRadius: mitad === 'a' ? '10px 10px 0 0' : '0 0 10px 10px' }}>
  <div style={{ position: 'absolute', left: 0, width: HW, height: HH, top: mitad === 'a' ? 0 : -HH / 2, lineHeight: `${HH + 4}px`, textAlign: 'center', fontSize: 114, color: TINTA }}>{n}</div><div style={{ position: 'absolute', inset: 0, background: '#0A0E1E', opacity: sombra }} /></div>;
/** Un taquito: de la cifra d a la h, pasando por las hojas de en medio. k de 0 a 1. */
const Taco: React.FC<{ hojas: number[]; k: number }> = ({ hojas, k }) => { const n = hojas.length - 1, q = Math.min(n, k * n), i = Math.min(Math.max(0, n - 1), Math.floor(q)), r = n ? q - i : 0, g = 180 * r, de = hojas[i], a = hojas[Math.min(n, i + 1)];
  return <div style={{ position: 'relative', width: HW, height: HH, perspective: 520, filter: 'drop-shadow(0 7px 9px rgba(0,0,0,.45))' }}>
    <div style={{ position: 'absolute', left: 3, right: -3, bottom: -8, height: 30, borderRadius: 10, background: '#CFC6B0' }} /><div style={{ position: 'absolute', left: 1.5, right: -1.5, bottom: -4, height: 30, borderRadius: 10, background: '#E3DCCA' }} />
    <div style={{ position: 'absolute', top: 0 }}><Cifra n={r > 0 ? de : a === de ? de : hojas[i]} mitad="a" /></div>
    <div style={{ position: 'absolute', top: HH / 2 }}><Cifra n={r > 0 ? a : de} mitad="b" sombra={r > 0 && r < 0.5 ? 0.34 * (1 - r * 2) : 0} /></div>
    {r > 0 && (g < 90 ? <div style={{ position: 'absolute', top: HH / 2, width: HW, height: HH / 2, transformOrigin: '50% 0', transform: `rotateX(${g}deg)` }}><Cifra n={de} mitad="b" sombra={g / 90 * 0.12} /></div>
      : <div style={{ position: 'absolute', top: 0, width: HW, height: HH / 2, transformOrigin: '50% 100%', transform: `rotateX(${g - 180}deg)` }}><Cifra n={a} mitad="a" sombra={(180 - g) / 90 * 0.3} /></div>)}
    <div style={{ position: 'absolute', top: HH / 2 - 1, width: HW, height: 2, background: 'rgba(20,24,40,.28)' }} />
    {[0.13, 0.87].map((x) => <div key={x} style={{ position: 'absolute', left: HW * x - 5, top: HH / 2 - 10, width: 10, height: 20, borderRadius: 5, background: 'linear-gradient(90deg,#8C94A8,#F4F6FB 45%,#6D7488)', boxShadow: '0 1px 2px rgba(0,0,0,.5)' }} />)}
  </div>; };
const Libreta: React.FC<{ s: number; a: number; b: number; de: number; y: number }> = ({ s, a, b, de, y }) => <div style={{ display: 'flex', gap: 7, textShadow: 'none' }}>{[3, 2, 1, 0].map((p, i) => { const d = Math.floor(de / 10 ** p) % 10, h = Math.floor(y / 10 ** p) % 10, sube = y >= de, pasos = d === h ? 0 : Math.min(3, sube ? (h - d + 10) % 10 : (d - h + 10) % 10);
  // como mucho tres hojas por cifra: se ven pasar y no marea; las unidades arrancan antes
  const hojas = [d, ...Array.from({ length: pasos }, (_, j) => ((sube ? h - (pasos - 1 - j) : h + (pasos - 1 - j)) + 10) % 10)], t0 = a + (3 - i) * 0.06; return <Taco key={p} hojas={hojas} k={pasos ? tw(s, t0, Math.max(t0 + 0.3, b), 0, 1, Easing.inOut(Easing.quad)) : 0} />; })}</div>;
const Marca: React.FC<{ s: number; anos: Ano[]; tu: number }> = ({ s, anos, tu }) => { const i = Math.max(0, anos.filter(([q]) => q <= s).length - 1), [a, b, de, y, rot] = anos[i] ?? [0, 1, 0, 0, ''], k = tw(s, a, b, 0, 1, Easing.inOut(Easing.cubic));
  return <>
    {anos.length > 0 && <div style={{ position: 'absolute', right: 140, top: 194, display: 'flex', alignItems: 'center', gap: 26, opacity: 1 - tw(s, tu - 0.3, tu), fontFamily: COND, fontWeight: 800, textShadow: '0 3px 14px rgba(0,0,0,.6)' }}>
      {rot && <span style={{ fontSize: 40, color: AMA, textTransform: 'uppercase', opacity: k, transform: `translateX(${(1 - k) * 18}px)` }}>{rot}</span>}
      <Libreta s={s} a={a} b={b} de={de} y={y} />
    </div>}
    <div style={{ position: 'absolute', left: 140, top: 240, display: 'flex', alignItems: 'center', gap: 12, opacity: 1 - tw(s, tu - 0.3, tu) }}><Marco tam={46} tinta="#fff" azul={AMA} /><span style={{ fontFamily: SERIF, fontSize: 32, lineHeight: 0.95, color: BL, textShadow: '0 2px 10px rgba(0,0,0,.7)' }}>El Despacho<br />de Overton</span></div>
  </>; };

const Contador: React.FC<{ s: number; c: NonNullable<CasoMapa['contador']>; tu: number }> = ({ s, c, tu }) => {
  const v = c.valores.filter(([q]) => q <= s).pop(); if (!v) return null; const k = tw(s, v[0], v[0] + 0.28, 0, 1, sale), o = tw(s, c.valores[0][0], c.valores[0][0] + 0.3) * (1 - tw(s, tu - 0.3, tu));
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center', opacity: o }}><div style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(9,14,30,.86)', border: `3px solid ${AMA}`, borderRadius: 14, padding: '4px 26px 8px', fontFamily: COND, fontWeight: 800, color: BL, fontSize: 38, textTransform: 'uppercase' }}><span style={{ color: AMA, fontSize: 68, lineHeight: 1, minWidth: 40, textAlign: 'center', transform: `scale(${1.5 - 0.5 * k})` }}>{v[1]}</span>{v[1] === 1 ? c.uno : c.rotulo}</div></div>;
};

/** Todo lo que cambia de un vídeo a otro. */
export type CasoMapa = {
  /** 'europa' (por defecto, puntos en P) o 'espana' (comunidades, puntos en PE). */
  mapa?: 'europa' | 'espana' | 'mundo';
  palabras: Pal[];
  /** Acabado natural de los dibujos (biblioteca/BIBLIOTECA.md §11): sí por defecto desde el caso 48; `false` lo quita. */
  natural?: boolean;
  /** Años y cifras dichos en palabras que se escriben en número: ['dos mil diecisiete', '2017'] */
  numeros?: [string, string][];
  /** Palabras en amarillo en los subtítulos, sin tildes y en minúsculas. */
  claves: string[];
  viajes: V[];
  /** Banderas en orden (la última queda encima). k = cuánto está pintada (0 a 1); op = opacidad. */
  banderas: { id: string; de: XY; k: (s: number) => number; op?: (s: number) => number }[];
  /** [desde, hasta, curva, empieza, llega, desaparece] */
  rutas: [XY, XY, number, number, number, number][];
  /** [punto, aparece, desaparece] */
  puntos: [XY, number, number][];
  /** Contador de años de la esquina: [desde, '2017'] o con rótulo delante, [desde, 'julio 2026'] o [desde, 'años 60 1960']. Corre solo de un año a otro. */
  anos?: [number, string][]; // solo si la historia salta de un año a otro (Bitan, 30-12-2026): sin él no hay libreta
  /** Contador bajo los subtítulos: rótulo y [desde, número]. */
  contador?: { rotulo: string; uno: string; valores: [number, number][]; fin?: number };
  /** Aviso bajo el vídeo si no es «Recreación ilustrada» (por ejemplo, cuando hay fotos reales). */
  aviso?: string;
  /** Segundos en los que un golpe sacude la pantalla. */
  golpes?: number[];
  /** Cara que viaja: [sale, llega, desde, hasta, segundos que se queda al llegar] */
  cara?: { quien: keyof typeof PERSONAS; tramos: [number, number, XY, XY, number?][] };
  grandes: G[];
  gancho: { a: string; b: string; fin: number };
  /** [entra, sale, nombre, fecha o dato] */
  cabeceras: [number, number, string, string][];
  /** Tramos en los que el mapa se oscurece aunque no haya protagonista (un documento). [a, a2, b, b2] */
  focos?: [number, number, number, number][];
  /** Sellos, objetos y papeles, por encima de los protagonistas. */
  piezas: (s: number) => React.ReactNode;
  cierre: Cierre;
  /** Portada: segundo del vídeo que se congela y titular en dos líneas (por defecto, el gancho en el segundo 1). */
  portada?: { seg: number; a: string; b: string; s?: number };
  /** Efectos propios: [segundo, archivo de sonidos/, volumen]. Viajes y protagonistas ya suenan solos. */
  sonidos: [number, string, number][];
  /** Firma sonora de Overton en el cierre (sí por defecto). */
  firma?: boolean;
};
const PortadaTexto: React.FC<{ c: CasoMapa }> = ({ c }) => { const p = c.portada ?? { a: c.gancho.a, b: c.gancho.b, s: 150 }; return <>
  <AbsoluteFill style={{ background: 'linear-gradient(180deg, transparent 1010px, rgba(6,14,30,.88) 1230px, rgba(6,14,30,.92) 1920px)' }} />
  <Titular a={p.a} b={p.b} k={1} y={1190} s={p.s ?? 150} />
  <div style={{ position: 'absolute', left: 440, top: 1550, width: 200, height: 12, borderRadius: 6, background: AMA }} /></>; };
export const durMapa = (c: CasoMapa) => Math.ceil((c.palabras[c.palabras.length - 1].e + 2.6) * FPS_P);

/** Final en bucle (Bitan, 30-12-2026): el cierre se abre en círculo y deja ver el primer fotograma, así que la repetición empieza sin corte. */
export const BUCLE = 0.6;
export const ReelMapa: React.FC<{ c: CasoMapa }> = ({ c }) => {
  const f = useCurrentFrame(), D = durMapa(c), k = interpolate(f, [D - 1 - BUCLE * FPS_P, D - 2], [0, 1], { ...cl, easing: io }), r = k * 1220;
  return <AbsoluteFill><Escena c={c} />{k > 0 && <AbsoluteFill style={{ clipPath: `circle(${r}px at 540px 800px)` }}><Freeze frame={0}><Escena c={c} modo="mudo" /></Freeze></AbsoluteFill>}{k > 0 && k < 1 && <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><circle cx={540} cy={800} r={r} fill="none" stroke={AMA} strokeWidth={10} opacity={1 - k} /></svg>}</AbsoluteFill>;
};
/** Portada para la cuadrícula: un momento del vídeo sin contador, subtítulos ni aviso, con el titular grande. Datos en `portada` del caso. */
export const PortadaMapa: React.FC<{ c: CasoMapa }> = ({ c }) => <Freeze frame={Math.round((c.portada?.seg ?? 1) * FPS_P)}><Escena c={c} modo="portada" /></Freeze>;

const Escena: React.FC<{ c: CasoMapa; modo?: 'mudo' | 'portada' }> = ({ c, modo }) => {
  const f = useCurrentFrame(), s = f / FPS_P, mp = MAPAS[c.mapa ?? 'europa'], MW = mp.W, MH = mp.H; const [cx, cy, z] = camara(c.viajes, s, mp);
  const TROZOS = React.useMemo(() => trocea(c.palabras, c.numeros ?? []), [c]), CLAVE = React.useMemo(() => new Set(c.claves), [c]);
  const tu = c.cierre.entra, FIN = c.palabras[c.palabras.length - 1].e;
  const X = (p: XY): XY => [FX + (p[0] - cx) * z, FY + (p[1] - cy) * z];
  const ruta = (a: XY, b: XY, c: number): string => { const A = X(a), B = X(b), mx = (A[0] + B[0]) / 2 + (B[1] - A[1]) * c, my = (A[1] + B[1]) / 2 - (B[0] - A[0]) * c; return `M${A} Q${mx} ${my} ${B}`; };
  const anos = React.useMemo(() => leeAnos(c.anos ?? []), [c]);
  const foco = Math.max(0, ...c.grandes.map((g) => Math.min(1, kG(s, g))), ...(c.focos ?? []).map(([a, a2, b, b2]) => tw(s, a, a2) * (1 - tw(s, b, b2))));
  const vj = c.cara?.tramos.find(([a, b]) => s >= a - 0.25 && s <= b + 0.55), e = vj ? tw(s, vj[0], vj[1]) : 0;
  const gp = c.golpes?.find((g) => s >= g + 0.14 && s < g + 0.5), am = gp === undefined ? 0 : 15 * Math.exp(-(s - gp - 0.14) * 11), sac = `translate(${am * Math.sin(s * 95)}px, ${am * Math.cos(s * 78)}px) scale(${1 + am * 0.0022})`;
  return <AbsoluteFill style={{ background: '#0F3866', overflow: 'hidden', transform: am > 0.2 ? sac : undefined }}>
    <style>{[500, 700, 800].map((w) => `@font-face{font-family:Inter;font-weight:${w};src:url(${staticFile(`fuentes/inter-latin-${w}-normal.woff2`)})}`).join('') + [700, 800].map((w) => `@font-face{font-family:'Barlow Condensed';font-weight:${w};src:url(${staticFile(`fuentes/barlow-condensed-latin-${w}-normal.woff2`)})}`).join('') + `@font-face{font-family:'Instrument Serif';src:url(${staticFile('fuentes/instrument-serif-latin-400-normal.woff2')})}`}</style>
    {/* Mundo */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: MW, height: MH, transformOrigin: '0 0', transform: `translate(${FX - cx * z}px,${FY - cy * z}px) scale(${z})` }}>
      <Img src={staticFile(`${mp.dir}/base.jpg`)} style={{ position: 'absolute', width: MW, height: MH }} />
      <svg width={MW} height={MH} style={{ position: 'absolute' }}><path d={mp.bordes} fill="none" stroke="#D8CDB4" strokeOpacity={0.42} strokeWidth={mp.trazo / z} strokeLinejoin="round" /></svg>
      {c.banderas.map((b, i) => <Bandera key={i} id={b.id} de={b.de} k={b.k(s)} op={b.op ? b.op(s) : 1} z={z} mp={mp} />)}
    </div>
    {/* Velos: viñeta y banda de lectura */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 62% at 50% 42%, transparent 58%, rgba(6,14,24,.36) 100%)' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(10,10,14,.62) 0, rgba(10,10,14,.22) 420px, transparent 560px, transparent 1060px, rgba(10,10,14,.80) 1200px, rgba(10,10,14,.80) 1370px, rgba(10,10,14,.35) 1560px, rgba(10,10,14,.6) 1920px)' }} />
    {/* Rutas y fichas */}
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <defs><filter id="desenf" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      {c.rutas.map(([a, b, curva, t0, t1, tf], i) => { const k = tw(s, t0, t1), o = 1 - tw(s, tf, tf + 0.35); if (k <= 0 || o <= 0) return null; const d = ruta(a, b, curva); return <g key={i} opacity={o}><path d={d} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={13} pathLength={1} strokeDasharray={`${k} 2`} /><path d={d} fill="none" stroke={AMA} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 2`} /></g>; })}
      {c.puntos.map(([p, a, b], i) => { const q = X(p); return s > a && s < b ? <g key={i} transform={`translate(${q[0]} ${q[1]})`}><circle r={16 + 22 * ((s * 1.1) % 1)} fill="none" stroke={AMA} strokeWidth={4} opacity={1 - ((s * 1.1) % 1)} /><circle r={11} fill={AMA} stroke={TINTA} strokeWidth={5} /></g> : null; })}
      {vj && c.cara && <Cara p={X([vj[2][0] + (vj[3][0] - vj[2][0]) * e, vj[2][1] + (vj[3][1] - vj[2][1]) * e])} quien={c.cara.quien} f={f} op={tw(s, vj[0] - 0.15, vj[0] + 0.05) * (1 - tw(s, vj[1] + (vj[4] ?? 0), vj[1] + (vj[4] ?? 0) + 0.2))} />}
    </svg>
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 46% at 50% 44%, rgba(9,14,30,.20), rgba(9,14,30,.48))', opacity: foco }} />
    {modo !== 'portada' && <Marca s={s} anos={anos} tu={tu} />}
    {c.grandes.map((g, i) => <Grande key={i} s={s} f={f} g={g} X={X} />)}
    {modo === 'portada' ? <PortadaTexto c={c} /> : <>
    <Titular a={c.gancho.a} b={c.gancho.b} k={1 - tw(s, c.gancho.fin - 0.1, c.gancho.fin + 0.1)} />
    {c.cabeceras.map(([a, b, x, y]) => <Titular key={a} a={x} b={y} s={x.length > 15 ? 96 : 118} sb={52} k={tw(s, a, a + 0.25, 0, 1, suave) * (1 - tw(s, b, b + 0.2))} />)}</>}
    {c.piezas(s)}
    {modo !== 'portada' && c.contador && <Contador s={s} c={c.contador} tu={c.contador.fin ?? tu} />}
    <Ventana s={s} c={c.cierre} />
    {modo !== 'portada' && (s < c.cierre.pide + 0.1 || s < FIN + 0.2) ? <Subs s={s} TROZOS={TROZOS} CLAVE={CLAVE} /> : null}
    {modo !== 'portada' && <div style={{ position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center', fontFamily: UI, fontWeight: 700, fontSize: 25, color: 'rgba(255,255,255,.8)', opacity: 1 - tw(s, tu - 0.3, tu) }}>eldespachodeoverton.es · {c.aviso ?? 'Recreación ilustrada'}</div>}
    {!modo && <>
    <Audio src={staticFile('v/voz.wav')} />{/* La música la pone mapa.mjs después: así se cambia sin volver a dibujar el vídeo */}
    {/* Nada suena fuerte sobre la primera palabra: sin sonido de hojas en el arranque y viaje más bajo */}
    {anos.filter(([a, , de, y], i) => i && de !== y && a < tu).map(([a, b]) => <Sfx key={`t${a}`} en={a} s={b - a > 0.7 ? 'hojas-largo' : 'hojas'} v={0.42} />)}
    {c.viajes.slice(1).filter((v, i, L) => { let u = -9, si = false; for (const w of L.slice(0, i + 1)) { si = w[0] - u >= 2.4; if (si) u = w[0]; } return si; }).map((v) => <Sfx key={v[0]} en={v[0]} s="whoosh" v={v[0] < 1 ? 0.12 : 0.3} />)}
    {/* Los edificios y personas ya no llevan golpe automático (30-12-2026): cada golpe se decide en `sonidos` del caso. Firma de seis pasos al acabar la voz, sobre los números del 1 al 6 */}
    {c.firma !== false && <Sfx en={FIN + 0.12} s="firma-seis-pasos" v={0.6} />}
    {c.sonidos.map(([q, a, v], i) => <Sfx key={i} en={q} s={a} v={v} />)}
    </>}
  </AbsoluteFill>;
};
