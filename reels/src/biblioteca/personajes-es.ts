// Figuras políticas de España. Cargos comprobados el 26-12-2026: tras las generales del 29-11-2026 el Gobierno está
// en funciones y la investidura se espera para enero de 2027, así que hay que volver a comprobarlos antes de cada vídeo.
import type { Ficha } from './personajes';

const NAVY = '#1C2541', GRIS = '#3A3F4A', NEGRO = '#1B1D22', AZUL = '#2D5DA8', GRANATE = '#8A1C2B';
const P1 = '#F3CFB3', P2 = '#F0C6A4', P3 = '#EBC39C', P4 = '#E3B08A';
const CAMBIA = 'Gobierno en funciones a 26-12-2026: comprobar el cargo tras la investidura.';
const tj = (trajeC = NAVY, corbata = AZUL) => ({ ropa: 'traje' as const, trajeC, corbata });
const mj = (trajeC: string) => ({ mujer: true, ropa: 'traje_mujer' as const, trajeC });

export const PERSONAS_ES: Record<string, Ficha> = {
  // ── PP ──
  feijoo: { nombre: 'Alberto Núñez Feijóo', rol: 'Presidente del Partido Popular desde 2022', pais: 'es', piel: P2, cara: 'alargada', pelo: 'raya', peloC: '#85878B', ojos: 'estrechos', edad: 2, ...tj(NAVY, AZUL), aviso: 'Candidato previsto a la investidura a 26-12-2026: comprobar el cargo antes de usar.' },
  feijoo_cazadora: { nombre: 'Alberto Núñez Feijóo, versión cazadora y cadenas', rol: 'Presidente del Partido Popular desde 2022', pais: 'es', piel: P2, cara: 'alargada', pelo: 'raya', peloC: '#85878B', ojos: 'estrechos', edad: 2, ropa: 'cazadora', trajeC: '#24262C', extras: ['cadenas', 'brillante'], aviso: 'Vestuario de PARODIA inventado: solo en piezas de humor y con el rótulo «sátira»; nunca en una noticia.' },
  ayuso: { nombre: 'Isabel Díaz Ayuso', rol: 'Presidenta de la Comunidad de Madrid desde 2019 (PP)', pais: 'es_md', piel: P1, cara: 'oval', pelo: 'media', peloC: '#3A2620', ojos: 'grandes', ...mj('#C8202F') },
  alvarez_de_toledo: { nombre: 'Cayetana Álvarez de Toledo', rol: 'Presidenta del Congreso de los Diputados desde diciembre de 2026 (PP)', pais: 'es', piel: P1, cara: 'fina', pelo: 'larga', peloC: '#DCC08A', ojosC: '#4A7A9A', ...mj('#2E323B') },
  tellado: { nombre: 'Miguel Tellado', rol: 'Secretario general del PP desde 2025', pais: 'es', piel: P2, cara: 'redonda', pelo: 'corto', peloC: '#3A302A', barba: 'corta', barbaC: '#5A4E46', ...tj(NAVY, '#3A6AB0') },
  ester_munoz: { nombre: 'Ester Muñoz', rol: 'Portavoz del PP en el Congreso desde 2025', pais: 'es', piel: P1, cara: 'oval', pelo: 'media', peloC: '#8A6240', ...mj('#2D5DA8'), aviso: 'Comprobar la portavocía de la nueva legislatura.' },
  semper: { nombre: 'Borja Sémper', rol: 'Portavoz nacional del PP', pais: 'es', piel: P3, cara: 'alargada', pelo: 'atras', peloC: '#6E6A66', barba: 'corta', barbaC: '#8E8A86', ...tj('#2E3A55', 'ninguna') },
  gamarra: { nombre: 'Cuca Gamarra', rol: 'Dirigente del PP, secretaria general entre 2022 y 2025', pais: 'es', piel: P1, cara: 'redonda', pelo: 'bob', peloC: '#A67C4E', ...mj('#1F6E6A') },
  juanma_moreno: { nombre: 'Juanma Moreno', rol: 'Presidente de la Junta de Andalucía desde 2019 (PP)', pais: 'es_an', piel: P3, cara: 'oval', pelo: 'raya', peloC: '#4E443C', barba: 'sombra', edad: 1, ...tj('#26406E', '#1E8E3E') },
  manueco: { nombre: 'Alfonso Fernández Mañueco', rol: 'Presidente de Castilla y León desde 2019 (PP)', pais: 'es_cl', piel: P2, cara: 'ancha', pelo: 'atras', peloC: '#9A9A9A', edad: 2, ...tj(GRIS, '#6E2A6A') },
  azcon: { nombre: 'Jorge Azcón', rol: 'Presidente de Aragón desde 2023 (PP)', pais: 'es_ar', piel: P2, cara: 'fina', pelo: 'corto', peloC: '#4A3E36', barba: 'sombra', ...tj(NAVY, GRANATE) },
  guardiola: { nombre: 'María Guardiola', rol: 'Presidenta de la Junta de Extremadura desde 2023 (PP)', pais: 'es_ex', piel: P1, cara: 'oval', pelo: 'media', peloC: '#C49A62', ojosC: '#5A7A5A', ...mj('#1E7A4A') },
  perez_llorca: { nombre: 'Juanfran Pérez Llorca', rol: 'Presidente de la Generalitat Valenciana desde 2025 (PP)', pais: 'es_vc', piel: P3, cara: 'redonda', pelo: 'corto', peloC: '#2E2622', barba: 'corta', barbaC: '#3A302A', ...tj(NAVY, AZUL) },
  lopez_miras: { nombre: 'Fernando López Miras', rol: 'Presidente de la Región de Murcia desde 2017 (PP)', pais: 'es_mc', piel: P3, cara: 'oval', pelo: 'raya', peloC: '#3A2E26', barba: 'corta', barbaC: '#4A3A30', ...tj('#26406E', GRANATE) },
  rueda: { nombre: 'Alfonso Rueda', rol: 'Presidente de la Xunta de Galicia desde 2022 (PP)', pais: 'es_ga', piel: P2, cara: 'alargada', pelo: 'corto', peloC: '#8E8E8E', edad: 1, ...tj(NAVY, '#4A9AC8') },
  prohens: { nombre: 'Marga Prohens', rol: 'Presidenta de las Islas Baleares desde 2023 (PP)', pais: 'es_ib', piel: P1, cara: 'oval', pelo: 'larga', peloC: '#7A5236', ...mj('#E9E4DA') },
  almeida: { nombre: 'José Luis Martínez-Almeida', rol: 'Alcalde de Madrid desde 2019 (PP)', pais: 'es_md', piel: P2, cara: 'redonda', pelo: 'raya', peloC: '#3A302A', orejas: 'grandes', edad: 1, ...tj(NAVY, '#3A6AB0') },
  // ── Vox ──
  abascal: { nombre: 'Santiago Abascal', rol: 'Presidente de Vox desde 2014', pais: 'es', piel: P3, cara: 'cuadrada', pelo: 'atras', peloC: '#2E2622', barba: 'completa', barbaC: '#3A302A', cejas: 11, ...tj('#26406E', 'ninguna') },
  hernandez_quero: { nombre: 'Carlos Hernández Quero', rol: 'Portavoz de Vox en el Congreso desde diciembre de 2026', pais: 'es', piel: P2, cara: 'alargada', pelo: 'ondulado', peloC: '#4A3426', barba: 'sombra', ...tj('#4A5A46', 'ninguna') },
  millan: { nombre: 'Pepa Millán', rol: 'Vicepresidenta primera del Congreso desde diciembre de 2026 (Vox)', pais: 'es', piel: P1, cara: 'fina', pelo: 'larga', peloC: '#4E3626', ...mj('#2E6E3E') },
  // ── PSOE y Gobierno en funciones ──
  armengol: { nombre: 'Francina Armengol', rol: 'Presidenta de la gestora del PSOE (2026); presidió el Congreso (2023-2026)', pais: 'es', piel: P2, cara: 'redonda', pelo: 'bob', peloC: '#6E3E2A', edad: 1, ...mj('#B0303E'), aviso: 'Dirección provisional hasta el congreso del partido.' },
  patxi_lopez: { nombre: 'Patxi López', rol: 'Portavoz del PSOE en el Congreso desde 2022; lehendakari (2009-2012)', pais: 'es', piel: P2, cara: 'ancha', pelo: 'corto', peloC: '#B0B0B0', barba: 'corta', barbaC: '#C6C6C6', gafas: 'finas', edad: 2, ...tj(GRIS, 'ninguna') },
  mj_montero: { nombre: 'María Jesús Montero', rol: 'Vicepresidenta segunda del Senado desde diciembre de 2026; ministra de Hacienda (2018-2026) (PSOE)', pais: 'es', piel: P3, cara: 'alargada', pelo: 'volumen', peloC: '#8A5C3A', edad: 1, ...mj('#D2453A') },
  bolanos: { nombre: 'Félix Bolaños', rol: 'Ministro de la Presidencia y Justicia, en funciones (PSOE)', pais: 'es', piel: P2, cara: 'oval', pelo: 'entradas', peloC: '#3E342E', gafas: 'rectas', ...tj(NAVY, GRANATE), aviso: CAMBIA },
  cuerpo: { nombre: 'Carlos Cuerpo', rol: 'Vicepresidente primero y ministro de Economía, en funciones', pais: 'es', piel: P3, cara: 'fina', pelo: 'corto', peloC: '#2E2622', barba: 'corta', barbaC: '#3A302A', ...tj('#26406E', AZUL), aviso: CAMBIA },
  robles: { nombre: 'Margarita Robles', rol: 'Ministra de Defensa desde 2018, en funciones', pais: 'es', piel: P1, cara: 'oval', pelo: 'bob', peloC: '#CDB483', edad: 2, ...mj('#3E5A8A'), aviso: CAMBIA },
  marlaska: { nombre: 'Fernando Grande-Marlaska', rol: 'Ministro del Interior desde 2018, en funciones', pais: 'es', piel: P4, cara: 'fina', pelo: 'corto', peloC: '#8A8A8A', edad: 2, ...tj(NEGRO, '#5B6B84'), aviso: CAMBIA },
  saiz: { nombre: 'Elma Saiz', rol: 'Ministra de Inclusión y portavoz del Gobierno, en funciones (PSOE)', pais: 'es', piel: P1, cara: 'oval', pelo: 'media', peloC: '#B98F58', ...mj('#E08A3A'), aviso: CAMBIA },
  oscar_lopez: { nombre: 'Óscar López', rol: 'Ministro para la Transformación Digital, en funciones (PSOE)', pais: 'es', piel: P2, cara: 'alargada', pelo: 'corto', peloC: '#5A5048', barba: 'corta', barbaC: '#8E8680', ...tj('#2E3A55', 'ninguna'), aviso: CAMBIA },
  morant: { nombre: 'Diana Morant', rol: 'Ministra de Ciencia y Universidades, en funciones (PSOE)', pais: 'es', piel: P3, cara: 'oval', pelo: 'larga', peloC: '#3A281E', ...mj('#F0EDE4'), aviso: CAMBIA },
  illa: { nombre: 'Salvador Illa', rol: 'Presidente de la Generalitat de Cataluña desde 2024 (PSC)', pais: 'es_ct', piel: P2, cara: 'alargada', pelo: 'raya', peloC: '#2E2A28', gafas: 'gruesas', edad: 1, ...tj(NEGRO, '#26304A') },
  page: { nombre: 'Emiliano García-Page', rol: 'Presidente de Castilla-La Mancha desde 2015 (PSOE)', pais: 'es_cm', piel: P2, cara: 'ancha', pelo: 'corto', peloC: '#7E7A76', edad: 1, ...tj('#26406E', GRANATE) },
  barbon: { nombre: 'Adrián Barbón', rol: 'Presidente del Principado de Asturias desde 2019 (PSOE)', pais: 'es_as', piel: P2, cara: 'redonda', pelo: 'corto', peloC: '#3E322A', barba: 'completa', barbaC: '#5A463A', ...tj(NAVY, '#3A7AD0') },
  chivite: { nombre: 'María Chivite', rol: 'Presidenta de Navarra desde 2019 (PSOE)', pais: 'es_na', piel: P1, cara: 'oval', pelo: 'bob', peloC: '#5A3A28', ...mj('#A3202E') },
  // ── Izquierda ──
  yolanda_diaz: { nombre: 'Yolanda Díaz', rol: 'Vicepresidenta segunda y ministra de Trabajo, en funciones', pais: 'es', piel: P1, cara: 'alargada', pelo: 'larga', peloC: '#DDBF86', ojosC: '#5A7A6A', edad: 1, ...mj('#F4F1EA'), aviso: CAMBIA },
  colau: { nombre: 'Ada Colau', rol: 'Portavoz del Frente Amplio en el Congreso desde diciembre de 2026; alcaldesa de Barcelona (2015-2023)', pais: 'es', piel: P2, cara: 'redonda', pelo: 'bob', peloC: '#4A3226', ...mj('#6E4A8A') },
  monica_garcia: { nombre: 'Mónica García', rol: 'Ministra de Sanidad, en funciones (Más Madrid)', pais: 'es', piel: P2, cara: 'fina', pelo: 'media', peloC: '#8E6A46', ...mj('#1F8A7A'), aviso: CAMBIA },
  urtasun: { nombre: 'Ernest Urtasun', rol: 'Ministro de Cultura, en funciones', pais: 'es', piel: P2, cara: 'alargada', pelo: 'ondulado', peloC: '#5A4030', barba: 'corta', barbaC: '#6E5240', ...tj('#3E4A3E', 'ninguna'), aviso: CAMBIA },
  irene_montero: { nombre: 'Irene Montero', rol: 'Ministra de Igualdad (2020-2023), dirigente de Podemos hasta 2026', epoca: 'histórico reciente', pais: 'es', piel: P1, cara: 'oval', pelo: 'larga', peloC: '#33241C', ...mj('#7A3E8E'), aviso: 'Anunció que dejaba la política tras el 29-11-2026.' },
  belarra: { nombre: 'Ione Belarra', rol: 'Secretaria general de Podemos desde 2021, en retirada', pais: 'es', piel: P1, cara: 'redonda', pelo: 'media', peloC: '#4A3024', ...mj('#5E2E7A'), aviso: 'Anunció que dejará el cargo en la asamblea de marzo de 2027.' },
  pablo_iglesias: { nombre: 'Pablo Iglesias', rol: 'Fundador de Podemos, vicepresidente del Gobierno (2020-2021)', epoca: 'histórico reciente', pais: 'es', piel: P3, cara: 'fina', pelo: 'coleta', peloC: '#3A2A20', barba: 'perilla', barbaC: '#4A382C', ropa: 'camisa', trajeC: '#E6EBF2', aviso: 'Dibujado con la coleta de su etapa política; se la cortó en 2021.' },
  // ── Partidos nacionalistas y territoriales ──
  rufian: { nombre: 'Gabriel Rufián', rol: 'Portavoz de ERC en el Congreso', pais: 'es_ct', piel: P3, cara: 'redonda', pelo: 'corto', peloC: '#1E1A18', barba: 'completa', barbaC: '#2A2420', ropa: 'camisa', trajeC: '#2A2C33' },
  junqueras: { nombre: 'Oriol Junqueras', rol: 'Presidente de ERC', pais: 'es_ct', piel: P2, cara: 'ancha', pelo: 'corto', peloC: '#4A3E36', barba: 'completa', barbaC: '#7E726A', ojos: 'estrechos', edad: 1, ...tj(GRIS, 'ninguna') },
  puigdemont: { nombre: 'Carles Puigdemont', rol: 'Presidente de Junts; presidente de la Generalitat (2016-2017)', pais: 'es_ct', piel: P2, cara: 'oval', pelo: 'flequillo', peloC: '#3E322A', gafas: 'finas', edad: 1, ...tj(NAVY, '#26304A'), aviso: 'Volvió a España el 12-12-2026 tras aplicarse la amnistía.' },
  nogueras: { nombre: 'Míriam Nogueras', rol: 'Portavoz de Junts en el Congreso', pais: 'es_ct', piel: P1, cara: 'fina', pelo: 'larga', peloC: '#A67E50', ...mj('#1FA79A') },
  aitor_esteban: { nombre: 'Aitor Esteban', rol: 'Presidente del PNV desde 2025', pais: 'es_pv', piel: P2, cara: 'alargada', pelo: 'calvo_lados', peloC: '#A8A8A8', barba: 'corta', barbaC: '#BDBDBD', gafas: 'finas', edad: 2, ...tj(GRIS, '#1E7A4A') },
  pradales: { nombre: 'Imanol Pradales', rol: 'Lehendakari del País Vasco desde 2024 (PNV)', pais: 'es_pv', piel: P2, cara: 'fina', pelo: 'entradas', peloC: '#4A3E36', barba: 'corta', barbaC: '#6A5C52', ...tj(NAVY, '#1E7A4A') },
  otegi: { nombre: 'Arnaldo Otegi', rol: 'Coordinador general de EH Bildu', pais: 'es_pv', piel: P3, cara: 'cuadrada', pelo: 'corto', peloC: '#9A9A9A', edad: 2, ropa: 'camisa', trajeC: '#3A4A5E' },
  ponton: { nombre: 'Ana Pontón', rol: 'Portavoz nacional del BNG', pais: 'es_ga', piel: P1, cara: 'redonda', pelo: 'media', peloC: '#5E3E2A', ...mj('#3A8AC0') },
  clavijo: { nombre: 'Fernando Clavijo', rol: 'Presidente de Canarias desde 2023 (Coalición Canaria)', pais: 'es_cn', piel: P3, cara: 'oval', pelo: 'corto', peloC: '#8A8480', barba: 'sombra', edad: 1, ...tj('#26406E', '#E0B020') },
  // ── Casa Real ──
  letizia: { nombre: 'Letizia Ortiz', rol: 'Reina consorte de España desde 2014', pais: 'es', piel: P1, cara: 'fina', pelo: 'media', peloC: '#6A4A34', edad: 1, ...mj('#C2283A'), },
  leonor: { nombre: 'Leonor de Borbón', rol: 'Princesa de Asturias, heredera de la Corona', pais: 'es', piel: P1, cara: 'oval', pelo: 'larga', peloC: '#D8B878', ojosC: '#4A7AAA', ...mj('#F2EFE8') },
  juan_carlos_i: { nombre: 'Juan Carlos I', rol: 'Rey de España (1975-2014)', epoca: 'histórico', pais: 'es', piel: P2, cara: 'alargada', nariz: 'grande', pelo: 'entradas', peloC: '#B0A898', edad: 2, ...tj(NAVY, AZUL) },
  // ── Presidentes y figuras históricas ──
  adolfo_suarez: { nombre: 'Adolfo Suárez', rol: 'Presidente del Gobierno de España (1976-1981)', epoca: 'histórico', pais: 'es', piel: P3, cara: 'cuadrada', pelo: 'raya', peloC: '#1E1A18', edad: 1, ...tj('#2E323B', '#26304A') },
  calvo_sotelo: { nombre: 'Leopoldo Calvo-Sotelo', rol: 'Presidente del Gobierno de España (1981-1982)', epoca: 'histórico', pais: 'es', piel: P1, cara: 'alargada', pelo: 'calvo_lados', peloC: '#6A6058', gafas: 'gruesas', edad: 2, ...tj(GRIS, '#3A3F4A') },
  zapatero: { nombre: 'José Luis Rodríguez Zapatero', rol: 'Presidente del Gobierno de España (2004-2011)', epoca: 'histórico', pais: 'es', piel: P1, cara: 'fina', pelo: 'raya', peloC: '#6A5C50', cejas: 13, ojos: 'grandes', ojosC: '#4A7AAA', edad: 1, ...tj(NAVY, '#C2283A') },
  rajoy: { nombre: 'Mariano Rajoy', rol: 'Presidente del Gobierno de España (2011-2018)', epoca: 'histórico', pais: 'es', piel: P2, cara: 'alargada', pelo: 'raya', peloC: '#4A3E36', barba: 'completa', barbaC: '#DADADA', gafas: 'finas', edad: 2, ...tj(NAVY, AZUL) },
  fraga: { nombre: 'Manuel Fraga', rol: 'Ponente de la Constitución, fundador de AP y presidente de Galicia (1990-2005)', epoca: 'histórico', pais: 'es', piel: P2, cara: 'ancha', pelo: 'calvo_lados', peloC: '#A8A8A8', ojos: 'caidos', edad: 2, ...tj(GRIS, GRANATE), aviso: 'Fue ministro durante la dictadura (1962-1969): dar el contexto.' },
  carrillo: { nombre: 'Santiago Carrillo', rol: 'Secretario general del PCE (1960-1982)', epoca: 'histórico', pais: 'es', piel: P2, cara: 'redonda', pelo: 'calvo_lados', peloC: '#8A8078', gafas: 'gruesas', edad: 2, ...tj('#5A5048', '#3A3F4A') },
  albert_rivera: { nombre: 'Albert Rivera', rol: 'Presidente de Ciudadanos (2006-2019)', epoca: 'histórico reciente', pais: 'es', piel: P3, cara: 'cuadrada', pelo: 'corto', peloC: '#2E2622', ...tj(NAVY, '#E07A2A') },
  azana: { nombre: 'Manuel Azaña', rol: 'Presidente de la Segunda República (1936-1939)', epoca: 'histórico', pais: 'es_rep', piel: P1, cara: 'ancha', pelo: 'calvo_lados', peloC: '#6A6058', gafas: 'redondas', edad: 1, ...tj('#2E323B', '#2A2A2A') },
  campoamor: { nombre: 'Clara Campoamor', rol: 'Diputada que defendió el voto femenino en 1931', epoca: 'histórico', pais: 'es_rep', piel: P1, cara: 'redonda', pelo: 'bob', peloC: '#2E2622', edad: 1, ...mj('#3A3F4A'), extras: ['perlas'] },
  ibarruri: { nombre: 'Dolores Ibárruri', rol: 'Dirigente del PCE, «Pasionaria», diputada en 1936 y 1977', epoca: 'histórico', pais: 'es', piel: P2, cara: 'alargada', pelo: 'mono', peloC: '#C8C8C8', edad: 2, ...mj('#1B1D22'), extras: ['pendientes'] },
};
