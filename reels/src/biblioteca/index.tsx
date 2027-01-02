// API pública de la biblioteca visual para las composiciones de los Reels.
//   import { Activo, buscar, Persona, PERSONAS, Mapa, Bandera } from '../biblioteca';
//   <svg viewBox="0 0 600 800"><Activo id="PERSONAJE_MERKEL_HABLANDO_01" f={frame} /></svg>
import React from 'react';
import { ACTIVOS } from './registro';
import type { Activo as TActivo, Categoria } from './base';
import { PintaReal, REAL, useRealismo } from './real';

const POR_ID = new Map(ACTIVOS.map((a) => [a.id, a]));
export const activo = (id: string) => POR_ID.get(id);

/** Pinta un activo por su nombre de archivo (sin .png), en su propio sistema de coordenadas 0..w x 0..h. */
export const Activo: React.FC<{ id: string; f?: number }> = ({ id, f = 0 }) => {
  const a = POR_ID.get(id), real = useRealismo();
  if (real && REAL[id]) return <PintaReal id={id} />;
  if (!a) throw new Error(`Activo desconocido: ${id}. Búscalo con buscar() o en biblioteca/catalogo.json`);
  return <>{a.pinta(f)}</>;
};

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** Busca por palabras (todas deben aparecer) en nombre, descripción, claves, emoción y función. */
export const buscar = (texto: string, filtro: { cat?: Categoria; registro?: string; excluir?: string[] } = {}): TActivo[] => {
  const ws = norm(texto).split(/\s+/).filter(Boolean);
  return ACTIVOS.filter((a) => (!filtro.cat || a.cat === filtro.cat) && (!filtro.registro || a.registro === filtro.registro) && !filtro.excluir?.includes(a.id))
    .filter((a) => { const b = norm([a.id, a.quien, a.desc, a.aparece, a.emocion, a.funcion, a.claves.join(' ')].join(' ')); return ws.every((w) => b.includes(w)); });
};

export { ACTIVOS };
export type { TActivo, Categoria };
export { Persona, PERSONAS, JURISTAS, FIGURAS } from './personajes';
export { Bandera, BANDERAS } from './banderas';
export { SEDES } from './sedes';
export { PintaSede } from './reg-lugares';
export { ESCENAS } from './escenas';
export { ESCENAS_ES } from './escenas-es';
export { OBJETOS } from './objetos';
export { CONCEPTOS } from './conceptos';
export { FONDOS } from './fondos';
export { FondoEscena } from './FondoEscena';
export { FONDO_OSCURO, DE_SIEMPRE, esOscuro } from './fondos-meta';
export { MAPAS, Mapa, enMapa, MapaEspana, regiones } from './mapas';
export { GRAFICOS } from './graficos';
export { ICONOS } from './iconos';
export { Realismo, useRealismo, REAL } from './real';
