// Tokens del sistema visual «explicador». Un único sitio para colores, tipos, sombras y zonas seguras.
import type { Preset, Fondo } from '../types/timeline';

export const C = {
  navy: '#0F1D42', navy2: '#132552',
  carbon: '#14171A', carbon2: '#1B1F24',
  crema: '#F4F2EC', crema2: '#F7F6F2',
  pizarra: '#E6EBF1',
  tarjeta: '#FFFFFF', borde: '#DCE2E8',
  verde: '#1E7E48', rojo: '#E04A2B', naranja: '#E87A1E',
  ambar: '#F3E54B', ambar2: '#F5D547',
  tinta: '#18202C', tinta2: '#5A6577', tintaClara: '#F5F7FA',
} as const;

// Acento por preset (no se mezclan dentro de una escena)
export const ACENTO: Record<Preset, string> = { institutional_map: C.verde, postal_dossier: C.rojo, geo_metrics: C.naranja };

export const FONDO: Record<Fondo, { bg: string; tinta: string; oscuro: boolean }> = {
  navy: { bg: C.navy, tinta: C.tintaClara, oscuro: true },
  carbon: { bg: C.carbon, tinta: C.tintaClara, oscuro: true },
  cream: { bg: C.crema, tinta: C.tinta, oscuro: false },
  slate: { bg: C.pizarra, tinta: C.tinta, oscuro: false },
  grid: { bg: C.crema2, tinta: C.tinta, oscuro: false },
};

export const T = {
  ui: "'Inter', 'DM Sans', system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
  mano: "'Caveat', 'Patrick Hand', cursive",
};

export const SOMBRA = {
  tarjeta: '0 1px 0 rgba(0,0,0,.04), 0 6px 14px rgba(15,29,66,.10), 0 22px 48px rgba(15,29,66,.14)',
  papel: '0 2px 2px rgba(0,0,0,.08), 0 12px 24px rgba(40,30,10,.16), 0 34px 60px rgba(40,30,10,.12)',
  flotante: '0 30px 80px rgba(0,0,0,.45), 0 8px 20px rgba(0,0,0,.25)',
};

export const R = { s: 12, m: 22, l: 34, pill: 999 };

// Zonas seguras 1080x1920: subtítulos arriba (10-22 %), nada útil en los 230 px derechos ni bajo 1500.
export const ZONA = { W: 1080, H: 1920, subsTop: 250, derecha: 230, abajo: 1500 };
