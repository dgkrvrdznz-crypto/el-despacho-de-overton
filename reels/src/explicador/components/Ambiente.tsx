// Capa de ambiente del formato «referencia» (22-12-2026, petición de Bitan: «que se vea más lleno»).
// Se pinta DETRÁS del objeto principal: cada escena coloca <Detras /> entre su fondo y su contenido, y así nunca lo
// tapa. Delante solo va la franja de datos. Tres juegos según el fondo: mesa (madera), gris (claro) y marino. Todo se mueve un poco
// (deriva + paralaje) y entra escalonado, para que ningún fotograma quede quieto ni vacío alrededor.
// Uso en caso.json, por escena: "ambiente": { "tipo": "mesa", "notas": ["1998", "¿borrar?"], "datos": ["C-131/12", "13·05·2014"] }
import React from 'react';
import { FondoEscena } from '../../biblioteca/FondoEscena';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export type AmbienteSpec = { tipo: 'mesa' | 'gris' | 'marino'; /** fondo de la biblioteca (FONDOS) que sustituye al ambiente de siempre */ fondo?: string; notas?: string[]; datos?: string[]; iconos?: string[]; gente?: boolean };

const UI = "'Inter', sans-serif";
const MANO = "'Caveat', cursive";
const MONO = "'JetBrains Mono', monospace";
const NAVY = '#13286B', VERDE = '#1E8E3E';

const pop = (f: number, at: number, fps: number) => interpolate(f, [at, at + fps * 0.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6)) });
const deriva = (f: number, sem: number, amp = 8) => ({ x: Math.sin(f / (70 + sem * 9) + sem) * amp, y: Math.cos(f / (85 + sem * 7) + sem * 2) * amp });

// ── Iconos sencillos (trazo propio, sin marcas) ──────────────────────────────────────────────────────
const ICONOS: Record<string, (c: string) => React.ReactNode> = {
  lupa: (c) => <><circle cx={-6} cy={-6} r={14} fill="none" stroke={c} strokeWidth={6} /><path d="M5 5 L18 18" stroke={c} strokeWidth={7} strokeLinecap="round" /></>,
  candado: (c) => <><rect x={-16} y={-4} width={32} height={24} rx={5} fill={c} /><path d="M-10 -4 V-12 a10 10 0 0 1 20 0 V-4" fill="none" stroke={c} strokeWidth={6} /></>,
  ojo: (c) => <><path d="M-22 0 Q0 -20 22 0 Q0 20 -22 0 Z" fill="none" stroke={c} strokeWidth={5} /><circle r={7} fill={c} /></>,
  escudo: (c) => <path d="M0 -20 L18 -12 V2 Q18 16 0 22 Q-18 16 -18 2 V-12 Z" fill={c} />,
  balanza: (c) => <><path d="M0 -18 V18 M-14 18 H14 M-20 -10 H20" stroke={c} strokeWidth={5} strokeLinecap="round" /><path d="M-20 -10 L-27 4 H-13 Z M20 -10 L13 4 H27 Z" fill={c} /></>,
  doc: (c) => <><path d="M-14 -20 H8 L16 -12 V20 H-14 Z" fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" /><path d="M-7 -4 H9 M-7 6 H9" stroke={c} strokeWidth={4} /></>,
  reloj: (c) => <><circle r={19} fill="none" stroke={c} strokeWidth={5} /><path d="M0 -10 V0 L8 6" stroke={c} strokeWidth={5} strokeLinecap="round" fill="none" /></>,
  globo: (c) => <><circle r={19} fill="none" stroke={c} strokeWidth={5} /><path d="M-19 0 H19 M0 -19 Q12 0 0 19 Q-12 0 0 -19" fill="none" stroke={c} strokeWidth={4} /></>,
};
const Icono: React.FC<{ n: string; c: string; fondo: string; s?: number }> = ({ n, c, fondo, s = 92 }) => (
  <div style={{ width: s, height: s, borderRadius: '50%', background: fondo, boxShadow: '0 10px 24px rgba(10,20,50,.18)', display: 'grid', placeItems: 'center' }}>
    <svg width={s * 0.6} height={s * 0.6} viewBox="-30 -30 60 60">{(ICONOS[n] || ICONOS.doc)(c)}</svg>
  </div>
);

