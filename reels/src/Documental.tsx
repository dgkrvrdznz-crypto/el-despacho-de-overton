import React from 'react';
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { tiempos, MarcaDeAgua, FPS, COLA, Palabra } from './Reel';
import { RECURSOS } from './recursos';
import { TEMAS } from './estilos/temas';
import { Fuentes } from './Fuentes';
import { ESCENAS, Fondo, Nota } from './Escenas';
import { clamp, ease, norm, rnd } from './util';

// Formato «documental» (19-12-2026): fotos y vídeo reales a pantalla completa con licencia libre,
// movimiento de cámara (Ken Burns y paralaje 2.5D con capas de profundidad), etalonaje por plano,
// rótulos de prensa, cifras animadas, créditos automáticos, transiciones motivadas y subtítulos sin banda.
// Se activa con "formato": "documental" en caso.json. Los casos antiguos siguen con Reel.tsx.

export type Credito = { titulo?: string; autor?: string; licencia?: string; fuente?: string; origen?: string; archivo?: string };
export type PlanoDoc = {
  en: string; medio?: string; encuadre?: 'lleno' | 'tarjeta' | 'partida'; medio2?: string; foco?: [number, number];
  mov?: 'acercar' | 'alejar' | 'izq' | 'der' | 'subir' | 'bajar' | 'quieto'; paralaje?: boolean; desde?: number;
  grade?: 'actualidad' | 'archivo' | 'frio' | 'calido' | 'noche' | 'bn';
  titular?: { t: string; y?: number; color?: string; estilo?: 'impacto' | 'etiqueta' | 'cifra'; tam?: number };
  rotulo?: { nombre: string; cargo: string };
  cifra?: { de: number; a: number; suf?: string; pie?: string; y?: number; color?: string };
  marca?: { x: number; y: number; r?: number; color?: string };
  documento?: { titulo: string; lineas: string[]; resalta?: number; sello?: string };
  proceso?: { titulo: string; pasos: { t: string; quien?: string; fecha?: string; estado: 'hecho' | 'ahora' | 'pendiente'; nota?: string }[]; sello?: string };
  recurso?: string; props?: Record<string, unknown>; escena?: string;
  trans?: 'corte' | 'flash' | 'latigo' | 'zoom' | 'fundido'; sonido?: string;
};
export type CasoDoc = { id: string; estetica?: string; resaltar: string[]; planos: PlanoDoc[]; gancho_pantalla?: string; musica?: Record<string, string>; grade?: PlanoDoc['grade']; acento?: string; musica_archivo?: string; musica_vol?: number };
export type DocProps = { caso: CasoDoc; palabras: { duracion: number; palabras: Palabra[] }; creditos?: Record<string, Credito> };

const W = 1080, H = 1920;
const suave = Easing.bezier(0.33, 0, 0.2, 1);
const GRADES: Record<string, string> = {
  actualidad: 'contrast(1.08) saturate(1.12) brightness(1.02)',
  calido: 'contrast(1.06) saturate(1.1) sepia(0.12) brightness(1.03)',
  frio: 'contrast(1.1) saturate(0.9) hue-rotate(-8deg) brightness(0.98)',
  noche: 'contrast(1.18) saturate(0.85) brightness(0.82)',
  archivo: 'grayscale(0.85) sepia(0.35) contrast(1.15) brightness(0.95)',
  bn: 'grayscale(1) contrast(1.2)',
};
const esVideo = (m?: string) => !!m && /\.(mp4|webm|mov)$/i.test(m);
const src = (id: string, m: string) => staticFile(m.includes('/') ? m : `${id}/medios/${m}`);

// Movimiento de cámara sobre el medio: transformaciones suaves que no se repiten de un plano al siguiente.
const mover = (mov: PlanoDoc['mov'], t: number, k: number) => {
  const m = mov || (['acercar', 'der', 'alejar', 'subir', 'izq', 'bajar'] as const)[k % 6];
  const e = suave(Math.min(1, Math.max(0, t)));
  switch (m) {
    case 'acercar': return { s: 1.06 + 0.14 * e, x: 0, y: 0 };
    case 'alejar': return { s: 1.22 - 0.14 * e, x: 0, y: 0 };
    case 'izq': return { s: 1.16, x: 60 - 120 * e, y: 0 };
    case 'der': return { s: 1.16, x: -60 + 120 * e, y: 0 };
    case 'subir': return { s: 1.14, x: 0, y: 50 - 100 * e };
    case 'bajar': return { s: 1.14, x: 0, y: -50 + 100 * e };
    default: return { s: 1.04, x: 0, y: 0 };
  }
};

