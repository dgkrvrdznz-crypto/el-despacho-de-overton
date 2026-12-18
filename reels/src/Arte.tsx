import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import { clamp, ease, norm, rnd } from './util';
import type { Palabra } from './Reel';

// Dirección de arte (directiva visual de Bitan, 18-12): paleta por vídeo, escenario con
// profundidad, titulares cinéticos, marcas de señalización, transiciones con intención,
// momentos de impacto, rótulo de sección y subtítulos con personalidad.
// Solo actúa si el caso trae "arte"; los casos antiguos no cambian.

export type Arte = {
  paleta: { escenas: [string, string][]; acentos: string[]; tinta: string; claro: string };
  secciones?: { desde: string; nombre: string; tono: number }[];
};
export type Titular = { t: string; c?: number; pos?: 'arriba' | 'abajo'; y?: number; estilo?: 'bloque' | 'contorno' | 'cinta'; tam?: number; en?: number };
export type Marca = { tipo: 'circulo' | 'flecha' | 'subrayado' | 'caja'; x: number; y: number; w?: number; h?: number; c?: number; en?: number; giro?: number };
export type PlanoArte = { titular?: Titular; marcas?: Marca[]; trans?: 'empuje' | 'zoom' | 'barrido' | 'giro' | 'corte'; impacto?: boolean; tono?: number; fondo?: 'propio' };

const out = Easing.out(Easing.cubic);
const rebote = Easing.out(Easing.back(1.8));

// Escenario continuo: degradado rico, dos focos de color que derivan, banda diagonal, trama de puntos y luz de suelo.
export const Escenario: React.FC<{ a: Arte; tono: number; prev: number; off: number }> = ({ a, tono, prev, off }) => {
  const fl = useCurrentFrame(); const f = fl + off;
  const mezcla = interpolate(fl, [0, 12], [0, 1], clamp);
  const capa = (t: number, o: number) => {
    const [c1, c2] = a.paleta.escenas[t % a.paleta.escenas.length];
    const ac1 = a.paleta.acentos[t % a.paleta.acentos.length]; const ac2 = a.paleta.acentos[(t + 1) % a.paleta.acentos.length];
    return (
      <AbsoluteFill key={t + '-' + o} style={{ opacity: o, background: `linear-gradient(165deg, ${c1} 0%, ${c2} 100%)` }}>
        <AbsoluteFill style={{ background: `radial-gradient(circle at ${30 + 10 * Math.sin(f / 70)}% ${28 + 6 * Math.cos(f / 55)}%, ${ac1}55 0%, transparent 38%)` }} />
        <AbsoluteFill style={{ background: `radial-gradient(circle at ${78 - 8 * Math.sin(f / 60)}% ${70 + 5 * Math.sin(f / 45)}%, ${ac2}44 0%, transparent 42%)` }} />
        <div style={{ position: 'absolute', left: -300, top: 700 + 40 * Math.sin(f / 90), width: 1800, height: 260, background: `${ac1}18`, transform: 'rotate(-14deg)' }} />
        <AbsoluteFill style={{ backgroundImage: `radial-gradient(${a.paleta.tinta}26 2px, transparent 2.5px)`, backgroundSize: '34px 34px', backgroundPosition: `${(f * 0.4) % 34}px 0px`, opacity: 0.55 }} />
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 62%, rgba(255,255,255,.28) 0%, transparent 45%)' }} />
      </AbsoluteFill>
    );
  };
  return <AbsoluteFill>{capa(prev, 1)}{tono !== prev && capa(tono, mezcla)}</AbsoluteFill>;
};

// Entrada de cada plano
export const Entrada: React.FC<{ tipo: string; impacto?: boolean; children: React.ReactNode }> = ({ tipo, impacto, children }) => {
  const f = useCurrentFrame();
  let tr = '', op = 1;
  if (tipo === 'empuje') tr = `translateX(${interpolate(f, [0, 8], [420, 0], { ...clamp, easing: out })}px)`;
  if (tipo === 'zoom') { tr = `scale(${interpolate(f, [0, 7], [1.28, 1], { ...clamp, easing: out })})`; op = interpolate(f, [0, 4], [0, 1], clamp); }
  if (tipo === 'giro') tr = `rotate(${interpolate(f, [0, 8], [-7, 0], { ...clamp, easing: out })}deg) scale(${interpolate(f, [0, 8], [0.86, 1], { ...clamp, easing: rebote })})`;
  if (tipo === 'barrido') tr = `translateY(${interpolate(f, [2, 9], [120, 0], { ...clamp, easing: out })}px)`;
  if (impacto && f < 10) tr += ` translate(${(rnd(f) - 0.5) * 26}px, ${(rnd(f + 7) - 0.5) * 26}px)`;
  return <AbsoluteFill style={{ transform: tr, opacity: op }}>{children}</AbsoluteFill>;
};