// ── Franja de datos (abajo, dentro de la zona segura) ───────────────────────────────────────────────
const Datos: React.FC<{ datos: string[]; oscuro: boolean; f: number; fps: number }> = ({ datos, oscuro, f, fps }) => (
  <div style={{ position: 'absolute', left: 140, right: 140, top: 1420, display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
    {datos.slice(0, 3).map((d, i) => {
      const e = pop(f, Math.round(fps * (0.5 + i * 0.55)), fps);
      return <div key={d} style={{ fontFamily: MONO, fontWeight: 700, fontSize: 25, letterSpacing: '.02em', color: oscuro ? NAVY : '#fff', background: oscuro ? '#F5E84B' : NAVY, borderRadius: 10, padding: '8px 16px', transform: `translateY(${(1 - e) * 30}px) scale(${0.6 + e * 0.4})`, opacity: e, boxShadow: '0 8px 18px rgba(0,0,0,.18)' }}>{d}</div>;
    })}
  </div>
);

// ── Mesa de madera ──────────────────────────────────────────────────────────────────────────────────
const Nota: React.FC<{ t: string; c: string; w?: number; rot: number }> = ({ t, c, w = 210, rot }) => (
  <div style={{ width: w, minHeight: w * 0.9, background: c, transform: `rotate(${rot}deg)`, boxShadow: '0 2px 2px rgba(0,0,0,.08), 0 14px 22px rgba(60,40,10,.28)', padding: '26px 18px 14px', fontFamily: MANO, fontWeight: 700, fontSize: w * 0.22, lineHeight: 1, color: '#2a2219', position: 'relative' }}>
    <div style={{ position: 'absolute', top: -10, left: '50%', width: 26, height: 26, marginLeft: -13, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #ff8a80, #C62828)', boxShadow: '0 4px 6px rgba(0,0,0,.35)' }} />
    {t}
  </div>
);
const Clip: React.FC<{ rot: number; c?: string }> = ({ rot, c = '#9AA3AE' }) => (
  <svg width={46} height={120} viewBox="0 0 46 120" style={{ transform: `rotate(${rot}deg)`, filter: 'drop-shadow(2px 4px 3px rgba(0,0,0,.3))' }}>
    <path d="M14 30 V96 a9 9 0 0 0 18 0 V18 a14 14 0 0 0 -28 0 V100 a19 19 0 0 0 38 0 V36" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
  </svg>
);
const Boli: React.FC<{ rot: number }> = ({ rot }) => (
  <svg width={620} height={60} viewBox="0 0 620 60" style={{ transform: `rotate(${rot}deg)`, filter: 'drop-shadow(4px 10px 6px rgba(0,0,0,.3))' }}>
    <rect x={40} y={18} width={500} height={24} rx={12} fill={NAVY} /><rect x={420} y={14} width={80} height={32} rx={8} fill="#0D1B4A" />
    <path d="M40 18 L4 30 L40 42 Z" fill="#E9D9B5" /><path d="M4 30 L14 27 L14 33 Z" fill="#222" />
    <rect x={455} y={8} width={150} height={10} rx={5} fill="#C9CED6" />
  </svg>
);
const Viejo: React.FC<{ rot: number; w: number; h: number; foto?: boolean }> = ({ rot, w, h, foto }) => (
  <div style={{ width: w, height: h, background: '#E6D8B8', transform: `rotate(${rot}deg)`, boxShadow: '0 10px 22px rgba(60,40,10,.28)', padding: 28, overflow: 'hidden' }}>
    <div style={{ height: 30, background: '#A8977A', width: '62%', margin: '0 auto 12px' }} /><div style={{ borderTop: '4px double #A8977A', marginBottom: 16 }} />
    <div style={{ columnCount: 3, columnGap: 20 }}>
      {foto && <div style={{ height: 150, background: 'repeating-linear-gradient(45deg, #BBAA8A 0 6px, #CDBE9F 6px 12px)', marginBottom: 14 }} />}
      {Array.from({ length: 84 }).map((_, i) => <div key={i} style={{ height: i % 13 === 0 ? 18 : 7, background: i % 13 === 0 ? '#A8977A' : '#C6B692', margin: '0 0 9px', width: `${70 + ((i * 37) % 30)}%`, breakInside: 'avoid' }} />)}
    </div>
  </div>
);
const Mesa: React.FC<{ s: AmbienteSpec; f: number; fps: number; dur: number }> = ({ s, f, fps, dur }) => {
  const n = s.notas || [];
  const pan = interpolate(f, [0, dur], [0, -26]);
  const it = (sem: number, at: number, x: number, y: number, el: React.ReactNode, z = 1) => {
    const d = deriva(f, sem, 6), e = pop(f, at, fps);
    return <div key={sem} style={{ position: 'absolute', left: x + d.x, top: y + d.y + pan * z, transform: `scale(${e})`, opacity: Math.min(1, e * 1.4) }}>{el}</div>;
  };
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* marcas de taza y lápiz arriba (fuera de los subtítulos) */}
      {it(1, 0, 840, 40, <div style={{ width: 230, height: 230, borderRadius: '50%', border: '16px solid rgba(110,62,20,.22)', boxShadow: 'inset 0 0 0 4px rgba(110,62,20,.12)' }} />, 0.4)}
      {it(2, 2, -60, 70, <div style={{ width: 360, height: 54, background: 'repeating-linear-gradient(90deg, #F2D16B 0 34px, #E8C24F 34px 36px)', transform: 'rotate(-14deg)', borderRadius: 4, boxShadow: '0 8px 14px rgba(60,40,10,.25)', fontFamily: MONO, fontSize: 14, color: '#6b5310', paddingLeft: 10, lineHeight: '54px' }}>0  1  2  3  4  5  6  7  8</div>, 0.6)}
      {/* periódicos viejos debajo del objeto principal: llenan la mesa */}
      {it(20, 0, -150, 530, <Viejo rot={-11} w={640} h={860} />, 0.5)}
      {it(21, 3, 560, 930, <Viejo rot={9} w={600} h={800} foto />, 0.7)}
      {it(22, 6, -60, 1390, <Viejo rot={6} w={620} h={560} foto />, 0.9)}
      {/* márgenes laterales */}
      {n[0] && it(3, Math.round(fps * 0.3), 800, 470, <Nota t={n[0]} c="#F7E36B" w={230} rot={6} />)}
      {n[1] && it(4, Math.round(fps * 0.7), 815, 790, <Nota t={n[1]} c="#F4A9B8" w={220} rot={-5} />)}
      {it(5, Math.round(fps * 0.5), 960, 1130, <Clip rot={24} />)}
      {it(6, Math.round(fps * 0.9), 70, 1110, <Clip rot={-18} c="#C9A24A" />)}
      {/* franja inferior: boli, bola de papel y otra nota */}
      {it(7, Math.round(fps * 0.4), 170, 1690, <Boli rot={-9} />, 1.2)}
      {it(8, Math.round(fps * 0.6), -70, 1540, <div style={{ width: 190, height: 170, borderRadius: '46% 54% 50% 50%', background: 'radial-gradient(circle at 40% 35%, #FBF7EE, #DCD3C0 70%)', boxShadow: '0 14px 20px rgba(60,40,10,.3)', transform: 'rotate(20deg)' }} />, 1.2)}
      {n[2] && it(9, Math.round(fps * 1.1), 790, 1590, <Nota t={n[2]} c="#A8E0C2" w={240} rot={-5} />, 1.2)}
      {/* desenfoque de primer plano: esquina de un folio que pasa */}
      <div style={{ position: 'absolute', left: interpolate(f, [0, dur], [-120, -40]), top: 1760, width: 420, height: 300, background: '#F3EBD8', transform: 'rotate(18deg)', filter: 'blur(9px)', opacity: 0.85, boxShadow: '0 20px 40px rgba(0,0,0,.3)' }} />
    </AbsoluteFill>
  );
};

// ── Fondo gris claro (interfaz) ────────────────────────────────────────────────────────────────────
const MASCARA = 'radial-gradient(ellipse 40% 34% at 50% 50%, transparent 55%, black 100%)';
const Gris: React.FC<{ s: AmbienteSpec; f: number; fps: number; dur: number }> = ({ s, f: f0, fps, dur }) => {
  const f = f0 + Math.round(fps * 0.6); // ya poblado en el primer fotograma: es el del gancho
  const ic = s.iconos || ['lupa', 'candado', 'ojo', 'escudo'];
  const n = s.notas || [];
  const it = (sem: number, at: number, x: number, y: number, el: React.ReactNode) => {
    const d = deriva(f, sem, 10), e = pop(f, at, fps);
    return <div key={sem} style={{ position: 'absolute', left: x + d.x, top: y + d.y, transform: `scale(${e})`, opacity: e }}>{el}</div>;
  };
  const chip = (t: string, c: string) => <div style={{ fontFamily: UI, fontWeight: 800, fontSize: 26, color: c === '#fff' ? NAVY : '#fff', background: c, borderRadius: 999, padding: '10px 22px', boxShadow: '0 10px 22px rgba(20,30,60,.16)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ width: 12, height: 12, borderRadius: '50%', background: c === '#fff' ? VERDE : '#fff' }} />{t}</div>;
  const cx = 540 + Math.sin(f / 40) * 330, cy = 1650 + Math.cos(f / 55) * 70;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(19,40,107,.22) 2.6px, transparent 3px)', backgroundSize: '38px 38px', backgroundPosition: `${f * 0.3}px ${f * 0.5}px`, WebkitMaskImage: MASCARA, maskImage: MASCARA }} />
      <div style={{ position: 'absolute', left: -160, top: 1500, width: 520, height: 520, borderRadius: '50%', background: 'rgba(30,142,62,.16)', filter: 'blur(40px)' }} />
      <div style={{ position: 'absolute', left: 780, top: -120, width: 460, height: 460, borderRadius: '50%', background: 'rgba(19,40,107,.14)', filter: 'blur(40px)' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <path d="M120 560 C 40 900, 60 1200, 160 1440" fill="none" stroke="rgba(19,40,107,.35)" strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={-f * 1.2} />
        <path d="M960 520 C 1060 820, 1040 1160, 930 1380" fill="none" stroke="rgba(30,142,62,.45)" strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={f * 1.2} />
      </svg>
      {it(1, 0, 955, 800, <Icono n={ic[0]} c="#fff" fondo={NAVY} />)}
      {it(2, Math.round(fps * 0.4), 40, 420, <Icono n={ic[1]} c={NAVY} fondo="#fff" s={84} />)}
      {it(3, Math.round(fps * 0.8), 20, 1290, <Icono n={ic[2]} c="#fff" fondo={VERDE} s={84} />)}
      {it(4, Math.round(fps * 1.0), 960, 1230, <Icono n={ic[3] || 'doc'} c={NAVY} fondo="#fff" s={80} />)}
      {n[0] && it(5, Math.round(fps * 0.6), 50, 1620, chip(n[0], '#fff'))}
      {n[1] && it(6, Math.round(fps * 1.0), 560, 1740, chip(n[1], NAVY))}
      {n[2] && it(7, Math.round(fps * 1.3), 120, 1800, chip(n[2], VERDE))}
      {/* cursor que pasea por la franja inferior */}
      <svg width={54} height={64} viewBox="0 0 27 32" style={{ position: 'absolute', left: cx, top: cy, filter: 'drop-shadow(2px 4px 3px rgba(0,0,0,.3))' }}><path d="M2 2 L2 26 L8 20 L12 30 L17 28 L13 18 L22 18 Z" fill="#fff" stroke={NAVY} strokeWidth={2.4} strokeLinejoin="round" /></svg>
    </AbsoluteFill>
  );
};

// ── Fondo marino ─────────────────────────────────────────────────────────────────────────────────────
const Marino: React.FC<{ s: AmbienteSpec; f: number; fps: number; dur: number }> = ({ s, f, fps, dur }) => {
  const n = s.notas || [];
  const ic = s.iconos || ['balanza', 'doc', 'globo'];
  const it = (sem: number, at: number, x: number, y: number, el: React.ReactNode) => {
    const d = deriva(f, sem, 9), e = pop(f, at, fps);
    return <div key={sem} style={{ position: 'absolute', left: x + d.x, top: y + d.y, transform: `scale(${e})`, opacity: e }}>{el}</div>;
  };
  const barrido = interpolate(f % 150, [0, 150], [-600, 1700]);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.07) 2px, transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `0 ${f * 0.6}px`, WebkitMaskImage: MASCARA, maskImage: MASCARA }} />
      <div style={{ position: 'absolute', left: barrido, top: -200, width: 160, height: 2400, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.07), transparent)', transform: 'rotate(18deg)' }} />
      {/* anillo de puntos que gira (abstracto) */}
      <svg width={300} height={300} viewBox="-150 -150 300 300" style={{ position: 'absolute', left: 840, top: 60, transform: `rotate(${f * 0.4}deg)`, opacity: 0.9 }}>
        {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 110} cy={Math.sin(a) * 110} r={9} fill="#F5E84B" opacity={0.55 + 0.45 * Math.sin(f / 10 + i)} />; })}
      </svg>
      {/* tipografía gigante en contorno, en los bordes */}
      {n[0] && <div style={{ position: 'absolute', left: -40 + interpolate(f, [0, dur], [0, -60]), top: 1560, fontFamily: UI, fontWeight: 900, fontSize: 230, color: 'transparent', WebkitTextStroke: '3px rgba(255,255,255,.22)', whiteSpace: 'nowrap', letterSpacing: '-.02em' }}>{n[0]}</div>}
      {n[1] && <div style={{ position: 'absolute', left: 1030, top: 560 + interpolate(f, [0, dur], [0, 60]), fontFamily: UI, fontWeight: 900, fontSize: 150, color: 'transparent', WebkitTextStroke: '3px rgba(255,255,255,.18)', whiteSpace: 'nowrap', transform: 'rotate(90deg)', transformOrigin: '0 0' }}>{n[1]}</div>}
      {it(1, Math.round(fps * 0.2), 30, 470, <Icono n={ic[0]} c={NAVY} fondo="#F5E84B" s={88} />)}
      {it(2, Math.round(fps * 0.6), 40, 1250, <Icono n={ic[1]} c="#fff" fondo="rgba(255,255,255,.14)" s={84} />)}
      {it(3, Math.round(fps * 0.9), 984, 1290, <Icono n={ic[2] || 'globo'} c="#fff" fondo={VERDE} s={80} />)}
      {/* folios desenfocados que flotan en las esquinas */}
      {[[-90, 230, -16, 0], [880, 1700, 12, 1], [700, -90, 8, 2]].map(([x, y, r, k]) => (
        <div key={k} style={{ position: 'absolute', left: x + Math.sin(f / 60 + k) * 14, top: y + Math.cos(f / 70 + k) * 14, width: 260, height: 330, background: '#fff', transform: `rotate(${r}deg)`, filter: 'blur(7px)', opacity: 0.35, borderRadius: 6 }} />
      ))}
      {Array.from({ length: 22 }).map((_, i) => { const x = (i * 211) % 1080, y = (1920 - ((f * (0.6 + (i % 5) * 0.25) + i * 337) % 2100)); const enMargen = x < 180 || x > 900 || y > 1500 || y < 250; return enMargen ? <div key={'p' + i} style={{ position: 'absolute', left: x, top: y, width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: '50%', background: i % 4 ? 'rgba(255,255,255,.5)' : '#F5E84B' }} /> : null; })}
    </AbsoluteFill>
  );
};