const Medio: React.FC<{ id: string; m: string; foco?: [number, number]; estilo?: React.CSSProperties; desde?: number }> = ({ id, m, foco = [0.5, 0.5], estilo, desde = 0 }) => {
  const st: React.CSSProperties = { width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${foco[0] * 100}% ${foco[1] * 100}%`, ...estilo };
  return esVideo(m) ? <OffthreadVideo src={src(id, m)} muted startFrom={Math.round(desde * FPS)} style={st} /> : <Img src={src(id, m)} style={st} />;
};

// Cámara 3D: pipeline/profundidad.py genera <medio>.3d.mp4 (profundidad estimada con IA y paralaje por píxel).
// El clip ya trae el movimiento, así que aquí no se añade ninguno; dura 5 s por defecto.
const Paralaje: React.FC<{ id: string; m: string }> = ({ id, m }) => <Medio id={id} m={`${m.replace(/\.[a-z]+$/i, '')}.3d.mp4`} />;

const Grano: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ mixBlendMode: 'overlay', opacity: 0.22, pointerEvents: 'none' }}>
      <svg width={W} height={H}><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} /></filter><rect width={W} height={H} filter="url(#g)" /></svg>
    </AbsoluteFill>
  );
};

const Escena: React.FC<{ caso: CasoDoc; pl: PlanoDoc; dur: number; k: number }> = ({ caso, pl, dur, k }) => {
  const f = useCurrentFrame(); const t = f / dur;
  const grade = GRADES[pl.grade || caso.grade || 'actualidad'];
  const archivo = (pl.grade || caso.grade) === 'archivo';
  const weave = archivo ? { transform: `translate(${(rnd(f) - 0.5) * 3}px, ${(rnd(f + 99) - 0.5) * 3}px)` } : {};
  if (pl.escena && ESCENAS[pl.escena]) { // escena animada propia (formato animado)
    const E = ESCENAS[pl.escena];
    return <AbsoluteFill><Fondo acento={caso.acento || '#FFD400'} tono={(caso as { fondo?: string }).fondo} /><E p={(pl.props || {}) as Record<string, any>} dur={dur} acento={caso.acento || '#FFD400'} />{(pl.props as { nota?: string } | undefined)?.nota && <Nota t={(pl.props as { nota: string }).nota} />}</AbsoluteFill>;
  }
  if (pl.recurso && !pl.medio) { // gráfico propio sobre fondo oscuro con grano (para datos que no tienen foto)
    const R = RECURSOS[pl.recurso]; const tema = TEMAS[caso.estetica || 'cumbre'] || Object.values(TEMAS)[0];
    return <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 35%, #2a2f3a, #0c0e12 70%)' }}><AbsoluteFill style={{ transform: `translateY(60px) scale(${1.08 + 0.05 * t})` }}><R p={pl.props || {}} tema={tema} dur={dur} i={k} /></AbsoluteFill></AbsoluteFill>;
  }
  if (!pl.medio) return <AbsoluteFill style={{ background: '#0c0e12' }} />;
  const c = mover(pl.mov, t, k);
  let capa: React.ReactNode;
  if (pl.encuadre === 'tarjeta') {
    // material horizontal: la foto entera, grande, sobre una copia desenfocada de sí misma (no se recorta la acción)
    capa = (
      <AbsoluteFill>
        <AbsoluteFill style={{ filter: 'blur(38px) brightness(0.55) saturate(1.2)', transform: 'scale(1.25)' }}><Medio id={caso.id} m={pl.medio} foco={pl.foco} desde={pl.desde} /></AbsoluteFill>
        <div style={{ position: 'absolute', left: 0, width: W, top: 300, height: 760, overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,.55)' }}>
          <div style={{ width: '100%', height: '100%', transform: `translate(${c.x}px, ${c.y}px) scale(${c.s})` }}><Medio id={caso.id} m={pl.medio} foco={pl.foco} desde={pl.desde} /></div>
        </div>
      </AbsoluteFill>
    );
  } else if (pl.encuadre === 'partida' && pl.medio2) {
    capa = (
      <AbsoluteFill>
        {[pl.medio, pl.medio2].map((m, j) => (
          <div key={j} style={{ position: 'absolute', left: 0, width: W, top: j ? 960 : 0, height: 960, overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', transform: `translateX(${(j ? -1 : 1) * interpolate(f, [0, 10], [W, 0], { ...clamp, easing: suave })}px) scale(${1.08 + 0.06 * t})` }}><Medio id={caso.id} m={m} foco={pl.foco} /></div>
          </div>
        ))}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 952, height: 16, background: caso.acento || '#FFD400' }} />
      </AbsoluteFill>
    );
  } else if (pl.paralaje) {
    capa = <Paralaje id={caso.id} m={pl.medio} />;
  } else {
    capa = <AbsoluteFill style={{ transform: `translate(${c.x}px, ${c.y}px) scale(${c.s})` }}><Medio id={caso.id} m={pl.medio} foco={pl.foco} desde={pl.desde} /></AbsoluteFill>;
  }
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <AbsoluteFill style={{ filter: grade, ...weave }}>{capa}</AbsoluteFill>
      {/* viñeta y degradados de lectura arriba y abajo */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.55) 100%)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(rgba(0,0,0,.35) 0%, transparent 18%, transparent 52%, rgba(0,0,0,.72) 78%, rgba(0,0,0,.8) 100%)' }} />
      {archivo && <Grano />}
    </AbsoluteFill>
  );
};

const Titular: React.FC<{ t: NonNullable<PlanoDoc['titular']>; acento: string }> = ({ t, acento }) => {
  const f = useCurrentFrame(); const pal = t.t.split(' ');
  const y = t.y ?? 330; const estilo = t.estilo || 'impacto'; const color = t.color || acento;
  if (estilo === 'etiqueta') {
    return <div style={{ position: 'absolute', left: 70, top: y, transform: `translateX(${interpolate(f, [0, 8], [-700, 0], { ...clamp, easing: suave })}px)` }}>
      <span style={{ background: color, color: '#0b0b0b', fontFamily: 'Outfit', fontWeight: 700, fontSize: t.tam || 54, letterSpacing: '0.04em', padding: '10px 22px', textTransform: 'uppercase' }}>{t.t}</span></div>;
  }
  return (
    <div style={{ position: 'absolute', left: 60, right: 230, top: y, display: 'flex', flexWrap: 'wrap', gap: '0 22px' }}>
      {pal.map((w, i) => {
        const e = ease(f, i * 3, i * 3 + 7);
        return <span key={i} style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: t.tam || (estilo === 'cifra' ? 190 : 108), lineHeight: 0.98, color: i === pal.length - 1 ? color : '#fff', textTransform: 'uppercase', letterSpacing: '-0.02em', opacity: e, transform: `translateY(${(1 - e) * 60}px)`, textShadow: '0 6px 30px rgba(0,0,0,.6)' }}>{w}</span>;
      })}
    </div>
  );
};

const Rotulo: React.FC<{ r: NonNullable<PlanoDoc['rotulo']>; acento: string }> = ({ r, acento }) => {
  const f = useCurrentFrame(); const e = ease(f, 3, 13);
  return (
    <div style={{ position: 'absolute', left: 60, top: 1010, opacity: e, transform: `translateX(${(1 - e) * -80}px)` }}>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: 10, background: acento, transform: `scaleY(${ease(f, 0, 8)})` }} />
        <div style={{ background: 'rgba(8,10,14,.82)', padding: '14px 26px' }}>
          <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 52, color: '#fff' }}>{r.nombre}</div>
          <div style={{ fontFamily: 'Outfit', fontWeight: 500, fontSize: 34, color: '#d9dde6', marginTop: 2 }}>{r.cargo}</div>
        </div>
      </div>
    </div>
  );
};

const Cifra: React.FC<{ c: NonNullable<PlanoDoc['cifra']>; dur: number; acento: string }> = ({ c, dur, acento }) => {
  const f = useCurrentFrame(); const v = Math.round(interpolate(f, [4, Math.min(dur - 6, 34)], [c.de, c.a], { ...clamp, easing: suave }));
  return (
    <div style={{ position: 'absolute', left: 60, right: 230, top: c.y ?? 420, textAlign: 'left' }}>
      <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 260, lineHeight: 0.9, color: c.color || acento, letterSpacing: '-0.04em', textShadow: '0 10px 40px rgba(0,0,0,.55)' }}>{v}{c.suf || ''}</div>
      {c.pie && <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 50, color: '#fff', marginTop: 10, textShadow: '0 4px 20px rgba(0,0,0,.7)' }}>{c.pie}</div>}
    </div>
  );
};

const Circulo: React.FC<{ m: NonNullable<PlanoDoc['marca']>; acento: string }> = ({ m, acento }) => {
  const f = useCurrentFrame(); const r = m.r || 120; const L = 2 * Math.PI * r * 1.1;
  return <svg style={{ position: 'absolute', left: 0, top: 0 }} width={W} height={H}><ellipse cx={m.x} cy={m.y} rx={r * 1.15} ry={r} fill="none" stroke={m.color || acento} strokeWidth={10} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={interpolate(f, [2, 14], [L, 0], clamp)} transform={`rotate(-8 ${m.x} ${m.y})`} /></svg>;
};


// Procedimiento legislativo como línea de tiempo vertical: lo hecho en firme, el punto actual latiendo,
// lo pendiente en gris discontinuo. Sirve para «aún no es ley», plazos y quién decide.
const Proceso: React.FC<{ d: NonNullable<PlanoDoc['proceso']>; acento: string; dur: number }> = ({ d, acento, dur }) => {
  const f = useCurrentFrame();
  const n = d.pasos.length; const paso = Math.max(6, Math.min(14, (dur - 24) / n));
  const top = 470, alto = 160, x = 120;
  const iAhora = d.pasos.findIndex((p) => p.estado === 'ahora');
  const hasta = iAhora < 0 ? n - 1 : iAhora;
  const prog = interpolate(f, [6, 6 + paso * (hasta + 0.6)], [0, hasta], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const late = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(6,10,20,.82), rgba(6,10,20,.93))' }} />
      <div style={{ position: 'absolute', left: 80, right: 230, top: 300, opacity: ease(f, 0, 8), transform: `translateY(${(1 - ease(f, 0, 8)) * 30}px)` }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 26, letterSpacing: '0.16em', color: acento, textTransform: 'uppercase' }}>Procedimiento legislativo</div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 66, color: '#fff', lineHeight: 1.05, marginTop: 8 }}>{d.titulo}</div>
      </div>
      {/* raíl: gris discontinuo de fondo, color hasta el punto actual */}
      <div style={{ position: 'absolute', left: x - 3, top: top + 20, width: 6, height: alto * (n - 1), backgroundImage: 'repeating-linear-gradient(180deg, rgba(255,255,255,.28) 0 14px, transparent 14px 26px)' }} />
      <div style={{ position: 'absolute', left: x - 3, top: top + 20, width: 6, height: alto * prog, background: acento, boxShadow: `0 0 18px ${acento}` }} />
      {d.pasos.map((p, i) => {
        const e = ease(f, 6 + paso * i, 14 + paso * i);
        const hecho = p.estado === 'hecho', ahora = p.estado === 'ahora';
        const col = hecho ? acento : ahora ? '#fff' : 'rgba(255,255,255,.38)';
        return (
          <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: top + alto * i, opacity: e, transform: `translateX(${(1 - e) * 40}px)` }}>
            <div style={{ position: 'absolute', left: x - 22, top: 0, width: 44, height: 44, borderRadius: 22, background: hecho ? acento : 'rgba(10,14,24,1)', border: `5px solid ${col}`, boxShadow: ahora ? `0 0 ${20 + 26 * late}px rgba(255,255,255,${0.35 + 0.4 * late})` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 26, color: '#0b0b0b' }}>{hecho ? '✓' : ''}</div>
            <div style={{ position: 'absolute', left: x + 50, right: 70, top: -6 }}>
              <div style={{ fontFamily: 'Geist Mono', fontSize: 24, color: hecho ? acento : 'rgba(255,255,255,.55)', letterSpacing: '0.06em' }}>{[p.fecha, p.quien].filter(Boolean).join(' · ')}</div>
              <div style={{ fontFamily: 'Outfit', fontWeight: ahora ? 700 : 600, fontSize: ahora ? 50 : 44, color: hecho || ahora ? '#fff' : 'rgba(255,255,255,.45)', lineHeight: 1.08, textDecoration: p.estado === 'pendiente' ? 'none' : 'none' }}>{p.t}</div>
              {p.nota && <div style={{ fontFamily: 'Outfit', fontSize: 30, color: ahora ? acento : 'rgba(255,255,255,.6)', marginTop: 4 }}>{p.nota}</div>}
            </div>
          </div>
        );
      })}
      {d.sello && (() => { const a = 6 + paso * (hasta + 1.2); return (
        <div style={{ position: 'absolute', left: 600, top: top + alto * (n - 1) - 4 }}>
          <div style={{ border: '7px solid #E63946', color: '#E63946', fontFamily: 'Outfit', fontWeight: 800, fontSize: 58, padding: '4px 22px', letterSpacing: '0.04em', background: 'rgba(6,10,20,.7)', transform: `rotate(-6deg) scale(${interpolate(f, [a, a + 6], [2.2, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) })})`, opacity: interpolate(f, [a, a + 3], [0, 1], clamp) }}>{d.sello}</div>
        </div>); })()}
    </AbsoluteFill>
  );
};

// Documento real resumido (no cita literal): hoja que entra, línea clave subrayada y sello
const Documento: React.FC<{ d: NonNullable<PlanoDoc['documento']>; acento: string }> = ({ d, acento }) => {
  const f = useCurrentFrame(); const e = ease(f, 0, 10);
  return (
    <div style={{ position: 'absolute', left: 60, width: 900, top: 380, transform: `translateY(${(1 - e) * 200}px) rotate(${-2 + e}deg)`, opacity: e, background: '#f6f3ea', boxShadow: '0 40px 90px rgba(0,0,0,.6)', padding: '46px 50px', fontFamily: 'Instrument Serif' }}>
      <div style={{ fontFamily: 'Geist Mono', fontSize: 26, color: '#555', letterSpacing: '0.12em', textTransform: 'uppercase' }}>En resumen</div>
      <div style={{ fontSize: 76, color: '#111', lineHeight: 1.05, margin: '10px 0 28px' }}>{d.titulo}</div>
      {d.lineas.map((l, i) => (
        <div key={i} style={{ fontSize: 54, lineHeight: 1.3, color: '#222', position: 'relative', marginBottom: 8 }}>
          {i === d.resalta && <div style={{ position: 'absolute', left: -8, right: -8, top: 6, bottom: 2, background: acento, opacity: 0.55, transformOrigin: 'left', transform: `scaleX(${ease(f, 12, 24)})` }} />}
          <span style={{ position: 'relative' }}>{l}</span>
        </div>
      ))}
      {d.sello && <div style={{ position: 'absolute', right: 30, bottom: -40, border: '6px solid #D62828', color: '#D62828', fontFamily: 'Outfit', fontWeight: 800, fontSize: 56, padding: '6px 20px', transform: `rotate(-10deg) scale(${interpolate(f, [18, 24], [2, 1], clamp)})`, opacity: interpolate(f, [18, 22], [0, 1], clamp), background: '#f6f3eaee' }}>{d.sello}</div>}
    </div>
  );
};

const CreditoFoto: React.FC<{ c?: Credito }> = ({ c }) => {
  if (!c) return null;
  const ue = (c.autor || '').startsWith('© Unión Europea');
  const fuente = (c.fuente || '').replace(/^Openverse \/ /, '').replace('wikimedia', 'Wikimedia Commons').replace('flickr', 'Flickr');
  const autor = (c.autor || '').replace(/\s*Photo portfolio/i, '').replace(/\s*\(.*?\)\s*$/, '').slice(0, 40);
  const txt = ue ? c.autor : [autor, fuente, c.licencia].filter(Boolean).join(' · ');
  const tipo = /\.mp4$/i.test(c.archivo || '') ? 'Vídeo' : 'Foto';
  return <div style={{ position: 'absolute', left: 60, top: 1452, fontFamily: 'Outfit', fontWeight: 500, fontSize: 24, color: 'rgba(255,255,255,.78)', textShadow: '0 1px 4px rgba(0,0,0,.9)', maxWidth: 760, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tipo}: {txt}</div>;
};

// Transiciones: corte por defecto; las demás solo donde hay motivo (giro, cambio de lugar o de tiempo)
const Transicion: React.FC<{ tipo: PlanoDoc['trans'] }> = ({ tipo }) => {
  const f = useCurrentFrame();
  if (tipo === 'flash') return <AbsoluteFill style={{ background: '#fff', opacity: interpolate(f, [0, 5], [0.9, 0], clamp) }} />;
  if (tipo === 'fundido') return <AbsoluteFill style={{ background: '#000', opacity: interpolate(f, [0, 8], [1, 0], clamp) }} />;
  return null;
};
const Entrada: React.FC<{ tipo: PlanoDoc['trans']; children: React.ReactNode }> = ({ tipo, children }) => {
  const f = useCurrentFrame();
  if (tipo === 'latigo') {
    const x = interpolate(f, [0, 7], [W * 0.6, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
    return <AbsoluteFill style={{ transform: `translateX(${x}px)`, filter: `blur(${interpolate(f, [0, 7], [28, 0], clamp)}px)` }}>{children}</AbsoluteFill>;
  }
  if (tipo === 'zoom') return <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, 8], [1.5, 1], { ...clamp, easing: Easing.out(Easing.cubic) })})`, filter: `blur(${interpolate(f, [0, 8], [16, 0], clamp)}px)` }}>{children}</AbsoluteFill>;
  return <AbsoluteFill>{children}</AbsoluteFill>;
};

