import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { TEMAS, Tema } from './estilos/temas';
import { Pelicula } from './estilos/Pelicula';
import { Subtitulos } from './Subtitulos';
import { RECURSOS } from './recursos';
import { norm, ease, clamp } from './util';
import { Fuentes } from './Fuentes';

export const FPS = 30;
export const COLA = 0.5; // segundos de cierre tras la voz (corto, para que el bucle enlace)
export type Palabra = { w: string; s: number; e: number };
export type Plano = { en: string; recurso: string; props: Record<string, unknown>; sonido?: string };
export type Caso = { id: string; estetica: string; resaltar: string[]; planos: Plano[]; musica?: Record<string, string> };
export type ReelProps = { caso: Caso; palabras: { duracion: number; palabras: Palabra[] } };
export type RecursoProps = { p: Record<string, unknown>; tema: Tema; dur: number; i: number };

// Cada plano empieza en la primera palabra de su ancla, buscada después del plano anterior.
export const tiempos = (planos: Plano[], ps: Palabra[]) => {
  const W = ps.map((p) => norm(p.w));
  let desde = 0;
  return planos.map((pl) => {
    const ancla = norm(pl.en).split(' ').filter(Boolean);
    for (let k = desde; k < W.length; k++) {
      if (ancla.every((a, j) => W[k + j] === a)) { desde = k + 1; return ps[k].s; }
    }
    throw new Error(`Ancla no encontrada: «${pl.en}»`);
  });
};

const Camara: React.FC<{ dur: number; i: number; children: React.ReactNode }> = ({ dur, i, children }) => {
  const f = useCurrentFrame();
  const tipo = i % 3; // 0: acercamiento lento, 1: golpe de entrada, 2: deriva lateral
  const s = tipo === 1 ? interpolate(f, [0, 6], [1.12, 1], clamp) * (1 + 0.02 * f / dur) : 1 + 0.07 * f / dur;
  const x = tipo === 2 ? interpolate(f, [0, dur], [-18, 18], clamp) : 0;
  return <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${s})` }}>{children}</AbsoluteFill>;
};

const Destello: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: '#fff8e8', opacity: interpolate(f, [0, 4], [0.55, 0], clamp) }} />;
};

const Sello: React.FC<{ tema: Tema }> = ({ tema }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: tema.fondo, opacity: ease(f, 0, 8), alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: tema.papel }}>
      <div style={{ fontFamily: 'Outfit', fontWeight: 500, fontSize: 34, letterSpacing: '0.24em', textTransform: 'uppercase', opacity: 0.75 }}>El Despacho de</div>
      <div style={{ fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 150, color: '#CAA328', transform: `scale(${ease(f, 0, 14, 0.9, 1)})` }}>Overton</div>
    </AbsoluteFill>
  );
};

export const Reel: React.FC<ReelProps> = ({ caso, palabras }) => {
  const tema = TEMAS[caso.estetica];
  const t0 = tiempos(caso.planos, palabras.palabras);
  const total = palabras.duracion + COLA;
  const ini = (k: number) => Math.round((k === 0 ? 0 : t0[k]) * FPS);
  const fin = (k: number) => Math.round((k + 1 < t0.length ? t0[k + 1] : total) * FPS);
  return (
    <AbsoluteFill style={{ backgroundColor: tema.fondo }}>
      <Fuentes />
      <Pelicula tema={tema}>
        {/* Encuadre: la imagen ocupa del 9% al 63% del alto; debajo van los subtítulos y la interfaz de Instagram */}
        <AbsoluteFill style={{ transform: 'translateY(90px) scale(1.12)' }}>
        {caso.planos.map((pl, k) => {
          const R = RECURSOS[pl.recurso];
          if (!R) throw new Error('Recurso desconocido: ' + pl.recurso);
          const d = fin(k) - ini(k);
          return (
            <Sequence key={k} from={ini(k)} durationInFrames={d}>
              <Camara dur={d} i={k}><R p={pl.props} tema={tema} dur={d} i={k} /></Camara>
              {['golpe', 'sello', 'mazo', 'corte'].includes(pl.sonido || '') && <Destello />}
            </Sequence>
          );
        })}
        </AbsoluteFill>
      </Pelicula>
      <Subtitulos palabras={palabras.palabras} resaltar={caso.resaltar} />
      <Audio src={staticFile(`${caso.id}/voz.wav`)} />
      <Audio src={staticFile(caso.musica ? `${caso.id}/musica.wav` : 'sonidos/musica.wav')} volume={(f) => interpolate(f, [0, 6, total * FPS - 12, total * FPS], [0, caso.musica ? 0.5 : 0.16, caso.musica ? 0.5 : 0.16, 0], clamp)} />
      {caso.planos.map((pl, k) => pl.sonido && (
        <Sequence key={'s' + k} from={Math.max(0, ini(k) - 2)} durationInFrames={FPS * 2}>
          <Audio src={staticFile(`sonidos/${pl.sonido}.wav`)} volume={0.4} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
