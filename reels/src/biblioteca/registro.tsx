// Registro maestro de la biblioteca: todas las piezas con su nombre de archivo y sus metadatos.
import type { Activo } from './base';
import { PERSONAS } from './personajes';
import { REG_PERSONAJES } from './reg-personajes';
import { REG_SEDES, REG_ESCENAS } from './reg-lugares';
import { REG_OBJETOS, REG_CONCEPTOS } from './reg-cosas';
import { REG_FONDOS, REG_MAPAS, REG_MAPAS_ES, REG_GRAFICOS, REG_ICONOS, REG_BANDERAS } from './reg-recursos';


const SEDES_ES = 'CONGRESO_DIPUTADOS|MONCLOA|SENADO|ZARZUELA|TRIBUNAL_SUPREMO|TRIBUNAL_CONSTITUCIONAL|REAL_CASA_CORREOS|PALAU_GENERALITAT|AJURIA_ENEA|PALACIO_SAN_TELMO';
const PERSONAS_DE_ESPANA = Object.keys(PERSONAS).filter((k) => /^es(_|$)/.test(PERSONAS[k].pais)).map((k) => k.toUpperCase()).join('|');
const ES = new RegExp(`^(PERSONAJE_(${PERSONAS_DE_ESPANA})_|INSTITUCION_(${SEDES_ES})_|INTERIOR_CONGRESO_|MAPA_ESPANA_|GRAFICO_CONGRESO_2026|BANDERA_ES_)`);
/** Todo lo que sirve para política española lleva esa clave, para encontrarlo con buscar('política española'). */
const conClaveEs = (a: Activo): Activo => (ES.test(a.id) && !a.claves.includes('política española') ? { ...a, claves: [...a.claves, 'política española'] } : a);

export const ACTIVOS: Activo[] = [
  ...REG_PERSONAJES,
  ...REG_SEDES,
  ...REG_ESCENAS,
  ...REG_CONCEPTOS,
  ...REG_OBJETOS,
  ...REG_FONDOS,
  ...REG_MAPAS,
  ...REG_MAPAS_ES,
  ...REG_GRAFICOS,
  ...REG_ICONOS,
  ...REG_BANDERAS,
].map(conClaveEs);