// Subtítulos de documental: sin banda, 2-4 palabras, palabra activa en color, cifras y claves más grandes.
// Cortes por sentido: máx. 4 palabras y ~24 caracteres; se corta en la puntuación o en una pausa de la voz,
// y nunca se deja colgando al final una palabra de enlace («de», «el», «y»...): pasa al grupo siguiente.
const ENLACE = new Set(['de', 'del', 'el', 'la', 'los', 'las', 'un', 'una', 'y', 'o', 'a', 'al', 'en', 'que', 'se', 'lo', 'por', 'con', 'su', 'sus', 'ese', 'esa', 'si']);
const grupos = (ps: Palabra[]) => {
  const g: Palabra[][] = []; let cur: Palabra[] = [];
  const largo = (x: Palabra[]) => x.reduce((n, p) => n + p.w.length + 1, 0);
  ps.forEach((p, i) => {
    cur.push(p);
    const sig = ps[i + 1];
    const fin = /[.,:;!?]$/.test(p.w) || !sig || sig.s - p.e > 0.28;
    const lleno = cur.length >= 4 || largo(cur) + (sig ? sig.w.length : 0) > 24;
    if (fin || lleno) {
      if (!fin && cur.length > 1 && ENLACE.has(norm(cur[cur.length - 1].w))) { const x = cur.pop()!; g.push(cur); cur = [x]; }
      else { g.push(cur); cur = []; }
    }
  });
  if (cur.length) g.push(cur); return g;
};
const Subs: React.FC<{ palabras: Palabra[]; resaltar: string[]; acento: string }> = ({ palabras, resaltar, acento }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const gs = React.useMemo(() => grupos(palabras), [palabras]);
  // Se resalta la FRASE entera solo donde aparece seguida (así «cinco» no se pinta en «treinta y cinco»).
  const marcadas = React.useMemo(() => {
    const W = palabras.map((p) => norm(p.w)); const m = new Set<number>();
    resaltar.forEach((r) => { const a = norm(r).split(' ').filter(Boolean);
      for (let k = 0; k + a.length <= W.length; k++) if (a.every((x, j) => W[k + j] === x)) a.forEach((_, j) => m.add(k + j)); });
    return m;
  }, [palabras, resaltar]);
  const g = gs.find((x, k) => t >= x[0].s - 0.05 && t < (gs[k + 1] ? gs[k + 1][0].s - 0.05 : x[x.length - 1].e + 0.4));
  if (!g) return null;
  const pop = interpolate(t, [g[0].s - 0.05, g[0].s + 0.06], [0.9, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 70, right: 230, top: 1190, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 18px', transform: `scale(${pop})` }}>
      {g.map((p, k) => {
        const ahora = t >= p.s - 0.03 && t < p.e + 0.05; const dicha = t >= p.s - 0.03; const esClave = (p as Palabra & { k?: boolean }).k ?? marcadas.has(palabras.indexOf(p));
        return <span key={k} style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: esClave ? 80 : 72, lineHeight: 1.08, color: esClave && dicha ? acento : ahora ? '#fff' : 'rgba(255,255,255,.82)', WebkitTextStroke: '3px rgba(0,0,0,.9)', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,.65)', transform: ahora ? 'translateY(-4px)' : 'none' }}>{p.w.replace(/[.,:;]$/, '').replace(/CO2/g, 'CO₂')}</span>;
      })}
    </div>
  );
};

