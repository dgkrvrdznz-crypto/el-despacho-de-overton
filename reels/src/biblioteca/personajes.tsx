// Personajes de la biblioteca: un único sistema de dibujo (cabeza + ropa + pose) con fichas por persona.
// Las personas reales se reconocen por sus rasgos de siempre (peinado, gafas, barba, ropa, bandera); son
// caricaturas amables en el estilo plano de los Reels, nunca imágenes que pasen por foto. Las figuras genéricas
// (jueces, diplomáticos, público) van sin cara, como el público de Google Spain.
import React from 'react';
import { P, tono } from './base';
import { Bandera } from './banderas';
import { PERSONAS_ES } from './personajes-es';
import { AtrilN, BrazoN, CabezaN, ManoN, PiernaN, TorsoN, ZapatoN, useNatural } from './natural';
import { Mancha } from './natural-base';
import { codo, cuerpoVivo, enfasis, gira, lim, mezcla, mezclaPt, parpado, silabas, suave, tramo, type Pt } from './movimiento';

export type Gesto = 'serio' | 'habla' | 'enfado' | 'sorpresa' | 'sonrisa' | 'tension' | 'duda';
export type Pose = 'busto' | 'atril' | 'mesa' | 'cuerpo' | 'bandera' | 'saluda' | 'senala' | 'brazos' | 'camina' | 'aplaude' | 'saludo';
type Pelo = 'calvo' | 'calvo_lados' | 'corto' | 'raya' | 'atras' | 'entradas' | 'tupe' | 'bob' | 'recogido' | 'volumen' | 'pixie' | 'media' | 'larga' | 'rizado'
  | 'afro' | 'kim' | 'milei' | 'peluca' | 'tonsura' | 'ondulado' | 'coleta' | 'mono' | 'flequillo';
type Barba = 'sombra' | 'corta' | 'completa' | 'larga' | 'perilla' | 'perilla_larga' | 'bigote' | 'bigote_grueso' | 'bigote_fino';
type Gafas = 'rectas' | 'finas' | 'gruesas' | 'redondas' | 'sol' | 'aviador';
type Ropa = 'traje' | 'traje_mujer' | 'militar' | 'gala' | 'mao' | 'sudadera' | 'toga' | 'habito' | 'sotana' | 'gola' | 'casaca' | 'madiba' | 'manto'
  | 'kurta' | 'thobe' | 'tunica' | 'chaleco' | 'camisa' | 'jersey' | 'cazadora';
type Gorro = 'kepi' | 'gorra_militar' | 'boina' | 'kufiya' | 'ghutra' | 'turbante' | 'panuelo' | 'casco_azul' | 'casco_obra' | 'auriculares' | 'gorra_policia';
type Extra = 'mancha' | 'puro' | 'perlas' | 'pendientes' | 'medallas' | 'pin' | 'cruz_roja' | 'chaleco_prensa' | 'brazalete' | 'cadenas' | 'brillante';

export type Ficha = {
  nombre: string; pais: string; piel: string;
  cara?: 'oval' | 'redonda' | 'cuadrada' | 'alargada' | 'ancha' | 'fina';
  pelo: Pelo; peloC: string;
  barba?: Barba; barbaC?: string;
  gafas?: Gafas; ojos?: 'normales' | 'estrechos' | 'grandes' | 'caidos'; ojosC?: string;
  cejas?: number; nariz?: 'normal' | 'grande' | 'larga' | 'ancha' | 'pequena'; orejas?: 'normales' | 'grandes';
  edad?: 0 | 1 | 2; mujer?: boolean;
  ropa: Ropa; trajeC?: string; corbata?: string | 'pajarita' | 'ninguna'; camisaC?: string;
  gorro?: Gorro; gorroC?: string; extras?: Extra[];
  sinCara?: boolean;
  /** Breve nota de quién es, para el catálogo */
  rol?: string; epoca?: string; aviso?: string;
};

export const CARAS = { oval: [100, 128, 0.55], redonda: [110, 120, 0.78], cuadrada: [106, 126, 0.86], alargada: [93, 138, 0.55], ancha: [116, 124, 0.8], fina: [94, 128, 0.42] } as const;

// ── Cabeza ────────────────────────────────────────────────────────────────────────────────────────────
const cabezaD = (W: number, H: number, j: number) => `M${-W} 0 C${-W} ${-H * 1.33} ${W} ${-H * 1.33} ${W} 0 C${W} ${H * 0.6} ${W * j} ${H} 0 ${H} C${-W * j} ${H} ${-W} ${H * 0.6} ${-W} 0Z`;
const casquete = (W: number, H: number, hl: number, th: number, ys = -12, ext = 4) => {
  const t = hl - 6, top = -H * 1.3 - th * 1.3;
  return `M${-W - ext} ${ys} C${-W - ext} ${top} ${W + ext} ${top} ${W + ext} ${ys} L${W - 16} ${ys} Q${W - 12} ${t + 8} ${W * 0.72} ${t - 4} C${W * 0.45} ${t - 14} ${W * 0.16} ${hl + 4} 0 ${hl} C${-W * 0.16} ${hl + 4} ${-W * 0.45} ${t - 14} ${-W * 0.72} ${t - 4} Q${-W + 12} ${t + 8} ${-W + 16} ${ys}Z`;
};

export const PeloAtras: React.FC<{ fi: Ficha; W: number; H: number }> = ({ fi, W, H }) => {
  const c = tono(fi.peloC, 0.86);
  switch (fi.pelo) {
    case 'bob': return <path d={`M${-W - 26} ${H * 0.42} C${-W - 44} ${-H * 1.66} ${W + 44} ${-H * 1.66} ${W + 26} ${H * 0.42} Q0 ${H * 0.5} ${-W - 26} ${H * 0.42}Z`} fill={c} />;
    case 'media': return <path d={`M${-W - 30} ${H * 0.95} C${-W - 50} ${-H * 1.84} ${W + 50} ${-H * 1.84} ${W + 30} ${H * 0.95} Q${W * 0.6} ${H * 1.05} ${W * 0.5} ${H * 0.6} L${-W * 0.5} ${H * 0.6} Q${-W * 0.6} ${H * 1.05} ${-W - 30} ${H * 0.95}Z`} fill={c} />;
    case 'larga': return <path d={`M${-W - 34} ${H * 1.3} Q${-W - 60} ${H * 0.5} ${-W - 40} 0 C${-W - 50} ${-H * 1.62} ${W + 50} ${-H * 1.62} ${W + 40} 0 Q${W + 60} ${H * 0.5} ${W + 34} ${H * 1.3} Q${W * 0.5} ${H * 1.2} ${W * 0.45} ${H * 0.6} L${-W * 0.45} ${H * 0.6} Q${-W * 0.5} ${H * 1.2} ${-W - 34} ${H * 1.3}Z`} fill={c} />;
    case 'rizado': case 'milei': { const R = fi.pelo === 'milei' ? 1.12 : 1; return <g fill={c}>{Array.from({ length: 13 }).map((_, i) => { const a = Math.PI * (0.95 + (i / 12) * 1.1); return <circle key={i} cx={Math.cos(a) * (W + 18) * R} cy={-20 + Math.sin(a) * (H + 18) * R} r={34 * R} />; })}</g>; }
    case 'recogido': return <ellipse cx={0} cy={-H - 22} rx={W * 0.62} ry={40} fill={c} />;
    case 'mono': return <circle cx={0} cy={-H - 30} r={42} fill={c} />;
    case 'coleta': return <path d={`M${W * 0.2} ${-H * 0.9} Q${W + 60} ${-H * 0.6} ${W + 40} ${H * 0.4} Q${W + 10} ${H * 0.6} ${W - 6} ${H * 0.1} Z`} fill={c} />;
    case 'volumen': return <path d={`M${-W - 34} ${H * 0.25} C${-W - 70} ${-H * 1.7} ${W + 70} ${-H * 1.7} ${W + 34} ${H * 0.25} Q0 ${H * 0.2} ${-W - 34} ${H * 0.25}Z`} fill={c} />;
    case 'peluca': return <g fill={c}><path d={`M${-W * 0.3} ${H * 0.6} Q0 ${H * 1.1} ${W * 0.3} ${H * 0.6} Z`} />{[-1, 1].map((s) => [0, 1, 2].map((k) => <circle key={s + '' + k} cx={s * (W + 14)} cy={-H * 0.25 + k * 42} r={26} />))}<path d={`M-14 ${H * 0.75} h28 l10 40 h-48 z`} fill="#1B1B1B" /></g>;
    default: return null;
  }
};

export const PeloDelante: React.FC<{ fi: Ficha; W: number; H: number; dx: number }> = ({ fi, W, H, dx }) => {
  const c = fi.peloC, k = tono(c, 0.78), luz = tono(c, 1.25);
  const sx = dx * 0.25;
  const g = (el: React.ReactNode) => <g transform={`translate(${sx} 0)`}>{el}</g>;
  switch (fi.pelo) {
    case 'calvo': return <ellipse cx={-W * 0.35 + dx * 0.3} cy={-H * 0.82} rx={22} ry={10} fill="#fff" opacity={0.18} />;
    case 'calvo_lados': return <g fill={c}>{[-1, 1].map((s) => <path key={s} d={`M${s * (W + 5)} ${-H * 0.42} Q${s * (W * 0.88)} ${-H * 0.5} ${s * (W * 0.78)} ${-H * 0.36} Q${s * (W * 0.86)} ${-H * 0.05} ${s * (W - 2)} ${14} L${s * (W + 6)} ${8} Z`} />)}<ellipse cx={-W * 0.3 + dx * 0.3} cy={-H * 0.85} rx={24} ry={10} fill="#fff" opacity={0.16} /></g>;
    case 'tonsura': return g(<g><path d={casquete(W, H, -H * 0.62, 12)} fill={c} /><ellipse cx={0} cy={-H * 0.9} rx={W * 0.66} ry={H * 0.2} fill={fi.piel} /></g>);
    case 'corto': return g(<path d={casquete(W, H, -H * 0.56, 14)} fill={c} />);
    case 'flequillo': return g(<g><path d={casquete(W, H, -H * 0.4, 32, 6, 9)} fill={c} />{[-0.5, -0.1, 0.3].map((t) => <path key={t} d={`M${W * t} ${-H * 1.05} Q${W * (t + 0.02)} ${-H * 0.7} ${W * (t + 0.16)} ${-H * 0.46}`} stroke={luz} strokeWidth={4} fill="none" opacity={0.55} />)}</g>);
    case 'afro': return g(<path d={casquete(W, H, -H * 0.6, 14, -16, 6)} fill={c} stroke={k} strokeWidth={5} strokeDasharray="3 7" strokeLinecap="round" />);
    case 'atras': return g(<g><path d={casquete(W, H, -H * 0.62, 22)} fill={c} />{[-0.4, 0, 0.4].map((t) => <path key={t} d={`M${W * t} ${-H * 0.66} Q${W * t * 1.1} ${-H * 1.05} ${W * t * 0.6} ${-H * 1.12}`} stroke={luz} strokeWidth={4} fill="none" opacity={0.6} />)}</g>);
    case 'entradas': return g(<path d={`M${-W - 3} -14 C${-W - 3} ${-H * 1.34} ${W + 3} ${-H * 1.34} ${W + 3} -14 C${W * 0.9} ${-H * 0.5} ${W * 0.62} ${-H * 0.86} ${W * 0.36} ${-H * 0.8} Q${W * 0.12} ${-H * 0.62} 0 ${-H * 0.66} Q${-W * 0.12} ${-H * 0.62} ${-W * 0.36} ${-H * 0.8} C${-W * 0.62} ${-H * 0.86} ${-W * 0.9} ${-H * 0.5} ${-W - 3} -14Z`} fill={c} opacity={0.9} />);
    case 'raya': return g(<g><path d={casquete(W, H, -H * 0.54, 24)} fill={c} /><path d={`M${-W * 0.42} ${-H * 0.66} Q${W * 0.2} ${-H * 0.76} ${W + 6} ${-H * 0.3} Q${W * 0.6} ${-H * 0.98} ${-W * 0.3} ${-H * 1.02} Z`} fill={luz} opacity={0.55} /><path d={`M${-W * 0.42} ${-H * 0.62} Q${-W * 0.46} ${-H * 0.9} ${-W * 0.36} ${-H * 1.1}`} stroke={k} strokeWidth={4} fill="none" /></g>);
    case 'ondulado': return g(<g><path d={casquete(W, H, -H * 0.55, 26)} fill={c} /><path d={`M${-W * 0.7} ${-H * 0.62} q${W * 0.18} -26 ${W * 0.36} -4 t${W * 0.36} -4 t${W * 0.36} 6`} stroke={luz} strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" /></g>);
    case 'tupe': return <g><path d={casquete(W, H, -H * 0.5, 22)} fill={c} /><path d={`M${-W - 8} -26 C${-W - 30} ${-H - 70} ${W * 0.7} ${-H - 84} ${W + 30} ${-H * 0.62} C${W * 0.74} ${-H * 0.4} ${W * 0.3} ${-H * 0.64} ${-W * 0.2} ${-H * 0.56} C${-W * 0.66} ${-H * 0.5} ${-W * 0.9} ${-H * 0.3} ${-W - 8} -26Z`} fill={c} /><path d={`M${-W * 0.7} ${-H * 0.8} C${-W * 0.2} ${-H - 50} ${W * 0.5} ${-H - 50} ${W * 0.9} ${-H * 0.72}`} stroke={luz} strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" /></g>;
    case 'bob': return g(<path d={`M${-W - 12} ${H * 0.36} C${-W - 26} ${-H * 1.61} ${W + 26} ${-H * 1.61} ${W + 12} ${H * 0.36} L${W - 10} ${H * 0.3} Q${W - 2} ${-H * 0.2} ${W * 0.7} ${-H * 0.4} Q0 ${-H * 0.5} ${-W * 0.72} ${-H * 0.38} Q${-W + 2} ${-H * 0.2} ${-W + 10} ${H * 0.3} Z`} fill={c} />);
    case 'recogido': return g(<g><path d={casquete(W, H, -H * 0.6, 26)} fill={c} /><path d={`M${-W * 0.6} ${-H * 0.7} Q0 ${-H * 1.3} ${W * 0.7} ${-H * 0.72}`} stroke={luz} strokeWidth={7} fill="none" opacity={0.6} /></g>);
    case 'mono': case 'coleta': return g(<path d={casquete(W, H, -H * 0.6, 16)} fill={c} />);
    case 'volumen': return g(<g><path d={casquete(W, H, -H * 0.55, 40, 10, 16)} fill={c} /><path d={`M${-W * 0.6} ${-H * 0.66} Q${W * 0.1} ${-H * 1.35} ${W * 0.8} ${-H * 0.6}`} stroke={luz} strokeWidth={8} fill="none" opacity={0.5} /></g>);
    case 'pixie': return g(<path d={`M${-W - 6} -8 C${-W - 10} ${-H * 1.4 - 30} ${W + 10} ${-H * 1.4 - 30} ${W + 6} -8 L${W - 6} ${-H * 0.36} L${W * 0.6} ${-H * 0.62} L${W * 0.3} ${-H * 0.5} L0 ${-H * 0.64} L${-W * 0.3} ${-H * 0.5} L${-W * 0.62} ${-H * 0.6} L${-W + 6} ${-H * 0.34} Z`} fill={c} />);
    case 'media': return g(<path d={`M${-W - 10} ${H * 0.55} C${-W - 24} ${-H * 1.68} ${W + 24} ${-H * 1.68} ${W + 10} ${H * 0.55} L${W - 8} ${H * 0.2} Q${W * 0.9} ${-H * 0.5} ${W * 0.1} ${-H * 0.62} Q${-W * 0.7} ${-H * 0.56} ${-W + 8} ${H * 0.2} Z`} fill={c} />);
    case 'larga': return g(<path d={`M${-W - 12} ${H * 0.7} C${-W - 26} ${-H * 1.73} ${W + 26} ${-H * 1.73} ${W + 12} ${H * 0.7} L${W - 8} ${H * 0.2} Q${W * 0.8} ${-H * 0.6} 0 ${-H * 0.6} Q${-W * 0.8} ${-H * 0.6} ${-W + 8} ${H * 0.2} Z`} fill={c} />);
    case 'rizado': return g(<g fill={c}>{Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={-W * 0.75 + i * W * 0.25} cy={-H * 0.68 - Math.sin((i / 6) * Math.PI) * 30} r={30} />)}</g>);
    case 'milei': return g(<g fill={c}>{Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={-W * 0.8 + i * W * 0.27} cy={-H * 0.66 - Math.sin((i / 6) * Math.PI) * 40 + (i % 2) * 10} r={34} />)}{[-1, 1].map((s) => <path key={s} d={`M${s * (W + 2)} -40 L${s * (W - 18)} -30 L${s * (W - 20)} ${H * 0.42} Q${s * (W - 4)} ${H * 0.4} ${s * (W + 4)} ${H * 0.2} Z`} />)}</g>);
    case 'kim': return <g><path d={`M${-W - 2} -16 C${-W} ${-H * 0.7} ${-W * 0.9} ${-H * 0.7} ${-W * 0.86} ${-H * 0.6} L${W * 0.86} ${-H * 0.6} C${W * 0.9} ${-H * 0.7} ${W} ${-H * 0.7} ${W + 2} -16 Z`} fill={c} opacity={0.28} /><path d={`M${-W * 0.92} ${-H * 0.56} C${-W * 1.0} ${-H * 1.5} ${W * 1.0} ${-H * 1.5} ${W * 0.92} ${-H * 0.56} Q${W * 0.3} ${-H * 0.66} ${-W * 0.1} ${-H * 0.6} Q${-W * 0.6} ${-H * 0.52} ${-W * 0.92} ${-H * 0.56}Z`} fill={c} /></g>;
    case 'peluca': return <g><path d={casquete(W, H, -H * 0.64, 26)} fill={c} />{[-0.5, 0, 0.5].map((t) => <path key={t} d={`M${W * t - 30} ${-H * 0.84} q30 -16 60 0`} stroke={k} strokeWidth={4} fill="none" opacity={0.5} />)}</g>;
    default: return null;
  }
};