export const Barrido: React.FC<{ color: string; color2: string }> = ({ color, color2 }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 9], [-1500, 1500], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: x - 200, top: -400, width: 700, height: 2800, background: color2, transform: 'rotate(18deg)' }} />
      <div style={{ position: 'absolute', left: x, top: -400, width: 520, height: 2800, background: color, transform: 'rotate(18deg)' }} />
    </AbsoluteFill>
  );
};

export const Impacto: React.FC<{ color: string }> = ({ color }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {[0, 1, 2].map((i) => { const k = ease(f, i * 3, i * 3 + 16); return <div key={i} style={{ position: 'absolute', left: 540 - 900 * k, top: 700 - 900 * k, width: 1800 * k, height: 1800 * k, borderRadius: '50%', border: `${14 - i * 4}px solid ${color}`, opacity: (1 - k) * 0.8 }} />; })}
      <AbsoluteFill style={{ background: color, opacity: interpolate(f, [0, 5], [0.35, 0], clamp) }} />
    </AbsoluteFill>
  );
};

// Titular cinético: palabra a palabra, con bloque de color, contorno o cinta
export const TitularCinetico: React.FC<{ t: Titular; a: Arte }> = ({ t, a }) => {
  const f = useCurrentFrame() - (t.en || 0);
  if (f < 0) return null;
  const color = a.paleta.acentos[(t.c || 0) % a.paleta.acentos.length];
  const pal = t.t.split(' '); const tam = t.tam || 96;
  const y = t.y ?? (t.pos === 'abajo' ? 960 : 250);
  const estilo = t.estilo || 'bloque';
  if (estilo === 'cinta') {
    const k = ease(f, 0, 9);
    return (
      <div style={{ position: 'absolute', left: -40, right: 190, top: y, transform: `rotate(-4deg) translateX(${(1 - k) * -1100}px)` }}>
        <div style={{ background: color, padding: '18px 60px', boxShadow: '0 14px 0 rgba(0,0,0,.25)', textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: tam, lineHeight: 1, color: a.paleta.tinta, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>{t.t}</div>
      </div>
    );
  }
  return (
    <div style={{ position: 'absolute', left: 60, right: 230, top: y, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 16px' }}>
      {pal.map((w, i) => {
        const d = i * 3; const k = interpolate(f, [d, d + 8], [0, 1], { ...clamp, easing: rebote }); const o = interpolate(f, [d, d + 3], [0, 1], clamp);
        const bloque = estilo === 'bloque';
        return (
          <span key={i} style={{
            display: 'inline-block', opacity: o, transform: `translateY(${(1 - k) * 70}px) rotate(${bloque ? (i % 2 ? 2 : -2) : 0}deg)`,
            fontFamily: 'Outfit', fontWeight: 900, fontSize: tam, lineHeight: 1.02, letterSpacing: '-0.02em',
            color: bloque ? a.paleta.tinta : 'transparent', WebkitTextStroke: bloque ? undefined : `4px ${color}`,
            background: bloque ? color : 'transparent', padding: bloque ? '6px 22px 10px' : 0, borderRadius: 12,
            boxShadow: bloque ? `0 12px 0 ${a.paleta.tinta}55` : undefined, textShadow: bloque ? undefined : `0 0 30px ${color}66`,
          }}>{w}</span>
        );
      })}
    </div>
  );
};

// Marcas de señalización dibujadas a mano (coordenadas del fotograma final 1080x1920)
export const Marcas: React.FC<{ ms: Marca[]; a: Arte }> = ({ ms, a }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
      {ms.map((m, i) => {
        const k = ease(f, m.en || 6, (m.en || 6) + 12); const c = a.paleta.acentos[(m.c || 0) % a.paleta.acentos.length];
        const w = m.w || 300, h = m.h || 120; const L = 2400;
        let d = '';
        if (m.tipo === 'circulo') d = `M${m.x + w * 0.05} ${m.y - h * 0.42} C${m.x + w * 0.62} ${m.y - h * 0.62} ${m.x + w * 0.58} ${m.y + h * 0.58} ${m.x} ${m.y + h * 0.5} C${m.x - w * 0.6} ${m.y + h * 0.5} ${m.x - w * 0.62} ${m.y - h * 0.55} ${m.x + w * 0.1} ${m.y - h * 0.5}`;
        if (m.tipo === 'subrayado') d = `M${m.x - w / 2} ${m.y} q${w / 8} -18 ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0`;
        if (m.tipo === 'caja') d = `M${m.x - w / 2} ${m.y - h / 2} h${w} v${h} h${-w} Z`;
        if (m.tipo === 'flecha') d = `M${m.x} ${m.y} q${(w) * 0.5} ${-(h) * 0.9} ${w} ${-h}`;
        const cabeza = m.tipo === 'flecha' && k > 0.85;
        return (
          <g key={i} transform={m.giro ? `rotate(${m.giro} ${m.x} ${m.y})` : undefined}>
            <path d={d} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} style={{ filter: 'drop-shadow(0 4px 0 rgba(0,0,0,.25))' }} />
            {cabeza && <path d={`M${m.x + w - 40} ${m.y - h + 4} L${m.x + w} ${m.y - h} L${m.x + w - 18} ${m.y - h + 40}`} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      })}
    </svg>
  );
};

// Rótulo de sección: pastilla con número y nombre, sobre la banda de subtítulos
export const RotuloSeccion: React.FC<{ n: number; nombre: string; color: string; tinta: string; desde: number }> = ({ n, nombre, color, tinta, desde }) => {
  const f = useCurrentFrame(); const k = ease(f, desde, desde + 10, 0, 1, rebote);
  return (
    <div style={{ position: 'absolute', left: 140, top: 1386, display: 'flex', alignItems: 'center', gap: 12, transform: `translateX(${(1 - k) * -40}px)`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ width: 46, height: 46, borderRadius: 23, background: color, color: tinta, fontFamily: 'Outfit', fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n}</div>
      <div style={{ fontFamily: 'Geist Mono', fontSize: 28, letterSpacing: '0.18em', color: '#fff', textTransform: 'uppercase', textShadow: '0 2px 8px rgba(0,0,0,.6)' }}>{nombre}</div>
    </div>
  );
};

// Subtítulos con personalidad: la palabra que suena salta, las clave crecen y rotan entre los acentos.
const grupos = (ps: Palabra[]) => {
  const g: Palabra[][] = []; let cur: Palabra[] = [];
  ps.forEach((p, i) => {
    cur.push(p);
    const corte = /[.,:;!?]$/.test(p.w) || cur.length === 3 || (ps[i + 1] && ps[i + 1].s - p.e > 0.35);
    if (corte) { g.push(cur); cur = []; }
  });
  if (cur.length) g.push(cur);
  return g;
};
export const SubtitulosArte: React.FC<{ palabras: Palabra[]; resaltar: string[]; a: Arte }> = ({ palabras, resaltar, a }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const gs = React.useMemo(() => grupos(palabras), [palabras]);
  const claves = React.useMemo(() => resaltar.map((r) => norm(r).split(' ')), [resaltar]);
  const idxClave = (w: string) => claves.findIndex((c) => c.includes(norm(w)));
  const gi = gs.findIndex((x, k) => t >= x[0].s - 0.05 && t < (gs[k + 1] ? gs[k + 1][0].s - 0.05 : x[x.length - 1].e + 0.4));
  if (gi < 0) return null;
  const g = gs[gi];
  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1080, height: 440, background: `linear-gradient(transparent, ${a.paleta.tinta}cc 28%, ${a.paleta.tinta}cc 72%, transparent)` }} />
      <div style={{ position: 'absolute', left: 70, right: 230, top: 1170, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'baseline', gap: '4px 20px' }}>
        {g.map((p, k) => {
          const ps = (t - p.s) * fps; const activa = ps >= -1; const ahora = t >= p.s - 0.03 && t < p.e;
          const ic = idxClave(p.w); const esClave = ic >= 0;
          const color = a.paleta.acentos[(ic + gi) % a.paleta.acentos.length];
          const sal = interpolate(ps, [-1, 5], [0.55, 1], { ...clamp, easing: rebote });
          const base = p.w.length > 11 ? 62 : 82;
          return (
            <span key={k} style={{
              display: 'inline-block', position: 'relative', fontFamily: 'Outfit', fontWeight: esClave ? 900 : 700,
              fontSize: esClave ? base * 1.16 : base, lineHeight: 1.08, color: esClave ? color : '#fff',
              opacity: activa ? 1 : 0.45, transform: `scale(${activa ? sal : 0.9}) rotate(${esClave && activa ? (k % 2 ? 2 : -2) : 0}deg)`,
              textShadow: `0 5px 0 ${a.paleta.tinta}, 0 0 22px rgba(0,0,0,.55)`,
            }}>
              {p.w.replace(/[.,:;]$/, '')}
              {ahora && esClave && <span style={{ position: 'absolute', left: 4, right: 4, bottom: -8, height: 9, borderRadius: 5, background: '#fff' }} />}
            </span>
          );
        })}
      </div>
    </>
  );
};
