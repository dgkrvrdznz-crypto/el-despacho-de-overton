// Escenas animadas propias (formato ANIMADO): se usan con "escena" en un plano de caso.json cuando no hay
// imagen real que enseñar (casos históricos, conceptos). Cada escena cuenta UNA idea con una metáfora visual
// concreta y animación continua (nada de diapositivas). Paleta: fondo del caso + acento del caso.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { clamp, ease } from './util';

type P = { p: Record<string, any>; dur: number; acento: string };
const W = 1080;
const out = Easing.out(Easing.cubic);
const sp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });

export const Fondo: React.FC<{ acento: string; tono?: string }> = ({ acento, tono = '#0B1020' }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 20%, ${acento}33 0%, ${tono} 55%, #05070d 100%)` }}>
      <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)', backgroundSize: '90px 90px', transform: `translateY(${(f * 0.6) % 90}px)` }} />
    </AbsoluteFill>
  );
};

const Lupa: React.FC<{ c?: string; s?: number }> = ({ c = '#5f6368', s = 44 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" stroke={c} strokeWidth="2.4" fill="none" /><path d="M15 15l6 6" stroke={c} strokeWidth="2.6" strokeLinecap="round" /></svg>
);

// Buscador genérico (no reproduce ninguna marca): escribe la consulta, caen los resultados, uno se destaca y,
// si se pide, se retira con un tachado.
const Buscador: React.FC<P> = ({ p, dur, acento }) => {
  const f = useCurrentFrame();
  const q: string = p.consulta || '';
  const escribe = p.escrito ? q.length : Math.min(q.length, Math.floor(interpolate(f, [4, 4 + q.length * 1.6], [0, q.length], clamp)));
  const tRes = p.escrito ? 4 : 8 + q.length * 1.6;
  const res: { titulo: string; url: string; destacado?: boolean }[] = p.resultados || [];
  const tTacha = p.tachar ? Math.max(tRes + 18, dur * 0.45) : 1e9;
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 70, right: 70, top: 330, height: 120, borderRadius: 60, background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', padding: '0 40px', gap: 26, transform: `scale(${0.92 + 0.08 * ease(f, 0, 8)})`, opacity: ease(f, 0, 6) }}>
        <Lupa />
        <div style={{ fontFamily: 'Outfit', fontSize: 50, color: '#202124' }}>{q.slice(0, escribe)}<span style={{ opacity: f % 16 < 8 ? 1 : 0, color: acento }}>|</span></div>
      </div>
      {res.map((r, i) => {
        const e = ease(f, tRes + i * 5, tRes + 10 + i * 5);
        const tachado = r.destacado && f > tTacha;
        const fuera = r.destacado ? interpolate(f, [tTacha + 14, tTacha + 24], [0, 1], clamp) : 0;
        return (
          <div key={i} style={{ position: 'absolute', left: 70, right: 70, top: 500 + i * 190, height: 166, borderRadius: 26, background: r.destacado ? '#fff' : 'rgba(255,255,255,.9)', padding: '26px 34px', opacity: e * (1 - fuera), transform: `translateY(${(1 - e) * 60}px) translateX(${fuera * 140}px) scale(${r.destacado ? 1 + 0.03 * ease(f, tRes + 16, tRes + 24) : 0.97})`, boxShadow: r.destacado ? `0 0 0 6px ${acento}, 0 30px 70px rgba(0,0,0,.5)` : '0 10px 30px rgba(0,0,0,.3)' }}>
            <div style={{ fontFamily: 'Geist Mono', fontSize: 24, color: '#188038' }}>{r.url}</div>
            <div style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: 40, color: '#1a0dab', lineHeight: 1.15, marginTop: 8 }}>{r.titulo}</div>
            {tachado && <div style={{ position: 'absolute', left: 24, top: 82, height: 8, background: '#E63946', width: `${interpolate(f, [tTacha, tTacha + 8], [0, 92], clamp)}%`, borderRadius: 4 }} />}
          </div>
        );
      })}
      {p.tachar && f > tTacha + 20 && <div style={{ position: 'absolute', left: 70, top: 500 + Math.max(0, res.findIndex((r) => r.destacado)) * 190 + 40, fontFamily: 'Outfit', fontWeight: 700, fontSize: 46, color: '#fff', opacity: ease(f, tTacha + 20, tTacha + 28) }}>✕ {p.retirado || 'Retirado de los resultados'}</div>}
    </AbsoluteFill>
  );
};

