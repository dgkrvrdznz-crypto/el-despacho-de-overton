// Muestra de la biblioteca real (sin voz): mismo formato y mismos componentes, con `real: true`.
import React from 'react';
import { Activo } from '../../biblioteca';
import { P, ROJO, CasoMapa, Objeto, Sello, tw } from '../ReelMapa';

const frase = (t: string, a: number, b: number) => { const w = t.split(' '), d = (b - a) / w.length; return w.map((x, i) => ({ w: x, s: a + i * d, e: a + (i + 1) * d })); };
const pinta = (a: number, fin = 99) => ({ k: (s: number) => tw(s, a, a + 0.9), op: (s: number) => 1 - tw(s, fin, fin + 0.5) });
const G = (a: number, b: number, id: string, w = 720, top = 500) => ({ a, b, p: P.bru, id, vb: [600, 600] as [number, number], w, top });
export const caso: CasoMapa = {
  real: true,
  palabras: [...frase('Un tratado se firma con pluma.', 0.3, 2.0), ...frase('Lo que dice es ley.', 2.7, 4.2), ...frase('Un juez lo interpreta.', 5.0, 6.6), ...frase('Y si no se cumple, llegan las sanciones.', 7.4, 9.4), ...frase('Y tú, ¿dónde lo pones?', 10.4, 11.6)],
  claves: ['tratado', 'ley', 'juez', 'sanciones'],
  viajes: [[-1, 0, P.bru[0], P.bru[1], 0.5, 0], [2.2, 3.1, P.lux[0], P.lux[1], 0.7, 0.05], [4.6, 5.4, P.mad[0], P.mad[1], 0.6, 0.2], [9.6, 10.4, P.bru[0], P.bru[1], 0.4, 0]],
  banderas: [{ id: 'UE', de: P.bru, ...pinta(0.2, 4.6) }, { id: 'ESP', de: P.mad, ...pinta(5.2) }],
  rutas: [], puntos: [],
  grandes: [G(-0.2, 2.2, 'OBJETO_TRATADO_LACRE_01'), G(2.5, 4.5, 'OBJETO_BALANZA_JUSTICIA_01', 740, 490), G(4.8, 6.9, 'OBJETO_MAZO_JUDICIAL_01', 720, 490), G(7.2, 9.7, 'OBJETO_CANDADO_SANCIONES_01', 700, 480)],
  gancho: { a: 'Así se hace', b: 'un tratado', fin: 2.0 },
  cabeceras: [[2.6, 4.4, 'El Derecho', 'Lo que obliga'], [4.9, 6.8, 'El tribunal', 'Quien lo interpreta'], [7.3, 9.6, 'Sanciones', 'Cuando no se cumple']],
  aviso: 'Muestra · Objetos: recreación en 3D',
  piezas: (s) => <>
    <Objeto s={s} a={2.9} b={4.4} id="OBJETO_LIBROS_DERECHO_01" w={300} x={230} y={1040} f={90} />
    {s > 8.2 && s < 9.7 && <svg viewBox="0 0 300 300" width={220} height={220} style={{ position: 'absolute', left: 800, top: 620, opacity: tw(s, 8.2, 8.5) * (1 - tw(s, 9.4, 9.65)), overflow: 'visible' }}><Activo id="ICONO_ALERTA_01" f={90} /></svg>}
    <Sello s={s} a={8.6} b={9.6} t="BLOQUEADO" c={ROJO} y={1130} z={92} /></>,
  cierre: { entra: 10.4, uno: 11.1, seis: 11.5, pide: 12.1, tema: 'TU TEMA', pregunta: '¿DÓNDE LO PONES TÚ?' },
  sonidos: [[8.6, 'sello', 0.42]],
};
