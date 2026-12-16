// Dirección de arte: cada caso elige un tema. Comparten solo subtítulos y sello final.
export type Tema = {
  nombre: string; fondo: string; papel: string; tinta: string; acento: string; suave: string;
  titulares: string; texto: string; maquina: string; filtro: string; grano: number; vineta: number; parpadeo: number;
};
export const TEMAS: Record<string, Tema> = {
  noticiario: {
    nombre: 'Noticiario italiano, años 60', fondo: '#17140f', papel: '#e9e0cb', tinta: '#1d1a15', acento: '#b3261e', suave: '#8f8572',
    titulares: 'Instrument Serif', texto: 'Outfit', maquina: 'Geist Mono',
    filtro: 'sepia(0.35) contrast(1.08) saturate(0.85)', grano: 0.16, vineta: 0.75, parpadeo: 0.04,
  },
};