// ── Muro de análisis publicados (enlace y cierre): columnas de fichas que se deslizan ────────────────
const ANALISIS = ['Van Gend en Loos', 'Cassis de Dijon', 'Francovich', 'Bosman', 'Costa contra ENEL', 'Aziz', 'Google Spain', 'Schrems II', 'Superliga', 'RGPD', 'Ley de IA', 'DSA', 'Salarios mínimos'];
const COLORES = [NAVY, VERDE, '#A3352E', '#B7791F', '#3B63D6'];
const LISTA_ICONOS = ['balanza', 'doc', 'escudo', 'globo', 'candado', 'ojo', 'lupa'];
export const Muro: React.FC<{ oscuro?: boolean; op?: number }> = ({ oscuro, op = 1 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity: op }}>
      <div style={{ position: 'absolute', left: -120, top: -200, width: 1320, height: 2320, transform: 'rotate(-7deg)', display: 'flex', gap: 26 }}>
        {[0, 1, 2, 3].map((c) => (
          <div key={c} style={{ width: 310, flex: 'none', transform: `translateY(${(c % 2 ? -1 : 1) * f * 1.1 - (c % 2 ? 0 : 260)}px)` }}>
            {Array.from({ length: 11 }).map((_, k) => { const j = (k * 4 + c * 3) % ANALISIS.length, col = COLORES[(k + c) % COLORES.length]; return (
              <div key={k} style={{ height: 212, marginBottom: 26, borderRadius: 20, background: oscuro ? '#1D2230' : '#fff', boxShadow: '0 10px 24px rgba(20,30,60,.14)', overflow: 'hidden', fontFamily: UI }}>
                <div style={{ height: 92, background: col, display: 'flex', alignItems: 'center', paddingLeft: 20 }}><svg width={62} height={62} viewBox="-30 -30 60 60">{ICONOS[LISTA_ICONOS[(k * 2 + c) % LISTA_ICONOS.length]]('#fff')}</svg></div>
                <div style={{ padding: '14px 20px', fontWeight: 800, fontSize: 27, color: oscuro ? '#EAEDF5' : '#1A2342', whiteSpace: 'nowrap' }}>{ANALISIS[j]}</div>
                <div style={{ height: 10, borderRadius: 5, background: oscuro ? '#3A4256' : '#D5DAE3', margin: '0 20px', width: '70%' }} />
              </div>); })}
          </div>))}
      </div>
    </AbsoluteFill>
  );
};

