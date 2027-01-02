// Mapas geopolíticos sin rótulos (1080x1080) con fronteras reales de Natural Earth (world-atlas, escala 1:50 M).
// Cada mapa encuadra una región y destaca los países indicados; el resto queda en gris de contexto.
import React from 'react';
import { geoMercator, geoEqualEarth, geoOrthographic, geoPath, geoCentroid } from 'd3-geo';
import { feature } from 'topojson-client';
import { paises, ligero } from './geo';
import ccaa from './datos/espana-ccaa.json';
import { P, tono } from './base';
import { Trama, n1, useNatural, useUid } from './natural-base';

const S = 1080;
type M = { nombre: string; claves: string[]; bbox?: [number, number, number, number]; proj?: 'mercator' | 'equal' | 'polar'; destacar: Record<string, string>; flechas?: [number, number, number, number][]; aviso?: string; funcion: string };

const UE27 = ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Malta', 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden'];
const OTAN = [...UE27.filter((p) => !['Austria', 'Cyprus', 'Ireland', 'Malta'].includes(p)), 'United States of America', 'Canada', 'United Kingdom', 'Norway', 'Iceland', 'Turkey', 'Albania', 'Montenegro', 'North Macedonia', 'Macedonia'];
const col = (lista: string[], c: string) => Object.fromEntries(lista.map((p) => [p, c]));
const POL = ['#3B63D6', '#1E8E3E', '#D9A441', '#B5553A', '#5B6B84', '#2F5D50', '#A3352E', '#6E2233', '#3B7DD8', '#C8A85A', '#8C877C'];
const politico = (lista: string[]) => Object.fromEntries(lista.map((p, i) => [p, POL[i % POL.length]]));

