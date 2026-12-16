import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { RecursoProps } from '../Reel';
import { Papel, Oscuro, Temblor, Abogado, Estrellas, useEscrito } from './base';
import { Mapa } from './Mapa';
import { ease, clamp, rnd } from '../util';

const mono = (t: any) => ({ fontFamily: t.maquina, letterSpacing: '0.04em' });

const Hoja: React.FC<{ tema: any; rot?: number }> = ({ tema, rot = -3 }) => (
  <div style={{ position: 'absolute', left: 150, top: 200, width: 780, height: 940, background: '#f3ecd9', transform: `rotate(${rot}deg)`, boxShadow: '0 30px 60px rgba(0,0,0,.45)', padding: 56, boxSizing: 'border-box', color: tema.tinta }}>
    <div style={{ ...mono(tema), fontSize: 26, borderBottom: `3px solid ${tema.tinta}`, paddingBottom: 14 }}>SOCIETÀ ELETTRICA · MILANO</div>
    <div style={{ fontFamily: tema.titulares, fontSize: 78, marginTop: 30 }}>Bolletta di fornitura</div>
    {['Intestatario: Avv. Flaminio Costa', 'Fornitura: energia elettrica', 'Consumo del periodo', 'Importo da pagare'].map((l, i) => (
      <div key={i} style={{ ...mono(tema), fontSize: 30, marginTop: 34, display: 'flex', justifyContent: 'space-between', borderBottom: '2px dotted #9c917c', paddingBottom: 10 }}><span>{l}</span><span>{i === 3 ? 'L. ·····' : ''}</span></div>
    ))}
    <div style={{ position: 'absolute', bottom: 60, left: 56, right: 56, height: 90, border: `3px solid ${tema.tinta}`, ...mono(tema), fontSize: 26, padding: 14, boxSizing: 'border-box' }}>Pagare entro la scadenza indicata</div>
  </div>
);

const Factura: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const fase = p.fase as string;
  if (fase === 'entra') {
    const y = interpolate(f, [0, 10], [1500, 0], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
    return <Oscuro tema={tema}><AbsoluteFill style={{ transform: `translateY(${y}px) rotate(${interpolate(f, [0, 10], [-18, 0], clamp)}deg)` }}><Hoja tema={tema} /></AbsoluteFill></Oscuro>;
  }
  if (fase === 'rota') {
    const k = ease(f, 4, 16);
    const mitad = (lado: number) => (
      <AbsoluteFill style={{ clipPath: lado < 0 ? 'polygon(0 0,52% 0,47% 20%,54% 38%,46% 58%,53% 78%,48% 100%,0 100%)' : 'polygon(52% 0,100% 0,100% 100%,48% 100%,53% 78%,46% 58%,54% 38%,47% 20%)', transform: `translateX(${lado * 160 * k}px) rotate(${lado * 9 * k}deg)` }}><Hoja tema={tema} /></AbsoluteFill>
    );
    return <Oscuro tema={tema}>{mitad(-1)}{mitad(1)}</Oscuro>;
  }
  const s = interpolate(f, [2, 8], [2.8, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <Oscuro tema={tema}><Temblor desde={8} fuerza={22}><Hoja tema={tema} />
      <div style={{ position: 'absolute', left: 170, top: 560, transform: `rotate(-14deg) scale(${s})`, opacity: f < 2 ? 0 : 0.92, border: `10px solid ${tema.acento}`, color: tema.acento, fontFamily: 'Outfit', fontWeight: 700, fontSize: 150, padding: '6px 34px', letterSpacing: '0.06em', mixBlendMode: 'multiply' }}>{p.texto as string}</div>
    </Temblor></Oscuro>
  );
};

const Rotulo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const an = (f * 12) % 360;
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute', opacity: 0.35 }}>
        <circle cx={540} cy={640} r={380} fill="none" stroke={tema.papel} strokeWidth={4} /><circle cx={540} cy={640} r={330} fill="none" stroke={tema.papel} strokeWidth={2} />
        <path d={`M540 640 L${540 + 380 * Math.cos((an - 90) * Math.PI / 180)} ${640 + 380 * Math.sin((an - 90) * Math.PI / 180)}`} stroke={tema.papel} strokeWidth={4} />
        <line x1={160} y1={640} x2={920} y2={640} stroke={tema.papel} strokeWidth={2} /><line x1={540} y1={260} x2={540} y2={1020} stroke={tema.papel} strokeWidth={2} />
      </svg>
      <AbsoluteFill style={{ alignItems: 'center', top: 440, color: tema.papel }}>
        <div style={{ fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 250, lineHeight: 1, transform: `scale(${ease(f, 0, 10, 1.25, 1)})`, opacity: ease(f, 0, 6) }}>{p.titulo as string}</div>
        <div style={{ ...mono(tema), fontSize: 110, letterSpacing: '0.3em', marginTop: 20, opacity: ease(f, 6, 12) }}>{p.sub as string}</div>
      </AbsoluteFill>
    </Oscuro>
  );
};