// Fila de personas (siluetas genéricas); una destacada
const Gente: React.FC<{ f: number; fps: number }> = ({ f, fps }) => (
  <svg width={1080} height={520} viewBox="0 0 1080 520" style={{ position: 'absolute', left: 0, top: 1440 }}>
    {[0, 1].map((fila) => Array.from({ length: 8 }).map((_, i) => { const e = pop(f, Math.round(i * 2 + fila * 6), fps); const marca = fila === 1 && i === 5; const x = (fila ? 40 : -30) + i * 145, y = 150 + fila * 120 + (1 - e) * 300 + Math.sin(f / 14 + i * 1.7 + fila) * 5; const c = marca ? '#F5E84B' : fila ? '#4F6FD0' : '#2C479F'; return (
      <g key={fila + '-' + i} transform={`translate(${x} ${y})`}><circle cy={-52} r={40} fill={c} /><path d="M-68 300 V60 Q-68 2 0 2 Q68 2 68 60 V300 Z" fill={c} /></g>); }))}
  </svg>
);

const Ctx = React.createContext<{ s?: AmbienteSpec; dur: number }>({ dur: 1 });
export const AmbienteProvider: React.FC<{ s?: AmbienteSpec; dur: number; children: React.ReactNode }> = ({ s, dur, children }) => <Ctx.Provider value={{ s, dur }}>{children}</Ctx.Provider>;
export const Detras: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const { s, dur } = React.useContext(Ctx);
  if (!s) return null;
  if (s.fondo) return <FondoEscena id={s.fondo} f={f} />;
  if (s.tipo === 'mesa') return <Mesa s={s} f={f} fps={fps} dur={dur} />;
  if (s.tipo === 'marino') return <><Marino s={s} f={f} fps={fps} dur={dur} />{s.gente && <Gente f={f} fps={fps} />}</>;
  return <Gris s={s} f={f} fps={fps} dur={dur} />;
};
export const DatosDelante: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const { s } = React.useContext(Ctx);
  return s?.datos ? <Datos datos={s.datos} oscuro={s.tipo === 'marino'} f={f} fps={fps} /> : null;
};
