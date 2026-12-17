// Vídeos de PERSONAJES (diálogo): imágenes de cada personaje, cortes secos a cada línea, cámara que se acerca a la cara,
// subtítulos amarillos con contorno negro (estilo de los vídeos de personajes de TikTok) y nombre de quien habla.
import React from 'react';
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { FPS, COLA, MarcaDeAgua } from './Reel';
import { Fuentes } from './Fuentes';

type Linea = { quien: string; t: string; img: number; encuadre?: string; efecto?: string; sonido?: string };
type CasoD = { id: string; dialogo: Linea[]; personajes: Record<string, { voz: string; color?: string }>;
  imagenes: { caras: Record<string, [number, number]>; izq?: Record<string, [number, number]>; der?: Record<string, [number, number]> }; musica?: Record<string, string> };
type Pal = { w: string; s: number; e: number; quien?: string };
export type DialogoProps = { caso: CasoD; palabras: { duracion: number; palabras: Pal[]; lineas: { quien: string; s: number; e: number }[] } };
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const COLORES = ['#FFE14D', '#7FE3FF', '#FF9BD2', '#B8FF7A'];

const Plano: React.FC<{ caso: CasoD; l: Linea; dur: number }> = ({ caso, l, dur }) => {
  const f = useCurrentFrame();
  const k = String(l.img); const enc = l.encuadre || 'plano';
  const punto = (enc === 'cara' ? caso.imagenes.caras[k] : enc === 'izq' ? caso.imagenes.izq?.[k] : enc === 'der' ? caso.imagenes.der?.[k] : null) || [0.5, 0.45];
  const base = enc === 'plano' ? 1.04 : enc === 'cara' ? 1.75 : 1.55;
  let s = interpolate(f, [0, dur], [base, base * 1.07], clamp);
  if (l.efecto === 'salto') s *= interpolate(f, [0, 4, 9], [1.18, 0.97, 1], clamp);
  const tx = l.efecto === 'temblor' ? Math.sin(f * 2.7) * 14 * interpolate(f, [0, 12], [1, 0], clamp) : 0;
  const ty = l.efecto === 'temblor' ? Math.cos(f * 3.1) * 10 * interpolate(f, [0, 12], [1, 0], clamp) : 0;
  // el punto de interés queda en el centro (algo por encima, para dejar sitio a los subtítulos)
  const ox = (0.5 - punto[0]) * 1080 * s, oy = (0.42 - punto[1]) * 1920 * s;
  const lim = (v: number, m: number) => Math.max(-m, Math.min(m, v));
  const mx = (1080 * (s - 1)) / 2, my = (1920 * (s - 1)) / 2;
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <Img src={staticFile(`${caso.id}/img/${l.img}.jpg`)} style={{ position: 'absolute', width: 1080, height: 1920, objectFit: 'cover',
        transform: `translate(${lim(ox, mx) + tx}px, ${lim(oy, my) + ty}px) scale(${s})` }} />
    </AbsoluteFill>
  );
};

const Subs: React.FC<{ ps: Pal[]; t: number; color: string; quien: string }> = ({ ps, t, color, quien }) => {
  const i = ps.findIndex((p) => p.e > t); const cur = i < 0 ? ps.length - 1 : i;
  const ini = Math.floor(cur / 6) * 6; const trozo = ps.slice(ini, ini + 6);
  const borde = '-4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000, 0 5px 0 #000, 0 -5px 0 #000, 5px 0 0 #000, -5px 0 0 #000';
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1330, textAlign: 'center' }}>
      <div style={{ display: 'inline-block', fontFamily: 'Outfit', fontWeight: 800, fontSize: 40, color: '#111', background: color, padding: '4px 18px', borderRadius: 12, marginBottom: 14 }}>{quien}</div>
      <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 74, lineHeight: 1.12, color: '#FFE14D', textShadow: borde }}>
        {trozo.map((p, k) => <span key={k} style={{ opacity: p.s <= t + 0.05 ? 1 : 0.35 }}>{p.w} </span>)}
      </div>
    </div>
  );
};

export const Dialogo: React.FC<DialogoProps> = ({ caso, palabras }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const total = palabras.duracion + COLA;
  const ls = palabras.lineas;
  const nombres = Object.keys(caso.personajes);
  const actual = Math.max(0, ls.findIndex((l) => l.e > t) < 0 ? ls.length - 1 : ls.findIndex((l) => l.e > t));
  const psL = palabras.palabras.filter((p) => p.s >= ls[actual].s - 0.01 && p.e <= ls[actual].e + 0.01);
  const quien = caso.dialogo[actual].quien;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Fuentes />
      {caso.dialogo.map((l, i) => {
        const de = Math.round(ls[i].s * FPS), a = Math.round((i + 1 < ls.length ? ls[i + 1].s : total) * FPS);
        return <Sequence key={i} from={de} durationInFrames={Math.max(1, a - de)}><Plano caso={caso} l={l} dur={a - de} />
          {l.sonido && <Audio src={staticFile(`sonidos/${l.sonido}.wav`)} volume={0.45} />}</Sequence>;
      })}
      <Subs ps={psL} t={t} color={caso.personajes[quien].color || COLORES[nombres.indexOf(quien) % 4]} quien={quien} />
      <MarcaDeAgua total={total} />
      <Audio src={staticFile(`${caso.id}/voz.wav`)} />
      <Audio src={staticFile(caso.musica ? `${caso.id}/musica.wav` : 'sonidos/musica.wav')} volume={(fr) => interpolate(fr, [0, 6, total * FPS - 12, total * FPS], [0, 0.14, 0.14, 0], clamp)} />
    </AbsoluteFill>
  );
};
