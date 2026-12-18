import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { TEMAS, Tema } from './estilos/temas';
import { Pelicula } from './estilos/Pelicula';
import { Subtitulos } from './Subtitulos';
import { RECURSOS } from './recursos';
import { norm, ease, clamp } from './util';
import { Fuentes } from './Fuentes';
import { Arte, PlanoArte, Escenario, Entrada, Barrido, Impacto, TitularCinetico, Marcas, RotuloSeccion, SubtitulosArte } from './Arte';

export const FPS = 30;
export const COLA = 0.5; // segundos de cierre tras la voz (corto, para que el bucle enlace)
export type Palabra = { w: string; s: number; e: number };
export type Plano = { en: string; recurso: string; props: Record<string, unknown>; sonido?: string } & PlanoArte;
export type Caso = { id: string; estetica: string; resaltar: string[]; planos: Plano[]; musica?: Record<string, string>; gancho_pantalla?: string; arte?: Arte };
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

const Camara: React.FC<{ dur: number; i: number; children: React.ReactNode; fuerte?: boolean; lienzo?: boolean }> = ({ dur, i, children, fuerte, lienzo }) => {
  const f = useCurrentFrame();
  if (fuerte) {
    const tipo = i % 4; // acercamiento, alejamiento, paneo, picado
    const s = tipo === 0 ? 1 + 0.12 * f / dur : tipo === 1 ? 1.14 - 0.12 * f / dur : tipo === 2 ? 1.06 : 1.04 + 0.06 * f / dur;
    const x = tipo === 2 ? interpolate(f, [0, dur], [-45, 45], clamp) : 0;
    const y = tipo === 3 ? interpolate(f, [0, dur], [30, -20], clamp) : 0;
    return <AbsoluteFill className={lienzo ? 'lienzo' : undefined} style={{ transform: `translate(${x}px, ${y}px) scale(${s})` }}>{children}</AbsoluteFill>;
  }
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

// Rótulo del gancho (skill ig-reel): desde el fotograma 1, ≤6 palabras, dentro de la zona segura
const GanchoPantalla: React.FC<{ texto: string }> = ({ texto }) => {
  const f = useCurrentFrame(); const sal = interpolate(f, [72, 80], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 230, top: 880, display: 'flex', justifyContent: 'center', opacity: sal }}>
      <div style={{ background: '#111', color: '#fff', fontFamily: 'Outfit', fontWeight: 900, fontSize: texto.length > 18 ? 60 : 74, lineHeight: 1.05, padding: '14px 28px', borderRadius: 14, textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.35)', transform: `rotate(-2deg) scale(${interpolate(f, [0, 5], [1.12, 1], clamp)})` }}>{texto}</div>
    </div>
  );
};

// Marca de agua (regla fija de Bitan): símbolo «El marco» durante todo el vídeo y la web al final
export const Marco: React.FC<{ tam: number; tinta?: string; azul?: string }> = ({ tam, tinta = '#EAE7DC', azul = '#8EA2EC' }) => (
  <svg viewBox="0 0 120 120" width={tam} height={tam} fill="none" stroke={tinta} strokeWidth={2}>
    {[5.75, 21.75, 37.75, 101.75].map((x) => <rect key={x} x={x} y={36.75} width={4.5} height={46.5} strokeWidth={1.5} />)}
    {[53, 69, 85].map((x) => <rect key={x} x={x} y={36} width={6} height={48} fill={tinta} stroke="none" />)}
    <rect x={48} y={28} width={48} height={64} stroke={azul} strokeWidth={4} />
  </svg>
);
export const MarcaDeAgua: React.FC<{ total: number }> = ({ total }) => {
  const f = useCurrentFrame(); const finIni = (total - 3) * FPS;
  const web = ease(f, finIni, finIni + 10);
  return (
    <>
      <div style={{ position: 'absolute', left: 60, top: 1378, opacity: 0.8 * (1 - web), filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.6))' }}><Marco tam={60} /></div>
      <div style={{ position: 'absolute', left: 0, right: 230, top: 1000, display: 'flex', justifyContent: 'center', opacity: web, transform: `translateY(${(1 - web) * 20}px)` }}><div style={{ display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(16,14,12,.62)', borderRadius: 18, padding: '10px 28px' }}>
        <Marco tam={84} />
        <span style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 52, color: '#EAE7DC', letterSpacing: '0.01em', textShadow: '0 3px 12px rgba(0,0,0,.7)' }}>eldespachodeoverton.es</span>
      </div></div>
    </>
  );
};