// Página de periódico antigua, genérica: columnas de texto, un anuncio que se rodea a mano.
const Periodico: React.FC<P> = ({ p, dur, acento }) => {
  const f = useCurrentFrame();
  const e = ease(f, 0, 12);
  const z = 1 + 0.35 * interpolate(f, [14, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 820, height: 1080, background: '#efe6cf', boxShadow: '0 40px 100px rgba(0,0,0,.6)', transform: `rotate(${-3 + 2 * e}deg) translateY(${(1 - e) * 300}px) scale(${z})`, transformOrigin: '62% 58%', padding: 44, filter: 'sepia(.25) contrast(1.05)', position: 'relative', marginTop: -120 }}>
        <div style={{ fontFamily: 'Instrument Serif', fontSize: 88, color: '#1d1a14', textAlign: 'center', borderBottom: '4px double #1d1a14', paddingBottom: 6 }}>{p.cabecera || 'Diario'}</div>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 22, color: '#4a4436', textAlign: 'center', margin: '8px 0 20px' }}>{p.fecha || ''}</div>
        <div style={{ display: 'flex', gap: 22 }}>
          {[0, 1, 2].map((c) => (
            <div key={c} style={{ flex: 1 }}>
              {Array.from({ length: 30 }).map((_, i) => <div key={i} style={{ height: 9, margin: '10px 0', background: '#7d7462', opacity: 0.55, width: `${70 + ((i * 37 + c * 11) % 30)}%` }} />)}
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', left: 300, top: 560, width: 440, padding: '18px 20px', background: '#f7f0dc', border: '3px solid #1d1a14', fontFamily: 'Instrument Serif', color: '#1d1a14' }}>
          <div style={{ fontSize: 40, lineHeight: 1 }}>{p.anuncio || 'Subasta'}</div>
          <div style={{ fontFamily: 'Outfit', fontSize: 22, marginTop: 8, lineHeight: 1.2 }}>{p.detalle || ''}</div>
        </div>
        <svg style={{ position: 'absolute', left: 270, top: 525, overflow: 'visible' }} width={520} height={230}>
          <ellipse cx={258} cy={110} rx={250} ry={112} fill="none" stroke={acento} strokeWidth={9} strokeLinecap="round" strokeDasharray={1200} strokeDashoffset={interpolate(f, [16, 30], [1200, 0], clamp)} transform="rotate(-4 258 110)" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// Contador de años con regla temporal que avanza.
const Anios: React.FC<P> = ({ p, dur, acento }) => {
  const f = useCurrentFrame();
  const de = p.de as number, a = p.a as number;
  const t = interpolate(f, [4, Math.min(dur - 8, 40)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const y = Math.round(de + (a - de) * t);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 470, width: W, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 300, color: '#fff', letterSpacing: '-0.04em', textShadow: `0 0 60px ${acento}66` }}>{y}</div>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 850, height: 6, background: 'rgba(255,255,255,.18)' }}>
        <div style={{ width: `${t * 100}%`, height: '100%', background: acento }} />
        {Array.from({ length: a - de + 1 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: `${(i / (a - de)) * 100}%`, top: -14, width: 3, height: 34, background: i / (a - de) <= t ? acento : 'rgba(255,255,255,.3)' }} />)}
      </div>
      <div style={{ position: 'absolute', top: 900, width: W, textAlign: 'center', fontFamily: 'Outfit', fontSize: 44, color: 'rgba(255,255,255,.85)', opacity: ease(f, 20, 30) }}>{p.pie || ''}</div>
    </AbsoluteFill>
  );
};

// Sello del tribunal: anillo de estrellas, fecha y referencia, y el veredicto que entra golpeando.
const Sello: React.FC<P> = ({ p, dur, acento }) => {
  const f = useCurrentFrame();
  const g = sp(f, 0, 12);
  const v = interpolate(f, [p.veredicto_en ?? 22, (p.veredicto_en ?? 22) + 6], [2.4, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
  const vo = interpolate(f, [p.veredicto_en ?? 22, (p.veredicto_en ?? 22) + 3], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: W / 2 - 230, top: 330, width: 460, height: 460, transform: `scale(${g}) rotate(${(1 - g) * -40}deg)` }}>
        <svg width={460} height={460} viewBox="-230 -230 460 460">
          <circle r={220} fill="#0d1838" stroke={acento} strokeWidth={8} />
          <circle r={190} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={2} />
          {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2 + f / 60; return <text key={i} x={Math.cos(a) * 155} y={Math.sin(a) * 155 + 14} fontSize={40} textAnchor="middle" fill="#FFD400">★</text>; })}
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', color: '#fff', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Geist Mono', fontSize: 26, letterSpacing: '.12em', color: acento }}>{p.ref}</div>
          <div style={{ fontWeight: 800, fontSize: 64, lineHeight: 1 }}>{p.fecha}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 820, width: W, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,.8)', opacity: ease(f, 8, 16) }}>{p.titulo}</div>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 900, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 76, lineHeight: 1.05, color: '#fff', transform: `scale(${v})`, opacity: vo, textShadow: `0 0 40px ${acento}` }}>{p.veredicto}</div>
    </AbsoluteFill>
  );
};

