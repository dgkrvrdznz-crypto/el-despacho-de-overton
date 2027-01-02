// Biblioteca visual de los Reels (26-12-2026). Base común: paleta del estilo definitivo (reels/ESTILO.md),
// utilidades de color y tipos. Todas las piezas son SVG puro dibujado en código: sin letras dentro,
// fondo transparente salvo los fondos, y un parámetro `f` (fotograma) para el movimiento.
import React from 'react';
import { Mancha, useNatural } from './natural-base';

export const P = {
  navy: '#13286B', navy2: '#1C3488', navyOsc: '#0C1A4A', claro: '#E9EDF2', gris: '#D5DBE5', gris2: '#B9C2D0',
  crema: '#F4F1EA', carbon: '#101218', tinta: '#18202C', tinta2: '#5A6577',
  verde: '#1E8E3E', rojo: '#D6304A', amarillo: '#F5E84B', dorado: '#C8A85A', oro: '#F2C53D', azul: '#1F45B8', azulClaro: '#3B63D6',
  madera: '#C9A46E', madera2: '#E2C597', papel: '#FBFAF6', papelViejo: '#F3EBD8', lacre: '#A3352E', burdeos: '#6E2233',
  terracota: '#B5553A', haya: '#2F5D50', ocre: '#D9A441', pizarra: '#5B6B84', estrasburgo: '#A9B4C8', piedra: '#8C877C',
  cristal: '#8FB4D9', onu: '#4B92DB',
} as const;

export const PIELES = ['#F3CFB3', '#E8B894', '#D9A27C', '#C68863', '#A86B48', '#8A5638', '#6B3F28'] as const;

/** Oscurece (k<1) o aclara (k>1) un color #RRGGBB. */
export const tono = (c: string, k: number) => {
  const n = parseInt(c.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k)));
  return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map((v) => v.toString(16).padStart(2, '0')).join('');
};
/** Pseudoaleatorio estable para rellenos deterministas. */
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const onda = (f: number, v = 1, fase = 0) => Math.sin(f / 9 * v + fase);

/** Sombra suave en el suelo, común a casi todas las piezas exentas. */
export const SombraSuelo: React.FC<{ cx?: number; cy: number; rx: number; ry?: number; o?: number }> = ({ cx = 0, cy, rx, ry, o = 0.18 }) => useNatural() ? <><Mancha x={cx + rx * 0.08} y={cy} rx={rx * 1.2} ry={(ry ?? rx * 0.16) * 1.5} c="#0B1430" o={o * 2.2} nucleo={0.15} /><Mancha x={cx} y={cy - (ry ?? rx * 0.16) * 0.2} rx={rx * 0.9} ry={(ry ?? rx * 0.16) * 0.7} c="#05070E" o={o * 1.5} nucleo={0.35} /></> : (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry ?? rx * 0.16} fill="#0B1430" opacity={o} />
);

export type Categoria = 'PERSONAJE' | 'JURISTA' | 'FIGURA' | 'INSTITUCION' | 'INTERIOR' | 'ESCENA' | 'CONCEPTO' | 'OBJETO' | 'FONDO' | 'MAPA' | 'GRAFICO' | 'ICONO' | 'BANDERA';

export type Meta = {
  /** Nombre del archivo sin extensión: CATEGORIA_TEMA_DETALLE_01 */
  id: string;
  cat: Categoria;
  sub: string;
  /** Persona, institución o concepto representado */
  quien: string;
  desc: string;
  aparece: string;
  emocion: string;
  funcion: string;
  usoReel: string;
  claves: string[];
  estilo: string;
  w: number; h: number;
  transparente: boolean;
  tipo: 'ilustración' | 'recreación ilustrada' | 'gráfico' | 'mapa' | 'icono' | 'fondo';
  real: 'real' | 'genérico' | 'simbólico' | 'ficticio';
  aviso: string;
  animacion: string;
  /** Registro del estilo donde encaja mejor: mesa, gris, marino, cierre o cualquiera */
  registro: string;
  /** Cómo se usa en una escena de Remotion */
  codigo?: string;
};
export type Activo = Meta & { pinta: (f: number) => React.ReactNode };