export const MAPAS: Record<string, M> = {
  MUNDO_COMPLETO: { nombre: 'Mundo completo', claves: ['mundo', 'planeta', 'global', 'países'], proj: 'equal', destacar: {}, funcion: 'Base para marcar países o rutas globales.' },
  EUROPA_UE27: { nombre: 'Europa con los 27 de la UE destacados', claves: ['Unión Europea', 'UE27', 'Europa', 'Estados miembros', 'ampliación'], bbox: [-25, 34, 45, 71], destacar: col(UE27, P.azul), funcion: 'Quién está en la UE; ampliación; Brexit.' },
  OTAN_MIEMBROS: { nombre: 'Miembros de la OTAN en el Atlántico Norte', claves: ['OTAN', 'Alianza Atlántica', 'aliados', 'artículo 5', 'flanco este'], bbox: [-130, 20, 50, 75], destacar: col(OTAN, '#0B2A5B'), aviso: 'Lista de miembros a 2024 (32): comprobar adhesiones posteriores.', funcion: 'Mapa de la Alianza y su frontera con Rusia.' },
  UCRANIA_RUSIA: { nombre: 'Ucrania y Rusia', claves: ['Ucrania', 'Rusia', 'guerra', 'invasión', 'Crimea', 'Donbás'], bbox: [20, 42, 50, 56], destacar: { Ukraine: '#F2C53D', Russia: '#B5553A', Belarus: '#C9A9A0' }, aviso: 'Fronteras de Natural Earth: no muestran las zonas ocupadas; marcar aparte Crimea y el Donbás con su estatus.', funcion: 'Contexto geográfico de la guerra.' },
  ORIENTE_MEDIO: { nombre: 'Oriente Medio', claves: ['Oriente Medio', 'Israel', 'Palestina', 'Irán', 'Siria', 'Líbano', 'Gaza', 'Cisjordania'], bbox: [26, 12, 62, 42], destacar: politico(['Israel', 'Palestine', 'Lebanon', 'Syria', 'Jordan', 'Iraq', 'Iran', 'Saudi Arabia', 'Egypt', 'Yemen', 'Turkey', 'Kuwait', 'Qatar', 'United Arab Emirates', 'Oman']), aviso: 'Territorios palestinos y altos del Golán según Natural Earth: indicar su estatus en el rótulo.', funcion: 'Conflictos de la región.' },
  GOLFO_ORMUZ: { nombre: 'Golfo Pérsico y estrecho de Ormuz', claves: ['Ormuz', 'Golfo Pérsico', 'Irán', 'petróleo', 'estrecho', 'Arabia Saudí'], bbox: [46, 22, 60, 31], destacar: { Iran: '#2F5D50', 'Saudi Arabia': '#1E8E3E', 'United Arab Emirates': '#B5553A', Oman: '#D9A441', Qatar: '#6E2233', Kuwait: '#5B6B84', Bahrain: '#A3352E', Iraq: '#8C877C' }, funcion: 'Rutas del petróleo y tensiones navales.' },
  MAR_CHINA_MERIDIONAL: { nombre: 'Mar de China Meridional', claves: ['Mar de China Meridional', 'China', 'Filipinas', 'Vietnam', 'islas Spratly', 'línea de nueve trazos'], bbox: [100, -2, 126, 26], destacar: { China: '#D6304A', Vietnam: '#D9A441', Philippines: '#3B63D6', Malaysia: '#2F5D50', Brunei: '#6E2233', Indonesia: '#8C877C', Taiwan: '#5B6B84' }, aviso: 'Las reclamaciones marítimas no están dibujadas: añadirlas como capa propia.', funcion: 'Disputas marítimas en Asia.' },
  ESTRECHO_TAIWAN: { nombre: 'Estrecho de Taiwán', claves: ['Taiwán', 'China', 'estrecho', 'reunificación', 'tensión'], bbox: [113, 20, 126, 28], destacar: { China: '#D6304A', Taiwan: '#3B63D6' }, aviso: 'Estatus internacional disputado: cuidar el lenguaje.', funcion: 'La tensión entre Pekín y Taipéi.' },
  PENINSULA_COREA: { nombre: 'Península de Corea', claves: ['Corea del Norte', 'Corea del Sur', 'paralelo 38', 'nuclear', 'zona desmilitarizada'], bbox: [123, 33, 132, 43.5], destacar: { 'North Korea': '#D6304A', 'South Korea': '#3B63D6', China: '#C9A9A0', Japan: '#D9D2C2' }, funcion: 'Las dos Coreas.' },
  SAHEL: { nombre: 'Sahel', claves: ['Sahel', 'Mali', 'Níger', 'Burkina Faso', 'Chad', 'yihadismo', 'golpes de Estado'], bbox: [-18, 8, 26, 26], destacar: politico(['Mauritania', 'Mali', 'Burkina Faso', 'Niger', 'Chad', 'Sudan', 'Senegal', 'Nigeria']), funcion: 'Golpes de Estado e inseguridad en el Sahel.' },
  CUERNO_AFRICA: { nombre: 'Cuerno de África', claves: ['Cuerno de África', 'Somalia', 'Etiopía', 'Eritrea', 'Yibuti', 'mar Rojo', 'piratería'], bbox: [30, -3, 53, 18], destacar: politico(['Ethiopia', 'Somalia', 'Somaliland', 'Eritrea', 'Djibouti', 'Kenya', 'Sudan', 'S. Sudan', 'South Sudan']), funcion: 'Conflictos y rutas del mar Rojo.' },
  BALCANES: { nombre: 'Balcanes occidentales', claves: ['Balcanes', 'Yugoslavia', 'Serbia', 'Kosovo', 'Bosnia', 'Srebrenica'], bbox: [13, 39.5, 23.5, 47], destacar: politico(['Serbia', 'Kosovo', 'Bosnia and Herz.', 'Bosnia and Herzegovina', 'Croatia', 'Montenegro', 'Macedonia', 'North Macedonia', 'Albania', 'Slovenia']), aviso: 'Kosovo aparece como entidad separada; su reconocimiento es disputado.', funcion: 'Guerras de Yugoslavia y la ampliación de la UE.' },
  CAUCASO: { nombre: 'Cáucaso Sur', claves: ['Cáucaso', 'Georgia', 'Armenia', 'Azerbaiyán', 'Nagorno Karabaj', 'Abjasia'], bbox: [38, 37.5, 51, 44.5], destacar: { Georgia: '#D6304A', Armenia: '#D9A441', Azerbaijan: '#3B63D6', Russia: '#D9D2C2', Turkey: '#E6E0D2', Iran: '#E6E0D2' }, funcion: 'Conflictos del Cáucaso.' },
  ARTICO: { nombre: 'Ártico visto desde el polo', claves: ['Ártico', 'polo norte', 'deshielo', 'rutas', 'Groenlandia', 'Consejo Ártico'], proj: 'polar', destacar: { Russia: '#B5553A', Canada: '#D6304A', 'United States of America': '#3B63D6', Greenland: '#F4F8FB', Norway: '#2F5D50', Denmark: '#2F5D50', Iceland: '#5B6B84', Sweden: '#D9A441', Finland: '#8C877C' }, funcion: 'Rivalidad por el Ártico y Groenlandia.' },
  LATINOAMERICA: { nombre: 'América Latina', claves: ['América Latina', 'Sudamérica', 'Mercosur', 'Venezuela', 'Brasil', 'Argentina'], bbox: [-118, -56, -33, 33], destacar: politico(['Mexico', 'Guatemala', 'Honduras', 'Nicaragua', 'Costa Rica', 'Panama', 'Colombia', 'Venezuela', 'Ecuador', 'Peru', 'Brazil', 'Bolivia', 'Paraguay', 'Chile', 'Argentina', 'Uruguay', 'Cuba', 'Dominican Rep.', 'Haiti', 'Guyana', 'Suriname', 'El Salvador', 'Belize']), funcion: 'Política latinoamericana y relaciones con Europa.' },
  MEDITERRANEO_RUTAS: { nombre: 'Mediterráneo con rutas migratorias', claves: ['Mediterráneo', 'migración', 'rutas', 'Lampedusa', 'Canarias', 'pateras', 'Frontex'], bbox: [-20, 26, 37, 47], destacar: { ...col(UE27, '#BFD0EA'), Morocco: '#E6D3A8', Algeria: '#E6D3A8', Tunisia: '#E6D3A8', Libya: '#E6D3A8', Egypt: '#E6D3A8', Turkey: '#E6D3A8' }, flechas: [[-10, 30, -15.5, 28.2], [13, 32.8, 12.6, 35.5], [-2, 35.3, -4.5, 36.5], [27, 37.5, 25, 38.5]], aviso: 'Rutas aproximadas: indicar la fuente de los datos (ACNUR, Frontex).', funcion: 'Rutas migratorias hacia Europa.' },
  ESTRECHO_GIBRALTAR: { nombre: 'Estrecho de Gibraltar, España y Marruecos', claves: ['Gibraltar', 'Ceuta', 'Melilla', 'Marruecos', 'España', 'estrecho', 'Sáhara'], bbox: [-10, 33.5, -1, 38.5], destacar: { Spain: '#D9A441', Morocco: '#B5553A', Portugal: '#D9D2C2', Algeria: '#E6E0D2', 'United Kingdom': '#3B63D6' }, aviso: 'Ceuta, Melilla y Gibraltar no se distinguen a esta escala: marcarlos aparte.', funcion: 'Relaciones España-Marruecos y el estrecho.' },
  AFRICA_UNION: { nombre: 'África', claves: ['África', 'Unión Africana', 'continente', 'descolonización', 'recursos'], bbox: [-20, -36, 53, 38], destacar: {}, funcion: 'Continente africano (colorear países encima).' },
};
const AFR = ['Morocco', 'Algeria', 'Tunisia', 'Libya', 'Egypt', 'Mauritania', 'Mali', 'Niger', 'Chad', 'Sudan', 'S. Sudan', 'Ethiopia', 'Eritrea', 'Djibouti', 'Somalia', 'Somaliland', 'Kenya', 'Uganda', 'Tanzania', 'Rwanda', 'Burundi', 'Dem. Rep. Congo', 'Congo', 'Gabon', 'Eq. Guinea', 'Cameroon', 'Central African Rep.', 'Nigeria', 'Benin', 'Togo', 'Ghana', "Côte d'Ivoire", 'Burkina Faso', 'Liberia', 'Sierra Leone', 'Guinea', 'Guinea-Bissau', 'Senegal', 'Gambia', 'Angola', 'Zambia', 'Malawi', 'Mozambique', 'Zimbabwe', 'Botswana', 'Namibia', 'South Africa', 'Lesotho', 'eSwatini', 'Madagascar', 'W. Sahara'];
MAPAS.AFRICA_UNION.destacar = politico(AFR);

