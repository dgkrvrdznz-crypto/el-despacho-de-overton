// Geometría del mundo para globos y mapas: Natural Earth (world-atlas) proyectado con d3-geo.
import { feature } from 'topojson-client';
import { geoPath, geoOrthographic, geoMercator, geoEqualEarth, geoGraticule10, type GeoProjection } from 'd3-geo';
import mundo110 from 'world-atlas/countries-110m.json';
import mundo50 from 'world-atlas/countries-50m.json';

type FC = GeoJSON.FeatureCollection<GeoJSON.Geometry, { name: string }>;
const cache: Record<string, FC> = {};
export const paises = (res: '110' | '50' = '110'): FC => {
  if (!cache[res]) { const t = (res === '50' ? mundo50 : mundo110) as unknown as TopoJSON.Topology; cache[res] = feature(t, t.objects.countries) as unknown as FC; }
  return cache[res];
};
export const tierra = (res: '110' | '50' = '110') => paises(res);
/** Redondea las coordenadas de un trazado SVG para aligerar el archivo. */
export const ligero = (d: string | null, dec = 0) => (d ?? '').replace(/-?\d+\.\d+/g, (n) => (+n).toFixed(dec));
export const ortografica = (lon: number, lat: number, r: number, cx: number, cy: number) => geoOrthographic().rotate([-lon, -lat]).scale(r).translate([cx, cy]).clipAngle(90);
export const trazado = (proj: GeoProjection) => geoPath(proj);
export const reticula = () => geoGraticule10();
export { geoMercator, geoEqualEarth, geoOrthographic };