const Titular: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const pal = (p.titular as string).split(' ');
  return (
    <Papel tema={tema}>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 170, color: tema.tinta, textAlign: 'center' }}>
        <div style={{ fontFamily: tema.titulares, fontSize: 150, lineHeight: 1, borderBottom: `6px double ${tema.tinta}`, paddingBottom: 12 }}>{p.cabecera as string}</div>
        <div style={{ ...mono(tema), fontSize: 28, display: 'flex', justifyContent: 'space-between', borderBottom: `2px solid ${tema.tinta}`, padding: '10px 0' }}><span>{p.fecha as string}</span><span>Edición de la mañana</span></div>
        <div style={{ fontFamily: tema.titulares, fontSize: 132, lineHeight: 1.02, marginTop: 40, textAlign: 'left' }}>
          {pal.map((w, i) => <span key={i} style={{ opacity: ease(f, 2 + i * 3, 6 + i * 3), marginRight: 26, display: 'inline-block' }}>{w}</span>)}
        </div>
        <div style={{ display: 'flex', gap: 30, marginTop: 40 }}>
          {[0, 1, 2].map((c) => <div key={c} style={{ flex: 1 }}>{Array.from({ length: 9 }).map((_, k) => <div key={k} style={{ height: 14, background: '#a89e88', marginBottom: 16, width: `${70 + rnd(c * 10 + k) * 30}%` }} />)}</div>)}
        </div>
      </div>
    </Papel>
  );
};

const Fichas: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const n = (p.n as number) || 6;
  return (
    <Papel tema={tema}>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 260, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40 }}>
        {Array.from({ length: n }).map((_, i) => {
          const k = ease(f, 3 + i * 4, 8 + i * 4);
          return (
            <div key={i} style={{ height: 330, position: 'relative', transform: `rotateY(${k * 180}deg)`, transformStyle: 'preserve-3d' }}>
              <svg viewBox="0 0 200 220" width="100%" height="100%" style={{ position: 'absolute', backfaceVisibility: 'hidden' }}>
                <rect x="20" y="80" width="160" height="120" fill={tema.tinta} /><rect x="130" y="20" width="26" height="80" fill={tema.tinta} />
                {[0, 1, 2].map((j) => <rect key={j} x={40 + j * 46} y="110" width="26" height="30" fill={tema.papel} />)}
                <rect x="88" y="160" width="26" height="40" fill={tema.papel} />
              </svg>
              <div style={{ position: 'absolute', inset: 0, transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', display: 'flex' }}>
                {['#2f7d4a', '#f3ecd9', '#b3261e'].map((c) => <div key={c} style={{ flex: 1, background: c }} />)}
              </div>
            </div>
          );
        })}
      </div>
    </Papel>
  );
};