const proyeccion = (m: M) => {
  if (m.proj === 'polar') return geoOrthographic().rotate([0, -90]).scale(520).translate([S / 2, S / 2]).clipAngle(55);
  if (m.proj === 'equal' || !m.bbox) return geoEqualEarth().fitExtent([[30, 200], [S - 30, S - 200]], { type: 'Sphere' } as never);
  const [x0, y0, x1, y1] = m.bbox;
  const caja = { type: 'MultiPoint', coordinates: [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [(x0 + x1) / 2, y0], [(x0 + x1) / 2, y1]] };
  return geoMercator().fitExtent([[40, 40], [S - 40, S - 40]], caja as never);
};

// Acabado natural: mar con fondo y espuma en la costa; tierra con grosor, grano de relieve y luz. El trazado de las fronteras no cambia.
const MarN: React.FC<{ tierra: string }> = ({ tierra }) => {
  const id = useUid();
  return <g><linearGradient id={id} x1="0" y1="0" x2="0.7" y2="1"><stop offset={0} stopColor="#fff" stopOpacity={0.4} /><stop offset={0.5} stopColor="#8DB3D4" stopOpacity={0.16} /><stop offset={1} stopColor="#3E6C97" stopOpacity={0.34} /></linearGradient><Trama id={id + 't'} t="piedra" lado={240} />
    <rect width={S} height={S} fill={`url(#${id})`} /><rect width={S} height={S} fill={`url(#${id}t)`} opacity={0.35} />
    {[30, 18, 9].map((w) => <path key={w} d={tierra} fill="none" stroke="#F4FAFF" strokeWidth={w} strokeLinejoin="round" opacity={0.2} />)}
    <path d={tierra} fill="#1E3550" opacity={0.3} transform="translate(4 7)" /><path d={tierra} fill="#1E3550" opacity={0.2} transform="translate(2 3)" /></g>;
};
const TierraN: React.FC<{ tierra: string }> = ({ tierra }) => {
  const id = useUid();
  return <g><Trama id={id + 't'} t="piedra" lado={170} /><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={n1(S * 0.7)} y2={S}><stop offset={0} stopColor="#FFF3DA" stopOpacity={0.2} /><stop offset={0.5} stopColor="#FFF3DA" stopOpacity={0} /><stop offset={1} stopColor="#16203A" stopOpacity={0.22} /></linearGradient>
    <path d={tierra} fill={`url(#${id}t)`} opacity={0.85} /><path d={tierra} fill={`url(#${id})`} /></g>;
};

