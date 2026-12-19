// Guion de ejemplo 100 % ficticio para probar el sistema sin datos reales (no se publica).
import type { CasoExplicador } from '../types/timeline';
export const sampleScript: CasoExplicador = {
  id: 'ejemplo-ficticio',
  resaltar: ['plazo', 'gratis'],
  subtitulos: { modo: 'frame' },
  escenas: [
    { en: 'Imagina', tipo: 'hook_map', preset: 'institutional_map', props: { modo: 'gancho', foco: 'Andorra' } },
    { en: 'Hay tres', tipo: 'breakdown', preset: 'geo_metrics', trans: 'barrido', props: { categorias: ['Paso 1', 'Paso 2', 'Paso 3'], anios: [2024, 2025, 2026], meta: 2026 } },
    { en: 'Guarda', tipo: 'tactile', preset: 'postal_dossier', trans: 'barrido', props: { sello: 'EJEMPLO' } },
    { en: 'Cuesta', tipo: 'comparison', preset: 'geo_metrics', props: { tope: 10 } },
    { en: 'Desde el móvil', tipo: 'product_ui', preset: 'institutional_map', props: { numero: '000' } },
    { en: 'Síguenos', tipo: 'outro', preset: 'postal_dossier' },
  ],
};
