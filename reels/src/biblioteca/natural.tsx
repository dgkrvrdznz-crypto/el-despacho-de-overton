// Acabado natural (encargo de Bitan, 2-01-2027): los mismos dibujos, con anatomía, telas, materiales y luz más creíbles.
// Solo cambia CÓMO SE PINTA. Las poses, los gestos y los tiempos siguen en personajes.tsx y movimiento.ts, así que
// todo lo que se movía se mueve igual. Se activa con <Natural>; sin él, cada pieza sale como siempre.
// Luz común: entra por arriba a la izquierda; la derecha y lo de abajo quedan en penumbra.
import React from 'react';
import { rnd, tono } from './base';
import { Difusa, hex, Lineal, Trama, Mancha, mez, n1, Realce, useUid } from './natural-base';
import { lim, parpado, silabas, suave } from './movimiento';
import { Barbas, CARAS, CEJAS, Gorros, Lentes, PeloAtras, PeloDelante, type Ficha, type Gesto } from './personajes';

export { Natural, useNatural } from './natural-base';

// ── Pelo ──────────────────────────────────────────────────────────────────────────────────────────────
type Trazos = [string, number][];
/** Mechones según el peinado: nacen de la raya o de la coronilla y siguen la caída del pelo. */
const mechones = (pelo: string, W: number, H: number, n: number, sem: number, atras = false): Trazos => {
  const R = (i: number) => rnd(i * 2.3 + sem), out: Trazos = [];
  if (['rizado', 'milei', 'afro', 'peluca'].includes(pelo)) {
    const g = pelo === 'afro' ? 7 : pelo === 'milei' ? 30 : 20;
    for (let i = 0; i < n * 2.4; i++) { const a = Math.PI * (0.92 + R(i) * 1.16), q = 0.62 + R(i + 400) * 0.72, x = Math.cos(a) * (W + 30) * q * 1.1, y = -18 + Math.sin(a) * (H + 30) * q * 1.12; out.push([`M${n1(x - g / 2)} ${n1(y)} q${n1(g * 0.2)} ${n1(-g * (0.5 + R(i + 9) * 0.6))} ${n1(g)} ${n1((R(i + 3) - 0.5) * g)}`, 1 + R(i + 7) * 2]); }
    return out;
  }
  const raya = ['raya', 'tupe'].includes(pelo) ? -0.4 : ['volumen', 'recogido', 'ondulado'].includes(pelo) ? -0.25 : ['entradas', 'atras', 'mono', 'coleta', 'kim'].includes(pelo) ? 0 : 0.05;
  const largo = ['bob', 'media', 'larga'].includes(pelo) ? { bob: 0.5, media: 1.02, larga: 1.35 }[pelo as 'bob'] : 0;
  for (let i = 0; i < n; i++) {
    const t = (i + R(i) * 0.9) / n, a = Math.PI * (1 + t), ex = Math.cos(a), g = 1 + R(i + 50) * 0.16;
    const sx = W * (raya + (t - 0.5) * 0.5), sy = -H * (1.3 - Math.abs(t - 0.5) * 0.2);
    if (pelo === 'atras' || pelo === 'entradas' || pelo === 'mono' || pelo === 'coleta') { const x = W * (t * 2 - 1) * 1.02; out.push([`M${n1(x)} ${n1(-H * (0.3 + Math.sqrt(Math.max(0, 1 - (x / W) ** 2)) * 0.26))} Q${n1(x * 1.06)} ${n1(-H * 0.98)} ${n1(x * 0.5)} ${n1(-H * 1.3)}`, 1.1 + R(i + 9) * 2.2]); continue; }
    const fx = ex * (W + 8) * g, fy = largo ? H * (largo - 0.12 + R(i + 5) * 0.16) : -H * 0.28 - Math.sin(Math.PI * t) * H * 0.28 + R(i + 5) * 10;
    if (pelo === 'ondulado') { out.push([`M${n1(sx)} ${n1(sy)} C${n1(ex * W * 0.9)} ${n1(-H * 1.22)} ${n1(ex * W * 0.7 + 24)} ${n1(-H * 0.94)} ${n1(ex * W * 0.95)} ${n1(-H * 0.78)} S${n1(fx * 0.9 + 14)} ${n1(fy - 20)} ${n1(fx)} ${n1(fy)}`, 1.1 + R(i + 9) * 2.4]); continue; }
    out.push([largo ? `M${n1(sx)} ${n1(sy)} C${n1(ex * W * 1.25)} ${n1(-H * 1.15)} ${n1(ex * (W + (atras ? 42 : 16)) * g)} ${n1(-H * 0.3)} ${n1(fx * (atras ? 1.16 : 1))} ${n1(fy)}` : `M${n1(sx)} ${n1(sy)} Q${n1(ex * W * 1.02)} ${n1(-H * 1.2)} ${n1(fx)} ${n1(fy)}`, 1.1 + R(i + 9) * 2.4]);
  }
  return out;
};
const CapaPelo: React.FC<{ c: string; pelo: string; W: number; H: number; atras?: boolean; n?: number }> = ({ c, pelo, W, H, atras, n = 64 }) => {
  const os = mechones(pelo, W, H, n, atras ? 9 : 1, atras), cl = mechones(pelo, W, H, Math.round(n * 0.7), atras ? 77 : 33, atras), luz = mez(tono(c, 1.35), '#FFF3DC', 0.25);
  return <g fill="none" strokeLinecap="round">
    <Mancha x={W * 0.9} y={-H * 0.5} rx={W * 0.95} ry={H * 1.15} c={tono(c, 0.35)} o={0.62} />
    <Mancha x={-W * 0.9} y={-H * 0.1} rx={W * 0.4} ry={H * 0.55} c={tono(c, 0.4)} o={0.5} />
    {os.map(([d, g], i) => <path key={i} d={d} stroke={tono(c, 0.55)} strokeWidth={g} opacity={0.34} />)}
    {cl.map(([d, g], i) => <path key={'c' + i} d={d} stroke={luz} strokeWidth={g * 0.72} opacity={atras ? 0.12 : 0.2} />)}
    {!atras && <Mancha x={-W * 0.28} y={-H * 0.98} rx={W * 0.7} ry={H * 0.2} c={luz} o={0.42} rot={-12} />}
    {atras && (pelo === 'recogido' || pelo === 'mono') && Array.from({ length: 34 }).map((_, i) => { const q = 0.15 + (i / 34) * 0.85, y = -H - (pelo === 'mono' ? 30 : 22), rx = (pelo === 'mono' ? 42 : W * 0.62) * q, ry = (pelo === 'mono' ? 42 : 40) * q, a = rnd(i) * 6.3, b = a + 1.6 + rnd(i + 5); return <path key={'m' + i} d={`M${n1(Math.cos(a) * rx)} ${n1(y + Math.sin(a) * ry)} A${n1(rx)} ${n1(ry)} 0 0 1 ${n1(Math.cos(b) * rx)} ${n1(y + Math.sin(b) * ry)}`} stroke={i % 2 ? tono(c, 0.55) : luz} strokeWidth={2.4} opacity={0.32} />; })}
    {atras && <rect x={-W * 1.9} y={-H * 0.2} width={W * 3.8} height={H * 1.8} fill={tono(c, 0.3)} opacity={0.22} />}
  </g>;
};

const CORTOS = ['corto', 'atras', 'entradas', 'raya', 'tupe', 'ondulado', 'afro', 'kim', 'tonsura', 'calvo_lados', 'militar', 'rapado', 'recogido', 'mono', 'coleta'];

// ── Cara ──────────────────────────────────────────────────────────────────────────────────────────────
const carad = (W: number, H: number, j: number, s = 0) => { const q = 0.67 + j * 0.27; return `M0 ${n1(-H * 1.02)} C${n1(W * 0.66)} ${n1(-H * 1.02)} ${W + s} ${n1(-H * 0.72)} ${W + s} ${n1(-H * 0.12)} C${W + s} ${n1(H * 0.2)} ${n1(W * 0.95 + s)} ${n1(H * 0.36)} ${n1(W * q + s)} ${n1(H * 0.64)} C${n1(W * (q - 0.13) + s)} ${n1(H * 0.84)} ${n1(W * 0.34)} ${H + s} 0 ${H + s} C${n1(-W * 0.34)} ${H + s} ${n1(-W * (q - 0.13) - s)} ${n1(H * 0.84)} ${n1(-W * q - s)} ${n1(H * 0.64)} C${n1(-W * 0.95 - s)} ${n1(H * 0.36)} ${-W - s} ${n1(H * 0.2)} ${-W - s} ${n1(-H * 0.12)} C${-W - s} ${n1(-H * 0.72)} ${n1(-W * 0.66)} ${n1(-H * 1.02)} 0 ${n1(-H * 1.02)}Z`; };