// Pantalla partida: dos verdades a la vez (la web sigue, el resultado se va).
const Dividido: React.FC<P> = ({ p, acento }) => {
  const f = useCurrentFrame();
  const lado = (k: number, d: { titulo: string; estado: string; ok: boolean }) => {
    const e = ease(f, 4 + k * 8, 14 + k * 8);
    return (
      <div style={{ position: 'absolute', left: k ? 560 : 60, width: 460, top: 360, height: 700, borderRadius: 30, background: 'rgba(255,255,255,.07)', border: `3px solid ${d.ok ? '#2EC27E' : '#E63946'}`, transform: `translateY(${(1 - e) * 80}px)`, opacity: e, padding: 34, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 24, color: 'rgba(255,255,255,.7)', letterSpacing: '.08em', textTransform: 'uppercase' }}>{d.titulo}</div>
        <div style={{ flex: 1, borderRadius: 18, background: 'rgba(255,255,255,.9)', padding: 24 }}>
          {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ height: 14, margin: '16px 0', borderRadius: 7, background: '#9aa0a6', width: `${60 + ((i * 29) % 40)}%`, opacity: d.ok ? 0.8 : 0.25 }} />)}
        </div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 52, color: d.ok ? '#2EC27E' : '#E63946', transform: `scale(${sp(f, 18 + k * 8, 26 + k * 8)})` }}>{d.ok ? '✓' : '✕'} {d.estado}</div>
      </div>
    );
  };
  return <AbsoluteFill>{lado(0, p.izq)}{lado(1, p.der)}</AbsoluteFill>;
};

// Balanza: se inclina hacia un lado y, al añadir un peso, hacia el otro.
const Balanza: React.FC<P> = ({ p, dur, acento }) => {
  const f = useCurrentFrame();
  const t2 = p.cambia_en ?? dur * 0.55;
  const ang = interpolate(f, [6, 18, t2, t2 + 12], [0, -9, -9, 7], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const plato = (lado: -1 | 1, txt: string, extra?: string) => {
    const r = (ang * Math.PI) / 180, x = 540 + lado * 300 * Math.cos(r), yb = 607 + Math.sin(r) * 300 * lado;
    return (
      <div style={{ position: 'absolute', left: x - 190, top: yb, width: 380, textAlign: 'center' }}>
        <svg width={380} height={150} style={{ display: 'block' }}><path d="M190 0 L40 150 M190 0 L340 150" stroke="rgba(255,255,255,.6)" strokeWidth={3} /></svg>
        <div style={{ height: 22, borderRadius: '0 0 190px 190px', background: acento, opacity: 0.9 }} />
        <div style={{ marginTop: 18, fontFamily: 'Outfit', fontWeight: 700, fontSize: 44, color: '#fff', lineHeight: 1.1 }}>{txt}</div>
        {extra && f > t2 && <div style={{ marginTop: 10, display: 'inline-block', fontFamily: 'Outfit', fontWeight: 700, fontSize: 34, color: '#0b0b0b', background: '#FFD400', padding: '4px 16px', borderRadius: 10, transform: `translateY(${(1 - ease(f, t2, t2 + 8)) * -260}px)` }}>{extra}</div>}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 530, top: 520, width: 20, height: 520, background: 'rgba(255,255,255,.7)', borderRadius: 10 }} />
      <div style={{ position: 'absolute', left: 230, top: 600, width: 620, height: 14, background: '#fff', borderRadius: 7, transform: `rotate(${ang}deg)` }} />
      <div style={{ position: 'absolute', left: 515, top: 585, width: 50, height: 50, borderRadius: 25, background: acento }} />
      {plato(-1, p.izq)}
      {plato(1, p.der, p.peso)}
    </AbsoluteFill>
  );
};