const Personaje: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const animo = p.animo as string;
  const fondo = animo === 'furioso' ? `radial-gradient(circle at 50% 40%, #c2402f, #5a160f 75%)` : animo === 'resignado' ? 'radial-gradient(circle at 50% 40%, #6d675c, #26231e 75%)' : `radial-gradient(circle at 50% 40%, ${tema.papel}, #b9ab8b 80%)`;
  const cab = animo === 'resignado' ? interpolate(f, [0, 20], [0, 14], clamp) : animo === 'furioso' ? Math.sin(f * 1.4) * 3 : Math.sin(f / 10) * 2;
  return (
    <AbsoluteFill style={{ background: fondo }}>
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,.18) 2px, transparent 2.5px)', backgroundSize: '14px 14px' }} />
      <Temblor desde={animo === 'furioso' ? 0 : 999} fuerza={18}>
        <div style={{ position: 'absolute', left: 140, top: 230, width: 800, height: 1200 }}>
          <Abogado color={animo === 'resignado' ? '#3c3933' : '#22252e'} cabeza={cab} boca={animo === 'serio' ? 'sonrisa' : 'triste'} piel={animo === 'furioso' ? '#e39a7f' : '#d9b48f'} />
        </div>
        {animo === 'furioso' && [0, 1, 2].map((i) => (
          <div key={i} style={{ position: 'absolute', left: 430 + i * 90, top: 260 - ((f * 6 + i * 30) % 120), width: 22, height: 90, borderRadius: 20, background: 'rgba(255,240,230,.75)', opacity: 1 - ((f * 6 + i * 30) % 120) / 120 }} />
        ))}
        {animo === 'resignado' && <div style={{ position: 'absolute', left: 660, top: 980, width: 170, height: 140, background: '#e6dcc4', borderRadius: '30% 40% 35% 45%', transform: 'rotate(18deg)', boxShadow: 'inset -10px -10px 0 rgba(0,0,0,.15)' }} />}
      </Temblor>
      {(p.nombre as string) && (
        <div style={{ position: 'absolute', left: 0, top: 900, transform: `translateX(${interpolate(f, [2, 10], [-900, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)`, background: tema.fondo, color: tema.papel, padding: '26px 60px 26px 70px', borderLeft: `14px solid ${tema.acento}` }}>
          <div style={{ fontFamily: tema.titulares, fontSize: 92, lineHeight: 1 }}>{p.nombre as string}</div>
          <div style={{ ...mono(tema), fontSize: 32, marginTop: 10, opacity: 0.85 }}>{p.rol as string}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Juzgado: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame();
  return (
    <Papel tema={tema} tono="#d8ccb0">
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <polygon points="160,420 540,250 920,420" fill={tema.tinta} />
        <rect x="150" y="420" width="780" height="40" fill={tema.tinta} />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={190 + i * 135} y={480} width={60} height={480 * ease(f, i * 2, i * 2 + 10)} fill={tema.tinta} />)}
        <rect x="130" y="960" width="820" height="50" fill={tema.tinta} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', ...mono(tema), fontSize: 44, color: tema.tinta, opacity: ease(f, 10, 16) }}>{p.texto as string}</div>
    </Papel>
  );
};

const Duelo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const k = ease(f, 0, 10);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: '#1f2a40', clipPath: 'polygon(0 0, 62% 0, 38% 100%, 0 100%)', transform: `translateX(${-300 * (1 - k)}px)` }}>
        <div style={{ position: 'absolute', left: -40, top: 360, width: 620, height: 930 }}><Abogado color="#0e121b" /></div>
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: 'polygon(62% 0, 100% 0, 100% 100%, 38% 100%)', transform: `translateX(${300 * (1 - k)}px)`, display: 'flex', flexDirection: 'row' }}>
        {['#2f7d4a', '#efe7d3', '#b3261e'].map((c) => <div key={c} style={{ flex: 1, background: c, opacity: 0.9 }} />)}
        <svg width={1080} height={1920} style={{ position: 'absolute' }}><g transform="translate(560 480)" fill="#1d1a15" opacity={0.85}><polygon points="0,90 230,0 460,90" /><rect y="90" width="460" height="24" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 95} y={130} width={40} height={300} />)}<rect y="430" width="460" height="30" /></g></svg>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 260, color: '#CAA328', transform: `scale(${ease(f, 6, 14, 2, 1)})`, opacity: ease(f, 6, 10), textShadow: '0 8px 30px rgba(0,0,0,.6)' }}>vs</div>
      <div style={{ position: 'absolute', left: 60, top: 230, fontFamily: tema.titulares, fontSize: 96, color: tema.papel }}>{p.izq as string}</div>
      <div style={{ position: 'absolute', right: 70, top: 230, fontFamily: tema.titulares, fontSize: 96, color: tema.tinta }}>{p.der as string}</div>
    </AbsoluteFill>
  );
};