export const Barbas: React.FC<{ fi: Ficha; W: number; H: number; j: number; dx: number }> = ({ fi, W, H, j, dx }) => {
  if (!fi.barba) return null;
  const c = fi.barbaC ?? fi.peloC, my = H * 0.5, mw = W * 0.34;
  const bigote = (gr = 1, cae = 0) => <path d={`M${dx - mw * 1.05 * gr} ${my - 2 + cae} Q${dx - mw * 0.6} ${my - 26 * gr} ${dx} ${my - 18 * gr} Q${dx + mw * 0.6} ${my - 26 * gr} ${dx + mw * 1.05 * gr} ${my - 2 + cae} Q${dx + mw * 0.5} ${my - 10} ${dx} ${my - 8} Q${dx - mw * 0.5} ${my - 10} ${dx - mw * 1.05 * gr} ${my - 2 + cae}Z`} fill={c} />;
  const mandibula = (bajo: number, punta = 0) => `M${-W - 1} 6 C${-W - 2} ${H * 0.62} ${-W * j - 6} ${H + bajo} ${dx * 0.3} ${H + bajo + punta} C${W * j + 6} ${H + bajo} ${W + 2} ${H * 0.62} ${W + 1} 6 L${W - 4} 6 C${W * 0.78} ${H * 0.42} ${W * 0.5 + dx} ${my - 30} ${dx + mw * 0.8} ${my - 22} L${dx - mw * 0.8} ${my - 22} C${-W * 0.5 + dx} ${my - 30} ${-W * 0.78} ${H * 0.42} ${-W + 4} 6 Z`;
  switch (fi.barba) {
    case 'sombra': return <path d={mandibula(2)} fill={c} opacity={0.22} />;
    case 'corta': return <g><path d={mandibula(8)} fill={c} />{bigote()}</g>;
    case 'completa': return <g><path d={mandibula(34, 10)} fill={c} />{bigote(1.05)}</g>;
    case 'larga': return <g><path d={mandibula(80, 30)} fill={c} /><path d={`M${dx - 30} ${H + 30} q10 40 0 80 M${dx + 26} ${H + 30} q-10 40 0 76`} stroke={tono(c, 0.8)} strokeWidth={4} fill="none" opacity={0.5} />{bigote(1.1)}</g>;
    case 'perilla': return <g>{bigote(0.9)}<path d={`M${dx - 30} ${my + 18} Q${dx} ${my + 8} ${dx + 30} ${my + 18} L${dx + 24} ${H + 12} Q${dx} ${H + 22} ${dx - 24} ${H + 12} Z`} fill={c} /></g>;
    case 'perilla_larga': return <g><path d={`M${dx - mw} ${my} Q${dx} ${my - 18} ${dx + mw} ${my}`} stroke={c} strokeWidth={6} fill="none" /><path d={`M${dx - 22} ${H - 14} Q${dx} ${H - 4} ${dx + 22} ${H - 14} Q${dx + 14} ${H + 60} ${dx + 2} ${H + 104} Q${dx - 14} ${H + 60} ${dx - 22} ${H - 14} Z`} fill={c} /></g>;
    case 'bigote': return bigote(1);
    case 'bigote_grueso': return bigote(1.25, 16);
    case 'bigote_fino': return <path d={`M${dx - mw * 0.7} ${my - 10} Q${dx} ${my - 20} ${dx + mw * 0.7} ${my - 10}`} stroke={c} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }
};

export const Lentes: React.FC<{ t: Gafas; W: number; ex: number; ey: number; dx: number }> = ({ t, W, ex, ey, dx }) => {
  const col = t === 'finas' ? '#8C8F96' : t === 'aviador' ? '#B8913A' : '#1B1D22';
  const sw = t === 'gruesas' ? 10 : t === 'finas' ? 3.5 : 5.5;
  const L = dx - ex, R = dx + ex;
  const lente = (cx: number) => t === 'redondas' ? <circle cx={cx} cy={ey} r={27} /> : t === 'aviador' ? <path d={`M${cx - 30} ${ey - 18} H${cx + 30} Q${cx + 32} ${ey + 26} ${cx} ${ey + 26} Q${cx - 32} ${ey + 26} ${cx - 30} ${ey - 18}Z`} /> : <rect x={cx - 31} y={ey - 22} width={62} height={t === 'sol' ? 42 : 40} rx={t === 'gruesas' ? 10 : 12} />;
  return (
    <g stroke={col} strokeWidth={sw} fill={t === 'sol' ? '#14161B' : t === 'aviador' ? 'rgba(120,90,40,.18)' : 'rgba(255,255,255,.12)'}>
      {lente(L)}{lente(R)}
      <path d={`M${L + 28} ${ey - 4} Q${dx} ${ey - 14} ${R - 28} ${ey - 4}`} fill="none" />
      <path d={`M${L - 31} ${ey - 6} L${-W + 2} ${ey - 2} M${R + 31} ${ey - 6} L${W - 2} ${ey - 2}`} fill="none" />
    </g>
  );
};

export const CEJAS: Record<Gesto, [number, number, number]> = { serio: [3, 0, -6], habla: [-2, 0, -8], enfado: [14, -8, 0], sorpresa: [-16, -14, -14], sonrisa: [-4, -2, -10], tension: [-12, 5, -4], duda: [0, 0, -6] };