// Artículo de una norma: tarjeta con el número enorme y la frase clave subrayada.
const Articulo: React.FC<P> = ({ p, acento }) => {
  const f = useCurrentFrame();
  const e = ease(f, 0, 10);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 340, background: '#f6f3ea', borderRadius: 8, padding: '50px 56px', boxShadow: '0 40px 90px rgba(0,0,0,.55)', transform: `translateY(${(1 - e) * 200}px) rotate(${(1 - e) * 4}deg)`, opacity: e }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 24, color: '#555', letterSpacing: '.1em' }}>{p.norma}</div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 150, color: '#111', lineHeight: 1, margin: '12px 0' }}>{p.articulo}</div>
        <div style={{ fontFamily: 'Instrument Serif', fontSize: 66, color: '#111', lineHeight: 1.05, position: 'relative', display: 'inline' }}>
          <span style={{ position: 'relative', zIndex: 1 }}>{p.titulo}</span>
        </div>
        <div style={{ height: 22, marginTop: -26, background: acento, opacity: 0.45, width: `${interpolate(f, [12, 24], [0, 100], clamp)}%` }} />
        {p.alias && <div style={{ marginTop: 26, fontFamily: 'Outfit', fontWeight: 700, fontSize: 52, color: acento }}>«{p.alias}»</div>}
      </div>
    </AbsoluteFill>
  );
};

// Móvil en mano: la llamada a la acción final, escribiendo en el buscador.
const Movil: React.FC<P> = ({ p, acento }) => {
  const f = useCurrentFrame();
  const q: string = p.consulta || '';
  const n = Math.min(q.length, Math.floor(interpolate(f, [8, 8 + q.length * 2], [0, q.length], clamp)));
  const e = ease(f, 0, 12);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 290, top: 330, width: 500, height: 980, borderRadius: 70, background: '#111', border: '10px solid #2b2f3a', boxShadow: `0 40px 100px rgba(0,0,0,.6), 0 0 80px ${acento}44`, transform: `translateY(${(1 - e) * 500}px) rotate(${(1 - e) * 8}deg)`, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 30, right: 30, top: 200, height: 86, borderRadius: 43, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 16 }}>
          <Lupa s={34} />
          <div style={{ fontFamily: 'Outfit', fontSize: 34, color: '#202124' }}>{q.slice(0, n)}<span style={{ color: acento, opacity: f % 16 < 8 ? 1 : 0 }}>|</span></div>
        </div>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 30, right: 30, top: 330 + i * 150, height: 120, borderRadius: 20, background: 'rgba(255,255,255,.12)', opacity: ease(f, 8 + q.length * 2 + i * 4, 16 + q.length * 2 + i * 4) }} />)}
      </div>
    </AbsoluteFill>
  );
};

// Tipografía cinética: palabras grandes que entran una a una (la grande, en el acento).
const Texto: React.FC<P> = ({ p, acento }) => {
  const f = useCurrentFrame();
  const ls: { t: string; g?: boolean }[] = p.lineas || [];
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'flex-start', padding: '0 80px', paddingBottom: 260 }}>
      {ls.map((l, i) => {
        const a = 2 + i * 5; const e = sp(f, a, a + 9);
        return <div key={i} style={{ fontFamily: 'Outfit', fontWeight: l.g ? 900 : 600, fontSize: l.g ? (l.t.length > 9 ? 130 : 170) : 58, lineHeight: 1, letterSpacing: l.g ? '-0.03em' : 0, color: l.g ? acento : '#fff', textTransform: l.g ? 'uppercase' : 'none', margin: '10px 0', opacity: Math.min(1, e * 1.5), transform: `translateX(${(1 - e) * -120}px) scale(${0.8 + 0.2 * e})`, transformOrigin: 'left center', textShadow: l.g ? `0 0 50px ${acento}55` : 'none' }}>{l.t}</div>;
      })}
    </AbsoluteFill>
  );
};

export const Nota: React.FC<{ t: string }> = ({ t }) => (
  <div style={{ position: 'absolute', left: 60, top: 1110, fontFamily: 'Geist Mono', fontSize: 22, letterSpacing: '.08em', color: 'rgba(255,255,255,.75)', background: 'rgba(0,0,0,.45)', padding: '6px 12px', borderRadius: 6, textTransform: 'uppercase' }}>{t}</div>
);

export const ESCENAS: Record<string, React.FC<P>> = { buscador: Buscador, periodico: Periodico, anios: Anios, sello: Sello, dividido: Dividido, balanza: Balanza, articulo: Articulo, movil: Movil, texto: Texto };
