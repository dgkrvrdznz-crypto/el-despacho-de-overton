// Dirección de arte: cada caso elige un tema. Comparten solo subtítulos y sello final.
export type Tema = {
  nombre: string; fondo: string; papel: string; tinta: string; acento: string; suave: string;
  titulares: string; texto: string; maquina: string; filtro: string; grano: number; vineta: number; parpadeo: number;
  centro?: string; tierra?: string; rayas?: boolean;
};
export const TEMAS: Record<string, Tema> = {
  noticiario: {
    nombre: 'Noticiario italiano, años 60', fondo: '#17140f', papel: '#e9e0cb', tinta: '#1d1a15', acento: '#b3261e', suave: '#8f8572',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'sepia(0.35) contrast(1.08) saturate(0.85)', grano: 0.16, vineta: 0.75, parpadeo: 0.04, rayas: true,
  },
  alerta: {
    nombre: 'Alerta en el móvil: noche, rojo de aviso', fondo: '#0d1117', papel: '#F2F4F7', tinta: '#0d1117', acento: '#E5484D', suave: '#8B95A7',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'none', grano: 0.05, vineta: 0.5, parpadeo: 0, centro: '#1b2333', tierra: '#263042',
  },
  estadio: {
    nombre: 'Estadio de noche: césped, focos y rojo de tarjeta', fondo: '#0e2a1c', papel: '#F3F1EA', tinta: '#0e2a1c', acento: '#D7263D', suave: '#9DBFA8',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'none', grano: 0.06, vineta: 0.55, parpadeo: 0, centro: '#17402b', tierra: '#1f4a33',
  },
  cumbre: {
    nombre: 'Noche de cumbre en Bruselas: azul noche, oro y mesa redonda', fondo: '#0a1230', papel: '#F4EFE2', tinta: '#0a1230', acento: '#E8B83A', suave: '#8C9AC9',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'none', grano: 0.05, vineta: 0.55, parpadeo: 0, centro: '#16224f', tierra: '#1d2c63',
  },
  retransmision: {
    nombre: 'Retransmisión de estadio: negro de videomarcador, ámbar LED y focos', fondo: '#0c1116', papel: '#F4F1EA', tinta: '#0c1116', acento: '#FFB020', suave: '#7FA3B8',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'none', grano: 0.05, vineta: 0.5, parpadeo: 0, centro: '#17212b', tierra: '#1d2a36',
  },
  bancocentral: {
    nombre: 'Banco central: verde billete, oro y cristal de noche', fondo: '#0d221d', papel: '#F2EFE6', tinta: '#0d221d', acento: '#D9B44A', suave: '#7FB5A3',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'none', grano: 0.05, vineta: 0.5, parpadeo: 0, centro: '#16362f', tierra: '#1a3d35',
  },
  fabrica: {
    nombre: 'Fábrica de los 80: ladrillo oscuro, naranja de taller y papel', fondo: '#1c1714', papel: '#F1E9DC', tinta: '#1c1714', acento: '#E0782E', suave: '#A99A88',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'none', grano: 0.07, vineta: 0.55, parpadeo: 0, centro: '#2a221d', tierra: '#33291f',
  },
  carretera: {
    nombre: 'Carretera de noche: asfalto, verde eléctrico y líneas amarillas', fondo: '#14171a', papel: '#F2F2EE', tinta: '#14171a', acento: '#3DDC84', suave: '#9AA5B1',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'none', grano: 0.05, vineta: 0.5, parpadeo: 0, centro: '#22272d', tierra: '#2a3037',
  },
  institucional: {
    nombre: 'La propia web: azul tinta, papel y dorado', fondo: '#0B1838', papel: '#EEE9DD', tinta: '#0B1838', acento: '#3D5BC9', suave: '#8EA2EC',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'none', grano: 0.05, vineta: 0.45, parpadeo: 0, centro: '#1B2B57', tierra: '#22325e',
  },
};
