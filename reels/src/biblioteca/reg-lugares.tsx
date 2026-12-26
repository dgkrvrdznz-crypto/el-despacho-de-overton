// Registro de sedes (isométrico) con sus metadatos.
import React from 'react';
import type { Activo } from './base';
import { SEDES } from './sedes';

export const LIENZO_SEDE = { w: 900, h: 900 };
export const PintaSede: React.FC<{ id: string; f?: number }> = ({ id, f = 0 }) => {
  const s = SEDES[id]; if (!s) return null;
  return <g transform={`translate(450 ${560 + (s.dy ?? 0)}) scale(${s.esc ?? 1})`}>{s.pinta(f)}</g>;
};

export const REG_SEDES: Activo[] = Object.entries(SEDES).map(([k, s]) => ({
  id: `INSTITUCION_${k}_01`, cat: 'INSTITUCION', sub: 'sede en isométrico', quien: `${s.inst} · ${s.ciudad}`,
  desc: `${s.nombre} (${s.ciudad}) en el isométrico de la serie, sobre su plaza con árboles y banderas.`,
  aparece: `${s.nombre}, plaza, árboles y mástiles con banderas que ondean.`,
  emocion: 'institucional, solemne', funcion: 'Situar dónde se decide algo: llegada a la sede, «el caso llegó a…», viaje entre sedes.',
  usoReel: 'Análisis de sentencias, noticias de la institución, viajes de un caso entre ciudades (combinar varias sedes en una ciudad isométrica).',
  claves: [...s.claves, s.ciudad, 'sede', 'edificio'], estilo: 'Isométrico de 30° con volumen y ventanas (mismo lenguaje que components/Iso.tsx).',
  w: 900, h: 900, transparente: true, tipo: 'ilustración', real: 'real',
  aviso: ['Silueta simplificada, no es un plano exacto. Rotular el nombre de la institución en pantalla.', s.aviso ?? ''].filter(Boolean).join(' '),
  animacion: 'Cámara que se acerca (scale 0,8→1,05) mientras ondean las banderas; puede crecer desde el suelo con un muelle.',
  registro: 'gris', pinta: (f: number) => <PintaSede id={k} f={f} />, codigo: `<svg viewBox="0 0 900 900"><PintaSede id="${k}" f={f} /></svg>`,
}));

import { ESCENAS } from './escenas';
import { ESCENAS_ES } from './escenas-es';
const escena = (mapa: string) => ([k, e]: [string, (typeof ESCENAS)[string]]): Activo => ({
  id: `${e.cat}_${k}_01`, cat: e.cat, sub: e.cat === 'INTERIOR' ? 'interior institucional' : 'escena diplomática',
  quien: e.nombre, desc: `${e.nombre}. Composición vertical completa con la franja de subtítulos libre.`,
  aparece: e.nombre + (e.cat === 'ESCENA' ? '; figuras sin cara por defecto (se pueden sustituir por personajes reales con las props a y b).' : '.'),
  emocion: e.emocion, funcion: e.funcion, usoReel: 'Escena de fondo o plano principal de 2-4 s; encaja en análisis, noticias y explicadores.',
  claves: e.claves, estilo: 'Escena plana en vertical, colores de la serie, tres profundidades (fondo, objeto principal, detalles).',
  w: 1080, h: 1920, transparente: false, tipo: e.cat === 'ESCENA' ? 'recreación ilustrada' : 'ilustración', real: e.cat === 'INTERIOR' ? 'real' : 'genérico',
  aviso: ['No es una fotografía de un hecho real. Si se pone a personas reales, rotular «recreación».', e.aviso ?? ''].filter(Boolean).join(' '),
  animacion: e.anim, registro: e.registro,
  pinta: (f: number) => <e.c f={f} />, codigo: `<svg viewBox="0 0 1080 1920"><${mapa}.${k}.c f={f} a={PERSONAS.x} b={PERSONAS.y} paises={['es','fr']} /></svg>`,
});
export const REG_ESCENAS: Activo[] = [...Object.entries(ESCENAS).map(escena('ESCENAS')), ...Object.entries(ESCENAS_ES).map(escena('ESCENAS_ES'))];
