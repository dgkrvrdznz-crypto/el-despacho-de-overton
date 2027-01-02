// Biblioteca real (2-01-2027, encargo de Bitan: acabado fotográfico). Cada pieza conserva el id de su dibujo:
//   - objetos, iconos y banderas: imagen 3D con luz física, fondo transparente y sombra propia
//   - sedes, salas y vehículos: fotografía auténtica con licencia, enmarcada y con su autor (si es un recorte, el autor va en `aviso`)
// Se activa por vídeo (`real: true` en CasoMapa o <Realismo>). Sin activar, todo se pinta como siempre.
import React from 'react';
import { Img, staticFile } from 'remotion';
import datos from './real.json';

export type PiezaReal = { w: number; h: number; foto?: { autor: string; licencia: string; origen: string; pos?: string; recorte?: boolean } };
export const REAL = datos as Record<string, PiezaReal>;
const Ctx = React.createContext(false);
export const Realismo: React.FC<{ si?: boolean; children: React.ReactNode }> = ({ si = true, children }) => <Ctx.Provider value={si}>{children}</Ctx.Provider>;
export const useRealismo = () => React.useContext(Ctx);

/** Pinta la versión real en el mismo lienzo que el dibujo (0..w x 0..h). `Img` espera a que la imagen esté cargada. */
export const PintaReal: React.FC<{ id: string }> = ({ id }) => {
  const p = REAL[id], src = staticFile(`real/${id}.webp`);
  if (!p.foto || p.foto.recorte) return <foreignObject x={0} y={0} width={p.w} height={p.h} style={{ overflow: 'visible' }}><Img src={src} style={{ width: p.w, height: p.h, display: 'block' }} /></foreignObject>;
  const m = p.w * 0.018, pie = p.w * 0.052;
  return <foreignObject x={0} y={0} width={p.w} height={p.h} style={{ overflow: 'visible' }}>
    <div style={{ width: p.w, height: p.h, boxSizing: 'border-box', padding: `${m}px ${m}px 0`, background: '#F6F2E8', boxShadow: '0 2px 5px rgba(0,0,0,.35)' }}>
      <Img src={src} style={{ width: '100%', height: p.h - m - pie, objectFit: 'cover', objectPosition: p.foto.pos ?? '50% 50%', display: 'block' }} />
      <div style={{ height: pie, lineHeight: `${pie}px`, fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: p.w * 0.0225, color: '#4d483d', textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Foto: {p.foto.autor} · {p.foto.licencia}</div>
    </div></foreignObject>;
};