const Linea: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const hitos = p.hitos as [string, string][];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 700, height: 6, background: tema.papel, transformOrigin: 'left', transform: `scaleX(${ease(f, 0, 12)})` }} />
      {hitos.map(([a, b], i) => {
        const d = 4 + i * 12; const x = i === 0 ? 180 : 620; const grande = i === hitos.length - 1;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: 420, width: 320, color: tema.papel, opacity: ease(f, d, d + 6), transform: `translateY(${ease(f, d, d + 8, 40, 0)}px) scale(${grande ? ease(f, d + 8, d + 16, 1, 1.18) : 1})`, transformOrigin: 'bottom left' }}>
            <div style={{ fontFamily: tema.titulares, fontSize: 170, lineHeight: 1, color: grande ? '#CAA328' : tema.papel }}>{a}</div>
            <div style={{ ...mono(tema), fontSize: 36, marginTop: 70 }}>{b}</div>
            <div style={{ position: 'absolute', left: 8, top: 268, width: 30, height: 30, borderRadius: 30, background: grande ? '#CAA328' : tema.papel }} />
          </div>
        );
      })}
    </Oscuro>
  );
};

const SelloGrande: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const s = interpolate(f, [0, 6], [3, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <Papel tema={tema}><Temblor desde={6} fuerza={26}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', top: -260 }}>
        <div style={{ transform: `rotate(-9deg) scale(${s})`, border: `14px double ${tema.acento}`, color: tema.acento, fontFamily: 'Outfit', fontWeight: 700, fontSize: 150, padding: '20px 50px', lineHeight: 1, textAlign: 'center', mixBlendMode: 'multiply' }}>{p.texto as string}</div>
      </AbsoluteFill>
    </Temblor></Papel>
  );
};

const Documento: React.FC<RecursoProps> = ({ p, tema, dur }) => {
  const f = useCurrentFrame(); const texto = p.texto as string; const sub = (p.subrayar as string) || '';
  const escrito = useEscrito(texto, 4, Math.max(10, dur * 0.55));
  const i0 = texto.indexOf(sub); const k = ease(f, dur * 0.6, dur * 0.8);
  const partes = sub && i0 >= 0 ? [texto.slice(0, i0), texto.slice(i0, i0 + sub.length), texto.slice(i0 + sub.length)] : [texto, '', ''];
  let resto = escrito.length;
  const tramo = (s: string) => { const v = s.slice(0, Math.max(0, resto)); resto -= s.length; return v; };
  const [a, b, c] = [tramo(partes[0]), tramo(partes[1]), tramo(partes[2])];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 210, minHeight: 860, background: '#f1e9d5', boxShadow: '0 30px 70px rgba(0,0,0,.5)', padding: '60px 64px', boxSizing: 'border-box', color: tema.tinta, transform: `rotate(1.2deg) translateY(${ease(f, 0, 8, 60, 0)}px)` }}>
        <div style={{ ...mono(tema), fontSize: 30, borderBottom: `3px solid ${tema.tinta}`, paddingBottom: 14, textTransform: 'uppercase' }}>{p.cabecera as string}</div>
        <div style={{ ...mono(tema), fontSize: 26, marginTop: 14, opacity: 0.7 }}>{p.fecha as string}</div>
        <div style={{ fontFamily: tema.titulares, fontSize: 84, lineHeight: 1.15, marginTop: 50 }}>
          {a}<span style={{ backgroundImage: `linear-gradient(${tema.acento}, ${tema.acento})`, backgroundRepeat: 'no-repeat', backgroundSize: `${k * 100}% 10px`, backgroundPosition: '0 92%' }}>{b}</span>{c}
          <span style={{ opacity: f % 16 < 8 ? 1 : 0 }}>▌</span>
        </div>
      </div>
    </Oscuro>
  );
};

