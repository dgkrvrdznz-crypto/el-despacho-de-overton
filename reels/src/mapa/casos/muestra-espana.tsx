// Muestra del mapa de España (sin voz): modelo para los temas solo de España. Se pintan solo las comunidades que salen en la historia.
import React from 'react';
import { PE as E, VERDE, CasoMapa, Sello, tw } from '../ReelMapa';

const frase = (t: string, a: number, b: number) => { const w = t.split(' '), d = (b - a) / w.length; return w.map((x, i) => ({ w: x, s: a + i * d, e: a + (i + 1) * d })); };
const pinta = (a: number, fin = 99) => ({ k: (s: number) => tw(s, a, a + 0.9), op: (s: number) => 1 - tw(s, fin, fin + 0.5) });
export const caso: CasoMapa = {
  mapa: 'espana',
  palabras: [...frase('Así se ven los temas de España.', 0.2, 1.8), ...frase('El mapa baja a cada comunidad.', 2.6, 4.2), ...frase('Se pintan solo las que salen.', 5.4, 7.0), ...frase('También Canarias.', 8.2, 9.2), ...frase('Y tú, ¿dónde lo pones?', 11.2, 12.4)],
  claves: ['espana', 'comunidad', 'solo', 'canarias'],
  viajes: [
    [-1, 0, 2800, 4000, 0.197, 0], [2.2, 3.3, E.valencia[0] - 80, E.valencia[1] + 40, 0.56, 0.05], [4.9, 6.0, E.madrid[0], E.madrid[1], 0.8, 0.25],
    [7.6, 8.7, 790, 6240, 0.66, 0.3], [9.8, 10.8, 2800, 4000, 0.197, 0],
  ],
  banderas: [{ id: 'VC', de: E.valencia, ...pinta(2.9) }, { id: 'MD', de: E.madrid, ...pinta(5.6) }, { id: 'CN', de: E.laspalmas, ...pinta(8.3) }],
  rutas: [[E.valencia, E.madrid, 0.14, 4.9, 5.9, 11]],
  puntos: [[E.valencia, 3, 11], [E.madrid, 5.7, 11], [E.laspalmas, 8.5, 11]],
  anos: [[-9, '2026']],
  grandes: [],
  gancho: { a: 'España', b: 'por dentro', fin: 2.2 },
  cabeceras: [[3.1, 4.8, 'C. Valenciana', 'Valencia'], [5.8, 7.5, 'Madrid', 'Comunidad de Madrid'], [8.5, 9.7, 'Canarias', 'En su recuadro']],
  aviso: 'Muestra del formato',
  piezas: (s) => <Sello s={s} a={6.4} b={7.4} t="SOLO LAS QUE SALEN" c={VERDE} y={1090} z={80} />,
  cierre: { entra: 11.2, uno: 11.9, seis: 12.3, pide: 12.9, tema: 'TU TEMA', pregunta: '¿DÓNDE LO PONES TÚ?' },
  sonidos: [[6.4, 'sello', 0.42]],
};