const cacheMapa: Record<string, { d: string; c: string; n: string }[]> = {};
export const capas = (id: string) => {
  if (cacheMapa[id]) return cacheMapa[id];
  const m = MAPAS[id]; const pr = proyeccion(m); const g = geoPath(pr);
  const res = m.proj === 'equal' || m.proj === 'polar' || id === 'LATINOAMERICA' || id === 'AFRICA_UNION' || id === 'OTAN_MIEMBROS' ? '110' : '50';
  cacheMapa[id] = paises(res).features.filter((ft) => { const [[a, b], [c, d]] = g.bounds(ft); return c > -20 && a < S + 20 && d > -20 && b < S + 20; }).map((ft) => ({ d: ligero(g(ft), 0), c: m.destacar[ft.properties.name] ?? '', n: ft.properties.name })).filter((k) => k.d.length > 4);
  return cacheMapa[id];
};

export const Mapa: React.FC<{ id: string; f?: number; mar?: string; tierra?: string; resaltar?: Record<string, string> }> = ({ id, f = 0, mar = '#DCE6F0', tierra = '#E6DFCF', resaltar }) => {
  const nat = useNatural(), m = MAPAS[id]; const pr = proyeccion(m), tierras = nat ? capas(id).map((k) => k.d).join('') : '';
  const destacados = { ...m.destacar, ...(resaltar ?? {}) };
  const clip = 'mapa' + id;
  return (
    <g clipPath={`url(#${clip})`}>
      <defs><clipPath id={clip}><rect width={S} height={S} /></clipPath></defs>
      <rect width={S} height={S} fill={mar} />
      {m.proj === 'equal' && <path d={geoPath(pr)({ type: 'Sphere' } as never) ?? ''} fill="#C5DFF2" />}
      {m.proj === 'polar' && <circle cx={S / 2} cy={S / 2} r={520 * Math.sin((55 * Math.PI) / 180)} fill="#C5DFF2" />}
      {nat && <MarN tierra={tierras} />}
      {capas(id).map((k, i) => { const c = destacados[k.n] ?? (k.c || ''); return <path key={i} d={k.d} fill={c || tierra} stroke={c ? tono(c, 0.7) : '#C9C1AE'} strokeWidth={c ? 1.6 : 1} />; })}
      {nat && <TierraN tierra={tierras} />}
      {m.flechas?.map(([a, b, c, d], i) => { const p0 = pr([a, b]), p1 = pr([c, d]); if (!p0 || !p1) return null; const mx = (p0[0] + p1[0]) / 2 - (p1[1] - p0[1]) * 0.3, my = (p0[1] + p1[1]) / 2 + (p1[0] - p0[0]) * 0.3; const len = 600; return <g key={i}><path d={`M${p0[0]} ${p0[1]} Q${mx} ${my} ${p1[0]} ${p1[1]}`} stroke={P.rojo} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={Math.max(0, len - f * 10)} /><circle cx={p1[0]} cy={p1[1]} r={12} fill={P.rojo} /></g>; })}
    </g>
  );
};
/** Coordenadas en pantalla de un punto geográfico en un mapa (para poner chinchetas o etiquetas encima). */
export const enMapa = (id: string, lon: number, lat: number) => proyeccion(MAPAS[id])([lon, lat]);
export { geoCentroid };