const Mazo: React.FC<RecursoProps> = ({ tema }) => {
  const f = useCurrentFrame(); const rot = interpolate(f, [0, 7], [-55, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <Oscuro tema={tema}><Temblor desde={7} fuerza={36}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {f >= 7 && Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI - Math.PI; const k = ease(f, 7, 16); return <line key={i} x1={540 + Math.cos(a) * 200} y1={960 + Math.sin(a) * 120} x2={540 + Math.cos(a) * (200 + 260 * k)} y2={960 + Math.sin(a) * (120 + 200 * k)} stroke={tema.papel} strokeWidth={8} opacity={1 - k} />; })}
        <rect x="250" y="960" width="580" height="70" rx="14" fill="#6b3f22" /><rect x="300" y="1030" width="480" height="40" rx="8" fill="#4a2a16" />
        <g transform={`rotate(${rot} 860 900)`}>
          <rect x="420" y="560" width="70" height="420" rx="20" fill="#7a4a29" transform="rotate(-60 455 770)" />
          <rect x="380" y="780" width="320" height="150" rx="30" fill="#8b5530" /><rect x="380" y="820" width="320" height="22" fill="#caa328" />
        </g>
      </svg>
    </Temblor></Oscuro>
  );
};

const Bloques: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const y = interpolate(f, [0, 12], [-700, 0], { ...clamp, easing: Easing.bounce });
  return (
    <Oscuro tema={tema}><Temblor desde={10} fuerza={20}>
      <div style={{ position: 'absolute', left: 150, top: 820, width: 780, height: 240, background: '#7d7464', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(tema), fontSize: 46, color: '#f1e9d5' }}>{p.abajo as string}</div>
      <div style={{ position: 'absolute', left: 150, top: 520 + y, width: 780, height: 300, background: '#1f3a8a', color: '#f1e9d5', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mono(tema), fontSize: 46 }}>
        <svg width={780} height={300} style={{ position: 'absolute' }}><Estrellas cx={390} cy={150} r={110} tam={16} /></svg>
        <span style={{ position: 'relative', background: '#1f3a8a', padding: '0 18px' }}>{p.arriba as string}</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 190, color: '#CAA328', opacity: ease(f, 14, 20), transform: `scale(${ease(f, 14, 22, 1.3, 1)})` }}>primacía</div>
    </Temblor></Oscuro>
  );
};

const Pregunta: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ops = p.opciones as string[];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 330, top: 220, width: 420, height: 500, background: '#f3ecd9', transform: `rotate(${-6 + Math.sin(f / 8) * 3}deg)`, boxShadow: '0 20px 50px rgba(0,0,0,.5)', padding: 34, boxSizing: 'border-box' }}>
        <div style={{ ...mono(tema), fontSize: 20, borderBottom: '2px solid #1d1a15', paddingBottom: 8 }}>SOCIETÀ ELETTRICA · MILANO</div>
        <div style={{ fontFamily: tema.titulares, fontSize: 46, marginTop: 20, color: tema.tinta }}>Bolletta di fornitura</div>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 12, background: '#b9ad94', marginTop: 34, width: `${60 + i * 9}%` }} />)}
      </div>
      <div style={{ position: 'absolute', left: 110, right: 110, top: 800, display: 'flex', gap: 60 }}>
        {ops.map((o, i) => (
          <div key={o} style={{ flex: 1, height: 190, borderRadius: 30, border: `6px solid ${tema.papel}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 110, color: i ? tema.fondo : tema.papel, background: i ? tema.papel : 'transparent', opacity: ease(f, 4 + i * 4, 10 + i * 4), transform: `scale(${1 + 0.04 * Math.sin(f / 5 + i * 3)})` }}>{o}</div>
        ))}
      </div>
    </Oscuro>
  );
};

export const RECURSOS: Record<string, React.FC<RecursoProps>> = {
  factura: Factura, mapa: Mapa, rotulo: Rotulo, titular: Titular, fichas: Fichas, personaje: Personaje,
  juzgado: Juzgado, duelo: Duelo, linea: Linea, sello: SelloGrande, documento: Documento, mazo: Mazo,
  puzle: (props) => <Mapa {...props} p={{ ...props.p, modo: 'puzle' }} />, bloques: Bloques, pregunta: Pregunta,
};