const Gancho: React.FC<{ texto: string; acento: string }> = ({ texto, acento }) => {
  const f = useCurrentFrame(); const sal = interpolate(f, [66, 76], [1, 0], clamp);
  return <div style={{ position: 'absolute', left: 60, right: 230, top: 300, opacity: sal }}>
    <span style={{ background: acento, color: '#0b0b0b', fontFamily: 'Outfit', fontWeight: 700, fontSize: texto.length > 18 ? 66 : 82, lineHeight: 1.12, padding: '6px 18px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', textTransform: 'uppercase', transform: `scale(${interpolate(f, [0, 4], [1.1, 1], clamp)})`, display: 'inline' }}>{texto}</span>
  </div>;
};

export const Documental: React.FC<DocProps> = ({ caso, palabras, creditos = {} }) => {
  const acento = caso.acento || '#FFD400';
  const t0 = tiempos(caso.planos as never, palabras.palabras);
  const total = palabras.duracion + COLA;
  const ini = (k: number) => Math.round((k === 0 ? 0 : t0[k]) * FPS);
  const fin = (k: number) => Math.round((k + 1 < t0.length ? t0[k + 1] : total) * FPS);
  const cred = (m?: string) => (m ? creditos[m.replace(/\.[a-z0-9]+$/i, '')] : undefined);
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Fuentes />
      {caso.planos.map((pl, k) => {
        const d = fin(k) - ini(k);
        return (
          <Sequence key={k} from={ini(k)} durationInFrames={d}>
            <Entrada tipo={pl.trans}><Escena caso={caso} pl={pl} dur={d} k={k} /></Entrada>
            {pl.documento && <Documento d={pl.documento} acento={acento} />}
            {pl.proceso && <Proceso d={pl.proceso} acento={acento} dur={d} />}
            {pl.marca && <Circulo m={pl.marca} acento={acento} />}
            {pl.cifra && <Cifra c={pl.cifra} dur={d} acento={acento} />}
            {pl.titular && <Titular t={pl.titular} acento={acento} />}
            {pl.rotulo && <Rotulo r={pl.rotulo} acento={acento} />}
            <CreditoFoto c={cred(pl.medio)} />
            <Transicion tipo={pl.trans} />
          </Sequence>
        );
      })}
      <MarcaDeAgua total={total} />
      {caso.gancho_pantalla && <Gancho texto={caso.gancho_pantalla} acento={acento} />}
      <Subs palabras={(palabras as { subs?: Palabra[] }).subs ?? palabras.palabras} resaltar={caso.resaltar} acento={acento} />
      <Audio src={staticFile(`${caso.id}/voz.wav`)} />
      {(caso.musica_archivo || caso.musica) && <Audio src={staticFile(caso.musica_archivo ? `${caso.id}/medios/${caso.musica_archivo}` : `${caso.id}/musica.wav`)} volume={(f) => interpolate(f, [0, 8, total * FPS - 15, total * FPS], [0, caso.musica_vol ?? 0.22, caso.musica_vol ?? 0.22, 0], clamp)} />}
      {caso.planos.map((pl, k) => pl.sonido && (
        <Sequence key={'s' + k} from={Math.max(0, ini(k) - 2)} durationInFrames={FPS * 2}><Audio src={staticFile(`sonidos/${pl.sonido}.wav`)} volume={0.35} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