// ── España por comunidades autónomas ──────────────────────────────────────────────────────────────────
// Límites del Instituto Geográfico Nacional (CC BY 4.0, ign.es) a través de es-atlas (MIT). Canarias va en un recuadro.

type Region = { id: string; d: string; c: [number, number] };
let REGIONES: Region[] | null = null;
export const regiones = (): Region[] => {
  if (REGIONES) return REGIONES;
  const t = ccaa as unknown as TopoJSON.Topology;
  const fc = feature(t, t.objects.autonomous_regions) as unknown as GeoJSON.FeatureCollection;
  const punto = (b: number[][]) => ({ type: 'MultiPoint', coordinates: b }) as never;
  const pen = geoMercator().fitExtent([[50, 90], [S - 50, 850]], punto([[-9.3, 35.9], [4.35, 43.8]]));
  const can = geoMercator().fitExtent([[60, 890], [460, 1040]], punto([[-18.2, 27.6], [-13.4, 29.45]]));
  REGIONES = fc.features.map((ft) => { const g = geoPath(String(ft.id) === '05' ? can : pen); return { id: String(ft.id), d: ligero(g(ft), 1), c: g.centroid(ft) }; });
  return REGIONES;
};
/** Códigos INE: 01 Andalucía, 02 Aragón, 03 Asturias, 04 Baleares, 05 Canarias, 06 Cantabria, 07 CyL, 08 CLM, 09 Cataluña,
 *  10 C. Valenciana, 11 Extremadura, 12 Galicia, 13 Madrid, 14 Murcia, 15 Navarra, 16 País Vasco, 17 La Rioja, 18 Ceuta, 19 Melilla. */
export const MapaEspana: React.FC<{ f?: number; colores?: Record<string, string>; base?: string; mar?: string; escalonado?: boolean }> = ({ f = 0, colores = {}, base = '#E6DFCF', mar = '#DCE6F0', escalonado = true }) => { const nat = useNatural(), tierras = nat ? regiones().map((r) => r.d).join('') : ''; return (
  <g>
    <rect width={S} height={S} fill={mar} />{nat && <MarN tierra={tierras} />}<rect x={40} y={872} width={440} height={186} rx={14} fill="none" stroke="#A9B4C8" strokeWidth={4} />
    {regiones().map((r, i) => { const v = escalonado ? Math.max(0, Math.min(1, (f - i * 3) / 10)) : 1; const c = colores[r.id]; return <g key={r.id}><path d={r.d} fill={base} stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" />{c && <path d={r.d} fill={c} opacity={v} stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" />}</g>; })}
    {nat && <TierraN tierra={tierras} />}
  </g>
); };
