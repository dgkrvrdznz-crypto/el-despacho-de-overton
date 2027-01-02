/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */
// Registro de fondos, mapas, gráficos, iconos y banderas.
import React from 'react';
import { Volumen } from './natural-jsx/Forma';
import type { Activo } from './base';
import { FONDOS } from './fondos';
import { MAPAS, Mapa, MapaEspana } from './mapas';
import { GRAFICOS } from './graficos';
import { ICONOS } from './iconos';
import { BANDERAS, Bandera } from './banderas';

export const REG_FONDOS: Activo[] = Object.entries(FONDOS).map(([k, o]) => ({
  id: `FONDO_${k}_01`, cat: 'FONDO', sub: `registro ${o.registro}`, quien: o.nombre, desc: `${o.nombre}. Fondo vertical completo; la franja de subtítulos queda tranquila.`,
  aparece: o.nombre + '.', emocion: o.emocion, funcion: o.funcion, usoReel: 'Capa de fondo: cambiar de fondo marca un cambio de registro (mesa, gris, marino, cierre) y da contraste a la pieza de delante.',
  claves: [...o.claves, 'fondo'], estilo: 'Fondo plano con textura suave en la paleta de la serie.', w: 1080, h: 1920, transparente: false, tipo: 'ilustración', real: 'genérico',
  aviso: 'Fondo decorativo: no representa un lugar concreto.', animacion: o.anim, registro: o.registro,
  pinta: (f: number) => o.pinta(f), codigo: `<svg viewBox="0 0 1080 1920">{FONDOS.${k}.pinta(f)}</svg>`,
}));
export const REG_MAPAS: Activo[] = Object.entries(MAPAS).map(([k, m]) => ({
  id: `MAPA_${k}_01`, cat: 'MAPA', sub: 'mapa geopolítico', quien: m.nombre, desc: `${m.nombre} con fronteras reales (Natural Earth) y los países clave en color, sin rótulos.`,
  aparece: m.nombre + '; países destacados en color y el resto en gris de contexto.', emocion: 'contexto geográfico', funcion: m.funcion,
  usoReel: 'Situar un conflicto o una norma: rotular los países encima en pantalla; resaltar otros con la prop resaltar.',
  claves: [...m.claves, 'mapa'], estilo: 'Mapa plano, mar claro, tierra crema, países en la paleta de la serie.', w: 1080, h: 1080, transparente: false, tipo: 'ilustración', real: 'real',
  aviso: ['Fronteras de Natural Earth (de facto, simplificadas): no prejuzgan disputas.', m.aviso ?? ''].filter(Boolean).join(' '), animacion: 'Zoom lento hacia la zona; los países clave se encienden uno a uno; las flechas se trazan.', registro: 'gris',
  pinta: (f: number) => <Mapa id={k} f={f} />, codigo: `<svg viewBox="0 0 1080 1080"><Mapa id="${k}" f={f} resaltar={{ Spain: '#D6304A' }} /></svg>`,
}));
const COL_CCAA = ['#1E8E3E', '#D9A441', '#3B7DD8', '#5B2C83', '#F2C53D', '#A3352E', '#B5553A', '#8A1C2B', '#C8A85A', '#E4702A', '#2F5D50', '#4A9AC8', '#D6304A', '#6E2233', '#B0202E', '#1E7A4A', '#7BB83A', '#8C877C', '#5B6B84'];
const PP = ['01', '02', '04', '06', '07', '10', '11', '12', '13', '14', '17', '18', '19'];
const ESPANA: { k: string; nombre: string; colores: Record<string, string>; claves: string[]; funcion: string; aviso: string }[] = [
  { k: 'ESPANA_CCAA', nombre: 'España por comunidades autónomas', colores: Object.fromEntries(COL_CCAA.map((c, i) => [String(i + 1).padStart(2, '0'), c])), claves: ['comunidades autónomas', 'España', 'autonomías'], funcion: 'Situar una comunidad o comparar territorios; colorear solo las que se nombran.', aviso: 'Los colores no representan partidos.' },
  { k: 'ESPANA_GOBIERNOS_2026', nombre: 'Gobiernos autonómicos por partido (diciembre de 2026)', colores: { ...Object.fromEntries(PP.map((i) => [i, '#2F6FD0'])), '03': '#D6304A', '08': '#D6304A', '09': '#D6304A', '15': '#D6304A', '16': '#1E7A4A', '05': '#F2C53D' }, claves: ['gobiernos autonómicos', 'PP', 'PSOE', 'PNV', 'Coalición Canaria', 'poder territorial', 'España'], funcion: 'Quién preside cada comunidad: azul PP, rojo PSOE-PSC, verde PNV, amarillo Coalición Canaria.', aviso: 'Presidencias a 26-12-2026, no todos los socios de gobierno: volver a comprobar tras las autonómicas de 2027.' },
];
export const REG_MAPAS_ES: Activo[] = ESPANA.map((m) => ({
  id: `MAPA_${m.k}_01`, cat: 'MAPA', sub: 'mapa de España', quien: m.nombre, desc: `${m.nombre}, sin rótulos, con Canarias en un recuadro.`, aparece: 'Las 17 comunidades, Ceuta y Melilla.', emocion: 'contexto geográfico', funcion: m.funcion,
  usoReel: 'Rotular encima las comunidades que nombre la voz.', claves: [...m.claves, 'mapa'], estilo: 'Mapa plano, mar claro y límites blancos.', w: 1080, h: 1080, transparente: false, tipo: 'ilustración', real: 'real',
  aviso: `${m.aviso} Límites: Instituto Geográfico Nacional (CC BY 4.0), citar la fuente.`, animacion: 'Las comunidades se colorean una a una con f.', registro: 'gris',
  pinta: (f: number) => <MapaEspana f={f} colores={m.colores} />, codigo: `<svg viewBox="0 0 1080 1080"><MapaEspana f={f} colores={{ '13': '#D6304A' }} /></svg>`,
}));
export const REG_GRAFICOS: Activo[] = Object.entries(GRAFICOS).map(([k, g]) => ({
  id: `GRAFICO_${k}_01`, cat: 'GRAFICO', sub: 'gráfico de datos', quien: g.nombre, desc: `${g.nombre}, sin cifras escritas: los datos reales se pasan con la prop v y las cifras se rotulan encima.`,
  aparece: g.nombre + '.', emocion: g.emocion, funcion: g.funcion, usoReel: 'Un dato por plano; rotular la cifra con la fuente debajo.',
  claves: [...g.claves, 'gráfico', 'datos'], estilo: 'Tarjeta blanca redondeada con sombra, colores de la serie.', w: 900, h: 900, transparente: true, tipo: 'ilustración', real: 'genérico',
  aviso: g.aviso ?? 'Los valores de muestra son inventados: pasar siempre los datos reales con su fuente.', animacion: g.anim, registro: 'gris',
  pinta: (f: number) => <g transform="translate(450 450)">{g.pinta(f)}</g>, codigo: `<svg viewBox="-450 -450 900 900">{GRAFICOS.${k}.pinta(f, [0.3, 0.6, 0.9])}</svg>`,
}));
export const REG_ICONOS: Activo[] = Object.entries(ICONOS).map(([k, i]) => ({
  id: `ICONO_${k}_01`, cat: 'ICONO', sub: 'icono', quien: i.nombre, desc: `Icono «${i.nombre}»: disco de color con pictograma blanco.`,
  aparece: i.nombre + '.', emocion: 'neutro', funcion: 'Marcar ideas en listas, tarjetas, contadores o puntos de un mapa.', usoReel: 'Viñeta de lista, chincheta en un mapa, refuerzo de una palabra clave.',
  claves: [...i.claves, 'icono'], estilo: 'Disco de color, trazo blanco de 18 px con puntas redondas.', w: 300, h: 300, transparente: true, tipo: 'ilustración', real: 'genérico',
  aviso: '', animacion: 'Aparece con muelle (scale 0→1) y un leve giro.', registro: 'gris',
  pinta: () => <g transform="translate(150 150)"><circle r={140} data-mat="mate" fill={i.c} stroke={i.c === '#fff' ? '#D5DBE5' : 'none'} strokeWidth={6} /><Volumen k={0.45}>{i.d}</Volumen></g>, codigo: `<svg viewBox="-150 -150 300 300"><circle r={140} fill={ICONOS.${k}.c} />{ICONOS.${k}.d}</svg>`,
}));
export const REG_BANDERAS: Activo[] = Object.entries(BANDERAS).map(([k, b]) => ({
  id: `BANDERA_${k.toUpperCase()}_01`, cat: 'BANDERA', sub: 'bandera ondeando', quien: b.nombre, desc: `Bandera de ${b.nombre} ondeando, sin mástil.`,
  aparece: `Bandera de ${b.nombre}.`, emocion: 'identidad', funcion: 'Identificar un país u organización.', usoReel: 'Junto a un personaje, sobre un mapa o en una mesa de negociación.',
  claves: [b.nombre, k, 'bandera', 'país'], estilo: 'Bandera plana con ondulación y sombreado suave.', w: 360, h: 260, transparente: true, tipo: 'ilustración', real: 'real',
  aviso: b.aviso ?? 'Diseño simplificado: los escudos complejos se resumen.', animacion: 'Ondea con el fotograma (ondea).', registro: 'gris',
  pinta: (f: number) => <Bandera pais={k} w={300} f={f} ondea x={30} y={30} />, codigo: `<Bandera pais="${k}" w={300} f={f} ondea />`,
}));