export const Reel: React.FC<ReelProps> = ({ caso, palabras }) => {
  const tema = TEMAS[caso.estetica];
  const t0 = tiempos(caso.planos, palabras.palabras);
  const total = palabras.duracion + COLA;
  const ini = (k: number) => Math.round((k === 0 ? 0 : t0[k]) * FPS);
  const fin = (k: number) => Math.round((k + 1 < t0.length ? t0[k + 1] : total) * FPS);
  const a = caso.arte;
  if (a) {
    // secciones: cada una empieza en su ancla
    const secs = (a.secciones || []).map((sc) => ({ ...sc, t: tiempos([{ en: sc.desde, recurso: '', props: {} }], palabras.palabras)[0] }));
    const secDe = (t: number) => { let r = -1; secs.forEach((sc, i) => { if (t >= sc.t - 0.01) r = i; }); return r; };
    const tonoDe = (k: number) => caso.planos[k].tono ?? (secs[secDe(k === 0 ? 0 : t0[k])]?.tono ?? 0);
    const transDe = (k: number) => caso.planos[k].trans || (k === 0 ? 'corte' : ['zoom', 'empuje', 'barrido', 'giro'][k % 4]);
    return (
      <AbsoluteFill style={{ backgroundColor: a.paleta.escenas[0][1] }}>
        <Fuentes />
        <style>{'.lienzo > div { background: transparent !important; }'}</style>
        <Pelicula tema={{ ...tema, filtro: 'none', grano: 0.05, vineta: 0.35, parpadeo: 0, rayas: false }}>
          {caso.planos.map((pl, k) => {
            const R = RECURSOS[pl.recurso];
            if (!R) throw new Error('Recurso desconocido: ' + pl.recurso);
            const d = fin(k) - ini(k); const tr = transDe(k);
            return (
              <Sequence key={k} from={ini(k)} durationInFrames={d}>
                {pl.fondo !== 'propio' && <Escenario a={a} tono={tonoDe(k)} prev={k ? tonoDe(k - 1) : tonoDe(0)} off={ini(k)} />}
                <Entrada tipo={tr} impacto={pl.impacto}>
                  <AbsoluteFill style={{ transform: 'translateY(90px) scale(1.12)' }}>
                    <Camara dur={d} i={k} fuerte lienzo={pl.fondo !== 'propio'}><R p={pl.props} tema={tema} dur={d} i={k} />{pl.marcas && <Marcas ms={pl.marcas} a={a} />}</Camara>
                  </AbsoluteFill>
                </Entrada>
                {pl.titular && <TitularCinetico t={pl.titular} a={a} />}
                {pl.impacto && <Impacto color={a.paleta.acentos[0]} />}
              </Sequence>
            );
          })}
          {caso.planos.map((pl, k) => transDe(k) === 'barrido' && (
            <Sequence key={'b' + k} from={Math.max(0, ini(k) - 4)} durationInFrames={10}>
              <Barrido color={a.paleta.acentos[k % a.paleta.acentos.length]} color2={a.paleta.acentos[(k + 1) % a.paleta.acentos.length]} />
            </Sequence>
          ))}
        </Pelicula>
        <MarcaDeAgua total={total} />
        {caso.gancho_pantalla && <GanchoPantalla texto={caso.gancho_pantalla} />}
        <SubtitulosArte palabras={palabras.palabras} resaltar={caso.resaltar} a={a} />
        {secs.map((sc, i) => {
          const de = Math.round(sc.t * FPS); const hasta = i + 1 < secs.length ? Math.round(secs[i + 1].t * FPS) : Math.round((total - 3) * FPS);
          return hasta > de && <Sequence key={'sec' + i} from={de} durationInFrames={hasta - de}><RotuloSeccion n={i + 1} nombre={sc.nombre} color={a.paleta.acentos[sc.tono % a.paleta.acentos.length]} tinta={a.paleta.tinta} desde={0} /></Sequence>;
        })}
        <Audio src={staticFile(`${caso.id}/voz.wav`)} />
        <Audio src={staticFile(caso.musica ? `${caso.id}/musica.wav` : 'sonidos/musica.wav')} volume={(f) => interpolate(f, [0, 6, total * FPS - 12, total * FPS], [0, caso.musica ? 0.5 : 0.16, caso.musica ? 0.5 : 0.16, 0], clamp)} />
        {caso.planos.map((pl, k) => pl.sonido && (
          <Sequence key={'s' + k} from={Math.max(0, ini(k) - 2)} durationInFrames={FPS * 2}>
            <Audio src={staticFile(`sonidos/${pl.sonido}.wav`)} volume={0.4} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
  }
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
      <MarcaDeAgua total={total} />
      {caso.gancho_pantalla && <GanchoPantalla texto={caso.gancho_pantalla} />}
      <Subtitulos palabras={palabras.palabras} resaltar={caso.resaltar} acento={tema.acento} />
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