const Ojo: React.FC<{ s: number; x: number; y: number; ry: number; abre: number; px: number; iris: string; piel: string; mujer?: boolean; caido?: boolean; susto?: boolean }> = ({ s, x, y, ry, abre, px, iris, piel, mujer, caido, susto }) => {
  const id = useUid(), A = 21, r = ry * 1.16, k = caido ? 3 : -2;
  const sup = `C${-A * 0.55} ${n1(-r)} ${A * 0.5} ${n1(-r * 1.02)} ${A} ${k}`, ojo = `M${-A} 3 ${sup} C${A * 0.6} ${n1(r * 0.72)} ${-A * 0.45} ${n1(r * 0.78)} ${-A} 3Z`;
  const borde = mez(tono(piel, 0.3), '#1A0F0C', 0.55);
  return <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s} 1)`}>
    <defs><clipPath id={id}><path d={ojo} /></clipPath><radialGradient id={id + 'i'}><stop offset={0} stopColor={tono(iris, 1.28)} /><stop offset={0.62} stopColor={iris} /><stop offset={1} stopColor={tono(iris, 0.35)} /></radialGradient></defs>
    <path d={ojo} fill="#EFE9E2" />
    <g clipPath={`url(#${id})`}>
      <circle cx={-A + 2} cy={4} r={5} fill="#D79A8C" opacity={0.6} />
      <circle cx={n1(px * s)} cy={0} r={susto ? 9 : 10} fill={`url(#${id}i)`} /><circle cx={n1(px * s)} cy={0} r={susto ? 3.6 : 4.8} fill="#0B0807" />
      <path d={`M${-A} ${n1(-r - 4)} H${A} V${n1(-r * 0.4)} Q0 ${n1(-r * 0.95 + 9)} ${-A} ${n1(-r * 0.2)}Z`} fill="#2A1A18" opacity={0.3} />
      <circle cx={n1(px * s - 3.4 * s)} cy={-3.6} r={2.3} fill="#fff" opacity={0.95} /><circle cx={n1(px * s + 3.4 * s)} cy={3.4} r={1.2} fill="#fff" opacity={0.4} />
    </g>
    <path d={`M${-A} 3 ${sup}`} stroke={borde} strokeWidth={mujer ? 4.6 : 3.3} fill="none" strokeLinecap="round" />
    {mujer && <path d={`M${A - 6} ${k - 4} l8 -6 M${A - 1} ${k} l8 -4`} stroke={borde} strokeWidth={2.2} strokeLinecap="round" />}
    <path d={`M${-A + 4} 7 C${-A * 0.4} ${n1(r * 0.8 + 2)} ${A * 0.5} ${n1(r * 0.76 + 2)} ${A - 2} ${k + 3}`} stroke={tono(piel, 0.55)} strokeWidth={1.7} fill="none" opacity={0.6} />
    <path d={`M${-A + 1} ${n1(-3 - 2 * abre)} C${-A * 0.5} ${n1(-r - 7)} ${A * 0.55} ${n1(-r - 7)} ${A + 3} ${caido ? 2 : n1(-4)}`} stroke={tono(piel, 0.5)} strokeWidth={caido ? 3.4 : 2.1} fill="none" opacity={0.62} strokeLinecap="round" />
  </g>;
};
const Ceja: React.FC<{ s: number; x: number; y: number; g: Gesto; c: string; cw: number; piel: string }> = ({ s, x, y, g, c, cw, piel }) => {
  const [ci, co, ca] = CEJAS[g], t = cw * 0.55;
  // mismos tres puntos que la ceja original (interior, arco y cola), con grosor que se afina hacia la sien
  const fr = g === 'enfado', a = [-26, fr ? ci - 2 : co], b = [0, fr ? -2 : ca], d = [25, fr ? co : ci], P = (u: number): [number, number] => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * d[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * d[1]];
  const gr = (u: number) => t * (u < 0.15 ? 0.75 + u * 1.7 : 1 - Math.max(0, u - 0.45) * 1.45);
  const U = [0, 0.15, 0.4, 0.65, 0.85, 1], ar = U.map((u) => { const p = P(u); return `${n1(p[0])} ${n1(p[1] - gr(u))}`; }), ab = [...U].reverse().map((u) => { const p = P(u); return `${n1(p[0])} ${n1(p[1] + gr(u))}`; });
  // en el original, `ci` es el extremo interior: se dibuja de dentro (junto a la nariz) hacia fuera
  return <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s} 1)`}><path d={`M${ar.join(' L')} L${ab.join(' L')}Z`} fill={mez(c, piel, 0.22)} opacity={0.86} strokeLinejoin="round" stroke={mez(c, piel, 0.45)} strokeWidth={1.6} strokeOpacity={0.4} />
    {Array.from({ length: 15 }).map((_, i) => { const u = (i + rnd(i)) / 15, p = P(u), k = gr(u); return <path key={i} d={`M${n1(p[0] - 2)} ${n1(p[1] + k)} Q${n1(p[0] + 2)} ${n1(p[1] - k * 0.4)} ${n1(p[0] + 8)} ${n1(p[1] - k * 1.15 + u * 3)}`} stroke={tono(c, 0.62)} strokeWidth={1.3} fill="none" opacity={0.6} strokeLinecap="round" />; })}</g>;
};
/** Boca con labios: conserva las siete expresiones y la apertura de la voz. */
const Boca: React.FC<{ fi: Ficha; gesto: Gesto; x: number; y: number; mw: number; habla: number }> = ({ fi, gesto, x, y, mw, habla }) => {
  const id = useUid(), p = fi.piel, lab = fi.mujer ? mez(p, '#A8323F', 0.58) : mez(tono(p, 0.82), '#9A4A44', 0.36);
  const G: Record<Gesto, [number, number, number, number, number, number]> = { // ancho, comisura izq, comisura der, comba, apertura, grosor
    serio: [0.92, 0, 0, 2, 0, 1], habla: [0.9 - habla * 0.008, 0, 0, 1, habla * 1.05, 1], enfado: [0.96, 10, 10, -5, 0, 0.72], sorpresa: [0.52, 4, 4, -3, 27, 0.95],
    sonrisa: [1.16, -10, -10, 7, 9, 0.85], tension: [0.98, 3, -2, 0, 0, 0.66], duda: [0.94, 4, -8, 1, 0, 0.9] };
  const [w, ci, cd, cb, o, gr] = G[gesto], m = mw * w, L = [x - m, y + ci], R = [x + m, y + cd], ls = (fi.mujer ? 10.5 : 8) * gr, li = (fi.mujer ? 13 : 10.5) * gr, a = y + cb, b = a + o;
  const onda = gesto === 'tension' ? 5 : 0;
  const centroA = `C${n1(x - m * 0.5)} ${n1(a + 1 - onda)} ${n1(x - m * 0.22)} ${n1(a - 1)} ${n1(x)} ${n1(a + 1.5)} C${n1(x + m * 0.22)} ${n1(a - 1)} ${n1(x + m * 0.5)} ${n1(a + 1 + onda)} ${n1(R[0])} ${n1(R[1])}`;
  const abajoV = `C${n1(x + m * 0.84)} ${n1(b - o * 0.1 + 2)} ${n1(x + m * 0.48)} ${n1(b + 3.5)} ${n1(x)} ${n1(b + 3.5)} C${n1(x - m * 0.48)} ${n1(b + 3.5)} ${n1(x - m * 0.84)} ${n1(b - o * 0.1 + 2)} ${n1(L[0])} ${n1(L[1])}Z`;
  const hueco = `M${n1(L[0])} ${n1(L[1])} ${centroA} ${abajoV}`;
  return <g>
    <Mancha x={x + 2} y={b + li + 12} rx={m * 0.66} ry={8} c={mez(tono(p, 0.5), '#8E3F2C', 0.3)} o={0.42} />
    <path d={`M${n1(L[0])} ${n1(L[1])} C${n1(x - m * 0.55)} ${n1(a - ls * 0.9)} ${n1(x - m * 0.3)} ${n1(a - ls * 1.25)} ${n1(x - m * 0.14)} ${n1(a - ls * 1.12)} Q${n1(x)} ${n1(a - ls * 0.72)} ${n1(x + m * 0.14)} ${n1(a - ls * 1.12)} C${n1(x + m * 0.3)} ${n1(a - ls * 1.25)} ${n1(x + m * 0.55)} ${n1(a - ls * 0.9)} ${n1(R[0])} ${n1(R[1])} C${n1(x + m * 0.5)} ${n1(a + 1)} ${n1(x - m * 0.5)} ${n1(a + 1)} ${n1(L[0])} ${n1(L[1])}Z`} fill={tono(lab, 0.84)} />
    <path d={`M${n1(L[0] + 3)} ${n1(L[1] + 0.5)} C${n1(x - m * 0.5)} ${n1(b + 1)} ${n1(x + m * 0.5)} ${n1(b + 1)} ${n1(R[0] - 3)} ${n1(R[1] + 0.5)} C${n1(x + m * 0.86)} ${n1(b + li * 0.8)} ${n1(x + m * 0.44)} ${n1(b + li * 1.2)} ${n1(x)} ${n1(b + li * 1.2)} C${n1(x - m * 0.44)} ${n1(b + li * 1.2)} ${n1(x - m * 0.86)} ${n1(b + li * 0.8)} ${n1(L[0] + 3)} ${n1(L[1] + 0.5)}Z`} fill={tono(lab, 0.96)} />
    <Mancha x={x - m * 0.12} y={b + li * 0.72} rx={m * 0.42} ry={li * 0.36} c="#FFF4EE" o={fi.mujer ? 0.42 : 0.26} />
    {o > 1.2 ? <><defs><clipPath id={id}><path d={hueco} /></clipPath></defs><path d={hueco} fill="#34100F" /><g clipPath={`url(#${id})`}>
      <Mancha x={x} y={b + 4} rx={m * 0.5} ry={o * 0.36 + 3} c="#8C3D3D" o={gesto === 'sonrisa' ? 0 : 0.7} nucleo={0.5} />
      <rect x={x - m * (gesto === 'sonrisa' ? 0.92 : 0.72)} y={y + Math.min(ci, cb) - 6} width={m * (gesto === 'sonrisa' ? 1.84 : 1.44)} height={6 + cb - Math.min(ci, cb) + (gesto === 'sonrisa' ? 12 : Math.min(7.5, o * 0.45))} rx={4} fill="#ECE5DA" />
      {[-0.42, -0.2, 0, 0.2, 0.42].map((t) => <path key={t} d={`M${n1(x + m * t)} ${n1(a - 8)} v24`} stroke="#B9AEA2" strokeWidth={0.9} opacity={0.4} />)}
      <path d={`M${n1(L[0])} ${n1(L[1] - 3)} ${centroA}`} stroke="#2A0E0E" strokeWidth={5} fill="none" opacity={0.3} /></g></>
      : <path d={`M${n1(L[0])} ${n1(L[1])} ${centroA}`} stroke={mez(tono(lab, 0.36), '#200C0A', 0.3)} strokeWidth={2.5} fill="none" strokeLinecap="round" />}
    {[L, R].map((c, i) => <Mancha key={i} x={c[0]} y={c[1] + 1} rx={9} ry={7} c={tono(p, 0.36)} o={0.5} />)}
  </g>;
};

