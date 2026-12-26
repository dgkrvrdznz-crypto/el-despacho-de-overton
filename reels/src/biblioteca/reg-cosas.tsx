// Registro de objetos y conceptos.
import React from 'react';
import type { Activo } from './base';
import { OBJETOS } from './objetos';
import { CONCEPTOS } from './conceptos';

export const REG_OBJETOS: Activo[] = Object.entries(OBJETOS).map(([k, o]) => ({
  id: `OBJETO_${k}_01`, cat: 'OBJETO', sub: 'objeto exento', quien: o.nombre, desc: `${o.nombre}, exento con sombra suave, sin letras.`,
  aparece: o.nombre + '.', emocion: o.emocion, funcion: o.funcion, usoReel: 'Objeto principal de un beat (dos tercios del ancho) o detalle sobre la mesa.',
  claves: o.claves, estilo: 'Objeto plano con volumen suave y sombra larga, paleta de la serie.', w: 600, h: 600, transparente: true, tipo: 'ilustración', real: 'genérico',
  aviso: o.aviso ?? 'Objeto genérico: no representa un documento o un objeto real concreto.', animacion: o.anim, registro: o.registro,
  pinta: (f: number) => <g transform="translate(300 300)">{o.pinta(f)}</g>, codigo: `<svg viewBox="-300 -300 600 600">{OBJETOS.${k}.pinta(f)}</svg>`,
}));
export const REG_CONCEPTOS: Activo[] = Object.entries(CONCEPTOS).map(([k, c]) => ({
  id: `CONCEPTO_${k}_01`, cat: 'CONCEPTO', sub: 'metáfora visual', quien: c.nombre, desc: `${c.nombre}: ${c.idea}`,
  aparece: c.idea, emocion: c.emocion, funcion: c.funcion, usoReel: 'Explicar el concepto en 2-4 s mientras la voz lo define; sirve de plano central en el registro gris o marino.',
  claves: c.claves, estilo: 'Metáfora visual compuesta con objetos de la biblioteca, sin letras.', w: 900, h: 900, transparente: true, tipo: 'ilustración', real: 'simbólico',
  aviso: c.aviso ?? 'Metáfora simplificada: la voz debe dar la definición jurídica exacta.', animacion: c.anim, registro: 'gris',
  pinta: (f: number) => <g transform="translate(450 450)">{c.pinta(f)}</g>, codigo: `<svg viewBox="-450 -450 900 900">{CONCEPTOS.${k}.pinta(f)}</svg>`,
}));