const Cara: React.FC<{ fi: Ficha; W: number; H: number; gesto: Gesto; dx: number; f: number; mira: number; alza: number; voz?: number }> = ({ fi, W, H, gesto, dx, f, mira, alza: alzaVida, voz }) => {
  const ex = W * 0.4, ey = -6, my = H * 0.5, mw = W * 0.34;
  const piel = fi.piel, pielOsc = tono(piel, 0.78), linea = tono(piel, 0.62);
  const parp = parpado(f);
  let ry = { normales: 12, estrechos: 7, grandes: 15, caidos: 10 }[fi.ojos ?? 'normales'];
  if (gesto === 'sorpresa') ry += 6; if (gesto === 'enfado') ry -= 3; if (gesto === 'sonrisa') ry -= 2;
  ry = Math.max(3, ry) * parp;
  const pup = Math.min(9, ry + 1), px = mira * 6 + (dx / W) * 18;
  const cejaC = tono(fi.barbaC && fi.pelo.startsWith('calvo') ? fi.barbaC : fi.peloC, 0.85);
  const cw = fi.cejas ?? 9;
  const [ci, co, ca] = CEJAS[gesto];
  const ceja = (s: number, alza = 0) => { const cx = dx + s * ex, by = ey - 34 - alza - alzaVida * (s > 0 ? 1 : 0.8); return <path d={`M${cx - s * 26} ${by + co} Q${cx} ${by + ca} ${cx + s * 24} ${by + ci}`} stroke={cejaC} strokeWidth={cw + (gesto === 'enfado' ? 3 : 0)} fill="none" strokeLinecap="round" />; };
  const nz = { normal: 1, grande: 1.35, larga: 1.2, ancha: 1.15, pequena: 0.8 }[fi.nariz ?? 'normal'];
  const habla = gesto === 'habla' ? 1.5 + 18 * (voz ?? silabas(f)) : 0;
  const labio = fi.mujer ? '#B4535A' : tono(piel, 0.52);
  let boca: React.ReactNode;
  switch (gesto) {
    case 'habla': boca = <g><path d={`M${dx - mw * 0.78} ${my} Q${dx} ${my - 6} ${dx + mw * 0.78} ${my} Q${dx} ${my + habla * 2.2} ${dx - mw * 0.78} ${my}Z`} fill="#5A1E22" stroke={labio} strokeWidth={5} strokeLinejoin="round" />{habla > 5 && <path d={`M${dx - mw * 0.5} ${my - 1} H${dx + mw * 0.5}`} stroke="#fff" strokeWidth={Math.min(7, habla * 0.6)} />}</g>; break;
    case 'enfado': boca = <path d={`M${dx - mw} ${my + 12} Q${dx} ${my - 12} ${dx + mw} ${my + 12}`} stroke={labio} strokeWidth={9} fill="none" strokeLinecap="round" />; break;
    case 'sorpresa': boca = <ellipse cx={dx} cy={my + 6} rx={mw * 0.36} ry={22} fill="#5A1E22" stroke={labio} strokeWidth={5} />; break;
    case 'sonrisa': boca = <path d={`M${dx - mw * 1.05} ${my - 6} Q${dx} ${my + 40} ${dx + mw * 1.05} ${my - 6} Q${dx} ${my + 10} ${dx - mw * 1.05} ${my - 6}Z`} fill="#fff" stroke={labio} strokeWidth={6} strokeLinejoin="round" />; break;
    case 'tension': boca = <path d={`M${dx - mw} ${my} Q${dx - mw / 2} ${my - 7} ${dx} ${my} Q${dx + mw / 2} ${my + 7} ${dx + mw} ${my}`} stroke={labio} strokeWidth={7} fill="none" strokeLinecap="round" />; break;
    case 'duda': boca = <path d={`M${dx - mw} ${my + 4} Q${dx} ${my + 2} ${dx + mw} ${my - 9}`} stroke={labio} strokeWidth={7} fill="none" strokeLinecap="round" />; break;
    default: boca = <path d={`M${dx - mw} ${my} Q${dx} ${my + 5} ${dx + mw} ${my}`} stroke={labio} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }
  return (
    <g>
      {(fi.edad ?? 0) >= 1 && <path d={`M${dx - W * 0.36} ${H * 0.2} Q${dx - W * 0.46} ${H * 0.42} ${dx - W * 0.4} ${H * 0.6} M${dx + W * 0.36} ${H * 0.2} Q${dx + W * 0.46} ${H * 0.42} ${dx + W * 0.4} ${H * 0.6}`} stroke={linea} strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" />}
      {(fi.edad ?? 0) >= 2 && <path d={`M${dx - W * 0.4} ${-H * 0.5} q${W * 0.4} -10 ${W * 0.8} 0 M${dx - W * 0.3} ${-H * 0.42} q${W * 0.3} -8 ${W * 0.6} 0 M${dx - ex - 18} ${ey + 22} q18 8 36 0 M${dx + ex - 18} ${ey + 22} q18 8 36 0`} stroke={linea} strokeWidth={3.5} fill="none" opacity={0.45} strokeLinecap="round" />}
      {gesto === 'enfado' && <g fill="#E04A4A" opacity={0.22}><ellipse cx={dx - ex - 6} cy={H * 0.3} rx={28} ry={16} /><ellipse cx={dx + ex + 6} cy={H * 0.3} rx={28} ry={16} /></g>}
      {[-1, 1].map((s) => <g key={s}>
        <ellipse cx={dx + s * ex} cy={ey} rx={19} ry={ry} fill="#fff" />
        {ry > 3 && <circle cx={dx + s * ex + px} cy={ey + 1} r={pup * (gesto === 'sorpresa' ? 0.8 : 1)} fill={fi.ojosC ?? '#2E2118'} />}
        {ry > 3 && <circle cx={dx + s * ex + px + 3} cy={ey - 3} r={2.6} fill="#fff" />}
        {fi.ojos === 'caidos' && <path d={`M${dx + s * ex - 22} ${ey - ry + 2} Q${dx + s * ex} ${ey - ry - 6} ${dx + s * ex + 22} ${ey - ry + 4}`} stroke={pielOsc} strokeWidth={5} fill="none" />}
        {fi.mujer && <path d={`M${dx + s * (ex + 16)} ${ey - ry + 2} l${s * 9} -6`} stroke="#2A1E1A" strokeWidth={3.5} strokeLinecap="round" />}
      </g>)}
      {gesto === 'duda' ? <>{ceja(-1)}{ceja(1, 14)}</> : <>{ceja(-1)}{ceja(1)}</>}
      <path d={`M${dx - 1} ${ey + 4} Q${dx - 12 * nz} ${ey + 46 * nz} ${dx - 16 * nz} ${ey + 52 * nz} Q${dx - 2} ${ey + 62 * nz} ${dx + 15 * nz} ${ey + 52 * nz}`} stroke={linea} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {boca}
      {gesto === 'tension' && <path transform={`translate(0 ${(((f % 80) + 80) % 80) * 0.9})`} opacity={1 - suave((((f % 80) + 80) % 80 - 58) / 18)} d={`M${W * 0.78} ${-H * 0.42} q-10 18 0 26 q10 -8 0 -26Z`} fill="#BFE3F5" stroke="#7FB6D6" strokeWidth={2} />}
    </g>
  );
};

export const Gorros: React.FC<{ fi: Ficha; W: number; H: number }> = ({ fi, W, H }) => {
  const c = fi.gorroC;
  switch (fi.gorro) {
    case 'kepi': return <g><path d={`M${-W * 0.82} ${-H * 0.62} L${-W * 0.74} ${-H * 1.32} Q0 ${-H * 1.42} ${W * 0.74} ${-H * 1.32} L${W * 0.82} ${-H * 0.62} Z`} fill={c ?? '#5B5A3E'} /><rect x={-W * 0.82} y={-H * 0.78} width={W * 1.64} height={22} fill="#C8A85A" /><path d={`M${-W * 0.85} ${-H * 0.62} Q0 ${-H * 0.5} ${W * 0.85} ${-H * 0.62} Q0 ${-H * 0.38} ${-W * 0.85} ${-H * 0.62}Z`} fill="#1B1B1B" /></g>;
    case 'gorra_militar': return <g><path d={`M${-W - 4} ${-H * 0.56} L${-W * 0.92} ${-H * 1.22} Q0 ${-H * 1.32} ${W * 0.92} ${-H * 1.22} L${W + 4} ${-H * 0.56} Z`} fill={c ?? '#4F5B36'} /><path d={`M${-W - 8} ${-H * 0.58} Q0 ${-H * 0.46} ${W + 8} ${-H * 0.58} Q${W * 0.3} ${-H * 0.32} ${-W * 0.3} ${-H * 0.32} Q${-W - 8} ${-H * 0.4} ${-W - 8} ${-H * 0.58}Z`} fill={tono(c ?? '#4F5B36', 0.75)} /></g>;
    case 'gorra_policia': return <g><path d={`M${-W - 10} ${-H * 0.6} Q${-W - 20} ${-H * 1.3} 0 ${-H * 1.32} Q${W + 20} ${-H * 1.3} ${W + 10} ${-H * 0.6} Z`} fill={c ?? '#1D2B4F'} /><rect x={-W - 6} y={-H * 0.74} width={W * 2 + 12} height={20} fill="#fff" opacity={0.85} /><path d={`M${-W * 0.9} ${-H * 0.56} Q0 ${-H * 0.36} ${W * 0.9} ${-H * 0.56}Z`} fill="#111" /></g>;
    case 'boina': return <path d={`M${-W - 16} ${-H * 0.6} Q${-W - 30} ${-H * 1.38} ${W * 0.2} ${-H * 1.34} Q${W + 40} ${-H * 1.2} ${W + 12} ${-H * 0.62} Q0 ${-H * 0.5} ${-W - 16} ${-H * 0.6}Z`} fill={c ?? '#1B1B1B'} />;
    case 'casco_azul': return <g><path d={`M${-W - 16} ${-H * 0.42} C${-W - 20} ${-H * 1.5} ${W + 20} ${-H * 1.5} ${W + 16} ${-H * 0.42} Z`} fill={c ?? '#4B92DB'} /><rect x={-W - 22} y={-H * 0.5} width={W * 2 + 44} height={20} rx={10} fill={tono(c ?? '#4B92DB', 0.8)} /><path d={`M${-W * 0.3} ${-H * 1.0} q${W * 0.3} -16 ${W * 0.6} 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} /></g>;
    case 'casco_obra': return <g><path d={`M${-W - 6} ${-H * 0.5} C${-W - 10} ${-H * 1.5} ${W + 10} ${-H * 1.5} ${W + 6} ${-H * 0.5} Z`} fill={c ?? '#F2B21D'} /><rect x={-W - 26} y={-H * 0.56} width={W * 2 + 52} height={18} rx={9} fill={tono(c ?? '#F2B21D', 0.82)} /><rect x={-10} y={-H * 1.24} width={20} height={H * 0.66} rx={8} fill={tono(c ?? '#F2B21D', 1.18)} /></g>;
    case 'auriculares': return <g><path d={`M${-W - 10} -10 C${-W - 10} ${-H * 1.5} ${W + 10} ${-H * 1.5} ${W + 10} -10`} stroke="#2A2E38" strokeWidth={12} fill="none" /><rect x={-W - 26} y={-30} width={30} height={58} rx={12} fill="#2A2E38" /><rect x={W - 4} y={-30} width={30} height={58} rx={12} fill="#2A2E38" /><path d={`M${W + 6} 26 Q${W * 0.6} ${H * 0.6} ${W * 0.3} ${H * 0.52}`} stroke="#2A2E38" strokeWidth={5} fill="none" /></g>;
    case 'turbante': return <g><path d={`M${-W - 12} ${-H * 0.5} C${-W - 30} ${-H * 1.6} ${W + 30} ${-H * 1.6} ${W + 12} ${-H * 0.5} Q0 ${-H * 0.62} ${-W - 12} ${-H * 0.5}Z`} fill={c ?? '#1B1B1B'} /><path d={`M${-W} ${-H * 0.8} Q0 ${-H * 1.0} ${W} ${-H * 0.8} M${-W * 0.9} ${-H * 1.05} Q0 ${-H * 1.25} ${W * 0.9} ${-H * 1.05}`} stroke="#fff" strokeWidth={4} opacity={0.12} fill="none" /></g>;
    case 'panuelo': return <g><path d={`M${-W - 22} ${H * 0.1} C${-W - 44} ${-H * 1.75} ${W + 44} ${-H * 1.75} ${W + 22} ${H * 0.1} Q${W * 0.8} ${-H * 0.5} 0 ${-H * 0.6} Q${-W * 0.8} ${-H * 0.5} ${-W - 22} ${H * 0.1}Z`} fill={c ?? '#C2502E'} /><path d={`M${-W * 0.8} ${-H * 0.9} Q0 ${-H * 1.3} ${W * 0.8} ${-H * 0.9} M${-W * 0.6} ${-H * 1.15} Q0 ${-H * 1.45} ${W * 0.6} ${-H * 1.15}`} stroke="#F2C53D" strokeWidth={8} fill="none" opacity={0.8} /></g>;
    case 'kufiya': case 'ghutra': {
      const a = fi.gorro === 'kufiya' ? '#1B1B1B' : '#C8102E';
      const id = 'k' + fi.nombre.replace(/[^a-z]/gi, '');
      return <g><defs><pattern id={id} width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={16} height={16} fill="#F7F5EF" /><path d="M0 8 H16 M8 0 V16" stroke={a} strokeWidth={3} /></pattern></defs>
        <path d={`M${-W - 22} ${H * 1.4} L${-W - 30} -10 C${-W - 40} ${-H * 1.6} ${W + 40} ${-H * 1.6} ${W + 30} -10 L${W + 22} ${H * 1.4} L${W - 8} ${H * 0.3} Q${W - 4} ${-H * 0.5} 0 ${-H * 0.56} Q${-W + 4} ${-H * 0.5} ${-W + 8} ${H * 0.3} Z`} fill={`url(#${id})`} stroke={tono(a === '#1B1B1B' ? '#888888' : a, 0.9)} strokeWidth={2} />
        <path d={`M${-W - 8} ${-H * 0.7} Q0 ${-H * 0.92} ${W + 8} ${-H * 0.7}`} stroke="#121212" strokeWidth={18} fill="none" strokeLinecap="round" /></g>;
    }
    default: return null;
  }
};

/** Cabeza completa centrada en (0,0): unos ±120 de ancho y de -200 a +140 de alto. */
export const Cabeza: React.FC<{ fi: Ficha; gesto?: Gesto; giro?: number; f?: number; mira?: number; alza?: number; pelo?: number; voz?: number; esc?: number }> = ({ fi, gesto = 'serio', giro = 0, f = 0, mira = 0, alza = 0, pelo = 0, voz, esc }) => {
  if (useNatural()) return <CabezaN {...{ fi, gesto, giro, f, mira, alza, pelo, voz, esc }} />;
  const [W, H, j] = CARAS[fi.cara ?? 'oval'];
  const dx = giro * W * 0.22;
  const orejaG = fi.orejas === 'grandes';
  const tapa = ['bob', 'media', 'larga', 'peluca'].includes(fi.pelo) || fi.gorro === 'kufiya' || fi.gorro === 'ghutra' || fi.gorro === 'panuelo';
  const sinOrejas = tapa || fi.gorro === 'auriculares';
  return (
    <g>
      <g transform={`rotate(${pelo} 0 ${-H})`}><PeloAtras fi={fi} W={W} H={H} /></g>
      <rect x={-W * 0.42} y={H * 0.6} width={W * 0.84} height={128} fill={tono(fi.piel, 0.86)} />
      {!sinOrejas && [-1, 1].map((s) => { const k = 1 - Math.max(0, s * giro) * 0.6; return <g key={s}><ellipse cx={s * (W + 2 - (1 - k) * 8)} cy={10} rx={(orejaG ? 23 : 16) * k} ry={orejaG ? 36 : 27} fill={tono(fi.piel, 0.94)} /><path d={`M${s * (W + 6)} -4 q${s * 6} 14 0 28`} stroke={tono(fi.piel, 0.7)} strokeWidth={4} fill="none" opacity={k} /></g>; })}
      <path d={cabezaD(W, H, j)} fill={fi.piel} />
      <path d={`M${W * 0.2} ${-H * 0.9} C${W * 0.9} ${-H * 0.7} ${W * 1.02} ${H * 0.3} ${W * 0.5} ${H * 0.86} C${W * 0.9} ${H * 0.3} ${W * 0.86} ${-H * 0.5} ${W * 0.2} ${-H * 0.9}Z`} fill="#000" opacity={0.05} />
      {fi.extras?.includes('mancha') && <path d={`M${-W * 0.1} ${-H * 1.0} q30 -14 52 6 q10 22 -12 34 q-8 18 -30 6 q-24 -6 -26 -24 q-2 -16 16 -22Z`} fill="#B5585A" opacity={0.75} />}
      {!fi.sinCara && <Cara fi={fi} W={W} H={H} gesto={gesto} dx={dx} f={f} mira={mira} alza={alza} voz={voz} />}
      <Barbas fi={fi} W={W} H={H} j={j} dx={dx} />
      {!fi.sinCara && fi.barba && fi.barba !== 'sombra' && fi.barba !== 'bigote_fino' && (gesto === 'habla' || gesto === 'sorpresa') && <ellipse cx={dx} cy={H * 0.5 + 8} rx={W * 0.12} ry={gesto === 'habla' ? 2 + 14 * (voz ?? silabas(f)) : 16} fill="#5A1E22" />}
      <PeloDelante fi={fi} W={W} H={H} dx={dx} />
      {!fi.sinCara && fi.gafas && <Lentes t={fi.gafas} W={W} ex={W * 0.4} ey={-6} dx={dx} />}
      {fi.extras?.includes('pendientes') && [-1, 1].map((s) => <circle key={s} cx={s * (W + 2)} cy={46} r={8} fill="#E8D9A8" />)}
      {fi.extras?.includes('brillante') && <g transform={`translate(${W + 6} 40)`}><circle r={10} fill="#E9F4FB" stroke="#9FB4C4" strokeWidth={2} /><path transform={`rotate(${f * 1.5}) scale(${0.55 + 0.6 * Math.abs(Math.sin(f / 13))})`} d="M0 -17 L4 -4 L17 0 L4 4 L0 17 L-4 4 L-17 0 L-4 -4Z" fill="#fff" /></g>}
      <Gorros fi={fi} W={W} H={H} />
      {fi.extras?.includes('puro') && <g transform={`translate(${dx + W * 0.3} ${H * 0.5 + 4}) rotate(14)`}><rect x={0} y={-8} width={90} height={16} rx={6} fill="#6B4423" /><rect x={84} y={-8} width={10} height={16} rx={4} fill="#C9C1B4" /><path d={`M98 -10 q16 -20 4 -40 q-10 -20 6 -40`} stroke="#B9C2D0" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" /></g>}
    </g>
  );
};

// ── Cazadora de parches y cadenas (vestuario de parodia; parches inventados, sin marcas ni letras) ─────────
const Parches: React.FC<{ k: number; abajo: number }> = ({ k, abajo }) => (
  <g>
    <g transform={`translate(${146 * k} 288) scale(${k})`}><circle r={42} fill="#F7F7F5" /><circle r={36} fill="#1C6E8C" /><path d="M-26 12 Q-8 -30 28 -14 Q10 -6 14 6 Q26 10 20 20 Q0 28 -26 12Z" fill="#DDE8EE" /><circle cx={6} cy={-6} r={3.5} fill="#101114" /></g>
    {abajo > 440 && <g transform={`translate(${134 * k} 402) scale(${k})`}><circle r={44} fill="#F7F7F5" /><circle r={38} fill="#F2B21D" /><path d="M-38 0 H38 M0 -38 V38 M-28 -26 Q-8 0 -28 26 M28 -26 Q8 0 28 26" stroke="#5B2C83" strokeWidth={4} fill="none" /></g>}
    <g transform={`translate(${-146 * k} 288) scale(${k})`}><path d="M0 -42 L12 -14 L42 -12 L18 6 L28 36 L0 18 L-28 36 L-18 6 L-42 -12 L-12 -14Z" fill="#D6304A" stroke="#F7F7F5" strokeWidth={5} strokeLinejoin="round" /></g>
    {abajo > 440 && <g transform={`translate(${-138 * k} 402) scale(${k})`}><path d="M-36 -30 H36 V6 Q36 32 0 44 Q-36 32 -36 6Z" fill="#8A1C2B" stroke="#F7F7F5" strokeWidth={5} /><path d="M8 -24 L-16 10 H-2 L-8 34 L18 -2 H4Z" fill="#F2C53D" /></g>}
    <g transform={`translate(${212 * k} 368) scale(${k * 0.8})`}><polygon points={Array.from({ length: 24 }).map((_, i) => { const a = (i * Math.PI) / 12, q = i % 2 ? 24 : 34; return `${(Math.cos(a) * q).toFixed(1)},${(Math.sin(a) * q).toFixed(1)}`; }).join(' ')} fill="#F2B21D" /><circle r={18} fill="#E4702A" /></g>
  </g>
);
const Cadenas: React.FC<{ k: number }> = ({ k }) => {
  const vuelta = (rx: number, ry: number, n: number, r: number, col: string) => Array.from({ length: n }).map((_, i) => { const t = (i / (n - 1)) * Math.PI; const x = -Math.cos(t) * rx * k, y = 184 + Math.sin(t) * ry; const rot = (Math.atan2(Math.cos(t) * ry, Math.sin(t) * rx * k) * 180) / Math.PI; return <ellipse key={`${rx}-${i}`} cx={x} cy={y} rx={r} ry={r * 0.62} transform={`rotate(${rot} ${x} ${y})`} fill={col} stroke="#8D98A5" strokeWidth={2} />; });
  return <g>
    {vuelta(92, 178, 25, 12 * k, '#DCE4EA')}{vuelta(78, 116, 19, 11 * k, '#F2F6F8')}{vuelta(64, 62, 13, 11 * k, '#DCE4EA')}
    <g transform={`translate(0 300) scale(${k})`}><ellipse rx={34} ry={24} fill="#EEF3F6" stroke="#8D98A5" strokeWidth={3} /><ellipse rx={24} ry={15} fill="#B5323F" /><path d="M-14 -5 Q0 -12 14 -5" stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} /></g>
    <g transform={`translate(0 388) scale(${k})`}><rect x={-42} y={-34} width={84} height={92} rx={8} fill="#EEF3F6" stroke="#8D98A5" strokeWidth={3} />{Array.from({ length: 20 }).map((_, i) => <circle key={i} cx={-33 + (i % 5) * 16.5} cy={-24 + Math.floor(i / 5) * 24} r={2.6} fill="#fff" stroke="#B9C6D0" />)}<ellipse cy={2} rx={19} ry={24} fill="#D9A93A" /><path d="M-26 46 Q-24 24 0 24 Q24 24 26 46Z" fill="#C08F26" /><path d="M-8 -2 h3 M5 -2 h3 M-7 12 Q0 17 7 12" stroke="#7A5716" strokeWidth={3} strokeLinecap="round" fill="none" /></g>
  </g>;
};

// ── Ropa (torso) ──────────────────────────────────────────────────────────────────────────────────────
/** Torso desde el cuello (y=170) hasta `abajo`, con hombros de ±sw. */
export const Torso: React.FC<{ fi: Ficha; sw?: number; abajo?: number; cuelga?: number; talle?: boolean }> = ({ fi, sw = 235, abajo = 470, cuelga = 0, talle }) => {
  const t = <TorsoPlano {...{ fi, sw, abajo, cuelga }} />;
  return useNatural() ? <TorsoN {...{ fi, sw, abajo, talle }} pin={fi.extras?.includes('pin') ? <Bandera pais={fi.pais} w={26} /> : undefined}>{t}</TorsoN> : t;
};
const TorsoPlano: React.FC<{ fi: Ficha; sw?: number; abajo?: number; cuelga?: number }> = ({ fi, sw = 235, abajo = 470, cuelga = 0 }) => {
  const k = sw / 235;
  const c = fi.trajeC ?? '#1E2A4A', osc = tono(c, 0.78), cl = tono(c, 1.15);
  const hombros = `M${-sw} ${abajo} L${-sw} ${330} Q${-sw + 3} ${225} ${-120 * k} ${192} Q${-60 * k} 176 0 176 Q${60 * k} 176 ${120 * k} 192 Q${sw - 3} 225 ${sw} 330 L${sw} ${abajo} Z`;
  const cuelloV = <path d={`M${-62 * k} 180 L0 ${300} L${62 * k} 180 Q0 166 ${-62 * k} 180Z`} fill={fi.camisaC ?? '#F7F7F5'} />;
  const corbata = (col: string) => col === 'pajarita' ? <g fill="#1F3A8A"><path d={`M0 200 L-40 182 L-40 222 Z M0 200 L40 182 L40 222 Z`} /><circle cx={0} cy={200} r={10} />{[[-28, 196], [24, 206], [-20, 212], [30, 190]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff" />)}</g>
    : col === 'ninguna' ? null : <g fill={col}><path d="M-17 188 L17 188 L12 214 L-12 214Z" /><path d={`M-12 212 L12 212 L24 300 L0 326 L-24 300 Z`} /><path d="M-12 212 L12 212 L20 300" stroke={tono(col, 0.75)} strokeWidth={3} fill="none" /></g>;
  const solapas = <g fill={osc}><path d={`M${-62 * k} 180 L${-108 * k} 198 L${-70 * k} 300 L${-26 * k} 352 L0 300Z`} /><path d={`M${62 * k} 180 L${108 * k} 198 L${70 * k} 300 L${26 * k} 352 L0 300Z`} /></g>;
  const botones = (x = 0, y0 = 380, n = 3, col = osc) => Array.from({ length: n }).map((_, i) => y0 + i * 50 < abajo - 10 && <circle key={i} cx={x} cy={y0 + i * 50} r={7} fill={col} />);
  const medallas = fi.extras?.includes('medallas') && <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={60 * k + i * 22} y={250} width={18} height={12} fill={['#C8102E', '#F2C53D', '#1F45B8', '#1E8E3E'][i]} />)}{[0, 1, 2].map((i) => <circle key={i} cx={70 * k + i * 26} cy={290} r={10} fill="#C8A85A" stroke="#8A6A2A" strokeWidth={2} />)}</g>;
  const pin = fi.extras?.includes('pin') && <g transform={`translate(${-120 * k} 250)`}><Bandera pais={fi.pais} w={34} /></g>;
  switch (fi.ropa) {
    case 'traje': case 'gala': return <g><path d={hombros} fill={c} />{cuelloV}{corbata(fi.corbata ?? '#8A1C2B')}{solapas}<path d={`M0 300 V${abajo}`} stroke={osc} strokeWidth={3} />{botones(-14, 400, 2)}{fi.ropa === 'gala' && [-1, 1].map((s) => <rect key={s} x={s > 0 ? sw - 70 * k : -sw + 10 * k} y={214} width={60 * k} height={16} rx={6} fill="#C8A85A" />)}{medallas}{pin}</g>;
    case 'traje_mujer': return <g><path d={hombros} fill={c} /><path d={`M${-70 * k} 180 Q0 268 ${70 * k} 180`} fill={fi.camisaC ?? tono(fi.piel, 0.92)} /><path d={`M${-70 * k} 180 Q0 268 ${70 * k} 180`} fill="none" stroke={osc} strokeWidth={10} /><path d={`M0 254 V${abajo}`} stroke={osc} strokeWidth={3} />{botones(0, 300, 4, cl)}{fi.extras?.includes('perlas') && Array.from({ length: 13 }).map((_, i) => { const t = (i / 12) * Math.PI; return <circle key={i} cx={-60 * k * Math.cos(t)} cy={188 + Math.sin(t) * 52} r={7} fill="#F4EFE6" stroke="#CFC6B5" />; })}{pin}</g>;
    case 'militar': return <g><path d={hombros} fill={c} /><path d={`M${-50 * k} 178 L0 226 L${50 * k} 178`} fill="none" stroke={osc} strokeWidth={10} />{[-1, 1].map((s) => <g key={s}><rect x={s > 0 ? 50 * k : -150 * k} y={262} width={100 * k} height={70} rx={8} fill={osc} /><rect x={s > 0 ? 50 * k : -150 * k} y={262} width={100 * k} height={22} rx={6} fill={tono(c, 0.7)} /><rect x={s > 0 ? sw - 90 * k : -sw + 10 * k} y={204} width={80 * k} height={18} rx={6} fill={tono(c, 0.7)} /></g>)}<path d={`M0 226 V${abajo}`} stroke={osc} strokeWidth={4} />{botones(0, 270, 4)}{medallas}</g>;
    case 'cazadora': return <g><path d={hombros} fill={c} /><path d={`M${-66 * k} 180 Q0 262 ${66 * k} 180 L${40 * k} ${abajo} H${-40 * k} Z`} fill="#101114" />
      <path d={`M${-66 * k} 176 L${-108 * k} 196 L${-84 * k} 262 L${-44 * k} ${abajo} M${66 * k} 176 L${108 * k} 196 L${84 * k} 262 L${44 * k} ${abajo}`} stroke={cl} strokeWidth={9 * k} fill="none" strokeLinejoin="round" />
      <path d={`M${-sw * 0.92} 300 Q${-sw * 0.8} 250 ${-sw * 0.62} 226 M${sw * 0.92} 300 Q${sw * 0.8} 250 ${sw * 0.62} 226`} stroke="#fff" strokeWidth={7 * k} opacity={0.18} fill="none" strokeLinecap="round" />
      <Parches k={k} abajo={abajo} />{fi.extras?.includes('cadenas') && <g transform={`rotate(${cuelga} 0 150)`}><Cadenas k={k} /></g>}</g>;
    case 'mao': return <g><path d={hombros} fill={c} /><path d={`M${-56 * k} 172 Q0 160 ${56 * k} 172 L${50 * k} 206 Q0 214 ${-50 * k} 206 Z`} fill={osc} /><path d={`M0 210 V${abajo}`} stroke={osc} strokeWidth={4} />{botones(0, 250, 5, osc)}{[-1, 1].map((s) => <rect key={s} x={s > 0 ? 50 * k : -146 * k} y={270} width={96 * k} height={64} rx={8} fill="none" stroke={osc} strokeWidth={4} />)}</g>;
    case 'sudadera': case 'jersey': return <g><path d={hombros} fill={c} /><path d={`M${-64 * k} 178 Q0 236 ${64 * k} 178`} fill={tono(fi.piel, 0.88)} stroke={osc} strokeWidth={14} />{fi.ropa === 'jersey' && <path d={`M${-40 * k} 182 Q0 214 ${40 * k} 182 L${30 * k} 200 Q0 220 ${-30 * k} 200Z`} fill="#F7F7F5" />}</g>;
    case 'camisa': return <g><path d={hombros} fill={fi.trajeC ?? '#F2F4F7'} /><path d={`M${-50 * k} 178 L0 250 L${50 * k} 178 L${70 * k} 206 L0 270 L${-70 * k} 206Z`} fill={tono(fi.trajeC ?? '#F2F4F7', 0.88)} /><path d={`M0 260 V${abajo}`} stroke={tono(fi.trajeC ?? '#F2F4F7', 0.75)} strokeWidth={3} />{botones(0, 300, 3, tono(fi.trajeC ?? '#F2F4F7', 0.7))}</g>;
    case 'chaleco': return <g><path d={hombros} fill={fi.camisaC ?? '#F2F4F7'} /><path d={`M${-sw * 0.8} ${abajo} L${-sw * 0.8} 260 Q${-sw * 0.6} 196 ${-60 * k} 190 L0 330 L${60 * k} 190 Q${sw * 0.6} 196 ${sw * 0.8} 260 L${sw * 0.8} ${abajo}Z`} fill={c} />{fi.extras?.includes('chaleco_prensa') && <rect x={-sw * 0.6} y={360} width={sw * 1.2} height={60} rx={8} fill="#fff" opacity={0.9} />}{fi.extras?.includes('cruz_roja') && <g transform="translate(-90 300)"><rect x={-30} y={-30} width={60} height={60} rx={8} fill="#fff" /><rect x={-8} y={-22} width={16} height={44} fill="#E1251B" /><rect x={-22} y={-8} width={44} height={16} fill="#E1251B" /></g>}</g>;
    case 'toga': return <g><path d={`M${-sw - 20} ${abajo} L${-sw - 10} 320 Q${-sw} 212 ${-110 * k} 188 Q0 168 ${110 * k} 188 Q${sw} 212 ${sw + 10} 320 L${sw + 20} ${abajo}Z`} fill={c} />{[-1, 1].map((s) => <path key={s} d={`M${s * 70 * k} 190 L${s * 90 * k} ${abajo}`} stroke={cl} strokeWidth={22 * k} />)}<path d={`M-40 180 L0 196 L40 180 L32 300 Q0 316 -32 300 Z`} fill="#fff" /><path d="M-30 220 H30 M-30 250 H30 M-28 280 H28" stroke="#DADDE3" strokeWidth={3} /></g>;
    case 'habito': return <g><path d={hombros} fill="#F2EFE8" /><path d={`M${-sw} ${abajo} L${-sw} 330 Q${-sw + 3} 225 ${-120 * k} 192 L${-40 * k} 182 L${-70 * k} ${abajo} Z M${sw} ${abajo} L${sw} 330 Q${sw - 3} 225 ${120 * k} 192 L${40 * k} 182 L${70 * k} ${abajo} Z`} fill="#1B1B1B" /><path d={`M${-100 * k} 180 Q0 230 ${100 * k} 180 Q0 150 ${-100 * k} 180Z`} fill="#1B1B1B" /></g>;
    case 'sotana': return <g><path d={hombros} fill="#16171B" /><path d={`M${-40 * k} 176 Q0 168 ${40 * k} 176 L${36 * k} 196 Q0 202 ${-36 * k} 196Z`} fill="#F7F7F5" /><path d={`M0 200 V${abajo}`} stroke="#2A2C33" strokeWidth={4} />{botones(0, 230, 6, '#2A2C33')}</g>;
    case 'gola': return <g><path d={hombros} fill={c ?? '#1B1B1B'} />{Array.from({ length: 18 }).map((_, i) => { const a = Math.PI * (i / 17); return <ellipse key={i} cx={-Math.cos(a) * 92 * k} cy={190 + Math.sin(a) * 18} rx={24} ry={30} fill="#F7F5EE" stroke="#D7D2C4" strokeWidth={2} />; })}<path d={`M0 230 V${abajo}`} stroke={osc} strokeWidth={4} /></g>;
    case 'casaca': return <g><path d={hombros} fill={c} /><path d={`M-34 178 L0 190 L34 178 L26 286 Q0 300 -26 286 Z`} fill="#F7F5EE" /><path d="M-24 210 Q0 222 24 210 M-22 240 Q0 252 22 240" stroke="#D7D2C4" strokeWidth={3} fill="none" />{[-1, 1].map((s) => <path key={s} d={`M${s * 40} 180 L${s * 80 * k} ${abajo}`} stroke={fi.camisaC ?? '#C8A85A'} strokeWidth={8} />)}{[-1, 1].map((s) => Array.from({ length: 4 }).map((_, i) => <circle key={s + '' + i} cx={s * 64 * k} cy={300 + i * 44} r={7} fill="#C8A85A" />))}</g>;
    case 'madiba': { const id = 'mad' + fi.nombre.length; return <g><defs><pattern id={id} width={60} height={60} patternUnits="userSpaceOnUse"><rect width={60} height={60} fill={c} /><path d="M10 10 l12 12 l-12 12 l-12 -12Z M40 40 l10 10 l-10 10 l-10 -10Z" fill="#E7B53C" /><circle cx={45} cy={15} r={6} fill="#2E5F9E" /><circle cx={15} cy={45} r={5} fill="#B5553A" /></pattern></defs><path d={hombros} fill={`url(#${id})`} /><path d={`M${-50 * k} 178 L0 240 L${50 * k} 178 L${66 * k} 200 L0 256 L${-66 * k} 200Z`} fill={osc} /></g>; }
    case 'manto': return <g><path d={hombros} fill={tono(fi.piel, 0.92)} /><path d={`M${-sw} ${abajo} L${-sw} 330 Q${-sw + 3} 225 ${-120 * k} 192 Q${-40 * k} 176 ${10 * k} 190 L${sw * 0.7} ${abajo} Z`} fill="#F4F1E6" /><path d={`M${-80 * k} 200 L${sw * 0.5} ${abajo}`} stroke="#DCD6C4" strokeWidth={6} /></g>;
    case 'kurta': return <g><path d={hombros} fill={fi.camisaC ?? '#F4F1E6'} /><path d={`M${-sw * 0.82} ${abajo} L${-sw * 0.82} 250 Q${-sw * 0.66} 196 ${-48 * k} 186 L${-20 * k} ${abajo}Z M${sw * 0.82} ${abajo} L${sw * 0.82} 250 Q${sw * 0.66} 196 ${48 * k} 186 L${20 * k} ${abajo}Z`} fill={c} /><path d={`M${-40 * k} 172 Q0 164 ${40 * k} 172 L${36 * k} 194 Q0 200 ${-36 * k} 194Z`} fill={tono(fi.camisaC ?? '#F4F1E6', 0.92)} />{botones(-34 * k, 260, 4, cl)}</g>;
    case 'thobe': return <g><path d={hombros} fill="#FAFAF7" /><path d={`M${-30 * k} 176 Q0 168 ${30 * k} 176 L${26 * k} 260 L${-26 * k} 260Z`} fill="#EEEDE8" />{c && fi.trajeC && <path d={`M${-sw} ${abajo} L${-sw} 330 Q${-sw + 3} 225 ${-120 * k} 192 L${-60 * k} 190 L${-90 * k} ${abajo}Z M${sw} ${abajo} L${sw} 330 Q${sw - 3} 225 ${120 * k} 192 L${60 * k} 190 L${90 * k} ${abajo}Z`} fill={c} />}{fi.trajeC && [-1, 1].map((s) => <path key={s} d={`M${s * 60 * k} 190 L${s * 90 * k} ${abajo}`} stroke="#C8A85A" strokeWidth={6} />)}</g>;
    case 'tunica': return <g><path d={hombros} fill={c} /><path d={`M${-70 * k} 180 Q0 250 ${70 * k} 180`} fill={tono(c, 0.8)} /><path d={`M${-70 * k} 180 Q0 250 ${70 * k} 180`} fill="none" stroke="#C8A85A" strokeWidth={8} /></g>;
  }
};

// ── Manos y brazos ────────────────────────────────────────────────────────────────────────────────────
/** Mano con dedos articulados. `saca` extiende el índice (0-1), `dedo` lo gira por la base y la punta, `abre` separa los dedos. */
const Mano: React.FC<{ x: number; y: number; piel: string; tipo?: 'puno' | 'abierta' | 'dedo'; rot?: number; s?: number; saca?: number; dedo?: [number, number]; abre?: number; tamb?: number }> = ({ x, y, piel, tipo = 'puno', rot = 0, s = 1, saca = 1, dedo = [0, 0], abre = 0, tamb }) => useNatural() ? <ManoN {...{ x, y, piel, tipo, rot, s, saca, dedo, abre, tamb }} /> : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {tipo === 'abierta' && [-24, -8, 8, 24].map((dx, i) => <rect key={i} x={dx - 7} y={-62 + Math.abs(dx) * 0.4} width={15} height={48} rx={7} fill={piel} transform={`rotate(${(dx / 24) * abre} ${dx} -16)`} />)}
    {tipo === 'dedo' && saca > 0.02 && <g transform={`rotate(${dedo[0]} 0 -22) translate(0 ${(1 - saca) * 40})`}>
      <g transform={`rotate(${dedo[1]} 0 -48)`}><rect x={-8} y={-78} width={16} height={38} rx={8} fill={piel} /><path d="M-3.5 -71 Q0 -75 3.5 -71" stroke={tono(piel, 0.82)} strokeWidth={2.5} fill="none" strokeLinecap="round" /></g>
      <rect x={-8} y={-56} width={16} height={36} rx={8} fill={piel} />
    </g>}
    <rect x={-30} y={-30} width={60} height={56} rx={22} fill={piel} />
    {tipo === 'abierta' && <rect x={-48} y={-14} width={34} height={16} rx={8} fill={piel} transform={`rotate(${-30 + abre * 0.7} -30 -6)`} />}
    {tamb === undefined ? <path d="M-16 -8 H16" stroke={tono(piel, 0.75)} strokeWidth={3} opacity={0.6} />
      : [-21, -7, 7, 21].map((dx, i) => <rect key={i} x={dx - 7} y={6 - Math.max(0, Math.sin(tamb - i * 0.9)) * 9} width={14} height={24} rx={7} fill={piel} stroke={tono(piel, 0.8)} strokeWidth={2} />)}
  </g>
);
const Brazo: React.FC<{ pts: [number, number][]; c: string; g?: number; puno?: string }> = ({ pts, c, g = 64, puno }) => useNatural() ? <BrazoN {...{ pts, c, g, puno }} /> : (
  <path d={`M${pts.map((p) => p.join(' ')).join(' L')}`} stroke={c} strokeWidth={g} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);
const mangaColor = (fi: Ficha) => ({ habito: '#1B1B1B', sotana: '#16171B', manto: '#F4F1E6', thobe: '#FAFAF7', camisa: fi.trajeC ?? '#F2F4F7', chaleco: fi.camisaC ?? '#F2F4F7', kurta: fi.camisaC ?? '#F4F1E6' } as Record<string, string>)[fi.ropa] ?? tono(fi.trajeC ?? '#1E2A4A', 0.92);

// ── Accesorios de pose ────────────────────────────────────────────────────────────────────────────────
export const Atril: React.FC<{ c?: string; emblema?: string }> = ({ c = P.navy, emblema }) => useNatural() ? <AtrilN c={c} emblema={emblema ? <g transform="translate(-60 470)"><Bandera pais={emblema} w={120} /></g> : undefined} /> : (
  <g>
    <path d="M-200 330 L200 330 L170 900 L-170 900 Z" fill={c} />
    <path d="M-214 300 L214 300 L200 340 L-200 340 Z" fill={tono(c, 1.25)} />
    <path d="M-160 380 L160 380 L140 860 L-140 860 Z" fill={tono(c, 0.85)} />
    {emblema ? <g transform="translate(-60 470)"><Bandera pais={emblema} w={120} /></g> : <circle cx={0} cy={520} r={56} fill="none" stroke={tono(c, 1.4)} strokeWidth={6} />}
    {[-1, 1].map((s) => <g key={s}><path d={`M${s * 40} 300 Q${s * 50} 220 ${s * 26} 150`} stroke="#2A2E38" strokeWidth={7} fill="none" /><rect x={s * 26 - 12} y={120} width={24} height={44} rx={12} fill="#2A2E38" transform={`rotate(${s * -14} ${s * 26} 150)`} /></g>)}
  </g>
);
const MesaNegociacion: React.FC<{ fi: Ficha }> = ({ fi }) => (
  <g>
    <rect x={-360} y={378} width={720} height={182} fill="#5C3B22" />
    <rect x={-360} y={360} width={720} height={30} rx={6} fill="#7A5232" />
    <rect x={-300} y={366} width={190} height={12} rx={3} fill="#FBFAF6" transform="rotate(-4 -205 372)" />
    <rect x={-290} y={352} width={170} height={12} rx={3} fill="#E9E5DA" transform="rotate(-8 -205 358)" />
    <g transform="translate(240 320)"><rect x={-26} y={-60} width={52} height={86} rx={8} fill="rgba(200,225,245,.55)" stroke="#9FB8CC" strokeWidth={3} /><rect x={-22} y={-20} width={44} height={42} rx={6} fill="rgba(140,190,230,.45)" /></g>
    <path d="M150 368 Q150 300 110 270" stroke="#2A2E38" strokeWidth={6} fill="none" /><rect x={92} y={250} width={22} height={36} rx={11} fill="#2A2E38" transform="rotate(-40 103 268)" />
    <g transform="translate(-120 396)"><path d="M0 0 L240 0 L220 70 L20 70 Z" fill="#F7F5EE" /><path d="M0 0 L240 0 L236 14 L4 14 Z" fill="#D9D4C6" /></g>
    <g transform="translate(-330 300)"><rect x={0} y={0} width={6} height={70} fill="#8E97A6" /><Bandera pais={fi.pais} w={66} x={6} y={0} /></g>
  </g>
);

// ── Persona completa ──────────────────────────────────────────────────────────────────────────────────
export const CAJAS: Record<Pose, [number, number, number, number]> = {
  busto: [-300, -330, 600, 800], atril: [-340, -330, 680, 1250], mesa: [-360, -330, 720, 890], cuerpo: [-340, -330, 680, 1300],
  bandera: [-430, -400, 860, 870], saluda: [-340, -330, 760, 1300], senala: [-340, -330, 680, 1300], brazos: [-340, -330, 680, 1300],
  camina: [-340, -330, 680, 1300], aplaude: [-340, -330, 680, 1300], saludo: [-340, -330, 680, 1300],
};

type PersonaProps = {
  fi: Ficha; pose?: Pose; gesto?: Gesto; giro?: number; f?: number; mira?: number; atrilC?: string; atrilEmblema?: string;
  /** Desfase en fotogramas para que dos figuras del mismo plano no se muevan a la vez. */
  fase?: number;
  /** Cuánto se mueve: 1 normal, 0 quieta, 1,5 muy expresiva. */
  energia?: number;
  /** Apertura de la boca (0-1) sacada del volumen de la voz real; sin ella, habla con un patrón de sílabas. */
  voz?: number;
};
const red = (v: number) => Math.round(v * 100) / 100;

export const Persona: React.FC<PersonaProps> = ({ fi, pose = 'busto', gesto = 'serio', giro = 0, f: fo = 0, mira = 0, atrilC, atrilEmblema, fase = 0, energia = 1, voz }) => {
  const f = fo + fase, e = energia, nat = useNatural();
  const puno = ['traje', 'gala'].includes(fi.ropa) ? fi.camisaC ?? '#F4F3EF' : undefined;
  const piel = fi.piel, manga = mangaColor(fi), manga2 = tono(manga, 0.95);
  const v = cuerpoVivo(f, gesto, e), tarde = (n: number) => cuerpoVivo(f - n, gesto, e);
  const ciclo = (n: number) => ((f % n) + n) % n;
  const base = pose === 'busto' || pose === 'bandera' || pose === 'atril' ? 470 : pose === 'mesa' ? 400 : 930;
  const inclina = pose === 'saluda' ? 0 : v.balanceo * (base === 930 ? 0.5 : 1);
  // El tronco se inclina y respira con los pies (o el borde inferior) clavados; todo lo que cuelga de él va dentro del mismo grupo.
  const tronco = `translate(0 ${base}) skewX(${red(inclina)}) scale(1 ${red(1000 + v.respira * (base === 930 ? 1.6 : 4)) / 1000}) translate(0 ${-base})`;
  const cabeza = <g transform={`translate(0 ${red(v.asiente * 0.6)}) rotate(${red(v.ladea + v.asiente * 0.12)} 0 150)`}><Cabeza fi={fi} gesto={gesto} giro={giro + v.giro} f={f} mira={mira + v.mira} alza={v.ceja} pelo={red((tarde(7).giro - v.giro) * 22 + (tarde(7).ladea - v.ladea) * 0.9)} voz={voz} esc={base === 930 ? 0.78 : 0.87} /></g>;
  const cuelga = red((Math.sin(f / 13) * 1.3 + tarde(5).golpe * 2.6) * e);

  if (pose === 'busto' || pose === 'bandera') {
    let mano: React.ReactNode = null;
    // La mano entra desde abajo, acompaña y se retira: el antebrazo manda y los dedos llegan tarde.
    const antebrazo = (x: number, y: number, el: React.ReactNode) => <g key={x}><Brazo pts={[[x + Math.sign(x) * 34, 540], [x + Math.sign(x) * 6, y + 44]]} c={manga} puno={puno} g={70} />{el}</g>;
    if (gesto === 'habla') {
      const u = ciclo(240), s = tramo(u, 4, 16, 196, 20), y = mezcla(610, 372, s) + v.golpe * 26, x = 184 + Math.sin(f / 17) * 9 * e;
      mano = s > 0.01 && antebrazo(x, y, <Mano x={x} y={y} piel={piel} tipo="abierta" rot={-6 + (Math.sin(f / 11) * 7 - tarde(3).golpe * 16) * e} abre={8 + (Math.sin((f - 6) / 11) * 5 + tarde(6).golpe * 9) * e} />);
    } else if (gesto === 'enfado') {
      const u = ciclo(150), s = tramo(u, 14, 14, 88, 18), y = mezcla(610, 366, s) + Math.sin(f / 2.1) * 9 * s * e;
      mano = s > 0.01 && e > 0 && antebrazo(196, y, <Mano x={196} y={y} piel={piel} rot={Math.sin((f - 2) / 2.1) * 8 * e} />);
    } else if (gesto === 'sorpresa') {
      const u = ciclo(150), s = tramo(u, 3, 10, 86, 18), y = mezcla(610, 356, s);
      mano = s > 0.01 && e > 0 && [-1, 1].map((q) => antebrazo(q * 216, y, <g transform={q < 0 ? 'translate(-432 0) scale(-1 1) translate(-432 0)' : undefined} key={q}><Mano x={216} y={y} piel={piel} tipo="abierta" rot={12} abre={12 + Math.sin(f / 5) * 3 * e} /></g>));
    }
    return <g>
      {pose === 'bandera' && <g transform="translate(-420 -380) rotate(-4)"><Bandera pais={fi.pais} w={560} f={f} ondea mastil /></g>}
      <g transform={tronco}>{cabeza}<Torso fi={fi} cuelga={cuelga} /></g>{mano}
    </g>;
  }

  if (pose === 'atril') {
    const u = ciclo(200), s = gesto === 'habla' ? tramo(u, 10, 18, 164, 22) : 0;
    const no = s * suave((u - 84) / 8) * (1 - suave((u - 134) / 10)); // un rato dice «no» con el dedo y el resto marca el compás
    const agita = (n: number) => Math.sin((f - n) / 3.1) * no * e;
    const apoyo: Pt = [150, 320], alto: Pt = [238 + agita(0) * 7 - v.golpe * 8, 158 + v.golpe * 24 * (1 - no)];
    const m = mezclaPt(apoyo, alto, s); m[0] += Math.sin(Math.PI * lim(s)) * 26;
    const hD: Pt = [186, 262], hI: Pt = [-186, 262], mI: Pt = [-150, 320];
    return <g>
      <g transform={tronco}>{cabeza}<Torso fi={fi} cuelga={cuelga} talle /></g>
      <Brazo pts={[hI, codo(hI, mI, 92, 104, -1), mI]} c={manga} puno={puno} g={58} /><Brazo pts={[hD, mezclaPt(codo(hD, apoyo, 98, 112, 1), codo(hD, alto, 98, 112, 1), s), m]} c={manga2} puno={puno} g={58} />
      <Atril c={atrilC} emblema={atrilEmblema} />
      <Mano x={mI[0]} y={mI[1]} piel={piel} rot={-10} tamb={u > 150 || gesto !== 'habla' ? f / 3 : 0} />
      <Mano x={m[0]} y={m[1]} piel={piel} tipo="dedo" saca={suave((s - 0.3) / 0.5)} rot={10 + (agita(2) * 13 - tarde(2).golpe * 9 * (1 - no)) * s} dedo={[agita(4) * 15 + tarde(4).golpe * 12 * s * (1 - no), agita(6) * 17 + tarde(6).golpe * 16 * s * (1 - no)]} />
    </g>;
  }

  if (pose === 'mesa') {
    // De vez en cuando abre la mano para explicar algo; el resto del tiempo las manos descansan y los dedos tamborilean.
    const u = ciclo(230), s = e > 0 ? tramo(u, 20, 16, 86, 22) : 0;
    const m = mezclaPt([22, 366], [176 + Math.sin(f / 9) * 8, 262 + enfasis(f, 24) * 14 * s], s), c: Pt = mezclaPt([120, 372], [236, 366], s);
    return <g><g transform={tronco}>{cabeza}<Torso fi={fi} abajo={400} cuelga={cuelga} /></g><MesaNegociacion fi={fi} />
      <Brazo pts={[[-200, 330], [-120, 372], [-20, 372]]} c={manga} puno={puno} g={60} /><Mano x={-14} y={360} piel={piel} tamb={u > 130 && u < 190 ? f / 2.6 : 0} />
      <Brazo pts={[[200, 330], c, m]} c={manga2} puno={puno} g={60} /><Mano x={m[0]} y={m[1]} piel={tono(piel, 0.96)} tipo={s > 0.3 ? 'abierta' : 'puno'} rot={mezcla(0, 14 + Math.sin((f - 4) / 9) * 9, s)} abre={8 + Math.sin((f - 7) / 9) * 6} /></g>;
  }

  // ── Cuerpo entero ──
  const s = giro >= 0 ? 1 : -1;
  const larga = ['toga', 'habito', 'sotana', 'thobe', 'tunica'].includes(fi.ropa);
  const pant = tono(fi.trajeC ?? '#1E2A4A', fi.ropa === 'traje' || fi.ropa === 'traje_mujer' ? 0.9 : 0.75);
  const paso = pose === 'camina' ? f / 5.2 : 0, anda = pose === 'camina' ? e : 0;
  const bote = -Math.abs(Math.cos(paso)) * 14 * anda;
  // Brazos en reposo: péndulo desde el hombro, con el antebrazo y la mano llegando tarde.
  const cuelgaBrazo = (q: number): { pts: Pt[]; mano: React.ReactNode } => {
    const h: Pt = [q * 128, 236], osc = (n: number) => (anda ? 0 : Math.sin((f - n) / 33 + q * 0.7) * 2.2 * e);
    const lleva = anda * Math.max(0, Math.sin(paso) * q), a1 = osc(0) - q * lleva * 3, a2 = osc(7) * 1.8 + q * lleva * 16;
    const c = gira([q * 168, 420 - lleva * 22], h, a1), m = gira(gira([q * 162, 560 - lleva * 56], h, a1), c, a2);
    return { pts: [h, c, m], mano: <Mano x={m[0]} y={m[1] + 18} piel={piel} rot={a1 + a2} /> };
  };
  const I = cuelgaBrazo(-1), D = cuelgaBrazo(1);
  const pon = (q: number, pts: Pt[], mano: React.ReactNode) => { const b = q > 0 ? D : I; b.pts = pts; b.mano = mano; };
  if (pose === 'cuerpo' || pose === 'camina') {
    const u = ciclo(260), g = pose === 'camina' || !e ? 0 : tramo(u, 146, 18, 214, 22);
    if (g > 0.01) { const h: Pt = [128, 236], m = mezclaPt([162, 560], [196 + Math.sin(f / 8) * 10, 388 + enfasis(f, 24) * 12], g); pon(1, [h, mezclaPt([168, 420], [186, 446], g), m], <Mano x={m[0]} y={m[1] + mezcla(18, -10, g)} piel={piel} tipo={g > 0.35 ? 'abierta' : 'puno'} rot={mezcla(0, 24 + Math.sin((f - 4) / 8) * 9, g)} abre={8 + Math.sin((f - 7) / 8) * 6} />); }
  }
  if (pose === 'saluda') { // el apretón usa el reloj común (sin desfase) para que las dos manos suban y bajen juntas
    const u = ((fo % 130) + 130) % 130, sube = Math.sin(u / 3) * 15 * suave((u - 6) / 6) * (1 - suave((u - 40) / 18)) * e;
    pon(s, [[s * 128, 236], [s * 210, 400 + sube * 0.4], [s * 330, 420 + sube]], <Mano x={s * 360} y={420 + sube} piel={piel} tipo="abierta" rot={s * 90 + sube * 0.3 * s} />);
  }
  if (pose === 'senala') {
    const g = enfasis(f, 34), t1 = enfasis(f - 3, 34), t2 = enfasis(f - 6, 34), h: Pt = [s * 128, 236], a = s * g * 7 * e;
    const c = gira([s * 220, 120], h, a), m = gira(gira([s * 250, -10], h, a), c, s * t1 * 9 * e);
    pon(s, [h, c, m], <Mano x={m[0]} y={m[1] - 20} piel={piel} tipo="dedo" rot={s * (12 + t1 * 14 * e)} dedo={[s * t2 * 14 * e, s * t2 * 18 * e]} />);
  }
  if (pose === 'saludo') {
    const w = (n: number) => Math.sin((f - n) / 4.6) * e, h: Pt = [s * 128, 236], c: Pt = [s * (232 + w(0) * 4), 168], m = gira([s * 250, 14], c, w(1) * 15);
    pon(s, [h, c, m], <Mano x={m[0]} y={m[1] - 14} piel={piel} tipo="abierta" rot={w(3) * 22} abre={9 + w(6) * 6} />);
  }
  if (pose === 'aplaude') {
    const ab = Math.abs(Math.sin(f / 4.2)) * (e || 0), mx = 20 + ab * 62, my = 372 - ab * 14;
    for (const q of [-1, 1]) { const h: Pt = [q * 128, 236], m: Pt = [q * mx, my]; pon(q, [h, codo(h, [q * (mx + 14), my + 26], 158, 142, q), [q * (mx + 14), my + 26]], <Mano x={m[0]} y={m[1]} piel={q > 0 ? piel : tono(piel, 0.95)} tipo="abierta" rot={-q * (18 - ab * 14)} s={0.94} />); }
  }
  const cruzados = pose === 'brazos', golpeteo = Math.max(0, Math.sin(f / 4)) * (ciclo(150) > 70 ? 1 : 0) * e;
  const pie = (q: number) => anda * Math.max(0, Math.sin(paso) * q) * 46;
  return (
    <g>
      {nat ? <><Mancha x={14} y={946} rx={216 + bote} ry={32} c="#0B1430" o={0.5} /><Mancha x={0} y={944} rx={124 + bote} ry={14} c="#05070E" o={0.5} nucleo={0.3} /></> : <ellipse cx={0} cy={945} rx={200 + bote} ry={26} fill="#0B1430" opacity={0.16} />}
      <g transform={anda ? `translate(${red(Math.sin(paso) * 7 * anda)} 0)` : undefined}>
        {larga ? <><g fill="#15161A">{[-1, 1].map((q) => <ellipse key={q} cx={q * 56} cy={930 - pie(q) * 0.5} rx={58} ry={22} />)}</g>
          <g transform={tronco}><path d={`M-150 560 L${-170 + pie(-1) * 0.3} 930 Q${Math.sin(paso) * 40 * anda} ${930 - Math.abs(bote)} ${170 - pie(1) * 0.3} 930 L150 560Z`} fill={fi.ropa === 'thobe' ? '#FAFAF7' : fi.ropa === 'habito' ? '#F2EFE8' : fi.trajeC ?? '#1B1B1B'} /></g></>
          : <>{[-1, 1].map((q) => nat ? <g key={'p' + q} transform={cruzados && q > 0 ? `rotate(${-golpeteo * 9} 10 940)` : undefined}><ZapatoN cx={q * 56} cy={928 - pie(q)} ry={22 + pie(q) * 0.16} /></g> : <ellipse key={'p' + q} cx={q * 56} cy={928 - pie(q)} rx={58} ry={22 + pie(q) * 0.16} fill="#15161A" transform={cruzados && q > 0 ? `rotate(${-golpeteo * 9} 10 940)` : undefined} />)}
            <g transform={tronco} fill={pant}>{[-1, 1].map((q) => nat ? <PiernaN key={q} x={q < 0 ? -98 : 5} y={560 + bote} w={93} h={360 - bote - pie(q)} c={pant} /> : <rect key={q} x={q < 0 ? -96 : 10} y={560 + bote} width={86} height={360 - bote - pie(q)} rx={20} />)}</g></>}
        <g transform={`${tronco} translate(0 ${red(bote)})`}>
          {cabeza}
          <Torso fi={fi} sw={152} abajo={600} cuelga={cuelga * 0.8} />
          <Brazo pts={cruzados ? [[-128, 236], [-150, 380], [60, 400]] : I.pts} c={manga} puno={puno} g={60} /><Brazo pts={cruzados ? [[128, 236], [150, 360], [-60, 370]] : D.pts} c={manga2} puno={puno} g={60} />
          {cruzados ? <><Mano x={-70} y={380} piel={piel} tamb={ciclo(150) < 60 ? f / 2.8 : 0} rot={90} s={0.92} /><Mano x={70} y={396} piel={piel} /></> : <>{I.mano}{D.mano}</>}
        </g>
      </g>
    </g>
  );
};

// ── Fichas: personas reales ───────────────────────────────────────────────────────────────────────────
const NAVY = '#1E2A4A', NEGRO = '#1B1D22', GRIS = '#4A505C';
export const PERSONAS: Record<string, Ficha> = {
  guterres: { nombre: 'António Guterres', rol: 'Secretario general de la ONU desde 2017', pais: 'onu', piel: '#EEC2A0', cara: 'redonda', pelo: 'calvo_lados', peloC: '#BDBDBD', gafas: 'finas', edad: 2, ropa: 'traje', trajeC: NAVY, corbata: '#2D5DA8' },
  annan: { nombre: 'Kofi Annan', rol: 'Secretario general de la ONU (1997-2006), Nobel de la Paz', epoca: 'histórico', pais: 'onu', piel: '#6B3F28', cara: 'oval', pelo: 'afro', peloC: '#D2D2D2', barba: 'corta', barbaC: '#CFCFCF', edad: 2, ropa: 'traje', trajeC: '#3A3F4A', corbata: '#6E2233' },
  hammarskjold: { nombre: 'Dag Hammarskjöld', rol: 'Secretario general de la ONU (1953-1961)', epoca: 'histórico', pais: 'se', piel: '#F3CFB3', cara: 'alargada', pelo: 'atras', peloC: '#8A7A66', edad: 1, ropa: 'traje', trajeC: '#2E323B', corbata: '#2A2A2A' },
  kissinger: { nombre: 'Henry Kissinger', rol: 'Secretario de Estado de EE. UU. (1973-1977)', epoca: 'histórico', pais: 'us', piel: '#EEC2A0', cara: 'ancha', pelo: 'ondulado', peloC: '#9A9590', gafas: 'gruesas', edad: 2, ojos: 'caidos', ropa: 'traje', trajeC: '#262A33', corbata: '#2F3A5A' },
  mandela: { nombre: 'Nelson Mandela', rol: 'Presidente de Sudáfrica (1994-1999), Nobel de la Paz', epoca: 'histórico', pais: 'za', piel: '#8A5638', cara: 'alargada', pelo: 'afro', peloC: '#E6E6E6', edad: 2, ropa: 'madiba', trajeC: '#7A4A22' },
  merkel: { nombre: 'Angela Merkel', rol: 'Canciller de Alemania (2005-2021)', epoca: 'histórico reciente', pais: 'de', piel: '#F3CFB3', cara: 'oval', pelo: 'bob', peloC: '#B9A27E', ojos: 'caidos', ojosC: '#4A6A8A', edad: 1, mujer: true, ropa: 'traje_mujer', trajeC: '#C2412F' },
  macron: { nombre: 'Emmanuel Macron', rol: 'Presidente de Francia desde 2017', pais: 'fr', piel: '#F3CFB3', cara: 'oval', pelo: 'raya', peloC: '#4A3627', ojosC: '#3E6A9A', ropa: 'traje', trajeC: '#1C2541', corbata: '#1C2541', extras: ['pin'] },
  trump: { nombre: 'Donald Trump', rol: 'Presidente de EE. UU. (2017-2021 y desde 2025)', pais: 'us', piel: '#EDB689', cara: 'ancha', pelo: 'tupe', peloC: '#E8C26A', ojos: 'estrechos', ojosC: '#4A6A8A', edad: 2, ropa: 'traje', trajeC: '#1C2541', corbata: '#C8102E', extras: ['pin'] },
  biden: { nombre: 'Joe Biden', rol: 'Presidente de EE. UU. (2021-2025)', epoca: 'histórico reciente', pais: 'us', piel: '#F3CFB3', cara: 'alargada', pelo: 'atras', peloC: '#F0F0F0', gafas: 'aviador', ojosC: '#4A6A8A', edad: 2, ropa: 'traje', trajeC: '#1C2541', corbata: '#2D5DA8' },
  obama: { nombre: 'Barack Obama', rol: 'Presidente de EE. UU. (2009-2017), Nobel de la Paz', epoca: 'histórico', pais: 'us', piel: '#A86B48', cara: 'alargada', orejas: 'grandes', pelo: 'afro', peloC: '#6E6E6E', ropa: 'traje', trajeC: '#2E323B', corbata: '#2D5DA8' },
  kennedy: { nombre: 'John F. Kennedy', rol: 'Presidente de EE. UU. (1961-1963)', epoca: 'histórico', pais: 'us', piel: '#F0C6A4', cara: 'alargada', pelo: 'raya', peloC: '#8A5A32', ropa: 'traje', trajeC: '#2E323B', corbata: '#1C2541' },
  roosevelt: { nombre: 'Franklin D. Roosevelt', rol: 'Presidente de EE. UU. (1933-1945)', epoca: 'histórico', pais: 'us', piel: '#F0C6A4', cara: 'alargada', pelo: 'raya', peloC: '#9A9A9A', gafas: 'finas', edad: 2, ropa: 'traje', trajeC: '#3A3F4A', corbata: '#2A2A2A' },
  reagan: { nombre: 'Ronald Reagan', rol: 'Presidente de EE. UU. (1981-1989)', epoca: 'histórico', pais: 'us', piel: '#E9B48C', cara: 'ancha', pelo: 'raya', peloC: '#3A2A20', edad: 2, ropa: 'traje', trajeC: '#2E323B', corbata: '#8A1C2B' },
  putin: { nombre: 'Vladímir Putin', rol: 'Presidente de Rusia', pais: 'ru', piel: '#F3CFB3', cara: 'fina', pelo: 'entradas', peloC: '#B7A78C', ojos: 'estrechos', ojosC: '#5A7A9A', edad: 1, ropa: 'traje', trajeC: '#1F2330', corbata: '#6E2233' },
  lavrov: { nombre: 'Serguéi Lavrov', rol: 'Ministro de Exteriores de Rusia desde 2004', pais: 'ru', piel: '#EEC2A0', cara: 'alargada', pelo: 'atras', peloC: '#A8A8A8', edad: 2, ropa: 'traje', trajeC: '#262A33', corbata: '#3A4A6A' },
  gorbachov: { nombre: 'Mijaíl Gorbachov', rol: 'Último dirigente de la URSS (1985-1991), Nobel de la Paz', epoca: 'histórico', pais: 'su', piel: '#F3CFB3', cara: 'redonda', pelo: 'calvo_lados', peloC: '#9A9A9A', gafas: 'finas', edad: 1, extras: ['mancha'], ropa: 'traje', trajeC: '#3A3F4A', corbata: '#6E2233' },
  stalin: { nombre: 'Iósif Stalin', rol: 'Dictador de la URSS (1924-1953)', epoca: 'histórico', pais: 'su', piel: '#E9B48C', cara: 'ancha', pelo: 'atras', peloC: '#4A4038', barba: 'bigote_grueso', barbaC: '#4A4038', edad: 1, ropa: 'militar', trajeC: '#8A8670', aviso: 'Dictador: usar solo en contexto histórico y crítico.' },
  xi: { nombre: 'Xi Jinping', rol: 'Presidente de China desde 2013', pais: 'cn', piel: '#EBC39C', cara: 'redonda', pelo: 'atras', peloC: '#141414', ojos: 'estrechos', ropa: 'traje', trajeC: '#1F2330', corbata: '#B0202E' },
  mao: { nombre: 'Mao Zedong', rol: 'Fundador de la República Popular China (1949-1976)', epoca: 'histórico', pais: 'cn', piel: '#EBC39C', cara: 'redonda', pelo: 'entradas', peloC: '#1A1A1A', ojos: 'estrechos', ropa: 'mao', trajeC: '#6F7266', aviso: 'Dictador: usar solo en contexto histórico.' },
  zelenski: { nombre: 'Volodímir Zelenski', rol: 'Presidente de Ucrania desde 2019', pais: 'ua', piel: '#EBC39C', cara: 'oval', pelo: 'corto', peloC: '#3A2A1E', barba: 'corta', barbaC: '#3A2A1E', ropa: 'sudadera', trajeC: '#4E5A38' },
  erdogan: { nombre: 'Recep Tayyip Erdoğan', rol: 'Presidente de Turquía', pais: 'tr', piel: '#E9B48C', cara: 'alargada', pelo: 'entradas', peloC: '#9A9A9A', barba: 'bigote', barbaC: '#8A8A8A', edad: 2, ropa: 'traje', trajeC: '#1C2541', corbata: '#2D5DA8' },
  netanyahu: { nombre: 'Benjamin Netanyahu', rol: 'Primer ministro de Israel', pais: 'il', piel: '#F0C6A4', cara: 'ancha', pelo: 'raya', peloC: '#E6E6E6', edad: 2, ropa: 'traje', trajeC: '#1C2541', corbata: '#2D5DA8' },
  abas: { nombre: 'Mahmud Abás', rol: 'Presidente de la Autoridad Nacional Palestina', pais: 'ps', piel: '#E3B08A', cara: 'alargada', pelo: 'calvo_lados', peloC: '#E6E6E6', barba: 'bigote', barbaC: '#EDEDED', edad: 2, ropa: 'traje', trajeC: '#2E323B', corbata: '#3A3F4A' },
  arafat: { nombre: 'Yasir Arafat', rol: 'Presidente de la OLP y de la ANP, Nobel de la Paz', epoca: 'histórico', pais: 'ps', piel: '#C68863', cara: 'redonda', pelo: 'corto', peloC: '#555', barba: 'corta', barbaC: '#7A7A7A', gorro: 'kufiya', ropa: 'militar', trajeC: '#5B6141' },
  peres: { nombre: 'Shimon Peres', rol: 'Presidente y primer ministro de Israel, Nobel de la Paz', epoca: 'histórico', pais: 'il', piel: '#F0C6A4', cara: 'alargada', pelo: 'raya', peloC: '#D8D8D8', edad: 2, ropa: 'traje', trajeC: '#2E323B', corbata: '#2D5DA8' },
  kim: { nombre: 'Kim Jong-un', rol: 'Líder de Corea del Norte desde 2011', pais: 'kp', piel: '#F0CBA8', cara: 'redonda', pelo: 'kim', peloC: '#121212', ojos: 'estrechos', ropa: 'mao', trajeC: '#1E1F24' },
  modi: { nombre: 'Narendra Modi', rol: 'Primer ministro de la India desde 2014', pais: 'in', piel: '#C68863', cara: 'oval', pelo: 'atras', peloC: '#EDEDED', barba: 'completa', barbaC: '#F0F0F0', gafas: 'finas', edad: 2, ropa: 'kurta', trajeC: '#C8742B', camisaC: '#F4F1E6' },
  gandhi: { nombre: 'Mahatma Gandhi', rol: 'Líder de la independencia de la India', epoca: 'histórico', pais: 'in', piel: '#A86B48', cara: 'fina', orejas: 'grandes', pelo: 'calvo', peloC: '#ddd', barba: 'bigote', barbaC: '#E6E6E6', gafas: 'redondas', edad: 2, ropa: 'manto' },
  lula: { nombre: 'Luiz Inácio Lula da Silva', rol: 'Presidente de Brasil', pais: 'br', piel: '#E3B08A', cara: 'redonda', pelo: 'corto', peloC: '#E0E0E0', barba: 'completa', barbaC: '#E6E6E6', edad: 2, ropa: 'traje', trajeC: '#1C2541', corbata: '#B0202E' },
  milei: { nombre: 'Javier Milei', rol: 'Presidente de Argentina desde 2023', pais: 'ar', piel: '#F3CFB3', cara: 'alargada', pelo: 'milei', peloC: '#5A3A24', ojosC: '#4A6A8A', ropa: 'traje', trajeC: '#15161A', corbata: '#15161A' },
  sheinbaum: { nombre: 'Claudia Sheinbaum', rol: 'Presidenta de México desde 2024', pais: 'mx', piel: '#EBC39C', cara: 'alargada', pelo: 'coleta', peloC: '#3A2A20', mujer: true, ropa: 'traje_mujer', trajeC: '#7A1F3D' },
  maduro: { nombre: 'Nicolás Maduro', rol: 'Dirigente venezolano', pais: 've', piel: '#C68863', cara: 'ancha', pelo: 'corto', peloC: '#1A1A1A', barba: 'bigote_grueso', barbaC: '#1A1A1A', ropa: 'traje', trajeC: '#1C2541', corbata: '#B0202E', aviso: 'Situación política cambiante: comprobar su cargo y situación actuales antes de usar.' },
  castro: { nombre: 'Fidel Castro', rol: 'Dirigente de Cuba (1959-2008)', epoca: 'histórico', pais: 'cu', piel: '#E9B48C', cara: 'alargada', pelo: 'corto', peloC: '#3A3A3A', barba: 'larga', barbaC: '#4A4A4A', gorro: 'gorra_militar', ropa: 'militar', trajeC: '#4F5B36', aviso: 'Dictador: usar en contexto histórico.' },
  sanchez: { nombre: 'Pedro Sánchez', rol: 'Presidente del Gobierno de España desde 2018, en funciones desde las elecciones del 29-11-2026', pais: 'es', piel: '#EBC39C', cara: 'alargada', pelo: 'ondulado', peloC: '#3E3631', ropa: 'traje', trajeC: '#1C2541', corbata: '#1C2541', aviso: 'En funciones: dimitió como secretario general del PSOE el 30-11-2026. Comprobar el cargo tras la investidura de enero de 2027.' },
  aznar: { nombre: 'José María Aznar', rol: 'Presidente del Gobierno de España (1996-2004)', epoca: 'histórico', pais: 'es', piel: '#F3CFB3', cara: 'oval', pelo: 'raya', peloC: '#5A4A3C', barba: 'bigote', barbaC: '#4A3A2C', ropa: 'traje', trajeC: '#262A33', corbata: '#2D5DA8' },
  felipe_gonzalez: { nombre: 'Felipe González', rol: 'Presidente del Gobierno de España (1982-1996)', epoca: 'histórico', pais: 'es', piel: '#EBC39C', cara: 'redonda', pelo: 'ondulado', peloC: '#3A2E26', ropa: 'traje', trajeC: '#3A3F4A', corbata: '#8A1C2B' },
  franco: { nombre: 'Francisco Franco', rol: 'Dictador de España (1939-1975)', epoca: 'histórico', pais: 'es', piel: '#EBC39C', cara: 'redonda', pelo: 'calvo_lados', peloC: '#3A3A3A', barba: 'bigote_fino', barbaC: '#3A3A3A', edad: 1, ropa: 'gala', trajeC: '#3F4433', corbata: '#2A2A2A', extras: ['medallas'], aviso: 'Dictador: usar solo en contexto histórico y crítico; nunca en tono elogioso.' },
  albares: { nombre: 'José Manuel Albares', rol: 'Ministro de Asuntos Exteriores de España desde 2021 (en funciones)', pais: 'es', piel: '#F0C6A4', cara: 'oval', pelo: 'corto', peloC: '#3A2E26', ropa: 'traje', trajeC: '#1C2541', corbata: '#2D5DA8' },
  felipe_vi: { nombre: 'Felipe VI', rol: 'Rey de España desde 2014', pais: 'es', piel: '#F3CFB3', cara: 'alargada', pelo: 'raya', peloC: '#9A9590', barba: 'corta', barbaC: '#9A9590', ojosC: '#4A6A8A', ropa: 'traje', trajeC: '#1C2541', corbata: '#2D5DA8' },
  churchill: { nombre: 'Winston Churchill', rol: 'Primer ministro del Reino Unido (1940-1945 y 1951-1955)', epoca: 'histórico', pais: 'gb', piel: '#F7D2BA', cara: 'ancha', pelo: 'calvo', peloC: '#E0C9A8', edad: 2, ojos: 'caidos', ropa: 'traje', trajeC: '#1B1D22', corbata: 'pajarita', extras: ['puro'] },
  thatcher: { nombre: 'Margaret Thatcher', rol: 'Primera ministra del Reino Unido (1979-1990)', epoca: 'histórico', pais: 'gb', piel: '#F3CFB3', cara: 'oval', pelo: 'volumen', peloC: '#B08A5C', mujer: true, ojosC: '#3E6A9A', edad: 1, ropa: 'traje_mujer', trajeC: '#1F3A8A', extras: ['perlas'] },
  starmer: { nombre: 'Keir Starmer', rol: 'Primer ministro del Reino Unido desde 2024', pais: 'gb', piel: '#F3CFB3', cara: 'oval', pelo: 'raya', peloC: '#8C8C8C', gafas: 'rectas', ropa: 'traje', trajeC: '#1C2541', corbata: '#8A1C2B' },
  de_gaulle: { nombre: 'Charles de Gaulle', rol: 'Presidente de Francia (1959-1969)', epoca: 'histórico', pais: 'fr', piel: '#F3CFB3', cara: 'alargada', nariz: 'grande', orejas: 'grandes', pelo: 'corto', peloC: '#5A5048', barba: 'bigote_fino', barbaC: '#4A4038', gorro: 'kepi', ropa: 'militar', trajeC: '#7A7356' },
  lagarde: { nombre: 'Christine Lagarde', rol: 'Presidenta del Banco Central Europeo desde 2019', pais: 'ue', piel: '#F3CFB3', cara: 'alargada', pelo: 'pixie', peloC: '#F2F2F2', mujer: true, edad: 2, ropa: 'traje_mujer', trajeC: '#2E323B', extras: ['pendientes', 'perlas'] },
  von_der_leyen: { nombre: 'Ursula von der Leyen', rol: 'Presidenta de la Comisión Europea desde 2019', pais: 'ue', piel: '#F3CFB3', cara: 'oval', pelo: 'recogido', peloC: '#D9C28C', mujer: true, ojosC: '#3E6A9A', edad: 1, ropa: 'traje_mujer', trajeC: '#D8B4A6', extras: ['perlas'] },
  costa: { nombre: 'António Costa', rol: 'Presidente del Consejo Europeo desde 2024', pais: 'ue', piel: '#B98060', cara: 'redonda', pelo: 'corto', peloC: '#6A6A6A', edad: 1, ropa: 'traje', trajeC: '#1C2541', corbata: '#2D5DA8' },
  kallas: { nombre: 'Kaja Kallas', rol: 'Alta representante de la UE para Asuntos Exteriores desde 2024', pais: 'ue', piel: '#F3CFB3', cara: 'oval', pelo: 'bob', peloC: '#A88A62', mujer: true, ojosC: '#4A6A8A', ropa: 'traje_mujer', trajeC: '#1C2541' },
  borrell: { nombre: 'Josep Borrell', rol: 'Alto representante de la UE (2019-2024)', epoca: 'histórico reciente', pais: 'ue', piel: '#F0C6A4', cara: 'alargada', pelo: 'corto', peloC: '#E0E0E0', gafas: 'finas', edad: 2, ropa: 'traje', trajeC: '#2E323B', corbata: '#2D5DA8' },
  meloni: { nombre: 'Giorgia Meloni', rol: 'Presidenta del Consejo de Ministros de Italia desde 2022', pais: 'it', piel: '#F3CFB3', cara: 'oval', pelo: 'media', peloC: '#D8B878', mujer: true, ojosC: '#3E6A9A', ropa: 'traje_mujer', trajeC: '#1C2541' },
  merz: { nombre: 'Friedrich Merz', rol: 'Canciller de Alemania desde 2025', pais: 'de', piel: '#F3CFB3', cara: 'alargada', pelo: 'calvo_lados', peloC: '#A8A8A8', gafas: 'finas', edad: 2, ropa: 'traje', trajeC: '#1F2330', corbata: '#2D5DA8' },
  kohl: { nombre: 'Helmut Kohl', rol: 'Canciller de Alemania (1982-1998)', epoca: 'histórico', pais: 'de', piel: '#F3CFB3', cara: 'ancha', pelo: 'raya', peloC: '#6A5A4C', gafas: 'rectas', edad: 2, ropa: 'traje', trajeC: '#262A33', corbata: '#3A4A6A' },
  orban: { nombre: 'Viktor Orbán', rol: 'Primer ministro de Hungría', pais: 'hu', piel: '#F3CFB3', cara: 'ancha', pelo: 'entradas', peloC: '#4A4A4A', edad: 1, ropa: 'traje', trajeC: '#1F2330', corbata: '#3A4A6A', aviso: 'Comprobar el cargo actual (elecciones húngaras de 2026).' },
  rutte: { nombre: 'Mark Rutte', rol: 'Secretario general de la OTAN desde 2024', pais: 'otan', piel: '#F3CFB3', cara: 'alargada', pelo: 'entradas', peloC: '#9A7A5A', ojosC: '#4A6A8A', ropa: 'traje', trajeC: '#1C2541', corbata: '#2D5DA8' },
  lukashenko: { nombre: 'Aleksandr Lukashenko', rol: 'Presidente de Bielorrusia desde 1994', pais: 'by', piel: '#F3CFB3', cara: 'ancha', pelo: 'entradas', peloC: '#8A8A8A', barba: 'bigote', barbaC: '#7A7A7A', edad: 2, ropa: 'traje', trajeC: '#262A33', corbata: '#6E2233' },
  jamenei: { nombre: 'Alí Jamenei', rol: 'Líder supremo de Irán', pais: 'ir', piel: '#E9B48C', cara: 'alargada', pelo: 'corto', peloC: '#E6E6E6', barba: 'larga', barbaC: '#EDEDED', gafas: 'rectas', edad: 2, gorro: 'turbante', ropa: 'tunica', trajeC: '#2B2620', aviso: 'Comprobar su situación actual antes de usar.' },
  bin_salman: { nombre: 'Mohamed bin Salmán', rol: 'Príncipe heredero y primer ministro de Arabia Saudí', pais: 'sa', piel: '#C68863', cara: 'ancha', pelo: 'corto', peloC: '#1A1A1A', barba: 'corta', barbaC: '#1A1A1A', gorro: 'ghutra', ropa: 'thobe', trajeC: '#2B2620' },
  saddam: { nombre: 'Sadam Husein', rol: 'Dictador de Irak (1979-2003)', epoca: 'histórico', pais: 'iq', piel: '#C68863', cara: 'oval', pelo: 'corto', peloC: '#1A1A1A', barba: 'bigote_grueso', barbaC: '#1A1A1A', gorro: 'boina', ropa: 'militar', trajeC: '#4F5B36', aviso: 'Dictador: usar en contexto histórico.' },
  gadafi: { nombre: 'Muamar el Gadafi', rol: 'Dictador de Libia (1969-2011)', epoca: 'histórico', pais: 'ly_gadafi', piel: '#C68863', cara: 'alargada', pelo: 'rizado', peloC: '#1A1A1A', gafas: 'sol', edad: 1, ropa: 'tunica', trajeC: '#7A5A3A', aviso: 'Dictador: usar en contexto histórico.' },
  milosevic: { nombre: 'Slobodan Milošević', rol: 'Presidente de Serbia y de Yugoslavia, juzgado en La Haya', epoca: 'histórico', pais: 'rs', piel: '#F3CFB3', cara: 'ancha', pelo: 'atras', peloC: '#8E8E8E', edad: 1, ropa: 'traje', trajeC: '#262A33', corbata: '#8A1C2B' },
  ho_chi_minh: { nombre: 'Ho Chi Minh', rol: 'Fundador de la República Democrática de Vietnam', epoca: 'histórico', pais: 'vn', piel: '#E3B08A', cara: 'fina', pelo: 'corto', peloC: '#E6E6E6', barba: 'perilla_larga', barbaC: '#F0F0F0', edad: 2, ropa: 'mao', trajeC: '#B5A27A' },
  schuman: { nombre: 'Robert Schuman', rol: 'Padre fundador de la UE (Declaración Schuman, 1950)', epoca: 'histórico', pais: 'ue', piel: '#F3CFB3', cara: 'alargada', nariz: 'larga', pelo: 'calvo', peloC: '#ddd', edad: 2, ropa: 'traje', trajeC: '#2E323B', corbata: '#2A2A2A' },
  monnet: { nombre: 'Jean Monnet', rol: 'Padre fundador de la UE', epoca: 'histórico', pais: 'ue', piel: '#F3CFB3', cara: 'redonda', pelo: 'calvo_lados', peloC: '#BDBDBD', barba: 'bigote_fino', barbaC: '#BDBDBD', edad: 2, ropa: 'traje', trajeC: '#3A3F4A', corbata: '#2A2A2A' },
  delors: { nombre: 'Jacques Delors', rol: 'Presidente de la Comisión Europea (1985-1995)', epoca: 'histórico', pais: 'ue', piel: '#F3CFB3', cara: 'oval', pelo: 'calvo_lados', peloC: '#9A9A9A', gafas: 'rectas', edad: 1, ropa: 'traje', trajeC: '#2E323B', corbata: '#2D5DA8' },
  veil: { nombre: 'Simone Veil', rol: 'Primera presidenta del Parlamento Europeo elegido (1979)', epoca: 'histórico', pais: 'ue', piel: '#F3CFB3', cara: 'oval', pelo: 'mono', peloC: '#4A3A30', mujer: true, ojosC: '#5A7A5A', edad: 1, ropa: 'traje_mujer', trajeC: '#2E323B', extras: ['perlas'] },
  eleanor_roosevelt: { nombre: 'Eleanor Roosevelt', rol: 'Presidió la redacción de la Declaración Universal de Derechos Humanos (1948)', epoca: 'histórico', pais: 'onu', piel: '#F3CFB3', cara: 'alargada', pelo: 'ondulado', peloC: '#8A7A66', mujer: true, edad: 2, ropa: 'traje_mujer', trajeC: '#3A3F4A', extras: ['perlas'] },
  ...PERSONAS_ES,
};

// ── Fichas: juristas del Derecho internacional ────────────────────────────────────────────────────────
export const JURISTAS: Record<string, Ficha> = {
  vitoria: { nombre: 'Francisco de Vitoria', rol: 'Fraile dominico, padre del Derecho internacional (s. XVI)', epoca: 'siglo XVI', pais: 'es', piel: '#EBC39C', cara: 'alargada', pelo: 'tonsura', peloC: '#4A3A2C', edad: 1, ropa: 'habito', aviso: 'No hay retratos fiables: es la imagen tradicional de un dominico de Salamanca.' },
  suarez: { nombre: 'Francisco Suárez', rol: 'Jesuita y jurista, Escuela de Salamanca (s. XVI-XVII)', epoca: 'siglo XVI', pais: 'es', piel: '#EBC39C', cara: 'alargada', pelo: 'corto', peloC: '#2A2420', barba: 'corta', barbaC: '#2A2420', edad: 1, ropa: 'sotana', aviso: 'Retrato basado en la iconografía tradicional.' },
  grocio: { nombre: 'Hugo Grocio', rol: 'Autor de «De iure belli ac pacis» (1625)', epoca: 'siglo XVII', pais: 'nl', piel: '#F3CFB3', cara: 'alargada', pelo: 'larga', peloC: '#6A4A2C', barba: 'perilla', barbaC: '#6A4A2C', ropa: 'gola', trajeC: '#1B1B1B' },
  vattel: { nombre: 'Emer de Vattel', rol: 'Autor de «El Derecho de gentes» (1758)', epoca: 'siglo XVIII', pais: 'ch', piel: '#F3CFB3', cara: 'redonda', pelo: 'peluca', peloC: '#F2F0EA', ropa: 'casaca', trajeC: '#3A4A6A' },
  dunant: { nombre: 'Henry Dunant', rol: 'Fundador de la Cruz Roja, primer Nobel de la Paz (1901)', epoca: 'histórico', pais: 'ch', piel: '#F3CFB3', cara: 'alargada', pelo: 'calvo_lados', peloC: '#E6E6E6', barba: 'larga', barbaC: '#F0F0F0', edad: 2, ropa: 'traje', trajeC: '#1B1B1B', corbata: '#2A2A2A' },
  kelsen: { nombre: 'Hans Kelsen', rol: 'Jurista, teoría pura del Derecho', epoca: 'siglo XX', pais: 'at', piel: '#F3CFB3', cara: 'oval', pelo: 'calvo', peloC: '#ccc', gafas: 'redondas', edad: 2, ropa: 'traje', trajeC: '#3A3F4A', corbata: '#2A2A2A' },
  lauterpacht: { nombre: 'Hersch Lauterpacht', rol: 'Jurista, impulsor de los crímenes contra la humanidad', epoca: 'siglo XX', pais: 'gb', piel: '#F3CFB3', cara: 'redonda', pelo: 'calvo_lados', peloC: '#5A5048', gafas: 'redondas', edad: 1, ropa: 'traje', trajeC: '#2E323B', corbata: '#2A2A2A' },
  lemkin: { nombre: 'Raphael Lemkin', rol: 'Acuñó la palabra «genocidio» (1944)', epoca: 'siglo XX', pais: 'pl', piel: '#F3CFB3', cara: 'alargada', pelo: 'calvo_lados', peloC: '#4A4038', edad: 1, ropa: 'traje', trajeC: '#3A3F4A', corbata: '#2A2A2A' },
  cassin: { nombre: 'René Cassin', rol: 'Corredactor de la Declaración Universal, Nobel de la Paz', epoca: 'siglo XX', pais: 'fr', piel: '#F3CFB3', cara: 'redonda', pelo: 'calvo', peloC: '#ddd', barba: 'completa', barbaC: '#EDEDED', edad: 2, ropa: 'traje', trajeC: '#2E323B', corbata: '#2A2A2A' },
  jackson: { nombre: 'Robert H. Jackson', rol: 'Fiscal jefe de EE. UU. en Núremberg (1945-1946)', epoca: 'siglo XX', pais: 'us', piel: '#F0C6A4', cara: 'ancha', pelo: 'raya', peloC: '#5A4A3C', edad: 1, ropa: 'traje', trajeC: '#262A33', corbata: '#2A2A2A' },
  ferencz: { nombre: 'Ben Ferencz', rol: 'Fiscal en Núremberg con 27 años, defensor de la CPI', epoca: 'siglo XX', pais: 'us', piel: '#F0C6A4', cara: 'redonda', pelo: 'corto', peloC: '#2A2420', ropa: 'traje', trajeC: '#3A3F4A', corbata: '#2A2A2A' },
  ago: { nombre: 'Roberto Ago', rol: 'Relator de la responsabilidad del Estado, juez de la CIJ', epoca: 'siglo XX', pais: 'it', piel: '#EBC39C', cara: 'oval', pelo: 'calvo_lados', peloC: '#9A9A9A', gafas: 'rectas', edad: 2, ropa: 'toga', trajeC: '#15161A' },
  cassese: { nombre: 'Antonio Cassese', rol: 'Primer presidente del Tribunal para la ex Yugoslavia', epoca: 'siglo XX', pais: 'it', piel: '#EBC39C', cara: 'oval', pelo: 'corto', peloC: '#9A9A9A', gafas: 'rectas', edad: 1, ropa: 'traje', trajeC: '#2E323B', corbata: '#2D5DA8' },
  higgins: { nombre: 'Rosalyn Higgins', rol: 'Primera mujer presidenta de la Corte Internacional de Justicia', epoca: 'siglo XX-XXI', pais: 'gb', piel: '#F3CFB3', cara: 'oval', pelo: 'pixie', peloC: '#D8D8D8', mujer: true, edad: 2, ropa: 'toga', trajeC: '#15161A' },
  crawford: { nombre: 'James Crawford', rol: 'Relator de la responsabilidad del Estado, juez de la CIJ', epoca: 'siglo XX-XXI', pais: 'gb', piel: '#F3CFB3', cara: 'oval', pelo: 'raya', peloC: '#BDBDBD', gafas: 'finas', edad: 2, ropa: 'toga', trajeC: '#15161A' },
  koskenniemi: { nombre: 'Martti Koskenniemi', rol: 'Jurista e historiador del Derecho internacional', pais: 'fi', piel: '#F3CFB3', cara: 'alargada', pelo: 'ondulado', peloC: '#BDBDBD', barba: 'corta', barbaC: '#BDBDBD', gafas: 'finas', edad: 2, ropa: 'traje', trajeC: '#2E323B', corbata: 'ninguna' },
  moreno_ocampo: { nombre: 'Luis Moreno Ocampo', rol: 'Primer fiscal de la Corte Penal Internacional (2003-2012)', pais: 'ar', piel: '#F0C6A4', cara: 'oval', pelo: 'corto', peloC: '#E0E0E0', edad: 2, ropa: 'traje', trajeC: '#262A33', corbata: '#2D5DA8' },
  bensouda: { nombre: 'Fatou Bensouda', rol: 'Fiscal de la Corte Penal Internacional (2012-2021)', pais: 'gm', piel: '#6B3F28', cara: 'oval', pelo: 'corto', peloC: '#1A1A1A', mujer: true, gorro: 'panuelo', gorroC: '#C2502E', ropa: 'toga', trajeC: '#1F2A5A' },
  karim_khan: { nombre: 'Karim Khan', rol: 'Fiscal de la Corte Penal Internacional desde 2021', pais: 'gb', piel: '#C68863', cara: 'oval', pelo: 'corto', peloC: '#2A2420', barba: 'corta', barbaC: '#3A3430', ropa: 'traje', trajeC: '#1F2330', corbata: '#2D5DA8', aviso: 'De baja temporal desde 2025: comprobar su situación antes de usar.' },
  sands: { nombre: 'Philippe Sands', rol: 'Abogado internacionalista y escritor («Calle Este-Oeste»)', pais: 'gb', piel: '#F3CFB3', cara: 'oval', pelo: 'ondulado', peloC: '#A8A8A8', edad: 1, ropa: 'traje', trajeC: '#2E323B', corbata: 'ninguna' },
};

// ── Fichas: figuras genéricas sin cara ────────────────────────────────────────────────────────────────
export const FIGURAS: Record<string, Ficha> = {
  juez: { nombre: 'Juez', rol: 'Juez de un tribunal internacional', pais: 'onu', piel: '#E8B894', cara: 'oval', pelo: 'corto', peloC: '#6A6A6A', ropa: 'toga', trajeC: '#15161A', sinCara: true },
  jueza: { nombre: 'Jueza', rol: 'Jueza de un tribunal internacional', pais: 'onu', piel: '#C68863', cara: 'oval', pelo: 'mono', peloC: '#2A2420', mujer: true, ropa: 'toga', trajeC: '#15161A', sinCara: true },
  juez_cpi: { nombre: 'Juez de la CPI', rol: 'Juez con toga azul de la Corte Penal Internacional', pais: 'onu', piel: '#F0C6A4', cara: 'oval', pelo: 'calvo_lados', peloC: '#9A9A9A', ropa: 'toga', trajeC: '#1F2A5A', sinCara: true },
  diplomatico: { nombre: 'Diplomático', rol: 'Diplomático o embajador', pais: 'onu', piel: '#E8B894', cara: 'oval', pelo: 'raya', peloC: '#3A2A20', ropa: 'traje', trajeC: NAVY, corbata: '#2D5DA8', sinCara: true },
  diplomatica: { nombre: 'Diplomática', rol: 'Diplomática o embajadora', pais: 'onu', piel: '#F0C6A4', cara: 'oval', pelo: 'bob', peloC: '#6A4A2C', mujer: true, ropa: 'traje_mujer', trajeC: '#3A3F4A', sinCara: true },
  ministro: { nombre: 'Ministro', rol: 'Ministro o jefe de Gobierno genérico', pais: 'onu', piel: '#C68863', cara: 'ancha', pelo: 'corto', peloC: '#1A1A1A', ropa: 'traje', trajeC: NEGRO, corbata: '#8A1C2B', sinCara: true },
  periodista: { nombre: 'Periodista', rol: 'Periodista o corresponsal', pais: 'onu', piel: '#F0C6A4', cara: 'oval', pelo: 'coleta', peloC: '#8A5A32', mujer: true, ropa: 'chaleco', trajeC: '#2B3A55', camisaC: '#E9EDF2', extras: ['chaleco_prensa'], sinCara: true },
  traductor: { nombre: 'Intérprete', rol: 'Intérprete en una cumbre', pais: 'onu', piel: '#E8B894', cara: 'oval', pelo: 'corto', peloC: '#4A3A2C', gorro: 'auriculares', ropa: 'traje', trajeC: GRIS, corbata: 'ninguna', sinCara: true },
  casco_azul: { nombre: 'Casco azul', rol: 'Soldado de una misión de paz de la ONU', pais: 'onu', piel: '#A86B48', cara: 'oval', pelo: 'corto', peloC: '#1A1A1A', gorro: 'casco_azul', ropa: 'militar', trajeC: '#6B6F4A', sinCara: true },
  soldado: { nombre: 'Soldado', rol: 'Soldado genérico', pais: 'onu', piel: '#E8B894', cara: 'oval', pelo: 'corto', peloC: '#3A2A20', gorro: 'casco_azul', gorroC: '#5B6141', ropa: 'militar', trajeC: '#5B6141', sinCara: true },
  policia: { nombre: 'Policía', rol: 'Agente de policía o de fronteras', pais: 'onu', piel: '#F0C6A4', cara: 'oval', pelo: 'corto', peloC: '#3A2A20', gorro: 'gorra_policia', ropa: 'militar', trajeC: '#1D2B4F', sinCara: true },
  sanitario: { nombre: 'Sanitario humanitario', rol: 'Personal médico o de Cruz Roja', pais: 'cruz_roja', piel: '#C68863', cara: 'oval', pelo: 'corto', peloC: '#1A1A1A', ropa: 'chaleco', trajeC: '#F7F7F5', camisaC: '#2E5F9E', extras: ['cruz_roja'], sinCara: true },
  manifestante: { nombre: 'Manifestante', rol: 'Persona que protesta', pais: 'onu', piel: '#E8B894', cara: 'oval', pelo: 'media', peloC: '#3A2A20', mujer: true, ropa: 'sudadera', trajeC: '#D6304A', sinCara: true },
  refugiado: { nombre: 'Persona refugiada', rol: 'Persona desplazada o solicitante de asilo', pais: 'onu', piel: '#A86B48', cara: 'oval', pelo: 'corto', peloC: '#2A2420', gorro: 'panuelo', gorroC: '#5B6B84', mujer: true, ropa: 'jersey', trajeC: '#8C877C', sinCara: true },
  trabajador: { nombre: 'Trabajador', rol: 'Trabajador o trabajadora', pais: 'onu', piel: '#E8B894', cara: 'oval', pelo: 'corto', peloC: '#3A2A20', gorro: 'casco_obra', ropa: 'chaleco', trajeC: '#F28C28', camisaC: '#2E5F9E', sinCara: true },
  ciudadano: { nombre: 'Ciudadano', rol: 'Persona corriente', pais: 'ue', piel: '#F0C6A4', cara: 'oval', pelo: 'ondulado', peloC: '#6A4A2C', ropa: 'jersey', trajeC: '#3B63D6', sinCara: true },
  ciudadana: { nombre: 'Ciudadana', rol: 'Persona corriente', pais: 'ue', piel: '#8A5638', cara: 'oval', pelo: 'rizado', peloC: '#1A1A1A', mujer: true, ropa: 'sudadera', trajeC: '#1E8E3E', sinCara: true },
  funcionario: { nombre: 'Funcionario', rol: 'Funcionario o técnico de una institución', pais: 'ue', piel: '#E8B894', cara: 'oval', pelo: 'calvo_lados', peloC: '#6A6A6A', gafas: 'rectas', ropa: 'camisa', trajeC: '#E6ECF5', sinCara: true },
  abogada: { nombre: 'Abogada', rol: 'Abogada o fiscal', pais: 'onu', piel: '#F0C6A4', cara: 'oval', pelo: 'larga', peloC: '#3A2A20', mujer: true, ropa: 'toga', trajeC: '#15161A', sinCara: true },
  acusado: { nombre: 'Acusado', rol: 'Acusado ante un tribunal (anónimo)', pais: 'onu', piel: '#E8B894', cara: 'oval', pelo: 'corto', peloC: '#6A6A6A', ropa: 'traje', trajeC: GRIS, corbata: 'ninguna', gorro: 'auriculares', sinCara: true },
};
