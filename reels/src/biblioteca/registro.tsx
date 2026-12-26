// Registro maestro de la biblioteca: todas las piezas con su nombre de archivo y sus metadatos.
import type { Activo } from './base';
import { REG_PERSONAJES } from './reg-personajes';
import { REG_SEDES, REG_ESCENAS } from './reg-lugares';
import { REG_OBJETOS, REG_CONCEPTOS } from './reg-cosas';
import { REG_FONDOS, REG_MAPAS, REG_GRAFICOS, REG_ICONOS, REG_BANDERAS } from './reg-recursos';

export const ACTIVOS: Activo[] = [
  ...REG_PERSONAJES,
  ...REG_SEDES,
  ...REG_ESCENAS,
  ...REG_CONCEPTOS,
  ...REG_OBJETOS,
  ...REG_FONDOS,
  ...REG_MAPAS,
  ...REG_GRAFICOS,
  ...REG_ICONOS,
  ...REG_BANDERAS,
];