export const CabezaN: React.FC<{ fi: Ficha; gesto: Gesto; giro: number; f: number; mira: number; alza: number; pelo: number; voz?: number; esc?: number }> = ({ fi, gesto, giro, f, mira, alza, pelo, voz, esc = 0.9 }) => {
  const id = useUid(), [W, H0, j] = CARAS[fi.cara ?? 'oval'], dx = giro * W * 0.22, p = mez(fi.piel, '#C98F74', 0.06), edad = fi.edad ?? 0;
  const abreB = gesto === 'habla' ? 1.5 + 18 * (voz ?? silabas(f)) : gesto === 'sorpresa' ? 20 : 0, H = H0 + abreB * 0.34; // la mandíbula baja al abrir la boca
  const ex = W * 0.4, ey = -4, my = H0 * 0.53, mw = W * 0.285, parp = parpado(f), cara = carad(W, H, j);
  let ry = { normales: 11, estrechos: 7.4, grandes: 13.4, caidos: 9.6 }[fi.ojos ?? 'normales'];
  if (gesto === 'sorpresa') ry += 5; if (gesto === 'enfado') ry -= 2.6; if (gesto === 'sonrisa') ry -= 2.2;
  ry = Math.max(1, ry * parp);
  const px = mira * 6 + (dx / W) * 18, nz = { normal: 1, grande: 1.28, larga: 1.16, ancha: 1.12, pequena: 0.84 }[fi.nariz ?? 'normal'], an = (fi.nariz === 'ancha' ? 1.25 : 1) * (fi.mujer ? 0.88 : 1);
  const cejaC = tono(fi.barbaC && fi.pelo.startsWith('calvo') ? fi.barbaC : fi.peloC, 0.8), os = mez(tono(p, 0.6), '#8E3F2C', 0.3), os2 = mez(tono(p, 0.42), '#5A2418', 0.3), cl = mez(p, '#FFF1DF', 0.7);
  const ny = ey + 47 * nz, nw = 15.5 * an * (0.6 + nz * 0.4), tapa = ['bob', 'media', 'larga', 'peluca'].includes(fi.pelo) || ['kufiya', 'ghutra', 'panuelo', 'auriculares'].includes(fi.gorro ?? '');
  const cajaP: [number, number, number, number] = [-W * 2.1, -H0 * 2.1, W * 4.2, H0 * 3.8], sonrie = gesto === 'sonrisa' ? 1 : 0;
  const nk = fi.mujer ? 0.48 : 0.57, cuello = `M${-W * nk} ${H0 * 0.4} C${-W * nk} ${H0 * 0.98} ${-W * nk - 3} ${H0 * 1.12} ${-W * nk - 16} ${H0 * 1.6} L${-W * 0.5} ${H0 * 0.6 + 140} H${W * 0.5} L${W * nk + 16} ${H0 * 1.6} C${W * nk + 3} ${H0 * 1.12} ${W * nk} ${H0 * 0.98} ${W * nk} ${H0 * 0.4}Z`;
  const sub = <g>{/* cuello */}
    <defs><Lineal id={id + 'c'} p={[-W * 0.5, 0, W * 0.5, 0]} s={[[0, tono(p, 0.84)], [0.34, tono(p, 0.96)], [0.7, tono(p, 0.76)], [1, tono(p, 0.58)]]} /></defs>
    <clipPath id={id + 'n'}><path d={cuello} /></clipPath>
    <path d={cuello} fill={`url(#${id}c)`} />
    <g clipPath={`url(#${id}n)`}>
      <Mancha x={10} y={H + 2} rx={W * 0.72} ry={44} c={os2} o={0.8} nucleo={0.2} />
      {!fi.mujer && <Mancha x={dx * 0.3 - 2} y={H0 + 38} rx={9} ry={13} c={cl} o={0.3} />}
      {[-1, 1].map((s) => <path key={s} d={`M${s * W * 0.4} ${H0 * 0.96} Q${s * W * 0.3} ${H0 * 1.24} ${s * W * 0.12} ${H0 * 1.46}`} stroke={os} strokeWidth={6} opacity={0.26} fill="none" strokeLinecap="round" />)}
    </g>
  </g>;
  const sinCara = fi.sinCara;
  return <g transform={`translate(0 ${n1(185 + (1 - esc) * 36)}) scale(${n1(esc * 94) / 100} ${esc}) translate(0 -185)`}>
    <defs>
      <clipPath id={id}><path d={cara} /></clipPath><Trama id={id + 't'} t="piel" lado={92} /><Difusa id={id + 'd'} d={2.2} caja={cajaP} />
      <filter id={id + 'r'} filterUnits="userSpaceOnUse" x={cajaP[0]} y={cajaP[1]} width={cajaP[2]} height={cajaP[3]}><feTurbulence type="fractalNoise" baseFrequency="0.16 0.012" numOctaves={2} seed={4} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={fi.pelo === 'afro' ? 4 : 9} xChannelSelector="A" yChannelSelector="R" result="m" /><feGaussianBlur in="m" stdDeviation={0.45} /></filter>
      <Lineal id={id + 'p'} p={[-W, -H0 * 0.35, W, H0 * 0.35]} s={[[0, tono(p, 0.95)], [0.24, tono(p, 1.05)], [0.55, p], [0.82, tono(p, 0.85)], [1, tono(p, 0.68)]]} />
    </defs>
    <g transform={`rotate(${pelo} 0 ${-H0})`}><Realce caja={cajaP} capa={<CapaPelo c={fi.peloC} pelo={fi.pelo} W={W} H={H0} atras />}><PeloAtras fi={fi} W={W} H={H0} /></Realce></g>
    {sub}
    {!tapa && [-1, 1].map((s) => { const k = 1 - Math.max(0, s * giro) * 0.6, g = fi.orejas === 'grandes' ? 1.28 : 1, c = s < 0 ? tono(p, 0.94) : tono(p, 0.74);
      return <g key={s} transform={`translate(${s * (W - 4)} 8) scale(${n1(s * k * g * 10) / 10} ${g})`}><path d="M-2 -24 C8 -38 25 -32 23 -12 C22 4 17 10 14 20 C11 31 1 31 -3 20Z" fill={c} /><path d="M4 -20 C12 -28 19 -22 17 -9 C16 2 11 8 9 15" stroke={tono(c, 0.6)} strokeWidth={2.6} fill="none" opacity={0.75} strokeLinecap="round" /><path d="M4 -8 Q11 -8 9 3 Q7 9 2 10" stroke={tono(c, 0.5)} strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" /></g>; })}
    <path d={cara} fill={`url(#${id}p)`} />
    <g clipPath={`url(#${id})`}>
      {/* volumen del cráneo, los pómulos y la mandíbula */}
      <Mancha x={-W * 0.24 + dx * 0.5} y={-H0 * 0.5} rx={W * 0.62} ry={H0 * 0.34} c={cl} o={0.42} />
      <Mancha x={W * 1.02} y={H0 * 0.2} rx={W * 0.56} ry={H0 * 1.05} c={os2} o={0.4} />
      <Mancha x={-W * 1.06} y={H0 * 0.36} rx={W * 0.34} ry={H0 * 0.6} c={os} o={0.45} />
      <Mancha x={0} y={H + 8} rx={W * 0.8} ry={H0 * 0.2} c={os2} o={0.5} />
      {[-1, 1].map((s) => <React.Fragment key={s}>
        <Mancha x={dx + s * W * 0.55} y={H0 * 0.27 - sonrie * 5} rx={W * 0.3} ry={H0 * 0.17} c={s < 0 ? cl : p} o={s < 0 ? 0.42 : 0.26} rot={s * -18} />
        <Mancha x={dx + s * W * 0.56} y={H0 * 0.33} rx={W * 0.34} ry={H0 * 0.19} c={gesto === 'enfado' ? '#C23B34' : '#C4574C'} o={gesto === 'enfado' ? 0.22 : fi.mujer ? 0.24 : 0.15} />
        <Mancha x={dx + s * W * 0.68} y={H0 * 0.52} rx={W * 0.26} ry={H0 * 0.2} c={os} o={(fi.mujer ? 0.1 : 0.2) + edad * 0.07} rot={s * 32} />
      </React.Fragment>)}
      {!fi.mujer && !sinCara && <Mancha x={dx * 0.6} y={H0 * 0.72} rx={W * 0.86} ry={H0 * 0.42} c={mez(tono(fi.pelo.startsWith('calvo') ? '#4A4642' : fi.peloC, 0.7), '#4A5058', 0.5)} o={0.2} nucleo={0.35} />}
      <Mancha x={dx} y={ny - 2} rx={nw + 10} ry={17} c="#C4574C" o={0.2} />
      {fi.extras?.includes('mancha') && <path d={`M${-W * 0.1} ${-H0 * 1.0} q30 -14 52 6 q10 22 -12 34 q-8 18 -30 6 q-24 -6 -26 -24 q-2 -16 16 -22Z`} fill="#9E4A48" opacity={0.6} />}
      {/* sombra del pelo sobre la frente */}
      {!fi.pelo.startsWith('calvo') && <g transform="translate(4 10)" opacity={0.3}><Realce caja={cajaP} capa={null} funde={CORTOS.includes(fi.pelo) ? [-60, -14] : undefined}><PeloDelante fi={{ ...fi, peloC: os2, piel: os2 }} W={W} H={H0} dx={dx} /></Realce></g>}
      {fi.gorro && !['auriculares'].includes(fi.gorro) && <g transform="translate(3 14)" opacity={0.3}><path d={`M${-W} ${-H0 * 0.7} H${W} V${-H0 * 0.4} Q0 ${-H0 * 0.28} ${-W} ${-H0 * 0.4}Z`} fill={os2} /></g>}
    </g>
    <g clipPath={`url(#${id})`}><path d={cara} fill={`url(#${id}t)`} opacity={0.5} /></g>
    {sinCara && <g clipPath={`url(#${id})`}>{[-1, 1].map((s) => <Mancha key={s} x={dx + s * ex} y={ey - 4} rx={32} ry={21} c={os} o={0.5} />)}<Mancha x={dx + 7} y={ny - 14} rx={13} ry={30} c={os} o={0.42} /><Mancha x={dx - 4} y={ny - 22} rx={8} ry={30} c={cl} o={0.42} /><Mancha x={dx} y={my + 2} rx={mw} ry={8} c={os} o={0.5} /></g>}
    {!sinCara && <g>
      {/* cuencas, nariz y surcos */}
      {[-1, 1].map((s) => <React.Fragment key={s}><Mancha x={dx + s * (ex - 3)} y={ey - 9} rx={35} ry={25} c={os} o={0.52} /><Mancha x={dx + s * (ex + 1)} y={ey - 17} rx={24} ry={8} c={cl} o={0.3} /><Mancha x={dx + s * ex} y={ey + 17} rx={23} ry={8 + edad * 2} c={os} o={0.2 + edad * 0.14} /></React.Fragment>)}
      <path d={`M${n1(dx - 9)} ${ey - 20} C${n1(dx - 4)} ${ey} ${n1(dx - 7)} ${n1(ny - 20)} ${n1(dx - nw)} ${n1(ny)}`} stroke={os} strokeWidth={5} opacity={0.14} fill="none" strokeLinecap="round" />
      <path d={`M${n1(dx + 8)} ${ey - 22} C${n1(dx + 5)} ${ey + 2} ${n1(dx + 8)} ${n1(ny - 22)} ${n1(dx + nw + 3)} ${n1(ny + 2)} Q${n1(dx + 10)} ${n1(ny + 8)} ${n1(dx + 3)} ${n1(ny + 4)} C${n1(dx + 2)} ${n1(ny - 20)} ${n1(dx + 1)} ${ey + 4} ${n1(dx + 8)} ${ey - 22}Z`} fill={os} opacity={0.36} />
      <Mancha x={dx - 1} y={ny + 12} rx={nw + 9} ry={9} c={os2} o={0.5} />
      <Mancha x={dx - 3} y={ny - 26 * nz} rx={6} ry={30 * nz} c={cl} o={0.62} /><Mancha x={dx - 3} y={ny - 4} rx={9} ry={8} c="#FFF6EA" o={0.55} />
      {[-1, 1].map((s) => <g key={s}><path d={`M${n1(dx + s * (nw - 2))} ${n1(ny - 11)} Q${n1(dx + s * (nw + 6))} ${n1(ny - 2)} ${n1(dx + s * (nw - 1))} ${n1(ny + 6)}`} stroke={os} strokeWidth={2.6} fill="none" opacity={s > 0 ? 0.85 : 0.6} strokeLinecap="round" /><ellipse cx={n1(dx + s * nw * 0.5)} cy={n1(ny + 6)} rx={n1(nw * 0.28)} ry={2.9} fill={tono(os2, 0.55)} opacity={0.82} transform={`rotate(${s * -14} ${n1(dx + s * nw * 0.5)} ${n1(ny + 6)})`} /></g>)}
      <path d={`M${n1(dx - nw * 0.5)} ${n1(ny + 7)} Q${n1(dx)} ${n1(ny + 13)} ${n1(dx + nw * 0.5)} ${n1(ny + 7)}`} stroke={os} strokeWidth={2} fill="none" opacity={0.5} />
      <g filter={`url(#${id}d)`}>
      {[-1, 1].map((s) => <path key={s} d={`M${n1(dx + s * (nw + 6))} ${n1(ny - 2)} Q${n1(dx + s * (W * 0.38 + sonrie * 8))} ${n1(H0 * 0.44)} ${n1(dx + s * (W * 0.37 + sonrie * 8))} ${n1(H0 * 0.6)}`} stroke={os} strokeWidth={6 + edad} fill="none" opacity={0.2 + edad * 0.2 + sonrie * 0.2} strokeLinecap="round" />)}
      {edad >= 2 && <path d={`M${dx - W * 0.42} ${-H0 * 0.5} q${W * 0.42} -9 ${W * 0.84} 0 M${dx - W * 0.33} ${-H0 * 0.4} q${W * 0.33} -7 ${W * 0.66} 0 M${dx - ex - 30} ${ey - 2} l-9 -5 M${dx - ex - 30} ${ey + 4} l-9 3 M${dx + ex + 30} ${ey - 2} l9 -5 M${dx + ex + 30} ${ey + 4} l9 3`} stroke={os} strokeWidth={4.4} fill="none" opacity={0.6} strokeLinecap="round" />}
      </g>
      {gesto === 'enfado' && <path d={`M${dx - 8} ${ey - 34} l3 16 M${dx + 8} ${ey - 34} l-3 16`} stroke={os} strokeWidth={3.4} opacity={0.62} strokeLinecap="round" />}
      {gesto === 'sorpresa' && <path d={`M${dx - W * 0.4} ${-H0 * 0.48} q${W * 0.4} -10 ${W * 0.8} 0`} stroke={os} strokeWidth={2.6} fill="none" opacity={0.45} strokeLinecap="round" />}
      {[-1, 1].map((s) => <Ojo key={s} s={s} x={dx + s * ex} y={ey} ry={ry} abre={parp} px={px} iris={fi.ojosC ?? '#4B3222'} piel={p} mujer={fi.mujer} caido={fi.ojos === 'caidos'} susto={gesto === 'sorpresa'} />)}
      {[-1, 1].map((s) => <Ceja key={s} s={s} g={gesto} x={dx + s * ex} y={ey - 26 - alza * (s > 0 ? 1 : 0.8) - (gesto === 'duda' && s > 0 ? 12 : 0)} c={cejaC} cw={(fi.cejas ?? 9) * (fi.mujer ? 0.68 : 1)} piel={p} />)}
    </g>}
    {fi.barba && <Realce funde={fi.barba === 'sombra' ? undefined : [H0 * 0.36, H0 * 0.1]} caja={[-W * 1.5, -20, W * 3, H0 * 2.4]} capa={<g fill="none" strokeLinecap="round"><Mancha x={W * 0.7} y={H0 * 0.7} rx={W * 0.9} ry={H0 * 0.9} c="#000000" o={fi.barba === 'sombra' ? 0 : 0.34} />{fi.barba !== 'sombra' && Array.from({ length: 190 }).map((_, i) => { const x = (rnd(i) * 2 - 1) * W * 1.05, y = H0 * (0.05 + rnd(i + 300) * (fi.barba === 'larga' ? 1.75 : 1.25)), c = fi.barbaC ?? fi.peloC; return <path key={i} d={`M${n1(x)} ${n1(y)} q${n1(x * 0.02)} 7 ${n1(-x * 0.07 + (rnd(i + 90) - 0.5) * 5)} 15`} stroke={i % 3 ? tono(c, 0.55) : tono(c, 1.4)} strokeWidth={1.7} opacity={0.5} />; })}</g>}>
      <g opacity={fi.barba === 'sombra' ? 1 : 0.94}><Barbas fi={fi} W={W} H={H} j={j * 0.92} dx={dx} /></g></Realce>}
    {!sinCara && <Boca fi={fi} gesto={gesto} x={dx} y={my} mw={mw * (fi.mujer ? 0.94 : 1)} habla={abreB} />}
    <g filter={fi.pelo === 'calvo' ? undefined : `url(#${id}r)`}><Realce caja={cajaP} capa={fi.pelo.startsWith('calvo') && fi.pelo !== 'calvo_lados' ? null : <CapaPelo c={fi.peloC} pelo={fi.pelo} W={W} H={H0} />} funde={CORTOS.includes(fi.pelo) ? [-30, 6] : undefined}><PeloDelante fi={fi} W={W} H={H0} dx={dx} /></Realce></g>
    {!sinCara && gesto === 'tension' && <path transform={`translate(0 ${(((f % 80) + 80) % 80) * 0.9})`} opacity={0.75 * (1 - suave((((f % 80) + 80) % 80 - 58) / 18))} d={`M${W * 0.74} ${-H0 * 0.38} q-7 13 0 19 q7 -6 0 -19Z`} fill="#DCEBF2" stroke={os} strokeOpacity={0.35} strokeWidth={1.5} />}
    {!sinCara && fi.gafas && <g><g transform="translate(3 7)" opacity={0.2}><Lentes t={fi.gafas} W={W} ex={ex} ey={ey} dx={dx} /></g><Lentes t={fi.gafas} W={W} ex={ex} ey={ey} dx={dx} />{[-1, 1].map((s) => <path key={s} d={`M${n1(dx + s * ex - 20)} ${ey + 8} L${n1(dx + s * ex - 6)} ${ey - 16} h9 L${n1(dx + s * ex - 11)} ${ey + 12}Z`} fill="#fff" opacity={0.17} />)}</g>}
    {fi.extras?.includes('pendientes') && [-1, 1].map((s) => <g key={s}><circle cx={s * (W + 2)} cy={46} r={7} fill="#D8C58C" /><circle cx={s * (W + 2) - 2} cy={44} r={2.4} fill="#fff" opacity={0.85} /></g>)}
    {fi.gorro && <Realce caja={cajaP} capa={<><Mancha x={W * 0.95} y={-H0 * 0.6} rx={W * 1.0} ry={H0 * 1.3} c="#0A0D18" o={0.55} /><Mancha x={-W * 0.4} y={-H0 * 1.05} rx={W * 0.6} ry={H0 * 0.26} c="#FFFFFF" o={0.3} rot={-14} /></>}><Gorros fi={fi} W={W} H={H0} /></Realce>}
    {fi.extras?.includes('puro') && <g transform={`translate(${dx + W * 0.3} ${H0 * 0.5 + 4}) rotate(14)`}><rect x={0} y={-8} width={90} height={16} rx={6} fill="#5E3A1E" /><rect x={2} y={-6} width={84} height={4} rx={2} fill="#A9764A" opacity={0.55} /><rect x={84} y={-8} width={10} height={16} rx={4} fill="#B5ABA0" /><path d="M98 -10 q16 -20 4 -40 q-10 -20 6 -40" stroke="#C6CBD2" strokeWidth={7} fill="none" opacity={0.28} strokeLinecap="round" /></g>}
    {fi.extras?.includes('brillante') && <g transform={`translate(${W + 6} 40)`}><circle r={8} fill="#E9F4FB" stroke="#9FB4C4" strokeWidth={2} /><path transform={`rotate(${f * 1.5}) scale(${0.45 + 0.5 * Math.abs(Math.sin(f / 13))})`} d="M0 -17 L3 -3 L17 0 L3 3 L0 17 L-3 3 L-17 0 L-3 -3Z" fill="#fff" /></g>}
  </g>;
};

// ── Ropa ──────────────────────────────────────────────────────────────────────────────────────────────
/** Luz, pliegues y trama de la tela sobre el torso original. */
export const TorsoN: React.FC<{ fi: Ficha; sw: number; abajo: number; talle?: boolean; pin?: React.ReactNode; children: React.ReactNode }> = ({ fi, sw, abajo, talle, pin, children }) => {
  const id = useUid(), k = sw / 235, traje = fi.ropa === 'traje' || fi.ropa === 'gala', c = fi.trajeC ?? '#1E2A4A', claro = hex(c)[0] + hex(c)[1] + hex(c)[2] > 420, so = claro ? 0.26 : 0.5, lu = claro ? 0.34 : 0.15;
  // pliegue: surco en sombra y, al lado, el lomo de tela que coge la luz; los dos desenfocados
  const pl = (d: string, g: number, o = 1) => <g key={d}><path d={d} stroke="#05070E" strokeWidth={g} opacity={so * 0.95 * o} /><path d={d} stroke="#fff" strokeWidth={g * 0.8} opacity={lu * (claro ? 0.45 : 0.85) * o} transform={`translate(${n1(-g * 1.1)} ${n1(-g * 0.7)})`} /></g>;
  const ca = fi.camisaC ?? '#F4F3EF';
  const M = [0.96, 0.74, 0.7].map((v) => sw * v), entero = abajo > 520 && !['toga', 'habito', 'sotana', 'thobe', 'tunica', 'manto', 'kurta', 'casaca', 'gala'].includes(fi.ropa), A = abajo;
  const corte = entero ? `M${-sw - 60} 100 H${sw + 60} V290 L${sw + 2} 290 C${sw * 0.97} 360 ${sw * 0.86} 410 ${sw * 0.87} 450 C${sw * 0.88} 510 ${sw * 0.95} 560 ${sw * 0.95} ${A - 26} Q${sw * 0.95} ${A} ${sw * 0.8} ${A} Q0 ${A + 9} ${-sw * 0.8} ${A} Q${-sw * 0.95} ${A} ${-sw * 0.95} ${A - 26} C${-sw * 0.95} 560 ${-sw * 0.88} 510 ${-sw * 0.87} 450 C${-sw * 0.86} 410 ${-sw * 0.97} 360 ${-sw - 2} 290 H${-sw - 60}Z`
    : `M${-sw - 60} 100 H${sw + 60} V290 L${sw} 290 C${M[0]} 340 ${M[1]} 370 ${M[2]} ${A + 10} H${-M[2]} C${-M[1]} 370 ${-M[0]} 340 ${-sw} 290 H${-sw - 60}Z`;
  return <g clipPath={talle || entero ? `url(#${id}t)` : undefined}><clipPath id={id + 't'}><path d={corte} /></clipPath><Realce caja={[-sw - 40, 120, sw * 2 + 80, abajo - 100]} capa={<g fill="none" strokeLinecap="round">
    <defs><Trama id={id} t="lana" lado={88} rot={8} /><Difusa id={id + 'd'} d={5} caja={[-sw - 60, 100, sw * 2 + 120, abajo]} /><Difusa id={id + 'e'} d={2.4} caja={[-sw - 60, 100, sw * 2 + 120, abajo]} />
      <Lineal id={id + 'l'} p={[-sw, 0, sw, 0]} s={[[0, '#05070E', so * 0.5], [0.16, '#FFFFFF', lu * 0.55], [0.4, '#FFFFFF', lu * 0.3], [0.62, '#05070E', so * 0.1], [1, '#05070E', so * 0.78]]} />
      <Lineal id={id + 'v'} p={[0, 230, 0, abajo]} s={[[0, '#05070E', 0], [1, '#05070E', so * 0.62]]} /></defs>
    {traje && (() => { const q = (x: number, y: number) => `${n1(x * k)} ${n1(y)}`, tela = (t: number) => tono(c, t), co = fi.corbata && fi.corbata[0] === '#' ? fi.corbata : '#8A1C2B';
      const sol = (z: number) => `M${q(z * 60, 181)} C${q(z * 46, 226)} ${q(z * 22, 276)} ${q(z * 3, 312)} L${q(z * 5, 356)} C${q(z * 46, 330)} ${q(z * 84, 290)} ${q(z * 112, 246)} L${q(z * 88, 240)} L${q(z * 104, 226)} L${q(z * 92, 188)}Z`;
      return <g>
        {/* tapa las solapas planas con el mismo paño y vuelve a cortarlas */}
        <path d={`M${q(-64, 176)} L${q(-130, 196)} L${q(-96, 320)} L${q(-20, 366)} H${20 * k} L${q(96, 320)} L${q(130, 196)} L${q(64, 176)} L0 302Z`} fill={c} />
        <path d={`M${q(-64, 176)} L0 304 L${q(64, 176)} Q0 160 ${q(-64, 176)}Z`} fill={ca} /><path d={`M${q(-64, 176)} L0 304 L${q(64, 176)}`} stroke="#1A2033" strokeWidth={16 * k + 4} opacity={0.34} filter={`url(#${id}d)`} />
        {fi.corbata === 'pajarita' ? null : fi.corbata === 'ninguna' ? <path d={`M0 205 V300`} stroke="#9AA0AC" strokeWidth={2} opacity={0.7} /> : <g>
          <Lineal id={id + 'k'} p={[-20, 0, 20, 0]} s={[[0, tono(co, 0.72)], [0.35, tono(co, 1.14)], [0.6, co], [1, tono(co, 0.5)]]} />
          <path d="M-12 217 C-13 246 -20 276 -23 300 L0 330 L23 300 C20 276 13 246 12 217Z" fill={`url(#${id}k)`} /><path d="M-17 190 Q0 184 17 190 L12 219 Q0 225 -12 219Z" fill={tono(co, 0.94)} /><path d="M-17 190 Q0 184 17 190 L12 219 Q0 225 -12 219Z" fill={`url(#${id}k)`} opacity={0.8} />
          <path d="M0 222 C-3 236 -2 246 1 258" stroke="#000" strokeWidth={4} opacity={0.35} filter={`url(#${id}e)`} /><path d="M-11 221 Q0 227 11 221" stroke="#000" strokeWidth={2.4} opacity={0.5} />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-16 - i * 0.9} ${244 + i * 13} l${28 + i * 2} -12`} stroke="#fff" strokeWidth={1} opacity={0.13} />)}</g>}
        {/* cuello de la camisa, con canto */}
        {[-1, 1].map((z) => <g key={z}><path d={`M${q(z * 62, 174)} C${q(z * 46, 168)} ${q(z * 24, 178)} ${q(z * 13, 196)} L${q(z * 38, 238)} C${q(z * 50, 218)} ${q(z * 58, 196)} ${q(z * 62, 174)}Z`} fill={z < 0 ? ca : tono(ca, 0.91)} /><path d={`M${q(z * 13, 196)} L${q(z * 38, 238)} C${q(z * 50, 218)} ${q(z * 58, 196)} ${q(z * 62, 176)}`} stroke="#2A3145" strokeWidth={4} opacity={0.3} filter={`url(#${id}e)`} /><path d={`M${q(z * 18, 198)} L${q(z * 38, 231)}`} stroke="#8C93A3" strokeWidth={0.9} opacity={0.6} strokeDasharray="3 2" /></g>)}
        {/* solapas con muesca: sombra, paño y canto iluminado */}
        {[1, -1].map((z) => <g key={z}><path d={sol(z)} stroke="#04060C" strokeWidth={9} opacity={0.45} filter={`url(#${id}e)`} transform="translate(3 5)" />
          <Lineal id={id + 's' + (z > 0 ? 'd' : 'i')} p={[z * 10 * k, 300, z * 104 * k, 236]} s={[[0, tela(claro ? 1.06 : 1.14)], [0.4, tela(claro ? 1 : 1.05)], [1, tela(0.9)]]} /><path d={sol(z)} fill={`url(#${id}s${z > 0 ? 'd' : 'i'})`} />
          <path d={`M${q(z * 62, 212)} L${q(z * 88, 240)}`} stroke="#04060C" strokeWidth={2} opacity={0.5} /><path d={`M${q(z * 5, 356)} C${q(z * 46, 330)} ${q(z * 84, 290)} ${q(z * 112, 246)} L${q(z * 88, 240)} L${q(z * 104, 226)} L${q(z * 92, 188)}`} stroke="#fff" strokeWidth={1.3} opacity={z < 0 ? 0.3 : 0.14} /></g>)}
        {/* ojal del bolsillo y, de cuerpo entero, bolsillos de tapa */}
        {!fi.extras?.includes('medallas') && <path d={`M${q(84, 268)} L${q(138, 258)} L${q(139, 269)} L${q(85, 279)}Z`} fill={tela(0.94)} stroke="#04060C" strokeWidth={1.4} strokeOpacity={0.5} />}
        {abajo > 520 && [-1, 1].map((z) => <g key={z}><path d={`M${z * 52} 474 L${z * 116} ${468} L${z * 118} 490 Q${z * 116} 497 ${z * 108} 497 L${z * 60} 500 Q${z * 52} 500 ${z * 52} 492Z`} stroke="#04060C" strokeWidth={6} opacity={0.35} filter={`url(#${id}e)`} transform="translate(1 3)" /><path d={`M${z * 52} 474 L${z * 116} ${468} L${z * 118} 490 Q${z * 116} 497 ${z * 108} 497 L${z * 60} 500 Q${z * 52} 500 ${z * 52} 492Z`} fill={tela(claro ? 1 : 1.03)} /><path d={`M${z * 52} 474 L${z * 116} 468`} stroke="#04060C" strokeWidth={2} opacity={0.6} /></g>)}
        {/* el delantero izquierdo monta sobre el derecho y se abre en curva por abajo */}
        <path d={abajo > 520 ? `M3 352 C6 420 6 480 2 510 C-2 560 -14 590 -34 ${abajo + 4}` : `M3 352 V${abajo}`} stroke="#04060C" strokeWidth={10} opacity={0.4} filter={`url(#${id}e)`} transform="translate(4 0)" /><path d={abajo > 520 ? `M3 352 C6 420 6 480 2 510 C-2 560 -14 590 -34 ${abajo + 4}` : `M3 352 V${abajo}`} stroke="#04060C" strokeWidth={1.6} opacity={0.75} />
        {[400, 450].map((y) => y < abajo - 8 && <g key={y}><circle cx={-14} cy={y + 2} r={8.5} fill="#04060C" opacity={0.4} /><circle cx={-14} cy={y} r={7.5} fill={mez(tela(0.7), '#3A2A20', 0.4)} /><path d={`M-19.5 ${y - 3} a7 7 0 0 1 9 -2.5`} stroke="#fff" strokeWidth={1.4} opacity={0.5} />{[[-2, -2], [2, -2], [-2, 2], [2, 2]].map(([a, b], i) => <circle key={i} cx={-14 + a} cy={y + b} r={1} fill="#000" />)}</g>)}
        {fi.extras?.includes('pin') && <g transform={`translate(${-118 * k} 250)`}>{pin}</g>}
        {fi.extras?.includes('medallas') && <g transform={`translate(${82 * k} 284)`}>{['#C8102E', '#F2C53D', '#1F45B8', '#1E8E3E'].map((m, i) => <g key={i}><rect x={i * 20} y={0} width={19} height={11} fill={m} /><rect x={i * 20} y={0} width={19} height={3.5} fill="#fff" opacity={0.28} /></g>)}{[0, 1, 2].map((i) => <g key={i}><circle cx={15 + i * 26 + 1.5} cy={31} r={10} fill="#04060C" opacity={0.35} /><circle cx={14 + i * 26} cy={28} r={10} fill="#B8924A" stroke="#7A5A22" strokeWidth={1.5} /><path d={`M${8 + i * 26} 24 a8 8 0 0 1 9 -3`} stroke="#FFEFC2" strokeWidth={2.4} fill="none" /><circle cx={14 + i * 26} cy={28} r={5} fill="#D9B568" /></g>)}</g>}
      </g>; })()}
    <rect x={-sw - 40} y={120} width={sw * 2 + 80} height={abajo} fill={`url(#${id}l)`} /><rect x={-sw - 40} y={200} width={sw * 2 + 80} height={abajo} fill={`url(#${id}v)`} />
    <Mancha x={-sw * 0.62} y={212} rx={sw * 0.42} ry={34} c="#FFFFFF" o={lu * 1.5} rot={-14} /><Mancha x={sw * 0.64} y={214} rx={sw * 0.36} ry={24} c="#FFFFFF" o={lu * 0.6} rot={14} />
    <Mancha x={8} y={166} rx={84 * k} ry={26} c="#1A1420" o={0.34} />
    <g filter={`url(#${id}d)`}>
    {pl(`M${-sw * 0.84} 292 C${-sw * 0.7} 340 ${-sw * 0.72} ${abajo - 60} ${-sw * 0.66} ${abajo}`, 15, 0.5)}{pl(`M${sw * 0.84} 292 C${sw * 0.7} 340 ${sw * 0.72} ${abajo - 60} ${sw * 0.66} ${abajo}`, 15, 0.5)}
    {pl(`M${-sw * 0.78} 318 Q${-sw * 0.48} 348 ${-sw * 0.3} 402`, 10, 0.5)}{pl(`M${sw * 0.78} 318 Q${sw * 0.46} 344 ${sw * 0.28} 396`, 10, 0.5)}{pl(`M${-sw * 0.6} 410 Q${-sw * 0.3} 424 ${-sw * 0.08} 404`, 10, 0.32)}{pl(`M${sw * 0.62} 404 Q${sw * 0.3} 422 ${sw * 0.1} 406`, 10, 0.32)}
    {abajo > 520 && <>{pl(`M${-sw * 0.66} 500 Q${-sw * 0.3} 488 ${-sw * 0.08} 452`, 10, 0.5)}{pl(`M${sw * 0.66} 496 Q${sw * 0.34} 486 ${sw * 0.1} 452`, 10, 0.5)}</>}
    </g>
    <rect x={-sw - 40} y={120} width={sw * 2 + 80} height={abajo} fill={`url(#${id})`} opacity={claro ? 0.34 : 0.5} />{traje && <path d={`M${-50 * k} 178 L0 ${300} L${50 * k} 178Z`} fill={ca} opacity={0} />}
  </g>}>{children}</Realce></g>;
};
/** Manga: el mismo recorrido articulado, con volumen de cilindro, pliegues en el codo y puño. */
export const BrazoN: React.FC<{ pts: [number, number][]; c: string; g: number; puno?: string }> = ({ pts, c, g, puno }) => {
  const id = useUid(), claro = hex(c)[0] + hex(c)[1] + hex(c)[2] > 420, tres = pts.length > 2, [A, Q, B] = tres ? pts : [pts[0], [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2] as [number, number], pts[1]];
  const d = (p: number[], q: number[]) => Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, l1 = d(A, Q), l2 = d(Q, B), u1 = [(Q[0] - A[0]) / l1, (Q[1] - A[1]) / l1], u2 = [(B[0] - Q[0]) / l2, (B[1] - Q[1]) / l2];
  // recorrido: recto, codo redondeado y recto; mismos hombro, codo y muñeca que el dibujo original
  const k = Math.min(l1, l2, g * 1.1) * 0.42, a = [Q[0] - u1[0] * k, Q[1] - u1[1] * k], b = [Q[0] + u2[0] * k, Q[1] + u2[1] * k], L = l1 + l2;
  const C: [number, number, number, number, number][] = []; // x, y, normal, recorrido
  for (let i = 0; i <= 4; i++) { const t = i / 4; C.push([A[0] + (a[0] - A[0]) * t, A[1] + (a[1] - A[1]) * t, -u1[1], u1[0], (l1 - k) * t / L]); }
  for (let i = 1; i < 7; i++) { const t = i / 7, tx = (1 - t) * u1[0] + t * u2[0], ty = (1 - t) * u1[1] + t * u2[1], m = Math.hypot(tx, ty) || 1; C.push([(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * Q[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * Q[1] + t * t * b[1], -ty / m, tx / m, (l1 - k + 2 * k * t) / L]); }
  for (let i = 0; i <= 4; i++) { const t = i / 4; C.push([b[0] + (B[0] - b[0]) * t, b[1] + (B[1] - b[1]) * t, -u2[1], u2[0], (l1 + k + (l2 - k) * t) / L]); }
  const ancho = (t: number) => g * (tres ? 0.5 - 0.11 * t - 0.05 * (1 - lim(t * 5)) : 0.5 - 0.06 * t);
  const forma = (q: number) => { const lado = (s: number) => C.map(([x, y, nx, ny, t]) => { const w = ancho(t); return `${n1(x + nx * w * q * s - (1 - q) * w * 0.3)} ${n1(y + ny * w * q * s - (1 - q) * w * 0.16)}`; }); return `M${lado(1).join(' L')} L${lado(-1).reverse().join(' L')}Z`; };
  const N = 16, osc = tono(c, claro ? 0.66 : 0.56), luz = tono(c, claro ? 1.16 : 1.22), sil = forma(1), r0 = ancho(0);
  const vx = B[0] - A[0], vy = B[1] - A[1], M = Math.hypot(vx, vy) || 1, den = ((Q[0] - A[0]) * vy - (Q[1] - A[1]) * vx) / M, q = [vx / M, vy / M], fuera = [(Q[0] - (A[0] + B[0]) / 2), (Q[1] - (A[1] + B[1]) / 2)], F = Math.hypot(fuera[0], fuera[1]) || 1, o = [fuera[0] / F, fuera[1] / F], dobla = lim(Math.abs(den) / (L * 0.3));
  const en = -Math.sign(A[0]) || 1, busto = Math.abs(A[0]) > 180; // el hombro se funde con el tronco: en el busto, a lo largo del brazo; de cuerpo entero, solo hacia dentro
  const ini = busto ? [A[0] - u1[0] * r0 * 0.9, A[1] - u1[1] * r0 * 0.9] : [A[0] + en * r0 * 1.02, A[1]], fin = busto ? [A[0] + u1[0] * r0 * 0.7, A[1] + u1[1] * r0 * 0.7] : [A[0] + en * r0 * 0.25, A[1]];
  const e = g * 0.4;
  return <g strokeLinejoin="round">
    <defs><Trama id={id + 't'} t="lana" lado={88} rot={claro ? 8 : 20} /><Difusa id={id + 'd'} d={3.2} caja={[-700, -500, 1400, 1700]} /><clipPath id={id + 'c'}><path d={sil} /><circle cx={A[0]} cy={A[1]} r={r0} /></clipPath>
      <linearGradient id={id + 'g'} gradientUnits="userSpaceOnUse" x1={n1(ini[0])} y1={n1(ini[1])} x2={n1(fin[0])} y2={n1(fin[1])}><stop offset={0} stopColor="#fff" stopOpacity={0} /><stop offset={1} stopColor="#fff" /></linearGradient>
      <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={-700} y={-500} width={1400} height={1700} style={{ maskType: 'alpha' }}><rect x={-700} y={-500} width={1400} height={1700} fill={tres ? `url(#${id}g)` : '#fff'} /><path d={`M${n1(A[0] + u1[0] * r0 * 0.9)} ${n1(A[1] + u1[1] * r0 * 0.9)} L${n1(Q[0])} ${n1(Q[1])} L${n1(B[0] + u2[0] * 9)} ${n1(B[1] + u2[1] * 9)}`} stroke="#fff" strokeWidth={g * 1.25} fill="none" /></mask></defs>
    {puno && (() => { const h = ancho(1) * 0.86, z = (v: number, w: number) => `${n1(B[0] + u2[0] * v - u2[1] * w)} ${n1(B[1] + u2[1] * v + u2[0] * w)}`; return <><path d={`M${z(-4, h)} L${z(11, h * 0.96)} L${z(11, -h * 0.96)} L${z(-4, -h)}Z`} fill={tono(puno, 0.94)} /><path d={`M${z(-1, h)} L${z(-1, -h)}`} stroke="#10131C" strokeWidth={4} opacity={0.3} /></>; })()}
    {tres && Math.abs(A[0]) < 140 && Math.abs(A[1] - 236) < 2 && (() => { const s = Math.sign(A[0]), b = mez(osc, luz, s < 0 ? 0.72 : 0.5); return <><Lineal id={id + 'h'} p={[s * 92, 0, s * 104, 0]} s={[[0, b, 0], [1, b]]} /><path d={`M${s * 92} 203 Q${s * 112} 201 ${s * 130} 210 Q${s * 150} 222 ${s * 154} 250 L${s * 118} 300 L${s * 74} 250Z`} fill={`url(#${id}h)`} /><path d={`M${s * 98} 200 Q${s * 116} 202 ${s * 134} 213`} stroke="#fff" strokeWidth={3} opacity={claro ? 0.3 : 0.1} fill="none" /></>; })()}
    <g mask={`url(#${id}m)`}><g clipPath={`url(#${id}c)`}>
      <circle cx={A[0]} cy={A[1]} r={r0} fill={mez(osc, luz, 0.4)} />
      {Array.from({ length: N }).map((_, i) => { const t = i / (N - 1), w = 1 - t * 0.9; return <React.Fragment key={i}><circle cx={n1(A[0] - (1 - w) * r0 * 0.3)} cy={n1(A[1] - (1 - w) * r0 * 0.16)} r={n1(r0 * w)} fill={mez(osc, luz, 0.4 + t * 0.35)} /></React.Fragment>; })}
      {Array.from({ length: N }).map((_, i) => { const t = i / (N - 1); return <path key={i} d={forma(1 - t * 0.9)} fill={mez(osc, luz, t)} />; })}
      {/* la tela se recoge por dentro del codo y se tensa por fuera */}
      {dobla > 0.12 && <g fill="none" strokeLinecap="round" filter={`url(#${id}d)`} opacity={0.35 + dobla * 0.65}>{[-0.62, -0.16, 0.34].map((t, i) => { const x0 = Q[0] - o[0] * e * 1.15 + q[0] * e * t, y0 = Q[1] - o[1] * e * 1.15 + q[1] * e * t, x1 = Q[0] + o[0] * e * (0.35 - Math.abs(t) * 0.5) + q[0] * e * t * 2.3, y1 = Q[1] + o[1] * e * (0.35 - Math.abs(t) * 0.5) + q[1] * e * t * 2.3, cx = (x0 + x1) / 2 + q[0] * 6, cy = (y0 + y1) / 2 + q[1] * 6;
        const p = `M${n1(x0)} ${n1(y0)} Q${n1(cx)} ${n1(cy)} ${n1(x1)} ${n1(y1)}`; return <g key={i}><path d={p} stroke="#04060C" strokeWidth={8} opacity={claro ? 0.22 : 0.5} /><path d={p} stroke="#04060C" strokeWidth={3} opacity={claro ? 0.22 : 0.5} /><path d={p} stroke="#fff" strokeWidth={6} opacity={claro ? 0.2 : 0.2} transform="translate(-3 -4)" /></g>; })}</g>}
      {/* arrugas suaves de manga y bocamanga */}
      <g fill="none" strokeLinecap="round" filter={`url(#${id}d)`}>{[0.34, 0.78].map((t, i) => { const P = t < 0.5 ? [A[0] + u1[0] * l1 * 0.55, A[1] + u1[1] * l1 * 0.55, u1[0], u1[1]] : [Q[0] + u2[0] * l2 * 0.72, Q[1] + u2[1] * l2 * 0.72, u2[0], u2[1]], w = ancho(t); const p = `M${n1(P[0] - P[3] * w)} ${n1(P[1] + P[2] * w)} Q${n1(P[0] + P[2] * 10)} ${n1(P[1] + P[3] * 10)} ${n1(P[0] + P[3] * w * 0.3 - P[2] * 12)} ${n1(P[1] - P[2] * w * 0.3 - P[3] * 12)}`; return <g key={i}><path d={p} stroke="#04060C" strokeWidth={8} opacity={claro ? 0.2 : 0.45} /><path d={p} stroke="#fff" strokeWidth={6} opacity={claro ? 0.18 : 0.18} transform="translate(-2 -4)" /></g>; })}</g>
      <path d={sil} fill={`url(#${id}t)`} opacity={claro ? 0.34 : 0.5} />
      {puno && [8, 17, 26].map((v) => { const h = ancho(1) * 0.5; return <circle key={v} cx={n1(B[0] - u2[0] * v + u2[1] * h)} cy={n1(B[1] - u2[1] * v - u2[0] * h)} r={2.5} fill={tono(c, 0.45)} stroke="#fff" strokeOpacity={0.25} strokeWidth={0.7} />; })}
    </g></g>
  </g>;
};

// ── Atril ─────────────────────────────────────────────────────────────────────────────────────────────
/** Mismo atril, mismas medidas: madera lacada, canto biselado y micros de metal. `emblema` llega ya dibujado. */
export const AtrilN: React.FC<{ c: string; emblema: React.ReactNode }> = ({ c, emblema }) => {
  const id = useUid(), L = (k: number) => tono(c, k);
  return <g>
    <defs>
      <Lineal id={id + 'a'} p={[-200, 0, 200, 0]} s={[[0, L(0.8)], [0.1, mez(L(1.3), '#FFFFFF', 0.08)], [0.5, L(1.02)], [0.9, L(0.7)], [1, L(0.5)]]} />
      <Lineal id={id + 'b'} p={[-150, 380, 130, 860]} s={[[0, mez(L(1.12), '#FFFFFF', 0.07)], [0.4, L(0.9)], [1, L(0.6)]]} />
      <Lineal id={id + 't'} p={[-214, 300, 214, 340]} s={[[0, mez(L(1.35), '#FFFFFF', 0.22)], [0.45, mez(L(1.2), '#FFFFFF', 0.12)], [1, L(0.95)]]} />
      <Lineal id={id + 'm'} p={[-5, 0, 5, 0]} s={[[0, '#1B1E25'], [0.35, '#7C8492'], [1, '#14161B']]} />
      <clipPath id={id + 'p'}><path d="M-160 380 L160 380 L140 860 L-140 860 Z" /></clipPath>
    </defs>
    <path d="M-200 330 L200 330 L170 900 L-170 900 Z" fill={`url(#${id}a)`} />
    <path d="M-200 338 L200 338 L198 372 Q0 392 -198 372Z" fill="#03060F" opacity={0.3} />
    <path d="M-160 380 L160 380 L140 860 L-140 860 Z" fill={`url(#${id}b)`} />
    <g clipPath={`url(#${id}p)`} fill="none">
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${n1(-160 + i * 12.6 + rnd(i) * 6)} 376 q${n1((rnd(i + 7) - 0.5) * 16)} 240 ${n1((80 - i * 6.3) * 0.2)} 490`} stroke={i % 2 ? '#FFFFFF' : '#000000'} strokeWidth={n1(0.8 + rnd(i + 3) * 1.6)} opacity={0.045} />)}
      <path d="M-170 380 L-20 380 L-130 870 L-170 870Z" fill="#FFFFFF" opacity={0.045} />
    </g>
    <path d="M-160 860 L-160 380 L160 380" transform="translate(0 0)" stroke="#000" strokeWidth={4} opacity={0} fill="none" />
    <path d="M-140 860 L-160 380 L160 380" stroke="#03060F" strokeWidth={4.5} opacity={0.5} fill="none" /><path d="M160 380 L140 860 L-140 860" stroke="#fff" strokeWidth={2.4} opacity={0.2} fill="none" />
    <path d="M-214 300 L214 300 L200 340 L-200 340 Z" fill={`url(#${id}t)`} /><path d="M-213 301.5 H213" stroke="#fff" strokeWidth={3} opacity={0.45} /><path d="M-201 338 H201" stroke="#03060F" strokeWidth={4} opacity={0.4} />
    {emblema ?? <g fill="none"><circle cx={2} cy={524} r={56} stroke="#03060F" strokeWidth={8} opacity={0.35} /><circle cx={0} cy={520} r={56} stroke="#98A3B8" strokeWidth={7} /><path d="M-54 506 A56 56 0 0 1 14 466" stroke="#F4F7FC" strokeWidth={4} strokeLinecap="round" opacity={0.85} /><path d="M54 536 A56 56 0 0 1 -10 575" stroke="#39435A" strokeWidth={4} strokeLinecap="round" opacity={0.7} /></g>}
    {[-1, 1].map((s) => <g key={s}><ellipse cx={s * 40} cy={312} rx={17} ry={6} fill="#0C0E13" opacity={0.6} /><path d={`M${s * 40} 312 Q${s * 50} 220 ${s * 26} 150`} stroke="#191C22" strokeWidth={7.5} fill="none" /><path d={`M${s * 40 - 1.5} 310 Q${s * 50 - 1.5} 220 ${s * 26 - 1.5} 150`} stroke="#A4ADBB" strokeWidth={1.8} fill="none" opacity={0.8} />
      <g transform={`rotate(${s * -14} ${s * 26} 150)`}><rect x={s * 26 - 12} y={120} width={24} height={44} rx={12} fill="#1C1F26" /><Mancha x={s * 26 - 5} y={134} rx={9} ry={17} c="#AEB7C6" o={0.6} />{Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${s * 26 - 11} ${128 + i * 5} h22`} stroke="#000" strokeWidth={1.4} opacity={0.35} />)}<rect x={s * 26 - 12.5} y={151} width={25} height={4} rx={2} fill="#8790A0" /></g></g>)}
  </g>;
};

// ── Manos ─────────────────────────────────────────────────────────────────────────────────────────────
const dedoD = (w: number, l: number) => `M${-w / 2} 4 C${n1(-w * 0.52)} ${n1(-l * 0.4)} ${n1(-w * 0.46)} ${n1(-l * 0.5)} ${n1(-w * 0.42)} ${n1(-l + w * 0.4)} Q${n1(-w * 0.36)} ${-l} 0 ${-l} Q${n1(w * 0.36)} ${-l} ${n1(w * 0.42)} ${n1(-l + w * 0.4)} C${n1(w * 0.46)} ${n1(-l * 0.5)} ${n1(w * 0.52)} ${n1(-l * 0.4)} ${w / 2} 4Z`;
/** Mismos dedos, mismos giros y mismos puntos de articulación que la mano original. */
export const ManoN: React.FC<{ x: number; y: number; piel: string; tipo: 'puno' | 'abierta' | 'dedo'; rot: number; s: number; saca: number; dedo: [number, number]; abre: number; tamb?: number }> = ({ x, y, piel, tipo, rot, s, saca, dedo, abre, tamb }) => {
  const id = useUid(), p = mez(piel, '#C98F74', 0.06), o = mez(tono(p, 0.55), '#8E3F2C', 0.3), fill = `url(#${id})`;
  const Dedo = (w: number, l: number, unas = false) => <g><path d={dedoD(w, l)} fill={fill} stroke={o} strokeOpacity={0.35} strokeWidth={1.2} /><path d={`M${n1(w * 0.28)} 0 C${n1(w * 0.36)} ${n1(-l * 0.5)} ${n1(w * 0.3)} ${n1(-l * 0.7)} ${n1(w * 0.18)} ${n1(-l * 0.92)}`} stroke={o} strokeWidth={w * 0.22} opacity={0.24} fill="none" strokeLinecap="round" />
    {[0.36, 0.66].map((t) => <path key={t} d={`M${n1(-w * 0.3)} ${n1(-l * t)} q${n1(w * 0.3)} 2.4 ${n1(w * 0.6)} 0`} stroke={o} strokeWidth={1.5} opacity={0.42} fill="none" strokeLinecap="round" />)}{unas && <path d={`M${n1(-w * 0.24)} ${n1(-l * 0.84)} Q0 ${n1(-l * 1.02)} ${n1(w * 0.24)} ${n1(-l * 0.84)} V${n1(-l * 0.76)} Q0 ${n1(-l * 0.72)} ${n1(-w * 0.24)} ${n1(-l * 0.76)}Z`} fill="#F6DCD0" opacity={0.75} />}</g>;
  return <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${rot}) scale(${s})`}>
    <defs><Lineal id={id} p={[-30, -40, 32, 30]} s={[[0, tono(p, 1.08)], [0.45, p], [1, tono(p, 0.7)]]} /></defs>
    {tipo === 'abierta' ? <>
      <g transform={`rotate(${-38 + abre * 0.7} -20 8) translate(-24 8)`}>{Dedo(17, 42)}</g>
      <path d="M-29 -18 C-20 -24 20 -24 29 -16 C33 2 27 22 20 34 H-19 C-27 24 -33 4 -29 -18Z" fill={fill} />
      {([[-22, 43, 14], [-7.5, 53, 14.5], [7.5, 50, 14], [21.5, 39, 12.5]] as const).map(([dx, l, w], i) => <g key={i} transform={`rotate(${n1((dx / 24) * abre)} ${dx} -16) translate(${dx} -16)`}>{Dedo(w, l)}</g>)}
      <Mancha x={-15} y={10} rx={17} ry={22} c="#FFEFE2" o={0.4} rot={-18} /><Mancha x={13} y={12} rx={14} ry={20} c={o} o={0.4} />
      <path d="M-22 -4 Q-4 2 -6 28 M-20 -9 Q2 -12 24 -2 M-16 -15 Q6 -18 25 -10" stroke={o} strokeWidth={1.8} fill="none" opacity={0.42} strokeLinecap="round" />
    </> : <>
      {tipo === 'dedo' && saca > 0.02 && <g transform={`rotate(${dedo[0]} 0 -22) translate(0 ${n1((1 - saca) * 40)})`}>
        <g transform={`rotate(${dedo[1]} 0 -48)`}><g transform="translate(0 -44)">{Dedo(15, 34, true)}</g></g>
        <path d="M-8.4 -18 C-9 -34 -8 -44 -7.6 -50 Q0 -56 7.6 -50 C8 -44 9 -34 8.4 -18Z" fill={fill} stroke={o} strokeOpacity={0.3} strokeWidth={1.1} /><path d="M5 -20 L5 -48" stroke={o} strokeWidth={3.4} opacity={0.24} strokeLinecap="round" />
      </g>}
      <path d="M-27 -18 C-24 -31 -8 -32 0 -30 C10 -33 25 -29 28 -16 C31 2 28 20 20 28 H-18 C-29 20 -32 0 -27 -18Z" fill={fill} stroke={o} strokeOpacity={0.3} strokeWidth={1.3} />
      <Mancha x={-12} y={-12} rx={20} ry={15} c="#FFEFE2" o={0.42} /><Mancha x={16} y={10} rx={13} ry={18} c={o} o={0.4} />
      {tamb === undefined ? <>
        {[-13, 0, 13].map((dx) => <path key={dx} d={`M${dx} -24 Q${dx + 2} -12 ${dx - 1} 1`} stroke={o} strokeWidth={2.3} opacity={0.5} fill="none" strokeLinecap="round" />)}
        <path d="M-30 6 C-22 -6 2 -6 12 2 Q16 9 8 12 C-4 13 -14 14 -24 20Z" fill={fill} stroke={o} strokeOpacity={0.55} strokeWidth={1.8} strokeLinejoin="round" /><path d="M2 0 q7 1 8 5" stroke="#F6DCD0" strokeWidth={4} opacity={0.6} fill="none" strokeLinecap="round" /></>
        : ([-20, -6.8, 6.8, 20] as const).map((dx, i) => <g key={i} transform={`translate(${dx} ${n1(8 - Math.max(0, Math.sin(tamb - i * 0.9)) * 9)}) rotate(180)`}>{Dedo(13.6, 25 - (i === 3 ? 4 : 0), true)}</g>)}
    </>}
  </g>;
};

// ── Cuerpo entero ─────────────────────────────────────────────────────────────────────────────────────
export const PiernaN: React.FC<{ x: number; y: number; w: number; h: number; c: string }> = ({ x, y, w, h, c }) => { const id = useUid(), a = y + h;
  return <g><defs><Lineal id={id} p={[x, 0, x + w, 0]} s={[[0, tono(c, 0.62)], [0.3, tono(c, 1.12)], [0.6, c], [1, tono(c, 0.48)]]} /></defs>
    <path d={`M${x} ${y} H${x + w} C${x + w} ${y + h * 0.5} ${x + w - 8} ${y + h * 0.7} ${x + w - 9} ${a} Q${x + w / 2} ${a + 9} ${x + 9} ${a} C${x + 8} ${y + h * 0.7} ${x} ${y + h * 0.5} ${x} ${y}Z`} fill={`url(#${id})`} />
    <path d={`M${x + w * 0.46} ${y + 50} L${x + w * 0.48} ${a - 8}`} stroke="#fff" strokeWidth={2} opacity={0.14} />
    <Trama id={id + 't'} t="lana" lado={88} rot={8} /><Difusa id={id + 'd'} d={3.4} caja={[x - 20, y, w + 40, h + 40]} /><clipPath id={id + 'c'}><path d={`M${x} ${y} H${x + w} C${x + w} ${y + h * 0.5} ${x + w - 8} ${y + h * 0.7} ${x + w - 9} ${a + 5} H${x + 9} C${x + 8} ${y + h * 0.7} ${x} ${y + h * 0.5} ${x} ${y}Z`} /></clipPath>
    <g clipPath={`url(#${id}c)`}><rect x={x} y={y} width={w} height={h + 20} fill={`url(#${id}t)`} opacity={0.45} /><rect x={x} y={y + 20} width={w} height={46} fill="#04060C" opacity={0.28} filter={`url(#${id}d)`} /><g filter={`url(#${id}d)`}>{[[0.45, 14, 0.9], [0.5, 9, 0.7], [0.93, 9, 0.8], [0.97, 5, 0.6]].map(([t, q, o], i) => <g key={i} fill="none" strokeLinecap="round">{[11, 7, 3].map((k) => <path key={k} d={`M${i % 2 ? x + 14 : x + 8} ${n1(y + h * t)} Q${x + w * 0.5} ${n1(y + h * t + q)} ${i % 2 ? x + w - 10 : x + w * 0.66} ${n1(y + h * t + (i % 2 ? -4 : q * 0.5))}`} stroke="#04060C" strokeWidth={k} opacity={(hex(c)[0] + hex(c)[1] + hex(c)[2] > 420 ? 0.075 : 0.16) * o} />)}</g>)}</g></g></g>; };
export const ZapatoN: React.FC<{ cx: number; cy: number; ry?: number }> = ({ cx, cy, ry = 22 }) => { const q = cx < 0 ? -1 : 1, k = ry / 22;
  return <g transform={`translate(${cx - q * 6} ${n1(cy)}) scale(${q} ${n1(k * 100) / 100})`}><path d="M-34 -18 C-20 -26 12 -26 24 -14 C42 -8 58 2 56 14 Q54 20 40 20 H-34 Q-42 4 -34 -18Z" fill="#17181D" /><path d="M-36 14 Q10 22 57 12 L56 20 H-36Z" fill="#050608" /><Mancha x={24} y={-4} rx={24} ry={8} c="#FFFFFF" o={0.42} rot={18} /><path d="M-8 -20 Q2 -10 16 -16" stroke="#000" strokeWidth={3} fill="none" opacity={0.6} /></g>; };
