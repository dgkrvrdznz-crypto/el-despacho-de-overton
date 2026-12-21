import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { RecursoProps, Marco } from '../Reel';
import { Img, staticFile } from 'remotion';
import { Papel, Oscuro, Temblor, Abogado, Estrellas, useEscrito } from './base';
import { Mapa, Silueta } from './Mapa';
import { ease, clamp, rnd } from '../util';

const mono = (t: any) => ({ fontFamily: t.maquina, letterSpacing: '0.04em' });

const Hoja: React.FC<{ tema: any; rot?: number; importe?: string }> = ({ tema, rot = -3, importe }) => (
  <div style={{ position: 'absolute', left: 150, top: 200, width: 780, height: 940, background: '#f3ecd9', transform: `rotate(${rot}deg)`, boxShadow: '0 30px 60px rgba(0,0,0,.45)', padding: 56, boxSizing: 'border-box', color: tema.tinta }}>
    <div style={{ ...mono(tema), fontSize: 26, borderBottom: `3px solid ${tema.tinta}`, paddingBottom: 14 }}>SOCIETÀ ELETTRICA · MILANO</div>
    <div style={{ fontFamily: tema.titulares, fontSize: 78, marginTop: 30 }}>Bolletta di fornitura</div>
    {['Intestatario: Avv. Flaminio Costa', 'Fornitura: energia elettrica', 'Consumo del periodo', 'Importo da pagare'].map((l, i) => (
      <div key={i} style={{ ...mono(tema), fontSize: 30, marginTop: 34, display: 'flex', justifyContent: 'space-between', borderBottom: '2px dotted #9c917c', paddingBottom: 10 }}><span>{l}</span><span style={i === 3 && importe ? { fontSize: 46, fontWeight: 700, color: tema.acento } : {}}>{i === 3 ? (importe || 'L. ·····') : ''}</span></div>
    ))}
    <div style={{ position: 'absolute', bottom: 60, left: 56, right: 56, height: 90, border: `3px solid ${tema.tinta}`, ...mono(tema), fontSize: 26, padding: 14, boxSizing: 'border-box' }}>Pagare entro la scadenza indicata</div>
  </div>
);

const Factura: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const fase = p.fase as string;
  if (fase === 'entra') {
    const y = interpolate(f, [0, 10], [1500, 0], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
    return <Oscuro tema={tema}><AbsoluteFill style={{ transform: `translateY(${y}px) rotate(${interpolate(f, [0, 10], [-18, 0], clamp)}deg)` }}><Hoja tema={tema} importe={p.importe as string} /></AbsoluteFill></Oscuro>;
  }
  if (fase === 'rota') {
    const k = ease(f, 4, 16);
    const mitad = (lado: number) => (
      <AbsoluteFill style={{ clipPath: lado < 0 ? 'polygon(0 0,52% 0,47% 20%,54% 38%,46% 58%,53% 78%,48% 100%,0 100%)' : 'polygon(52% 0,100% 0,100% 100%,48% 100%,53% 78%,46% 58%,54% 38%,47% 20%)', transform: `translateX(${lado * 160 * k}px) rotate(${lado * 9 * k}deg)` }}><Hoja tema={tema} importe={p.importe as string} /></AbsoluteFill>
    );
    return <Oscuro tema={tema}>{mitad(-1)}{mitad(1)}</Oscuro>;
  }
  const s = interpolate(f, [2, 8], [2.8, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <Oscuro tema={tema}><Temblor desde={8} fuerza={22}><Hoja tema={tema} importe={p.importe as string} />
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
        <div style={{ fontFamily: tema.titulares, fontStyle: 'italic', fontSize: (p.tam as number) || 250, lineHeight: 1, textAlign: 'center', padding: '0 60px', transform: `scale(${ease(f, 0, 10, 1.25, 1)})`, opacity: ease(f, 0, 6) }}>{p.titulo as string}</div>
        <div style={{ ...mono(tema), fontSize: p.tam ? 64 : 110, letterSpacing: '0.3em', marginTop: 30, opacity: ease(f, 6, 12), textTransform: 'uppercase' }}>{p.sub as string}</div>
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
        <div style={{ position: 'absolute', left: 0, top: 900, transform: `translateX(${interpolate(f, [2, 10], [-900, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)`, background: tema.fondo, color: tema.papel, padding: '26px 60px 26px 120px', borderLeft: `14px solid ${tema.acento}` }}>
          <div style={{ fontFamily: tema.titulares, fontSize: 92, lineHeight: 1 }}>{p.nombre as string}</div>
          <div style={{ fontFamily: 'Outfit', fontWeight: 500, fontSize: 46, marginTop: 10, opacity: 0.9 }}>{p.rol as string}</div>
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
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 70, color: tema.tinta, opacity: ease(f, 4, 10) }}>{p.texto as string}</div>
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
        <svg width={1080} height={1920} style={{ position: 'absolute' }}><Silueta id={(p.silueta as string) || "380"} x={600} y={380} w={420} h={760} fill="#1d1a15" /></svg>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 260, color: '#CAA328', transform: `scale(${ease(f, 6, 14, 2, 1)})`, opacity: ease(f, 6, 10), textShadow: '0 8px 30px rgba(0,0,0,.6)' }}>vs</div>
      <div style={{ position: 'absolute', left: 110, top: 230, fontFamily: 'Outfit', fontWeight: 700, fontSize: 96, color: tema.papel, textShadow: '0 4px 16px rgba(0,0,0,.5)' }}>{p.izq as string}</div>
      <div style={{ position: 'absolute', right: 120, top: 230, fontFamily: 'Outfit', fontWeight: 700, fontSize: 96, color: '#fff', textShadow: '0 4px 16px rgba(0,0,0,.6)' }}>{p.der as string}</div>
    </AbsoluteFill>
  );
};

const Linea: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const hitos = p.hitos as [string, string][];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 100, right: 100, top: 652, height: 6, background: tema.papel, transformOrigin: 'left', transform: `scaleX(${ease(f, 0, 12)})` }} />
      {hitos.map(([a, b], i) => {
        const d = 2 + i * 10; const x = i === 0 ? 120 : 580; const grande = i === hitos.length - 1;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: 380, width: 400, color: tema.papel, opacity: ease(f, d, d + 6), transform: `translateY(${ease(f, d, d + 8, 40, 0)}px) scale(${grande ? ease(f, d + 8, d + 16, 1, 1.18) : 1})`, transformOrigin: 'bottom left' }}>
            <div style={{ fontFamily: tema.titulares, fontSize: 200, lineHeight: 1, color: grande ? '#CAA328' : tema.papel }}>{a}</div>
            <div style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: 52, lineHeight: 1.1, marginTop: 110 }}>{b}</div>
            <div style={{ position: 'absolute', left: 8, top: 257, width: 30, height: 30, borderRadius: 30, background: grande ? '#CAA328' : tema.papel }} />
          </div>
        );
      })}
    </Oscuro>
  );
};

const SelloGrande: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const s = interpolate(f, [0, 6], [3, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <Papel tema={tema} tono={tema.centro}><Temblor desde={6} fuerza={26}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', top: -260 }}>
        <div style={{ transform: `rotate(-9deg) scale(${s})`, border: `14px double ${tema.acento}`, color: tema.acento, fontFamily: 'Outfit', fontWeight: 700, fontSize: 150, padding: '20px 50px', lineHeight: 1, textAlign: 'center', mixBlendMode: tema.centro ? 'normal' : 'multiply' }}>{p.texto as string}</div>
      </AbsoluteFill>
    </Temblor></Papel>
  );
};

const Documento: React.FC<RecursoProps> = ({ p, tema, dur }) => {
  const f = useCurrentFrame(); const texto = p.texto as string; const sub = (p.subrayar as string) || '';
  const escrito = useEscrito(texto, 3, Math.min(dur * 0.4, 30));
  const i0 = texto.indexOf(sub); const k = ease(f, dur * 0.45, dur * 0.6);
  const partes = sub && i0 >= 0 ? [texto.slice(0, i0), texto.slice(i0, i0 + sub.length), texto.slice(i0 + sub.length)] : [texto, '', ''];
  let resto = escrito.length;
  const tramo = (s: string) => { const v = s.slice(0, Math.max(0, resto)); resto -= s.length; return v; };
  const [a, b, c] = [tramo(partes[0]), tramo(partes[1]), tramo(partes[2])];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 210, minHeight: 860, background: '#f1e9d5', boxShadow: '0 30px 70px rgba(0,0,0,.5)', padding: '60px 64px', boxSizing: 'border-box', color: tema.tinta, transform: `rotate(1.2deg) translateY(${ease(f, 0, 8, 60, 0)}px)` }}>
        <div style={{ ...mono(tema), fontSize: 34, borderBottom: `3px solid ${tema.tinta}`, paddingBottom: 14, textTransform: 'uppercase' }}>{p.cabecera as string}</div>
        <div style={{ ...mono(tema), fontSize: 30, marginTop: 14, opacity: 0.8 }}>{p.fecha as string}</div>
        {(p.etiqueta as string) && <div style={{ display: 'inline-block', marginTop: 34, background: tema.tinta, color: '#f1e9d5', fontFamily: 'Outfit', fontWeight: 700, fontSize: 40, padding: '8px 22px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{p.etiqueta as string}</div>}
        <div style={{ fontFamily: tema.titulares, fontSize: 84, lineHeight: 1.15, marginTop: 40 }}>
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

const Bloques: React.FC<RecursoProps> = ({ p, tema, dur }) => {
  const f = useCurrentFrame(); const y = interpolate(f, [0, 12], [-700, 0], { ...clamp, easing: Easing.bounce });
  return (
    <Oscuro tema={tema}><Temblor desde={10} fuerza={20}>
      <div style={{ position: 'absolute', left: 150, top: 820, width: 780, height: 240, background: '#7d7464', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 70, color: '#f1e9d5', transform: `translateY(${ease(f, 14, dur, 0, 90)}px) scaleY(${ease(f, 14, dur, 1, 0.6)})`, transformOrigin: 'bottom' }}>{p.abajo as string}</div>
      <div style={{ position: 'absolute', left: 150, top: 520 + y, width: 780, height: 300, background: '#1f3a8a', color: '#f1e9d5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 70 }}>
        <svg width={780} height={300} style={{ position: 'absolute' }}><Estrellas cx={390} cy={150} r={125} tam={18} /></svg>
        <span style={{ position: 'relative', background: '#1f3a8a', padding: '0 18px' }}>{p.arriba as string}</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 190, color: '#CAA328', opacity: ease(f, 14, 20), transform: `scale(${ease(f, 14, 22, 1.3, 1)})` }}>primacía</div>
    </Temblor></Oscuro>
  );
};

// Gancho: el protagonista con la factura y un titular grande (sirve de portada en la cuadrícula del perfil)
const Gancho: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 9], [900, 0], { ...clamp, easing: Easing.out(Easing.back(1.2)) });
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 120, textAlign: 'center', fontFamily: tema.titulares, fontSize: 118, lineHeight: 0.98, color: tema.papel }}>{p.titulo as string}</div>
      <div style={{ position: 'absolute', left: 70, top: 400, width: 560, height: 840 }}><Abogado color="#22252e" boca="seria" /></div>
      <AbsoluteFill style={{ transform: `translate(${250}px, ${200 + y}px) rotate(${7 + Math.sin(f / 9) * 2}deg) scale(0.66)` }}><Hoja tema={tema} importe="L. 1.925" /></AbsoluteFill>
    </Oscuro>
  );
};

// Torres eléctricas: los cables se encienden de izquierda a derecha
const Torres: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const xs = [150, 540, 930];
  const torre = (x: number, i: number) => (
    <g key={i} stroke={tema.papel} strokeWidth={9} fill="none" opacity={ease(f, i * 3, i * 3 + 6)}>
      <path d={`M${x - 90} 1060 L${x - 22} 430 L${x + 22} 430 L${x + 90} 1060`} />
      <path d={`M${x - 130} 520 L${x + 130} 520 M${x - 100} 620 L${x + 100} 620`} />
      <path d={`M${x - 70} 800 L${x + 50} 680 M${x + 70} 800 L${x - 50} 680 M${x - 85} 990 L${x + 62} 840 M${x + 85} 990 L${x - 62} 840`} />
    </g>
  );
  const luz = ease(f, 8, 26);
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {xs.map(torre)}
        {[520, 620].map((yy, j) => (
          <path key={j} d={`M0 ${yy + 30} Q 345 ${yy + 110} ${xs[1] - 130 + (j ? 30 : 0)} ${yy} M${xs[1] + 130 - (j ? 30 : 0)} ${yy} Q 735 ${yy + 110} 1080 ${yy + 30}`}
            fill="none" stroke="#F2C14E" strokeWidth={6} strokeDasharray="1400" strokeDashoffset={1400 * (1 - luz)} style={{ filter: 'drop-shadow(0 0 12px #F2C14E)' }} />
        ))}
      </svg>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 160, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 58, color: tema.papel, opacity: ease(f, 6, 12) }}>{p.texto as string}</div>
    </Oscuro>
  );
};

// Balanza: ley nacional contra norma europea; se inclina hacia la europea
const Balanza: React.FC<RecursoProps> = ({ p, tema, dur }) => {
  const f = useCurrentFrame(); const a = interpolate(f, [6, Math.min(dur * 0.6, 50)], [0, 14], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cx = 540, cy = 420, L = 270; const r = (a * Math.PI) / 180;
  const pl = [cx - L * Math.cos(r), cy - L * Math.sin(r)], pr = [cx + L * Math.cos(r), cy + L * Math.sin(r)];
  const plato = (pt: number[], txt: string, eu: boolean) => (
    <g>
      <line x1={pt[0]} y1={pt[1]} x2={pt[0] - 110} y2={pt[1] + 200} stroke={tema.papel} strokeWidth={4} />
      <line x1={pt[0]} y1={pt[1]} x2={pt[0] + 110} y2={pt[1] + 200} stroke={tema.papel} strokeWidth={4} />
      <path d={`M${pt[0] - 150} ${pt[1] + 200} Q ${pt[0]} ${pt[1] + 290} ${pt[0] + 150} ${pt[1] + 200}Z`} fill={eu ? '#1f3a8a' : tema.acento} />
      {eu && <Estrellas cx={pt[0]} cy={pt[1] + 115} r={70} tam={12} />}
      <foreignObject x={pt[0] - 200} y={pt[1] + 300} width={400} height={200}>
        <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 66, lineHeight: 1.02, color: tema.papel }}>{txt}</div>
      </foreignObject>
    </g>
  );
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <rect x={cx - 12} y={cy} width={24} height={720} fill={tema.papel} /><rect x={cx - 170} y={cy + 700} width={340} height={30} rx={8} fill={tema.papel} />
        <circle cx={cx} cy={cy} r={26} fill="#CAA328" />
        <line x1={pl[0]} y1={pl[1]} x2={pr[0]} y2={pr[1]} stroke={tema.papel} strokeWidth={14} strokeLinecap="round" />
        {plato(pl, p.izq as string, false)}{plato(pr, p.der as string, true)}
      </svg>
    </Oscuro>
  );
};

// Pregunta final: hemiciclo de un Parlamento, dos opciones y la firma pequeña
const Pregunta: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ops = (p.opciones as string[]) || [];
  const asientos: [number, number, number][] = [];
  [200, 260, 320, 380].forEach((rad, fila) => { const n = 9 + fila * 3; for (let k = 0; k < n; k++) { const an = Math.PI + (k / (n - 1)) * Math.PI; asientos.push([540 + Math.cos(an) * rad * 1.15, 700 + Math.sin(an) * rad, fila * 20 + k]); } });
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {asientos.map(([x, y, o], i) => <circle key={i} cx={x} cy={y} r={15} fill={i % 2 ? tema.acento : tema.papel} opacity={ease(f, o * 0.12, o * 0.12 + 5)} />)}
      </svg>
      {(p.texto as string) && <div style={{ position: 'absolute', left: 60, right: 60, top: 790, textAlign: 'center', fontFamily: tema.titulares, fontSize: 120, lineHeight: 1, color: tema.papel, opacity: ease(f, 10, 18) }}>{p.texto as string}</div>}
      <div style={{ position: 'absolute', left: 110, right: 110, top: 800, display: 'flex', gap: 60 }}>
        {ops.map((o, i) => (
          <div key={o} style={{ flex: 1, height: 190, borderRadius: 30, border: `6px solid ${tema.papel}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 110, color: i ? tema.fondo : tema.papel, background: i ? tema.papel : 'transparent', opacity: ease(f, 8 + i * 4, 14 + i * 4) }}>{o}</div>
        ))}
      </div>
    </Oscuro>
  );
};

// Captura real de la web en una tarjeta que se desplaza (promocional)
const Web: React.FC<RecursoProps> = ({ p, tema, dur, i }) => {
  const f = useCurrentFrame(); const dir = (p.dir as number) ?? (i % 2 ? -1 : 1);
  const y = interpolate(f, [4, dur], [0, (p.recorrido as number) ?? 700], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const ent = interpolate(f, [0, 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 90, top: 130, width: 900, height: 950, borderRadius: 34, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,.55)', border: `3px solid ${tema.suave}`,
        transform: `perspective(1800px) rotateY(${dir * (1 - ent) * 25 + dir * 3}deg) translateY(${(1 - ent) * 120}px)`, opacity: ent }}>
        <Img src={staticFile(`${p.carpeta || '0-promo/web'}/${p.img}.jpg`)} style={{ width: 900, transform: `translateY(${-y}px)` }} />
      </div>
      {(p.cifra as string) && (
        <div style={{ position: 'absolute', right: 60, top: 760, background: '#CAA328', color: tema.tinta, borderRadius: 26, padding: '18px 34px', transform: `scale(${ease(f, 8, 14, 0.6, 1)}) rotate(-4deg)`, opacity: ease(f, 8, 12), boxShadow: '0 20px 40px rgba(0,0,0,.4)' }}>
          <div style={{ fontFamily: tema.titulares, fontSize: 150, lineHeight: 0.9 }}>{p.cifra as string}</div>
          <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 40 }}>{p.etiqueta as string}</div>
        </div>
      )}
    </Oscuro>
  );
};

// Presentación de la marca: el símbolo «El marco» se construye y aparece el nombre
const Marca: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame();
  return (
    <Oscuro tema={tema}>
      <AbsoluteFill style={{ alignItems: 'center', top: 210 }}>
        <div style={{ transform: `scale(${ease(f, 0, 12, 0.6, 1)})`, opacity: ease(f, 0, 6) }}><Marco tam={330} /></div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 500, fontSize: 44, letterSpacing: '0.24em', textTransform: 'uppercase', color: tema.papel, marginTop: 30, opacity: ease(f, 6, 12) }}>El Despacho de</div>
        <div style={{ fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 190, lineHeight: 1, color: '#CAA328', opacity: ease(f, 8, 14), transform: `translateY(${ease(f, 8, 16, 30, 0)}px)` }}>Overton</div>
        {(p.lema as string) && <div style={{ fontFamily: tema.maquina, fontSize: 36, letterSpacing: '0.06em', color: tema.suave, marginTop: 30, opacity: ease(f, 14, 20), textTransform: 'uppercase' }}>{p.lema as string}</div>}
      </AbsoluteFill>
    </Oscuro>
  );
};

// Móvil: llamada entrante, aviso de fraude, saldo que se vacía, denuncia, anuncio falso
const Movil: React.FC<RecursoProps> = ({ p, tema, dur }) => {
  const f = useCurrentFrame(); const modo = p.modo as string;
  const vib = modo === 'llamada' ? Math.sin(f * 2.2) * 6 * (f % 20 < 12 ? 1 : 0) : 0;
  const ent = ease(f, 0, 8);
  const T = (s: React.CSSProperties) => ({ fontFamily: 'Outfit', color: '#fff', textAlign: 'center' as const, ...s });
  let cont: React.ReactNode = null;
  if (modo === 'llamada' || modo === 'falso') {
    const rojo = modo === 'falso';
    cont = (<>
      <div style={T({ fontSize: 44, opacity: 0.75, marginTop: 130 })}>Llamada entrante</div>
      <div style={T({ fontSize: 96, fontWeight: 700, marginTop: 20 })}>Tu banco</div>
      <div style={T({ fontSize: 44, opacity: 0.75, marginTop: 10 })}>+34 9•• ••• •••</div>
      {rojo && <div style={{ margin: '60px 40px 0', background: tema.acento, borderRadius: 26, padding: '26px 20px', transform: `scale(${ease(f, 2, 8, 1.4, 1)})`, opacity: ease(f, 2, 6) }}>
        <div style={T({ fontSize: 62, fontWeight: 700 })}>⚠ Suplantación</div>
        <div style={T({ fontSize: 46, marginTop: 6 })}>No es tu banco</div></div>}
      <div style={{ position: 'absolute', bottom: 110, left: 0, right: 0, display: 'flex', justifyContent: 'space-around' }}>
        <div style={{ width: 130, height: 130, borderRadius: 70, background: '#E5484D' }} />
        <div style={{ width: 130, height: 130, borderRadius: 70, background: rojo ? '#3a414d' : '#30A46C', transform: `scale(${rojo ? 1 : 1 + 0.08 * Math.sin(f / 3)})` }} />
      </div></>);
  } else if (modo === 'saldo') {
    const v = interpolate(f, [6, Math.min(dur * 0.7, 40)], [2480.35, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
    cont = (<>
      <div style={T({ fontSize: 46, opacity: 0.75, marginTop: 150 })}>Saldo disponible</div>
      <div style={T({ fontSize: 130, fontWeight: 700, marginTop: 20, color: v < 1 ? tema.acento : '#fff' })}>{v.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</div>
      {[0, 1, 2].map((k) => <div key={k} style={{ margin: '22px 40px 0', padding: '20px 26px', background: '#1f2633', borderRadius: 20, display: 'flex', justifyContent: 'space-between', opacity: ease(f, 8 + k * 6, 12 + k * 6) }}>
        <span style={T({ fontSize: 44, textAlign: 'left' })}>Transferencia</span><span style={T({ fontSize: 44, color: tema.acento })}>−{[1200, 980, 300.35][k].toLocaleString('es-ES')} €</span></div>)}</>);
  } else if (modo === 'denuncia') {
    cont = (<>
      <div style={T({ fontSize: 54, fontWeight: 700, marginTop: 130 })}>Pasos</div>
      {['1 · Denuncia a la policía', '2 · Aviso al banco', '3 · Te devuelven el total'].map((s, k) => <div key={k} style={{ margin: '30px 40px 0', padding: '28px 26px', background: k === 2 ? '#30A46C' : '#1f2633', borderRadius: 22, opacity: ease(f, 2 + k * 10, 8 + k * 10), transform: `translateX(${ease(f, 2 + k * 10, 8 + k * 10, 60, 0)}px)` }}>
        <span style={T({ fontSize: 50, fontWeight: 600 })}>{s}</span></div>)}</>);
  } else if (modo === 'anuncio') {
    cont = (<>
      <div style={T({ fontSize: 40, opacity: 0.65, marginTop: 110, textAlign: 'left', paddingLeft: 40 })}>Publicidad</div>
      <div style={{ margin: '16px 40px 0', borderRadius: 24, overflow: 'hidden', background: '#1f2633' }}>
        <div style={{ height: 300, background: 'linear-gradient(135deg,#F2C14E,#E5484D)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={T({ fontSize: 96, fontWeight: 800 })}>¡GANA 500 €!</span></div>
        <div style={T({ fontSize: 44, padding: 26, textAlign: 'left' })}>Invierte hoy y duplica tu dinero. Plazas limitadas.</div>
      </div>
      <div style={{ margin: '40px auto 0', width: 420, padding: '18px 0', border: `5px solid ${tema.acento}`, borderRadius: 18, transform: `rotate(-6deg) scale(${ease(f, 10, 16, 1.6, 1)})`, opacity: ease(f, 10, 14) }}><div style={T({ fontSize: 52, fontWeight: 800, color: tema.acento })}>FRAUDE</div></div></>);
  }
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 190, top: 100, width: 700, height: 1060, borderRadius: 76, zoom: 1, background: '#111620', border: '14px solid #2b3240', boxShadow: '0 40px 90px rgba(0,0,0,.6)', overflow: 'hidden',
        transform: `translateX(${vib}px) translateY(${(1 - ent) * 200}px) rotate(${(1 - ent) * -8}deg)`, opacity: ent }}>
        <div style={{ position: 'absolute', top: 18, left: 280, width: 140, height: 34, borderRadius: 20, background: '#000' }} />
        {cont}
      </div>
    </Oscuro>
  );
};

// Lista de novedades: aparecen hasta «hasta» elementos; el último entra animado
const Lista: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const n = (p.hasta as number) || 3;
  const items = (p.items as string[]) || ['Comisiones claras antes de pagar', 'Efectivo en tiendas sin comprar', 'Hablar con una persona, no un chatbot'];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 180 }}>
        <div style={{ fontFamily: tema.titulares, fontSize: 120, color: tema.papel, marginBottom: 40 }}>Además…</div>
        {items.slice(0, n).map((s, k) => { const nuevo = k === n - 1; const a = nuevo ? ease(f, 0, 8) : 1;
          return <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 34, opacity: (nuevo ? 1 : 0.55) * a, transform: `translateX(${(1 - a) * 80}px)` }}>
            <div style={{ width: 84, height: 84, borderRadius: 20, background: nuevo ? '#30A46C' : '#2b3240', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 56, color: '#fff', flexShrink: 0 }}>✓</div>
            <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 62, lineHeight: 1.05, color: tema.papel }}>{s}</div></div>; })}
      </div>
    </Oscuro>
  );
};

// ——— Repertorio nuevo (17-12): un recurso distinto para cada tipo de idea ———
const F_ = (s: React.CSSProperties = {}) => ({ fontFamily: 'Outfit', fontWeight: 700, ...s });

// Contador: un número que gira de «de» a «a» (porcentajes, cifras)
const Contador: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const de = p.de as number, a = p.a as number;
  const v = Math.round(interpolate(f, [4, 22], [de, a], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const golpe = f >= 22 ? interpolate(f, [22, 28], [1.25, 1], clamp) : 1;
  return (
    <Oscuro tema={tema}>
      <AbsoluteFill style={{ alignItems: 'center', top: 260 }}>
        <div style={{ ...F_({ fontSize: 420, lineHeight: 1, color: v === a ? tema.acento : tema.papel }), transform: `scale(${golpe})` }}>{v}{p.sufijo as string}</div>
        <div style={F_({ fontSize: 70, color: tema.papel, opacity: ease(f, 20, 28), marginTop: 30 })}>{p.sub as string}</div>
      </AbsoluteFill>
    </Oscuro>
  );
};

// Carnet: una tarjeta de identidad europea con un derecho que se marca
const Carnet: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const r = interpolate(f, [0, 12], [70, -4], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 120, top: 330, width: 840, height: 530, borderRadius: 40, background: 'linear-gradient(135deg,#1f3a8a,#3D5BC9)', boxShadow: '0 40px 80px rgba(0,0,0,.5)', transform: `perspective(1600px) rotateY(${r}deg)`, padding: 50, boxSizing: 'border-box', color: '#fff' }}>
        <svg width={200} height={200} style={{ position: 'absolute', right: 40, top: 30 }}><Estrellas cx={100} cy={100} r={70} tam={13} /></svg>
        <div style={F_({ fontSize: 40, opacity: 0.8, letterSpacing: '0.1em' })}>UNIÓN EUROPEA</div>
        <div style={F_({ fontSize: 86, marginTop: 30 })}>{p.titulo as string}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 50, opacity: ease(f, 12, 18) }}>
          <div style={{ width: 80, height: 80, borderRadius: 20, background: '#30A46C', display: 'flex', alignItems: 'center', justifyContent: 'center', ...F_({ fontSize: 56 }) }}>✓</div>
          <div style={F_({ fontSize: 54, fontWeight: 600 })}>{p.derecho as string}</div>
        </div>
      </div>
    </Oscuro>
  );
};

// Aduana: barrera con una caja que llega; cartel con el arancel o con la prohibición
const Aduana: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const x = interpolate(f, [0, 18], [-500, 120], { ...clamp, easing: Easing.out(Easing.cubic) });
  const prohib = p.modo === 'prohibido';
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <rect x={0} y={900} width={1080} height={12} fill={tema.suave} />
        <rect x={700} y={560} width={40} height={340} fill={tema.papel} />
        <g transform={`rotate(${prohib ? 0 : interpolate(f, [18, 26], [0, -2], clamp)} 720 600)`}>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={100 + i * 75} y={590} width={75} height={30} fill={i % 2 ? '#fff' : tema.acento} />)}</g>
        <g transform={`translate(${x} 700)`}><rect width={260} height={200} fill="#8b6a3e" stroke="#5a4326" strokeWidth={8} /><text x={130} y={115} textAnchor="middle" fontFamily="Geist Mono" fontSize={34} fill="#2a1d0e">QUÍMICO</text></g>
      </svg>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 170, background: prohib ? tema.papel : '#F2C14E', borderRadius: 20, padding: '30px 36px', transform: `scale(${ease(f, 8, 14, 0.7, 1)})`, opacity: ease(f, 8, 12), boxShadow: '0 20px 40px rgba(0,0,0,.4)' }}>
        <div style={F_({ fontSize: 40, color: tema.tinta, opacity: 0.7 })}>{prohib ? 'TRATADO CEE · ARTÍCULO 12' : 'ADUANA · ARANCEL'}</div>
        <div style={F_({ fontSize: prohib ? 64 : 150, color: prohib ? tema.acento : tema.tinta, lineHeight: 1.05, marginTop: 8 })}>{p.texto as string}</div>
      </div>
    </Oscuro>
  );
};

// Atriles: varios portavoces con su cartel y un bocadillo común
const Atriles: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ps = p.paises as string[];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 170, background: tema.papel, borderRadius: 40, padding: '34px 40px', transform: `scale(${ease(f, 10, 16, 0.6, 1)})`, opacity: ease(f, 10, 14), transformOrigin: 'bottom center' }}>
        <div style={{ fontFamily: tema.titulares, fontSize: 92, lineHeight: 1, color: tema.tinta, textAlign: 'center' }}>«{p.texto as string}»</div>
      </div>
      {ps.map((n, i) => (
        <div key={n} style={{ position: 'absolute', left: 70 + i * 320, top: 620, width: 300, opacity: ease(f, i * 3, i * 3 + 6), transform: `translateY(${ease(f, i * 3, i * 3 + 8, 80, 0)}px)` }}>
          <div style={{ width: 120, height: 120, borderRadius: 60, background: '#c9a27e', margin: '0 auto' }} />
          <div style={{ width: 200, height: 160, borderRadius: '60px 60px 0 0', background: '#3b4a66', margin: '-10px auto 0' }} />
          <div style={{ height: 260, background: '#6b4a2e', borderTop: '14px solid #8b6a3e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={F_({ fontSize: 44, color: '#f3ecd9', textAlign: 'center', lineHeight: 1.05 })}>{n}</div></div>
        </div>
      ))}
    </Oscuro>
  );
};

// Tachado: una palabra que una línea roja tacha
const Tachado: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const k = ease(f, 6, 14);
  return (
    <Oscuro tema={tema}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', top: -300 }}>
        <div style={{ position: 'relative' }}>
          <div style={F_({ fontSize: 190, color: tema.papel })}>{p.texto as string}</div>
          <div style={{ position: 'absolute', left: -30, right: -30, top: '50%', height: 26, background: tema.acento, transformOrigin: 'left', transform: `rotate(-6deg) scaleX(${k})` }} />
        </div>
        <div style={F_({ fontSize: 60, color: tema.suave, marginTop: 40, opacity: ease(f, 14, 20) })}>{p.sub as string}</div>
      </AbsoluteFill>
    </Oscuro>
  );
};

// Puerta: las puertas de un tribunal se abren y sale luz
const Puerta: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const k = ease(f, 4, 22);
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 240, top: 300, width: 600, height: 760, background: `radial-gradient(ellipse at center, #fff6d8 ${k * 30}%, #F2C14E ${20 + k * 40}%, transparent 80%)`, opacity: k }} />
      {[-1, 1].map((d) => <div key={d} style={{ position: 'absolute', top: 300, left: d < 0 ? 240 : 540, width: 300, height: 760, background: '#4a2e18', border: '10px solid #2a1a0e', boxSizing: 'border-box', transformOrigin: d < 0 ? 'left' : 'right', transform: `perspective(1400px) rotateY(${d * -80 * k}deg)` }}>
        <div style={{ position: 'absolute', inset: 40, border: '6px solid #6b4a2e' }} /></div>)}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 104, color: tema.papel }}>{p.titulo as string}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1090, textAlign: 'center', fontFamily: tema.maquina, fontSize: 70, letterSpacing: '0.3em', color: '#F2C14E', opacity: ease(f, 14, 20) }}>{p.sub as string}</div>
    </Oscuro>
  );
};

// Invoca: una persona ante el estrado, con un bocadillo
const Invoca: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame();
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 520, top: 520, width: 480, height: 300, background: '#6b4a2e', borderTop: '18px solid #8b6a3e' }}>
        <div style={F_({ fontSize: 46, color: '#f3ecd9', textAlign: 'center', marginTop: 110 })}>{p.estrado as string}</div></div>
      <div style={{ position: 'absolute', left: 40, top: 420, width: 460, height: 690 }}><Abogado color="#2f3a4f" gafas={false} corbata="#CAA328" /></div>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 160, background: tema.papel, borderRadius: 40, padding: '30px 40px', opacity: ease(f, 6, 10), transform: `scale(${ease(f, 6, 12, 0.6, 1)})`, transformOrigin: 'bottom left' }}>
        <div style={F_({ fontSize: 70, color: tema.tinta, lineHeight: 1.05 })}>{p.texto as string}</div>
      </div>
    </Oscuro>
  );
};

// Candado: una llave abre un candado con una etiqueta
const Candado: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const kx = interpolate(f, [0, 10], [-400, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const gira = interpolate(f, [10, 16], [0, 90], clamp); const abre = interpolate(f, [16, 22], [0, -90], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <path d={`M400 ${560 + abre} V460 a140 140 0 0 1 280 0 V${560}`} fill="none" stroke="#CAA328" strokeWidth={50} />
        <rect x={330} y={560} width={420} height={380} rx={40} fill="#CAA328" />
        <circle cx={540} cy={720} r={40} fill={tema.fondo} />
        <g transform={`translate(${kx} 0) rotate(${gira} 540 740)`}><rect x={530} y={720} width={20} height={180} fill={tema.papel} /><circle cx={540} cy={930} r={44} fill="none" stroke={tema.papel} strokeWidth={20} /></g>
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1000, textAlign: 'center', ...F_({ fontSize: 100, color: tema.papel }), opacity: ease(f, 18, 24), transform: `translateY(${ease(f, 18, 26, 30, 0)}px)` }}>{p.texto as string}</div>
    </Oscuro>
  );
};

// Encuesta: dos barras de votación al estilo de las historias
const Encuesta: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ops = (p.opciones as string[]) || ['Sí', 'No'];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 110, right: 110, top: 300, background: tema.papel, borderRadius: 40, padding: 40, boxShadow: '0 30px 70px rgba(0,0,0,.5)', transform: `scale(${ease(f, 0, 10, 0.8, 1)})`, opacity: ease(f, 0, 6) }}>
        <div style={F_({ fontSize: 56, color: tema.tinta, textAlign: 'center', lineHeight: 1.1 })}>{p.texto as string}</div>
        {ops.map((o, i) => <div key={o} style={{ marginTop: 34, height: 130, borderRadius: 30, border: `5px solid ${tema.tinta}`, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: i ? tema.acento : '#1f3a8a', opacity: 0.25, transformOrigin: 'left', transform: `scaleX(${ease(f, 12 + i * 4, 30 + i * 4) * (0.35 + 0.3 * Math.sin(f / 12 + i * 2) ** 2)})` }} />
          <div style={F_({ position: 'relative', fontSize: 70, color: tema.tinta, textAlign: 'center', lineHeight: '120px' })}>{o}</div></div>)}
        <div style={F_({ fontSize: 36, color: tema.tinta, opacity: 0.6, textAlign: 'center', marginTop: 24 })}>Responde en comentarios</div>
      </div>
    </Oscuro>
  );
};

// ——— Repertorio fútbol (17-12, Bosman) ———
const Camisa: React.FC<{ color: string; num: string; nombre?: string; w?: number }> = ({ color, num, nombre, w = 420 }) => (
  <svg width={w} height={w * 1.05} viewBox="0 0 400 420">
    <path d="M120 20 L160 10 Q200 40 240 10 L280 20 L390 80 L350 160 L310 140 L310 410 L90 410 L90 140 L50 160 L10 80 Z" fill={color} stroke="rgba(0,0,0,.35)" strokeWidth={6} />
    {nombre && <text x={200} y={150} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={44} fill="#fff" letterSpacing="4">{nombre}</text>}
    <text x={200} y={nombre ? 320 : 290} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={170} fill="#fff">{num}</text>
  </svg>
);
const Focos: React.FC<{ tema: any }> = ({ tema }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute' }}>
    <defs><radialGradient id="foco"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
    <circle cx={120} cy={80} r={520} fill="url(#foco)" /><circle cx={960} cy={80} r={520} fill="url(#foco)" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={0} y={1000 + i * 80} width={1080} height={40} fill={tema.tierra} opacity={0.5} />)}
  </svg>
);

// Camiseta: la camiseta de espaldas que gira hacia cámara
const Camiseta: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const r = interpolate(f, [0, 16], [90, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Oscuro tema={tema}><Focos tema={tema} />
      <div style={{ position: 'absolute', left: 330, top: 300, transform: `perspective(1400px) rotateY(${r}deg)` }}><Camisa color={(p.color as string) || tema.acento} num={(p.num as string) || '7'} nombre={p.nombre as string} /></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 110, color: tema.papel, opacity: ease(f, 12, 20) }}>{p.texto as string}</div>
    </Oscuro>
  );
};

// Sueldo: una barra de sueldo que se desploma
const Sueldo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const h = interpolate(f, [8, 20], [560, 150], { ...clamp, easing: Easing.in(Easing.cubic) });
  const n = ease(f, 20, 26);
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 200, ...{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 64, color: tema.papel, textAlign: 'center' } }}>Oferta de renovación</div>
      {[['Antes', 560, tema.suave], ['Ahora', h, tema.acento]].map(([t, hh, c], i) => (
        <div key={t as string} style={{ position: 'absolute', left: 230 + i * 360, bottom: 860, width: 260, height: hh as number, background: c as string, borderRadius: '20px 20px 0 0' }}>
          <div style={{ position: 'absolute', bottom: -90, width: '100%', textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 56, color: tema.papel }}>{t as string}</div></div>))}
      <div style={{ position: 'absolute', left: 560, top: 640, fontFamily: 'Outfit', fontWeight: 800, fontSize: 120, color: tema.papel, opacity: n, transform: `rotate(-8deg) scale(${ease(f, 20, 26, 1.6, 1)})` }}>NO</div>
    </Oscuro>
  );
};

// Traspaso: pizarra de fichajes con el precio que va subiendo
const Traspaso: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const v = Math.round(interpolate(f, [6, 24], [0, p.cifra as number], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 260, background: '#111', borderRadius: 24, border: '10px solid #333', padding: 50, transform: `translateY(${ease(f, 0, 8, -900, 0)}px)` }}>
        <div style={{ fontFamily: tema.maquina, fontSize: 46, color: '#F2C14E', letterSpacing: '0.2em' }}>LISTA DE TRASPASOS</div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 96, color: '#fff', marginTop: 30 }}>{p.jugador as string}</div>
        <div style={{ fontFamily: tema.maquina, fontSize: 150, color: '#F2C14E', marginTop: 30 }}>{(p.prefijo as string) || ''}{v.toLocaleString('es-ES')}</div>
        <div style={{ fontFamily: 'Outfit', fontSize: 54, color: '#ccc' }}>{p.unidad as string}</div>
      </div>
    </Oscuro>
  );
};

// Sobre: un sobre de «certificado» que nunca sale: el matasellos dice NO ENVIADO
const Sobre: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const tiembla = f > 14 ? Math.sin(f * 2.2) * 6 * (1 - ease(f, 14, 26)) : 0;
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 64, color: tema.papel }}>{p.desde as string} → {p.hasta as string}</div>
      <div style={{ position: 'absolute', left: 140, top: 380, width: 800, height: 500, background: '#efe6cf', boxShadow: '0 30px 60px rgba(0,0,0,.5)', transform: `translateX(${tiembla}px) rotate(-3deg)` }}>
        <svg width={800} height={500} style={{ position: 'absolute' }}><path d="M0 0 L400 260 L800 0" fill="none" stroke="#c9bb98" strokeWidth={6} /></svg>
        <div style={{ position: 'absolute', left: 50, bottom: 50, fontFamily: tema.maquina, fontSize: 40, color: '#3a3226' }}>Certificado de transferencia</div>
        <div style={{ position: 'absolute', right: 40, top: 60, border: `10px solid ${tema.acento}`, color: tema.acento, fontFamily: 'Outfit', fontWeight: 800, fontSize: 70, padding: '6px 24px', transform: `rotate(12deg) scale(${ease(f, 12, 18, 2, 1)})`, opacity: ease(f, 12, 15) }}>NO ENVIADO</div>
      </div>
    </Oscuro>
  );
};

// Escudos: tres escudos genéricos (sin logotipos) que caen como demandados
const Escudos: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ns = p.nombres as string[];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: tema.maquina, fontSize: 56, letterSpacing: '0.25em', color: tema.acento }}>DEMANDADOS</div>
      {ns.map((n, i) => <div key={n} style={{ position: 'absolute', left: 60 + i * 330, top: 420, width: 300, transform: `translateY(${ease(f, i * 5, i * 5 + 10, -1000, 0)}px) rotate(${(i - 1) * 4}deg)` }}>
        <svg width={300} height={360} viewBox="0 0 300 360"><path d="M20 20 H280 V170 Q280 300 150 350 Q20 300 20 170 Z" fill={tema.papel} stroke={tema.suave} strokeWidth={10} /><path d="M60 60 H240 V160 Q240 250 150 290 Q60 250 60 160Z" fill={[tema.acento, '#1f3a8a', '#CAA328'][i % 3]} opacity={0.85} /></svg>
        <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 48, color: tema.papel, marginTop: 20, lineHeight: 1.05 }}>{n}</div></div>)}
    </Oscuro>
  );
};

// Tarjeta: un brazo de árbitro saca la tarjeta roja a algo
const Tarjeta: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const y = interpolate(f, [0, 10], [900, 0], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
  const roja = p.color !== 'amarilla';
  return (
    <Oscuro tema={tema}><Focos tema={tema} />
      <div style={{ position: 'absolute', left: 90, right: 90, top: 170, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 600, fontSize: 50, color: tema.suave, lineHeight: 1.15 }}>{p.quien as string}</div>
      <div style={{ position: 'absolute', left: 380, top: 300, transform: `translateY(${y}px) rotate(8deg)` }}>
        <div style={{ width: 320, height: 450, borderRadius: 24, background: roja ? '#E5172F' : '#F5C518', boxShadow: '0 30px 60px rgba(0,0,0,.5)' }} />
        <div style={{ width: 120, height: 400, background: '#111', margin: '-60px 0 0 100px', borderRadius: 30 }} />
      </div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 900, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 96, lineHeight: 1.05, color: tema.papel, opacity: ease(f, 10, 16) }}>{p.texto as string}</div>
    </Oscuro>
  );
};

// Campo: vista cenital del césped; jugadores cruzan las líneas de países libremente
const Campo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ps = (p.paises as string[]) || ['ES', 'FR', 'BE', 'DE', 'IT'];
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={90} y={340 + i * 80} width={900} height={80} fill={i % 2 ? '#1d5a3a' : '#22663f'} />)}
        <rect x={90} y={340} width={900} height={800} fill="none" stroke="#fff" strokeWidth={8} /><line x1={90} y1={740} x2={990} y2={740} stroke="#fff" strokeWidth={6} /><circle cx={540} cy={740} r={110} fill="none" stroke="#fff" strokeWidth={6} />
        {ps.map((n, i) => { const k = ((f * 0.025 + i / ps.length) % 1); const x = 140 + k * 800; const y = 400 + i * 165;
          return <g key={n}><circle cx={x} cy={y} r={42} fill={['#E5172F', '#1f3a8a', '#F5C518', '#fff', '#30A46C'][i % 5]} stroke="#111" strokeWidth={5} /><text x={x} y={y + 13} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={34} fill="#111">{n}</text></g>; })}
      </svg>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 150, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 72, color: tema.papel, opacity: ease(f, 4, 12) }}>{p.texto as string}</div>
    </Oscuro>
  );
};

// Cupo: once camisetas; solo 3 + 2 extranjeros podían jugar; luego se encienden todas
const Cupo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const libre = ease(f, 26, 34);
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 90, color: tema.papel }}>{libre > 0.5 ? (p.despues as string) : (p.antes as string)}</div>
      {Array.from({ length: 11 }).map((_, i) => { const ext = i >= 6; const vale = i >= 6 && i < 11; const on = !ext || libre > 0.5 || i < 9;
        return <div key={i} style={{ position: 'absolute', left: 90 + (i % 4) * 230, top: 360 + Math.floor(i / 4) * 250, opacity: ease(f, i, i + 5) * (on ? 1 : 0.2), filter: on ? 'none' : 'grayscale(1)' }}>
          <Camisa color={ext ? '#1f3a8a' : tema.acento} num={String(i + 1)} w={180} />{vale && !on && <div style={{ position: 'absolute', left: 50, top: 50, fontSize: 90, color: '#fff' }}>✕</div>}</div>; })}
    </Oscuro>
  );
};

// Marcador: un marcador de estadio con dos filas
const Marcador: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const fs = p.filas as [string, string][];
  return (
    <Oscuro tema={tema}><Focos tema={tema} />
      <div style={{ position: 'absolute', left: 70, right: 70, top: 280, background: '#0a0a0a', border: '12px solid #2c2c2c', borderRadius: 20, padding: '40px 40px' }}>
        <div style={{ fontFamily: tema.maquina, fontSize: 48, color: '#F2C14E', textAlign: 'center', letterSpacing: '0.2em' }}>{p.titulo as string}</div>
        {fs.map(([a, b], i) => <div key={a} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, opacity: ease(f, 6 + i * 6, 12 + i * 6) }}>
          <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 56, color: '#fff', maxWidth: 440, lineHeight: 1.05 }}>{a}</div>
          <div style={{ fontFamily: tema.maquina, fontSize: 50, whiteSpace: 'nowrap', color: i ? '#30A46C' : '#E5172F' }}>{b}</div></div>)}
      </div>
    </Oscuro>
  );
};

// Porterías: la pregunta final con dos porterías como respuestas
const Porterias: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ops = p.opciones as string[]; const bx = interpolate(f, [10, 40], [540, 540 + Math.sin(f / 9) * 260], clamp);
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 70, right: 70, top: 160, textAlign: 'center', fontFamily: tema.titulares, fontSize: 92, lineHeight: 1.05, color: tema.papel, opacity: ease(f, 0, 8) }}>{p.texto as string}</div>
      {ops.map((o, i) => <div key={o} style={{ position: 'absolute', left: 80 + i * 480, top: 640, width: 440 }}>
        <svg width={440} height={260}><rect x={10} y={10} width={420} height={240} fill="none" stroke="#fff" strokeWidth={14} />{Array.from({ length: 8 }).map((_, k) => <line key={k} x1={10 + k * 60} y1={10} x2={10 + k * 60} y2={250} stroke="#fff" strokeOpacity={0.3} strokeWidth={3} />)}</svg>
        <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 56, color: tema.papel, marginTop: 20, lineHeight: 1.05 }}>{o}</div></div>)}
      <div style={{ position: 'absolute', left: bx - 45, top: 500, width: 90, height: 90, borderRadius: 45, background: '#fff', border: '6px solid #111', opacity: ease(f, 8, 12) }} />
    </Oscuro>
  );
};

// ——— Repertorio cumbre (17-12, despedida en el Consejo Europeo) ———
// Mesa27: la mesa redonda vista desde arriba con 27 sillas; una se ilumina y puede vaciarse o cambiar de ocupante
const Mesa27: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'vacia'; const sel = 8;
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <ellipse cx={540} cy={560} rx={250} ry={250} fill="#5b3b22" stroke="#8b6a3e" strokeWidth={14} />
        <ellipse cx={540} cy={560} rx={140} ry={140} fill={tema.fondo} />
        {Array.from({ length: 27 }).map((_, i) => { const a = (i / 27) * Math.PI * 2 - Math.PI / 2; const x = 540 + Math.cos(a) * 330, y = 560 + Math.sin(a) * 330;
          const es = i === sel; const k = ease(f, i * 0.6, i * 0.6 + 6);
          const ocup = modo === 'vacia' ? (es ? 1 - ease(f, 18, 26) : 1) : modo === 'cambio' && es ? 1 : 1;
          const col = es ? (modo === 'cambio' ? (f < 20 ? tema.suave : tema.acento) : tema.acento) : tema.suave;
          return <g key={i} opacity={k} transform={`translate(${x} ${y})`}>
            <rect x={-30} y={-30} width={60} height={60} rx={14} fill={es ? '#2a3a7a' : tema.centro} stroke={es ? tema.acento : 'none'} strokeWidth={6} />
            <circle r={es ? 26 : 20} fill={col} opacity={ocup} transform={modo === 'cambio' && es ? `scale(${f < 20 ? 1 - ease(f, 12, 18) : ease(f, 20, 26)})` : undefined} />
          </g>; })}
      </svg>
      {p.etiqueta && <div style={{ position: 'absolute', left: 60, right: 60, top: 950, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 62, color: tema.papel, opacity: ease(f, 10, 18) }}>{p.etiqueta as string}</div>}
    </Oscuro>
  );
};

// Aplauso: oleada de manos que aplauden alrededor de un foco central
const Aplauso: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame();
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 340, top: 360, width: 400, height: 400, borderRadius: 200, background: `radial-gradient(${tema.acento}55, transparent 70%)` }} />
      {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2; const x = 540 + Math.cos(a) * 360 - 50, y = 560 + Math.sin(a) * 300 - 50; const c = Math.abs(Math.sin((f + i * 3) / 2.2));
        return <div key={i} style={{ position: 'absolute', left: x, top: y, fontSize: 96, transform: `scale(${0.85 + 0.2 * c}) rotate(${(i % 2 ? 1 : -1) * 10 * c}deg)`, opacity: ease(f, i, i + 6) }}>👏</div>; })}
      <div style={{ position: 'absolute', left: 60, right: 60, top: 920, textAlign: 'center', fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 100, color: tema.papel, opacity: ease(f, 8, 16) }}>{p.texto as string}</div>
    </Oscuro>
  );
};

// Interrogante: un signo de interrogación gigante que cae y rebota
const Interrogante: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const y = interpolate(f, [0, 12], [-700, 0], { ...clamp, easing: Easing.out(Easing.bounce) });
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: tema.titulares, fontSize: 720, lineHeight: 1, color: tema.acento, transform: `translateY(${y}px) rotate(${Math.sin(f / 6) * 4}deg)` }}>?</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 930, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 80, color: tema.papel, opacity: ease(f, 10, 16) }}>{p.texto as string}</div>
    </Oscuro>
  );
};

// Brújula: la aguja gira y se fija en «rumbo»; debajo, lo que NO hacen tachado
const Brujula: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const g = interpolate(f, [0, 20], [-200, 18], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <circle cx={540} cy={580} r={280} fill={tema.centro} stroke={tema.acento} strokeWidth={14} />
        {['N', 'E', 'S', 'O'].map((l, i) => <text key={l} x={540 + Math.sin(i * Math.PI / 2) * 220} y={600 - Math.cos(i * Math.PI / 2) * 220} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={56} fill={tema.papel}>{l}</text>)}
        <g transform={`rotate(${g} 540 580)`}><path d="M540 360 L575 580 L540 800 L505 580 Z" fill={tema.acento} /><path d="M540 580 L575 580 L540 800 L505 580 Z" fill={tema.papel} /></g>
        <circle cx={540} cy={580} r={22} fill={tema.fondo} />
      </svg>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 960, textAlign: 'center' }}>
        <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 64, color: tema.suave, textDecoration: f > 8 ? 'line-through' : 'none', textDecorationColor: '#E5484D', textDecorationThickness: 8 }}>{p.no as string}</div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 96, color: tema.acento, opacity: ease(f, 14, 22) }}>{p.si as string}</div>
      </div>
    </Oscuro>
  );
};

// Cartas: tres cartas que se voltean una a una (crisis, hitos)
const Cartas: React.FC<RecursoProps> = ({ p, tema, dur }) => {
  const f = useCurrentFrame(); const cs = p.cartas as [string, string][]; const paso = Math.max(8, Math.floor(dur / cs.length));
  return (
    <Oscuro tema={tema}>
      {cs.map(([ico, t], i) => { const r = interpolate(f, [i * paso, i * paso + 8], [180, 0], clamp);
        return <div key={t} style={{ position: 'absolute', left: 70 + i * 320, top: 380, width: 300, height: 460, perspective: 1200 }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 26, transform: `rotateY(${r}deg)`, background: r > 90 ? tema.centro : tema.papel, border: `6px solid ${tema.acento}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(0,0,0,.4)' }}>
            {r <= 90 && <><div style={{ fontSize: 130 }}>{ico}</div><div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 46, color: tema.tinta, textAlign: 'center', marginTop: 20, lineHeight: 1.05, padding: '0 14px' }}>{t}</div></>}
          </div></div>; })}
    </Oscuro>
  );
};

// Pila: credenciales de cumbre que se apilan mientras sube la cuenta
const Pila: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const n = p.cifra as number; const v = Math.round(interpolate(f, [0, 24], [0, n], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const vis = Math.min(14, Math.round(v / n * 14));
  return (
    <Oscuro tema={tema}>
      {Array.from({ length: vis }).map((_, i) => <div key={i} style={{ position: 'absolute', left: 340 + (i % 2 ? 14 : -14), top: 820 - i * 34, width: 400, height: 110, borderRadius: 16, background: i % 3 === 0 ? tema.acento : tema.papel, border: `4px solid ${tema.fondo}`, transform: `rotate(${(i % 3 - 1) * 4}deg)`, boxShadow: '0 6px 12px rgba(0,0,0,.35)' }}>
        <div style={{ fontFamily: tema.maquina, fontSize: 30, color: tema.tinta, padding: '14px 20px' }}>CUMBRE · BRUSELAS</div></div>)}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 200, color: tema.papel }}>{(p.prefijo as string) || ''}{v}</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 1000, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 58, color: tema.suave }}>{p.sub as string}</div>
    </Oscuro>
  );
};


// ——— Repertorio retransmisión (17-12, marcador de cumbres de Sánchez) ———
const Led: React.FC<{ v: string | number; tam?: number; color?: string }> = ({ v, tam = 220, color = '#FFB020' }) => (
  <span style={{ fontFamily: 'Geist Mono', fontWeight: 700, fontSize: tam, color, textShadow: `0 0 28px ${color}88`, letterSpacing: '0.04em' }}>{v}</span>
);
// Tanteo: videomarcador de estadio con goles y paradas; puede llevar un sello encima
const Tanteo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const g = p.goles as number, pa = p.paradas as number; const ant = (p.antes as number) ?? g;
  const gv = f < 8 ? ant : g; const flash = g !== ant ? Math.max(0, 1 - Math.abs(f - 9) / 6) : 0;
  return (
    <Oscuro tema={tema}><Focos tema={tema} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 200, background: '#050607', border: '14px solid #2a2f35', borderRadius: 24, padding: '34px 30px 40px', boxShadow: `0 0 ${60 + flash * 120}px ${tema.acento}${flash > 0.1 ? '88' : '22'}`, transform: `scale(${ease(f, 0, 8, 1.08, 1)})` }}>
        <div style={{ fontFamily: tema.maquina, fontSize: 46, color: tema.suave, textAlign: 'center', letterSpacing: '0.18em' }}>{p.titulo as string}</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 26 }}>
          {[['GOLES', gv, tema.acento], ['PARADAS', pa, '#E5484D']].map(([l, v, c]) => <div key={l as string} style={{ textAlign: 'center' }}>
            <Led v={v as number} color={c as string} tam={240} /><div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 54, color: '#fff', letterSpacing: '0.12em' }}>{l as string}</div></div>)}
        </div>
      </div>
      {p.sello && <div style={{ position: 'absolute', left: 0, right: 0, top: 770, textAlign: 'center' }}>
        <span style={{ display: 'inline-block', transform: `rotate(-6deg) scale(${interpolate(f, [6, 12], [2.4, 1], { ...clamp, easing: Easing.in(Easing.quad) })})`, opacity: f < 6 ? 0 : 1, border: `10px solid ${tema.papel}`, color: tema.papel, fontFamily: 'Outfit', fontWeight: 800, fontSize: 80, padding: '4px 26px', background: '#E5484D' }}>{p.sello as string}</span></div>}
      {p.sub && <div style={{ position: 'absolute', left: 70, right: 70, top: p.sello ? 960 : 820, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 50, color: tema.papel, lineHeight: 1.1, opacity: ease(f, 10, 16) }}>{p.sub as string}</div>}
    </Oscuro>
  );
};
// Pitido: silbato del árbitro con ondas y la leyenda del marcador
const Pitido: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ley = (p.leyenda as [string, string][]) || [];
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {[0, 1, 2].map((k) => { const r = ((f * 9 + k * 70) % 220) + 60; return <circle key={k} cx={540} cy={420} r={r} fill="none" stroke={tema.acento} strokeWidth={10} opacity={1 - r / 280} />; })}

      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontSize: 260, transform: `rotate(${Math.sin(f / 2) * 6}deg)` }}>⏱️</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 640, textAlign: 'center', fontFamily: tema.titulares, fontSize: 110, color: tema.papel, opacity: ease(f, 2, 8) }}>{p.texto as string}</div>
      {ley.map(([a, b], i) => <div key={a} style={{ position: 'absolute', left: 90, right: 90, top: 820 + i * 92, display: 'flex', gap: 24, alignItems: 'center', opacity: ease(f, 10 + i * 6, 16 + i * 6) }}>
        <span style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 50, color: i ? '#E5484D' : tema.acento, minWidth: 230 }}>{a}</span>
        <span style={{ fontFamily: 'Outfit', fontSize: 48, color: tema.papel }}>{b}</span></div>)}
    </Oscuro>
  );
};
// Jugada: rótulo de retransmisión que entra barriendo con el número de jugada y el año en un reloj
const Jugada: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const x = interpolate(f, [0, 8], [-1100, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Oscuro tema={tema}><Focos tema={tema} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 380, height: 380, transform: `translateX(${x}px) skewX(-8deg)` }}>
        <div style={{ position: 'absolute', left: 40, right: 40, top: 0, height: 140, background: tema.acento, display: 'flex', alignItems: 'center', paddingLeft: 50 }}>
          <span style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 96, color: tema.tinta, letterSpacing: '0.06em' }}>JUGADA {p.n as number}</span></div>
        <div style={{ position: 'absolute', left: 40, right: 40, top: 150, minHeight: 200, background: '#fff', display: 'flex', alignItems: 'center', padding: '20px 50px', boxSizing: 'border-box' }}>
          <span style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: (p.tam as number) || 88, color: tema.tinta, lineHeight: 1.02 }}>{p.titulo as string}</span></div>
      </div>
      <div style={{ position: 'absolute', right: 80, top: 820, background: '#050607', border: '8px solid #2a2f35', borderRadius: 16, padding: '10px 30px', opacity: ease(f, 8, 12) }}><Led v={p.año as string} tam={120} /></div>
    </Oscuro>
  );
};
// Maratón: calendario que pasa de 1 a 5 días con sol y luna alternando
const Maraton: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const d = Math.min(5, 1 + Math.floor(f / 7)); const noche = Math.floor(f / 3.5) % 2;
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 300, top: 260, width: 480, height: 520, background: tema.papel, borderRadius: 24, boxShadow: '0 20px 50px rgba(0,0,0,.5)', overflow: 'hidden' }}>
        <div style={{ height: 120, background: '#E5484D', fontFamily: 'Outfit', fontWeight: 800, fontSize: 64, color: '#fff', textAlign: 'center', lineHeight: '120px' }}>DÍA</div>
        <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 330, color: tema.tinta, lineHeight: '400px', transform: `rotateX(${(f % 7) < 2 && f > 6 ? 60 : 0}deg)` }}>{d}</div>
      </div>
      <div style={{ position: 'absolute', left: 840, top: 200, fontSize: 120 }}>{noche ? '🌙' : '☀️'}</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 860, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 60, color: tema.papel, lineHeight: 1.1 }}>{p.sub as string}</div>
    </Oscuro>
  );
};
// Reparto: tarta del fondo; modo total (750) o modo espana (porción de 140 que se separa y se parte en ayudas y préstamos)
const Reparto: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const esp = p.modo === 'espana'; const cx = 540, cy = 470, r = 250;
  const fr = esp ? 140 / 750 : 0; const a1 = -Math.PI / 2, a2 = a1 + fr * Math.PI * 2; const sep = esp ? ease(f, 2, 12) * 70 : 0; const mid = (a1 + a2) / 2;
  const arc = (b: number, c: number, rr: number) => `M${cx} ${cy} L${cx + rr * Math.cos(b)} ${cy + rr * Math.sin(b)} A${rr} ${rr} 0 ${c - b > Math.PI ? 1 : 0} 1 ${cx + rr * Math.cos(c)} ${cy + rr * Math.sin(c)} Z`;
  const tot = Math.round(interpolate(f, [0, 20], [0, 750], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const split = 72.7 / 140; const s1 = a1 + fr * split * Math.PI * 2;
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <circle cx={cx} cy={cy} r={r} fill={tema.centro} stroke={tema.suave} strokeWidth={6} opacity={esp ? 0.55 : ease(f, 0, 6)} transform={esp ? undefined : `rotate(${f * 2} ${cx} ${cy})`} strokeDasharray={esp ? undefined : '30 14'} />
        {esp && <g transform={`translate(${Math.cos(mid) * sep} ${Math.sin(mid) * sep})`}>
          <path d={arc(a1, s1, r)} fill={tema.acento} /><path d={arc(s1, a2, r)} fill={tema.suave} /></g>}
      </svg>
      {!esp && <div style={{ position: 'absolute', left: 0, right: 0, top: 390, textAlign: 'center' }}><Led v={`${tot}.000`} tam={130} color={tema.papel} /><div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 56, color: tema.papel }}>millones de euros</div></div>}
      {esp && <div style={{ position: 'absolute', left: 60, right: 60, top: 760, opacity: ease(f, 10, 16) }}>
        <div style={{ textAlign: 'center' }}><Led v="≈140.000 M€" tam={96} /><div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 50, color: tema.papel }}>para España</div></div>
        <div style={{ textAlign: 'center', marginTop: 24, fontFamily: 'Outfit', fontWeight: 800, fontSize: 54, color: tema.acento }}>■ 72.700 M€ en ayudas</div>
        <div style={{ textAlign: 'center', marginTop: 8, fontFamily: 'Outfit', fontWeight: 700, fontSize: 50, color: tema.suave }}>■ el resto, en préstamos</div></div>}
      {!esp && <div style={{ position: 'absolute', left: 60, right: 60, top: 800, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 56, color: tema.suave, opacity: ease(f, 8, 14) }}>{p.sub as string}</div>}
    </Oscuro>
  );
};
// Gol / parada: la palabra enorme que estalla con confeti o un guante
const Gol: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const par = p.modo === 'parada'; const c = par ? '#E5484D' : tema.acento;
  return (
    <Oscuro tema={tema}>
      {!par && Array.from({ length: 40 }).map((_, i) => { const a = rnd(i) * Math.PI * 2, v = 12 + rnd(i + 50) * 22; return <div key={i} style={{ position: 'absolute', left: 540 + Math.cos(a) * v * f - 10, top: 560 + Math.sin(a) * v * f + f * f * 0.6, width: 22, height: 12, background: i % 3 ? c : tema.papel, transform: `rotate(${f * 20 + i * 30}deg)` }} />; })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: par ? 210 : 300, color: c, transform: `scale(${interpolate(f, [0, 6], [2.5, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) })})`, textShadow: `0 0 50px ${c}aa` }}>{p.texto as string}</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 760, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 60, color: tema.papel, opacity: ease(f, 6, 12) }}>{p.sub as string}</div>
    </Oscuro>
  );
};
// Techo: el precio del gas sube en una gráfica y choca contra un techo con las siluetas de España y Portugal
const Techo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ok = p.fase === 'aprobado'; const n = 40; const lim = 470;
  const pts = Array.from({ length: n }).map((_, i) => { const x = 120 + i * 21; const raw = 900 - i * 14 - Math.sin(i / 2) * 40; return [x, Math.max(raw, lim + (ok ? 0 : 0))] as [number, number]; });
  const vis = Math.max(2, Math.round(interpolate(f, [0, 22], [2, n], clamp)));
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <line x1={110} y1={960} x2={980} y2={960} stroke={tema.suave} strokeWidth={4} /><line x1={110} y1={300} x2={110} y2={960} stroke={tema.suave} strokeWidth={4} />
        <polyline points={pts.slice(0, vis).map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="#E5484D" strokeWidth={12} strokeLinejoin="round" />
        <rect x={100} y={lim - 30} width={890} height={30} fill={tema.acento} opacity={ease(f, 6, 12)} />
        
      </svg>
      <div style={{ position: 'absolute', left: 120, top: 330, fontFamily: 'Outfit', fontWeight: 900, fontSize: 70, color: tema.acento, opacity: ease(f, 8, 14) }}>TOPE AL GAS</div>
      <div style={{ position: 'absolute', left: 140, top: 980, fontFamily: tema.maquina, fontSize: 44, color: tema.suave }}>precio del gas</div>
      {!ok && <div style={{ position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 60, color: tema.papel, opacity: ease(f, 10, 16) }}>🇪🇸 España + Portugal 🇵🇹</div>}
      {ok && <div style={{ position: 'absolute', left: 0, right: 0, top: 1050, textAlign: 'center' }}><span style={{ display: 'inline-block', transform: `rotate(-5deg) scale(${interpolate(f, [4, 10], [2.2, 1], clamp)})`, opacity: f < 4 ? 0 : 1, border: `8px solid ${tema.acento}`, color: tema.acento, fontFamily: 'Outfit', fontWeight: 800, fontSize: 64, padding: '4px 24px' }}>{p.sello as string}</span></div>}
    </Oscuro>
  );
};
// Carpetas: estantería que se llena de expedientes hasta la cifra; en modo destacado una carpeta sale al frente
const Carpetas: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const dest = p.destacada as string | undefined; const n = 50; const v = Math.round(interpolate(f, [0, 22], [0, n], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const shown = dest ? n : v; const k = dest ? ease(f, 2, 12) : 0;
  return (
    <Oscuro tema={tema}>
      {Array.from({ length: shown }).map((_, i) => { const fila = Math.floor(i / 10), col = i % 10; return <div key={i} style={{ position: 'absolute', left: 110 + col * 88, top: 220 + fila * 130, width: 72, height: 112, background: i % 4 === 0 ? tema.acento : i % 4 === 1 ? tema.suave : tema.papel, borderRadius: 6, opacity: dest ? 1 - k * 0.6 : 1, borderTop: `10px solid ${tema.centro}` }} />; })}
      {[0, 1, 2, 3, 4].map((r) => <div key={r} style={{ position: 'absolute', left: 90, width: 900, top: 334 + r * 130, height: 14, background: '#6b4a2b' }} />)}
      {!dest && <div style={{ position: 'absolute', left: 60, right: 60, top: 880, textAlign: 'center', background: tema.fondo + 'dd', borderRadius: 20 }}><Led v={`+${v}`} tam={150} /><div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 50, color: tema.papel }}>{p.sub as string}</div></div>}
      {dest && <div style={{ position: 'absolute', left: 240, top: 330, width: 600, height: 640, background: tema.papel, borderRadius: 18, borderTop: `40px solid ${tema.acento}`, transform: `scale(${0.3 + k * 0.7})`, boxShadow: '0 30px 60px rgba(0,0,0,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <div style={{ fontSize: 150 }}>🤖</div><div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 76, color: tema.tinta, textAlign: 'center', lineHeight: 1.05, padding: '0 30px' }}>{dest}</div>
        <div style={{ fontFamily: tema.maquina, fontSize: 36, color: tema.tinta, marginTop: 20 }}>{p.sub as string}</div></div>}
    </Oscuro>
  );
};
// Cromos: dos cromos de fichaje (sin caras: silueta y cargo) que giran y se colocan
const Cromos: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const cs = p.cromos as [string, string, string][];
  return (
    <Oscuro tema={tema}><Focos tema={tema} />
      {cs.map(([nom, cargo, extra], i) => { const desde = (p.desde as number) ?? 0; const t0 = i < desde ? -99 : (i - desde) * 12; const rot = interpolate(f, [t0, t0 + 10], [180, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
        return <div key={nom} style={{ position: 'absolute', left: 70 + i * 480, top: 240, width: 460, height: 700, transform: `perspective(1200px) rotateY(${rot}deg) rotate(${i ? 3 : -3}deg)`, opacity: f < t0 ? 0 : 1, background: `linear-gradient(160deg, ${tema.acento}, #b8741a)`, borderRadius: 26, border: '10px solid #fff', boxShadow: '0 20px 50px rgba(0,0,0,.55)', backfaceVisibility: 'hidden' }}>
          <svg width={440} height={340} style={{ position: 'absolute', top: 30 }}><circle cx={220} cy={120} r={80} fill={tema.tinta} opacity={0.8} /><path d="M70 340 Q220 170 370 340 Z" fill={tema.tinta} opacity={0.8} /></svg>
          <div style={{ position: 'absolute', left: 20, right: 20, top: 360, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 64, color: tema.tinta }}>{nom}</div>
          <div style={{ position: 'absolute', left: 20, right: 20, top: 450, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 46, color: '#fff', lineHeight: 1.08 }}>{cargo}</div>
          <div style={{ position: 'absolute', left: 20, right: 20, top: 600, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 38, color: tema.tinta, lineHeight: 1.05 }}>{extra}</div>
        </div>; })}
    </Oscuro>
  );
};
// Guante: un balón con tres etiquetas que el guante para; en fase 2 aparece la regla «27 de 27»
const Guante: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const et = p.etiquetas as string[]; const bx = interpolate(f, [0, 12], [-150, 470], { ...clamp, easing: Easing.out(Easing.quad) }); const reb = f > 12 ? (f - 12) * 18 : 0;
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: bx - reb, top: 430 - (f > 12 ? Math.min(160, (f - 12) * 12) : 0), width: 170, height: 170, borderRadius: 85, background: '#fff', border: '8px solid #111', transform: `rotate(${f * 25}deg)` }} />
      <div style={{ position: 'absolute', left: 660, top: 360, fontSize: 300, transform: `rotate(${f > 11 && f < 16 ? -12 : 0}deg)` }}>🧤</div>
      {et.map((t, i) => <div key={t} style={{ position: 'absolute', left: 80 + i * 320, top: 820, width: 300, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 56, color: tema.tinta, background: tema.papel, borderRadius: 14, padding: '14px 0', opacity: ease(f, 2 + i * 4, 8 + i * 4) }}>{t}</div>)}
      {p.regla && <div style={{ position: 'absolute', left: 60, right: 60, top: 260, textAlign: 'center', opacity: ease(f, 0, 6) }}><Led v={p.regla as string} tam={130} color="#E5484D" /><div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 54, color: tema.papel }}>{p.sub as string}</div></div>}
    </Oscuro>
  );
};
// Var: pantalla de revisión del VAR con la pregunta final; el árbitro eres tú
const Var: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const bar = (f * 6) % 1920;
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 150, height: 700, border: `10px solid ${tema.acento}`, borderRadius: 20, background: '#050607', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: bar % 760, height: 6, background: tema.acento, opacity: 0.3 }} />
        <div style={{ position: 'absolute', left: 40, top: 30, fontFamily: tema.maquina, fontSize: 44, color: tema.acento, letterSpacing: '0.2em', opacity: Math.floor(f / 8) % 2 ? 1 : 0.5 }}>● REVISIÓN</div>
        <div style={{ position: 'absolute', left: 40, right: 40, top: 160, textAlign: 'center', fontFamily: tema.titulares, fontSize: 120, color: '#fff', lineHeight: 1.02, opacity: ease(f, 2, 8) }}>{p.texto as string}</div>
        <div style={{ position: 'absolute', left: 60, right: 60, top: 470, display: 'flex', justifyContent: 'space-between' }}>
          {['SÍ', 'NO'].map((o, i) => <div key={o} style={{ width: 380, height: 160, borderRadius: 20, background: i ? '#E5484D' : '#30A46C', fontFamily: 'Outfit', fontWeight: 900, fontSize: 96, color: '#fff', textAlign: 'center', lineHeight: '160px', transform: `scale(${ease(f, 8 + i * 4, 14 + i * 4)})` }}>{o}</div>)}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 880, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 64, color: tema.acento, opacity: ease(f, 14, 20) }}>{p.sub as string}</div>
    </Oscuro>
  );
};

// ——— Repertorio banco central (18-12, Hernández de Cos y el BCE) ———
// Torre: rascacielos de cristal de noche con un símbolo € gigante que se enciende y el rótulo de ciudad
const Torre: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const on = ease(f, 4, 14);
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={(rnd(i) * 1080)} cy={rnd(i + 9) * 500} r={2} fill="#fff" opacity={0.3 + rnd(i + 3) * 0.5} />)}
        <g transform={`translate(0 ${ease(f, 0, 12, 80, 0)})`}>
          <polygon points="380,220 560,180 560,1100 380,1100" fill="#1b3a34" stroke={tema.suave} strokeWidth={4} />
          <polygon points="560,180 720,240 720,1100 560,1100" fill="#14302a" stroke={tema.suave} strokeWidth={4} />
          {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 6 }).map((__, c) => <rect key={`${r}-${c}`} x={392 + c * 28 + (c > 2 ? 0 : 0)} y={250 + r * 38} width={16} height={20} fill={tema.acento} opacity={rnd(r * 7 + c) > 0.45 ? 0.15 + 0.6 * on * rnd(r + c * 3) : 0.05} />))}
          {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 5 }).map((__, c) => <rect key={`b${r}-${c}`} x={574 + c * 28} y={262 + r * 38} width={16} height={20} fill={tema.acento} opacity={rnd(r * 5 + c + 40) > 0.5 ? 0.1 + 0.5 * on : 0.04} />))}
          <rect x={0} y={1100} width={1080} height={20} fill={tema.tierra} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 760, top: 300, fontFamily: tema.titulares, fontSize: 260, color: tema.acento, opacity: on, textShadow: `0 0 40px ${tema.acento}` }}>€</div>
      <div style={{ position: 'absolute', left: 60, top: 160, fontFamily: tema.maquina, fontSize: 52, letterSpacing: '0.2em', color: tema.papel, opacity: ease(f, 6, 12) }}>{p.ciudad as string}</div>
      {p.texto && <div style={{ position: 'absolute', left: 60, right: 60, top: 940, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 66, color: tema.papel, background: tema.fondo + 'cc', padding: '14px 0', borderRadius: 16, opacity: ease(f, 10, 16) }}>{p.texto as string}</div>}
    </Oscuro>
  );
};
// Galería: fila de retratos-silueta con bandera; el último hueco se enciende
const Galeria: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const gs = p.gente as [string, string][];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 170, textAlign: 'center', fontFamily: tema.maquina, fontSize: 46, letterSpacing: '0.16em', color: tema.suave }}>{p.titulo as string}</div>
      {gs.map(([band, nom], i) => { const ult = i === gs.length - 1; const k = ease(f, i * 4, i * 4 + 8); const x = 70 + (i % 3) * 320, y = 290 + Math.floor(i / 3) * 420;
        return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 290, height: 390, borderRadius: 18, background: ult ? tema.acento : tema.centro, border: `6px solid ${ult ? '#fff' : tema.suave}`, opacity: k, transform: `scale(${ult ? 1 + 0.08 * Math.sin(f / 4) * ease(f, 22, 28) : 1})` }}>
          <svg width={278} height={220}><circle cx={139} cy={90} r={56} fill={ult ? tema.tinta : tema.suave} /><path d="M40 220 Q139 110 238 220 Z" fill={ult ? tema.tinta : tema.suave} /></svg>
          <div style={{ textAlign: 'center', fontSize: 70 }}>{band}</div>
          <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: nom.length > 16 ? 32 : 40, lineHeight: 1.05, padding: '0 8px', color: ult ? tema.tinta : tema.papel }}>{nom}</div></div>; })}
    </Oscuro>
  );
};
// Barras: votación con tres barras que crecen hasta su cifra
const Barras: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const bs = p.barras as [string, number, string][]; const max = Math.max(...bs.map((b) => b[1]));
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 180, textAlign: 'center', fontFamily: tema.titulares, fontSize: 84, color: tema.papel }}>{p.titulo as string}</div>
      {bs.map(([l, v, c], i) => { const k = interpolate(f, [4 + i * 5, 22 + i * 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return <div key={l} style={{ position: 'absolute', left: 70, top: 400 + i * 200 }}>
          <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 50, color: tema.papel }}>{l}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 8 }}><div style={{ width: 720 * (v / max) * k, height: 80, background: c, borderRadius: 10 }} /><span style={{ fontFamily: 'Geist Mono', fontWeight: 700, fontSize: 64, color: c }}>{Math.round(v * k)}</span></div></div>; })}
    </Oscuro>
  );
};
// Flujo: dos cajas unidas por una flecha; la primera «opina», la segunda «decide» con sello
const Flujo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const [a, b] = p.cajas as [[string, string], [string, string]]; const fl = p.fase === 'si' ? 1 : ease(f, 8, 18);
  const caja = (t: [string, string], y: number, on: number, fuerte: boolean) => <div style={{ position: 'absolute', left: 140, right: 140, top: y, height: 260, borderRadius: 24, background: fuerte ? tema.acento : tema.centro, border: `6px solid ${fuerte ? '#fff' : tema.suave}`, opacity: on, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.9 + 0.1 * on})` }}>
    <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 64, color: fuerte ? tema.tinta : tema.papel, textAlign: 'center' }}>{t[0]}</div>
    <div style={{ fontFamily: tema.maquina, fontSize: 52, color: fuerte ? tema.tinta : tema.acento, marginTop: 10, letterSpacing: '0.1em' }}>{t[1]}</div></div>;
  return (
    <Oscuro tema={tema}>
      {caja(a, 200, p.fase === 'si' ? 1 : ease(f, 0, 8), false)}
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><line x1={540} y1={470} x2={540} y2={470 + 160 * fl} stroke={tema.papel} strokeWidth={14} />{fl > 0.95 && <polygon points="510,620 570,620 540,665" fill={tema.papel} />}</svg>
      {caja(b, 680, p.fase === 'si' ? 1 : ease(f, 16, 24), true)}
      {p.fase === 'si' && <div style={{ position: 'absolute', left: 0, right: 0, top: 990, textAlign: 'center' }}><span style={{ display: 'inline-block', transform: `rotate(-6deg) scale(${interpolate(f, [2, 8], [2.4, 1], clamp)})`, opacity: f < 2 ? 0 : 1, border: '10px solid #30A46C', color: '#30A46C', fontFamily: 'Outfit', fontWeight: 900, fontSize: 96, padding: '0 30px' }}>{p.sello as string}</span></div>}
    </Oscuro>
  );
};
// Dial: rueda de tipos de interés que gira y una casa cuya cuota sube o baja
const Dial: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const sube = p.modo !== 'baja'; const a = interpolate(f, [2, 20], [-60, sube ? 60 : -100], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const k = ease(f, 8, 22);
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <circle cx={330} cy={520} r={230} fill={tema.centro} stroke={tema.suave} strokeWidth={10} />
        {Array.from({ length: 11 }).map((_, i) => { const t = (-150 + i * 30) * Math.PI / 180; return <line key={i} x1={330 + Math.sin(t) * 190} y1={520 - Math.cos(t) * 190} x2={330 + Math.sin(t) * 220} y2={520 - Math.cos(t) * 220} stroke={tema.papel} strokeWidth={6} />; })}
        <g transform={`rotate(${a} 330 520)`}><rect x={318} y={330} width={24} height={200} rx={12} fill={tema.acento} /></g><circle cx={330} cy={520} r={34} fill={tema.papel} />
        <g transform="translate(640 380)"><polygon points="0,140 150,20 300,140" fill={tema.papel} /><rect x={40} y={140} width={220} height={180} fill={tema.papel} /><rect x={120} y={220} width={60} height={100} fill={tema.fondo} /></g>
      </svg>
      <div style={{ position: 'absolute', left: 120, top: 790, fontFamily: tema.maquina, fontSize: 46, color: tema.suave }}>{p.etiqueta as string}</div>
      <div style={{ position: 'absolute', left: 620, top: 720, width: 340, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 110, color: sube ? '#E5484D' : '#30A46C', transform: `translateY(${(sube ? -1 : 1) * 30 * k}px)`, opacity: k }}>{sube ? '▲' : '▼'}</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 940, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 58, color: tema.papel, opacity: ease(f, 10, 16) }}>{p.texto as string}</div>
    </Oscuro>
  );
};
// Mandato: barra de años que se llena con un candado al final (no renovable)
const Mandato: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const d = p.desde as number, n = p.años as number; const k = interpolate(f, [4, 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }); const y = Math.round(d + n * k);
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center' }}><Led v={y} tam={200} color={tema.acento} /></div>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 560, height: 90, borderRadius: 45, background: tema.centro, border: `6px solid ${tema.suave}`, overflow: 'hidden' }}><div style={{ width: `${k * 100}%`, height: '100%', background: tema.acento }} /></div>
      {Array.from({ length: n + 1 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: 90 + i * (900 / n) - 4, top: 670, width: 8, height: 30, background: tema.suave }} />)}
      <div style={{ position: 'absolute', left: 90, top: 720, fontFamily: tema.maquina, fontSize: 44, color: tema.papel }}>{d}</div>
      <div style={{ position: 'absolute', right: 90, top: 720, fontFamily: tema.maquina, fontSize: 44, color: tema.papel }}>{d + n}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 830, textAlign: 'center', fontSize: 130, opacity: ease(f, 26, 32), transform: `scale(${ease(f, 26, 32, 1.6, 1)})` }}>🔒</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 1000, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 56, color: tema.papel, opacity: ease(f, 26, 32) }}>{p.texto as string}</div>
    </Oscuro>
  );
};

// Credencial: acreditación colgada de una cinta que se balancea, con nombre y cargo
const Credencial: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const a = Math.sin(f / 7) * 6 * (1 - ease(f, 10, 40) * 0.7); const y = ease(f, 0, 10, -700, 0);
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 190, top: y + 120, width: 700, height: 900, transformOrigin: '350px -200px', transform: `rotate(${a}deg)` }}>
        <div style={{ position: 'absolute', left: 300, top: -320, width: 100, height: 330, background: tema.acento }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 700, height: 820, borderRadius: 30, background: tema.papel, boxShadow: '0 30px 60px rgba(0,0,0,.5)', overflow: 'hidden' }}>
          <div style={{ height: 150, background: tema.tinta, fontFamily: tema.maquina, fontSize: 48, color: tema.acento, textAlign: 'center', lineHeight: '150px', letterSpacing: '0.2em' }}>{p.cabecera as string}</div>
          <svg width={700} height={300}><circle cx={350} cy={150} r={90} fill={tema.suave} /><path d="M200 300 Q350 180 500 300 Z" fill={tema.suave} /></svg>
          <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 64, color: tema.tinta, lineHeight: 1.05, padding: '0 30px' }}>{p.nombre as string}</div>
          <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 48, color: tema.tinta, marginTop: 14 }}>{p.cargo as string}</div>
          <div style={{ textAlign: 'center', fontFamily: tema.maquina, fontSize: 44, color: tema.tinta, marginTop: 14 }}>{p.extra as string}</div>
        </div>
      </div>
    </Oscuro>
  );
};

// ——— Repertorio fábrica (19-12, Francovich) ———
// Nóminas: tres nóminas que caen y reciben el sello IMPAGADA
const Nominas: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const n = (p.n as number) || 3;
  return (
    <Oscuro tema={tema}>
      {Array.from({ length: n }).map((_, i) => { const y = interpolate(f, [i * 4, i * 4 + 10], [-900, 0], { ...clamp, easing: Easing.out(Easing.back(1.2)) }); const st = f > 14 + i * 3;
        return <div key={i} style={{ position: 'absolute', left: 150 + i * 40, top: 230 + i * 90 + y, width: 700, height: 420, background: tema.papel, transform: `rotate(${(i - 1) * 5}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,.5)', padding: 36, boxSizing: 'border-box' }}>
          <div style={{ fontFamily: tema.maquina, fontSize: 40, color: tema.tinta, borderBottom: `3px solid ${tema.tinta}`, paddingBottom: 10 }}>NÓMINA · MES {i + 1}</div>
          {['Salario base', 'Horas', 'Total a cobrar'].map((l, k) => <div key={l} style={{ fontFamily: tema.maquina, fontSize: 36, color: tema.tinta, marginTop: 24, borderBottom: '2px dotted #998', paddingBottom: 6 }}>{l}</div>)}
          {st && <div style={{ position: 'absolute', left: 120, top: 130, transform: `rotate(-12deg) scale(${interpolate(f, [14 + i * 3, 18 + i * 3], [2, 1], clamp)})`, border: `8px solid ${tema.acento}`, color: tema.acento, fontFamily: 'Outfit', fontWeight: 900, fontSize: 92, padding: '0 20px', mixBlendMode: 'multiply' }}>IMPAGADA</div>}
        </div>; })}
    </Oscuro>
  );
};
// Red: una red de seguridad recoge monedas que caen; rótulo con el nombre del fondo
const Red: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const sag = 40 + 30 * Math.min(1, f / 30);
  return (
    <Oscuro tema={tema}>
      {Array.from({ length: 14 }).map((_, i) => { const t0 = i * 2; const y = Math.min(640 + sag * Math.sin((rnd(i) * 0.8 + 0.1) * Math.PI) - 40, 120 + (f - t0) * (f - t0) * 1.6); return f > t0 ? <div key={i} style={{ position: 'absolute', left: 200 + rnd(i) * 640, top: y, width: 70, height: 70, borderRadius: 35, background: tema.acento, border: '5px solid #a8701f', fontFamily: 'Outfit', fontWeight: 900, fontSize: 40, color: '#5a3a0a', textAlign: 'center', lineHeight: '60px' }}>€</div> : null; })}
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <path d={`M120 640 Q540 ${640 + sag * 2} 960 640`} fill="none" stroke={tema.papel} strokeWidth={10} />
        {Array.from({ length: 13 }).map((_, i) => { const x = 120 + i * 70; const yy = 640 + sag * 2 * (1 - Math.pow((x - 540) / 420, 2)) * 0.5; return <line key={i} x1={x} y1={yy - 60} x2={x} y2={yy + 10} stroke={tema.papel} strokeWidth={3} opacity={0.6} />; })}
        <line x1={120} y1={500} x2={120} y2={1000} stroke={tema.suave} strokeWidth={14} /><line x1={960} y1={500} x2={960} y2={1000} stroke={tema.suave} strokeWidth={14} />
      </svg>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 860, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 110, color: tema.papel, opacity: ease(f, 6, 12) }}>{p.texto as string}</div>
      {p.sub && <div style={{ position: 'absolute', left: 60, right: 60, top: 1000, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 52, color: tema.suave, opacity: ease(f, 10, 16) }}>{p.sub as string}</div>}
    </Oscuro>
  );
};
// Plazo: una hoja de calendario con la fecha límite que se tacha sobre la silueta del país que no cumple
const Plazo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const k = ease(f, 10, 18);
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute', opacity: 0.35 }}><Silueta id={(p.pais as string) || '380'} x={540} y={120} w={480} h={900} fill={tema.suave} /></svg>
      <div style={{ position: 'absolute', left: 170, top: 260, width: 560, height: 560, background: tema.papel, borderRadius: 20, boxShadow: '0 20px 50px rgba(0,0,0,.5)', overflow: 'hidden', transform: `rotate(-4deg) scale(${ease(f, 0, 8, 1.2, 1)})` }}>
        <div style={{ height: 120, background: tema.acento, fontFamily: tema.maquina, fontSize: 52, color: '#fff', textAlign: 'center', lineHeight: '120px' }}>{p.cabecera as string}</div>
        <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 230, color: tema.tinta, lineHeight: '300px' }}>{p.dia as string}</div>
        <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 700, fontSize: 64, color: tema.tinta }}>{p.mesaño as string}</div>
        <svg width={560} height={560} style={{ position: 'absolute', left: 0, top: 0 }}><line x1={110} y1={150} x2={110 + 340 * k} y2={150 + 240 * k} stroke="#c62828" strokeWidth={22} strokeLinecap="round" /></svg>
      </div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 900, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 80, color: tema.papel, opacity: ease(f, 14, 20) }}>{p.texto as string}</div>
    </Oscuro>
  );
};
// Hilos: figuras en fila que se apagan una a una (personas sin cobrar), con contador
const Hilos: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const n = p.n as number; const off = Math.round(interpolate(f, [4, 26], [0, n], clamp));
  return (
    <Oscuro tema={tema}>
      {Array.from({ length: n }).map((_, i) => { const x = 110 + (i % 7) * 125, y = 220 + Math.floor(i / 7) * 150; const apag = i < off; return <svg key={i} width={100} height={140} style={{ position: 'absolute', left: x, top: y }}><circle cx={50} cy={30} r={24} fill={apag ? '#4a4540' : tema.papel} /><path d="M10 140 Q50 50 90 140 Z" fill={apag ? '#4a4540' : i === 0 ? tema.acento : tema.papel} /></svg>; })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1000, textAlign: 'center' }}><Led v={off} tam={120} color={tema.acento} /><span style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 56, color: tema.papel, marginLeft: 20 }}>{p.texto as string}</span></div>
    </Oscuro>
  );
};
// Columnas: fachada clásica de tribunal que se levanta, con el año grabado
const Columnas: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const k = ease(f, 0, 12);
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <g transform={`translate(0 ${(1 - k) * 300})`} opacity={k}>
          <polygon points="140,420 540,220 940,420" fill={tema.papel} />
          <rect x={160} y={430} width={760} height={50} fill={tema.papel} />
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={190 + i * 132} y={490} width={70} height={420} fill={tema.papel} opacity={0.92} />)}
          <rect x={130} y={910} width={820} height={50} fill={tema.papel} />
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: tema.maquina, fontSize: 44, color: tema.tinta, opacity: ease(f, 10, 14) }}>{p.año as string}</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 1000, textAlign: 'center', fontFamily: tema.titulares, fontSize: 84, lineHeight: 1, color: tema.papel, opacity: ease(f, 10, 16) }}>{p.texto as string}</div>
    </Oscuro>
  );
};
// Cheque: un cheque gigante que se firma solo y se arranca del talonario
const Cheque: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const firma = interpolate(f, [8, 20], [0, 1], clamp); const tira = p.arranca ? ease(f, 22, 30) : 0;
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 70, top: 300, width: 940, height: 470, background: '#e9f1e4', border: `6px solid ${tema.suave}`, borderRadius: 14, transform: `rotate(${-3 - tira * 8}deg) translate(${tira * 60}px, ${tira * -40}px)`, boxShadow: '0 20px 50px rgba(0,0,0,.5)', padding: 40, boxSizing: 'border-box' }}>
        <div style={{ fontFamily: tema.maquina, fontSize: 40, color: tema.tinta }}>PÁGUESE A</div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 72, color: tema.tinta, borderBottom: `3px solid ${tema.tinta}`, marginTop: 8 }}>{p.a as string}</div>
        <div style={{ fontFamily: tema.maquina, fontSize: 40, color: tema.tinta, marginTop: 30 }}>CONCEPTO</div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 52, color: tema.tinta }}>{p.concepto as string}</div>
        <div style={{ position: 'absolute', right: 110, bottom: 40, fontFamily: tema.titulares, fontStyle: 'italic', fontSize: 80, color: '#1d3a8a', clipPath: `inset(0 ${100 - firma * 100}% 0 0)` }}>{p.firma as string}</div>
      </div>
      {p.texto && <div style={{ position: 'absolute', left: 60, right: 60, top: 900, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 64, color: tema.papel, opacity: ease(f, 12, 18) }}>{p.texto as string}</div>}
    </Oscuro>
  );
};
// Semáforo: condiciones que se encienden en verde una a una
const Semaforo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const cs = p.condiciones as string[];
  return (
    <Oscuro tema={tema}>
      <div style={{ position: 'absolute', left: 80, top: 200, width: 200, height: 160 * cs.length + 40, background: '#151515', borderRadius: 40, border: '8px solid #333' }}>
        {cs.map((_, i) => { const on = f > 4 + i * 9; return <div key={i} style={{ position: 'absolute', left: 40, top: 40 + i * 160, width: 120, height: 120, borderRadius: 60, background: on ? '#30A46C' : '#2a2a2a', boxShadow: on ? '0 0 40px #30A46C' : 'none' }} />; })}
      </div>
      {cs.map((c, i) => <div key={c} style={{ position: 'absolute', left: 330, right: 60, top: 230 + i * 160, minHeight: 120, display: 'flex', alignItems: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 52, lineHeight: 1.05, color: tema.papel, opacity: ease(f, 4 + i * 9, 10 + i * 9) }}>{c}</div>)}
      <div style={{ position: 'absolute', left: 60, right: 60, top: 300 + 160 * cs.length, textAlign: 'center', fontFamily: tema.maquina, fontSize: 44, color: tema.suave, opacity: ease(f, 6, 12) }}>{p.sub as string}</div>
    </Oscuro>
  );
};

// ——— Repertorio carretera (20-12, CO₂ de los coches) ———
// Surtidor: surtidor de gasolina con pantalla LED que cuenta hasta un año y una pregunta
const Surtidor: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const y = Math.round(interpolate(f, [0, 18], [p.desde as number, p.hasta as number], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <rect x={300} y={240} width={420} height={760} rx={30} fill="#c8352b" stroke="#7d1d17" strokeWidth={10} />
        <rect x={340} y={290} width={340} height={200} rx={12} fill="#050607" />
        <rect x={720} y={420} width={60} height={30} fill="#333" /><path d="M780 435 Q880 450 860 700 L860 820" stroke="#222" strokeWidth={24} fill="none" />
        <rect x={830} y={800} width={60} height={110} rx={10} fill="#444" />
        <rect x={360} y={560} width={300} height={70} rx={8} fill={tema.papel} opacity={0.9} />
        <rect x={260} y={990} width={500} height={40} fill="#333" />
      </svg>
      <div style={{ position: 'absolute', left: 340, top: 320, width: 340, textAlign: 'center' }}><Led v={y} tam={130} color={tema.acento} /></div>
      <div style={{ position: 'absolute', left: 360, top: 568, width: 300, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 48, color: tema.tinta }}>{p.etiqueta as string}</div>
      {p.texto && <div style={{ position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 300, color: '#fff', opacity: ease(f, 14, 20), textShadow: '0 10px 40px rgba(0,0,0,.6)' }}>{p.texto as string}</div>}
    </Oscuro>
  );
};
// Anillo: un anillo de porcentaje que pasa de un valor a otro y deja ver el hueco
const Anillo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const a = p.de as number, b = p.a as number; const v = interpolate(f, [8, 22], [a, b], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const R = 280, C = 2 * Math.PI * R;
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <circle cx={540} cy={580} r={R} fill="none" stroke={tema.centro} strokeWidth={70} />
        <circle cx={540} cy={580} r={R} fill="none" stroke={tema.acento} strokeWidth={70} strokeDasharray={`${C * v / 100} ${C}`} transform="rotate(-90 540 580)" />
        {v < 99.5 && <circle cx={540} cy={580} r={R} fill="none" stroke="#E5484D" strokeWidth={70} strokeDasharray={`${C * (100 - v) / 100} ${C}`} strokeDashoffset={-C * v / 100} transform="rotate(-90 540 580)" opacity={0.9} />}
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center' }}><Led v={`${Math.round(v)} %`} tam={170} color={tema.papel} /></div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 940, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 58, color: tema.papel, opacity: ease(f, 4, 10) }}>{p.texto as string}</div>
    </Oscuro>
  );
};
// Matrícula: placas de matrícula que caen y se apilan
const Matricula: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const ls = (p.placas as string[]) || ['2036 KLM', '2037 NPR', '2038 STV'];
  return (
    <Oscuro tema={tema}>
      {ls.map((l, i) => { const y = interpolate(f, [i * 5, i * 5 + 10], [-500, 0], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
        return <div key={l} style={{ position: 'absolute', left: 150, top: 260 + i * 190 + y, width: 780, height: 160, background: '#f7f7f2', border: '8px solid #111', borderRadius: 16, display: 'flex', alignItems: 'center', transform: `rotate(${(i - 1) * 3}deg)` }}>
          <div style={{ width: 90, height: '100%', background: '#1e3faa', color: '#f2c94c', fontFamily: 'Outfit', fontWeight: 800, fontSize: 40, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 14, boxSizing: 'border-box' }}>E</div>
          <div style={{ flex: 1, textAlign: 'center', fontFamily: 'Geist Mono', fontWeight: 700, fontSize: 100, color: '#111', letterSpacing: '0.08em' }}>{l}</div></div>; })}
      <div style={{ position: 'absolute', left: 60, right: 60, top: 900, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 58, color: tema.papel, opacity: ease(f, 14, 20) }}>{p.texto as string}</div>
    </Oscuro>
  );
};
// Multiplica: un coche eléctrico pequeño con la medida y la insignia ×1,4
const Multiplica: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const x = interpolate(f, [0, 12], [-700, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <g transform={`translate(${x} 0)`}>
          <path d="M220 640 Q260 520 380 500 L640 500 Q740 510 800 600 L860 620 Q880 690 860 720 L220 720 Z" fill={tema.acento} />
          <path d="M400 520 L620 520 Q690 530 730 600 L380 600 Z" fill="#cfeee0" />
          <circle cx={350} cy={730} r={62} fill="#111" /><circle cx={350} cy={730} r={26} fill="#777" />
          <circle cx={740} cy={730} r={62} fill="#111" /><circle cx={740} cy={730} r={26} fill="#777" />
          <text x={540} y={680} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={60} fill="#0b3b25">⚡</text>
        </g>
        <line x1={220} y1={850} x2={860} y2={850} stroke={tema.papel} strokeWidth={6} opacity={ease(f, 10, 14)} /><line x1={220} y1={830} x2={220} y2={870} stroke={tema.papel} strokeWidth={6} opacity={ease(f, 10, 14)} /><line x1={860} y1={830} x2={860} y2={870} stroke={tema.papel} strokeWidth={6} opacity={ease(f, 10, 14)} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: tema.maquina, fontSize: 46, color: tema.papel, opacity: ease(f, 10, 14) }}>{p.medida as string}</div>
      <div style={{ position: 'absolute', left: 700, top: 260, width: 300, height: 300, borderRadius: 150, background: '#fff', border: `12px solid ${tema.acento}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${interpolate(f, [12, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) })}) rotate(-10deg)` }}><span style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 110, color: '#0b3b25' }}>{p.factor as string}</span></div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 980, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 56, color: tema.papel, opacity: ease(f, 16, 22) }}>{p.texto as string}</div>
    </Oscuro>
  );
};
// Escaños: hemiciclo de puntos que se colorean según el voto, con los totales
const Escanos: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const [si, no, abs] = p.votos as [number, number, number]; const tot = si + no + abs; const filas = 9;
  const pts: [number, number][] = []; for (let r = 0; r < filas; r++) { const rad = 200 + r * 32; const n = Math.round(tot * rad / (filas * 360)); for (let k = 0; k < n; k++) { const a = Math.PI * (k / (n - 1)); pts.push([540 - Math.cos(a) * rad, 720 - Math.sin(a) * rad]); } }
  pts.sort((a, b) => Math.atan2(720 - a[1], 540 - a[0]) - Math.atan2(720 - b[1], 540 - b[0]));
  const lit = Math.round(interpolate(f, [2, 24], [0, pts.length], clamp));
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {pts.map(([x, y], i) => { const fr = i / pts.length; const c = fr < si / tot ? '#30A46C' : fr < (si + no) / tot ? '#E5484D' : tema.suave; return <circle key={i} cx={x} cy={y} r={9} fill={i < lit ? c : tema.centro} />; })}
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'space-around', opacity: ease(f, 16, 22) }}>
        {[[si, 'sí', '#30A46C'], [no, 'no', '#E5484D'], [abs, 'abst.', tema.suave]].map(([v, l, c]) => <div key={l as string} style={{ textAlign: 'center' }}><Led v={v as number} tam={100} color={c as string} /><div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 48, color: tema.papel }}>{l as string}</div></div>)}
      </div>
    </Oscuro>
  );
};
// Valla: valla de obras «aún no es ley» con el siguiente paso en una señal
const Valla: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const k = ease(f, 0, 10);
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <g transform={`translate(0 ${(1 - k) * 400})`}>
          <rect x={120} y={480} width={840} height={150} fill="#fff" />
          {Array.from({ length: 8 }).map((_, i) => <polygon key={i} points={`${120 + i * 120},480 ${180 + i * 120},480 ${120 + i * 120 + 60 - 120},630 ${120 + i * 120 - 120},630`} fill="#E5484D" />)}
          <rect x={120} y={480} width={840} height={150} fill="none" stroke="#111" strokeWidth={6} />
          <rect x={200} y={630} width={30} height={300} fill="#ddd" /><rect x={850} y={630} width={30} height={300} fill="#ddd" />
        </g>
        <circle cx={160} cy={440} r={30} fill="#FFB020" opacity={Math.floor(f / 6) % 2 ? 1 : 0.3} /><circle cx={920} cy={440} r={30} fill="#FFB020" opacity={Math.floor(f / 6) % 2 ? 0.3 : 1} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 110, color: tema.papel, opacity: k }}>{p.texto as string}</div>
      <div style={{ position: 'absolute', left: 140, right: 140, top: 960, padding: '20px 0', textAlign: 'center', background: '#1f6f43', border: '6px solid #fff', borderRadius: 14, fontFamily: 'Outfit', fontWeight: 800, fontSize: 52, color: '#fff', opacity: ease(f, 10, 16) }}>{p.siguiente as string}</div>
    </Oscuro>
  );
};


// ——— Repertorio «La silla vacía» (18-12, BCE reconstruido): escenas claras, no iconos ———
const MARMOL = 'linear-gradient(180deg,#F4F0E7 0%,#E9E3D6 55%,#DCD4C3 100%)';
// Silla de despacho vista de frente (o de espaldas) con placa opcional
const SillaSVG: React.FC<{ x: number; y: number; s?: number; color?: string; luz?: number; espaldas?: boolean; giro?: number }> = ({ x, y, s = 1, color = '#2d4a42', luz = 0, espaldas = false, giro = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.15, Math.abs(Math.cos(giro * Math.PI / 180)))} ${s})`}>
    {luz > 0 && <ellipse cx={0} cy={-60} rx={150} ry={190} fill="#F7D774" opacity={0.45 * luz} />}
    <rect x={-70} y={-200} width={140} height={170} rx={30} fill={color} />
    {!espaldas && <rect x={-52} y={-182} width={104} height={130} rx={22} fill="#ffffff" opacity={0.12} />}
    <rect x={-85} y={-35} width={170} height={36} rx={12} fill={color} />
    <rect x={-8} y={0} width={16} height={60} fill="#4b4b4b" />
    <path d="M-60 70 L60 70" stroke="#4b4b4b" strokeWidth={12} strokeLinecap="round" />
  </g>
);
const Recibo: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'quieto';
  const base = 742; const fin = modo === 'sube' ? 861 : modo === 'baja' ? 668 : base;
  const ini = modo === 'baja' ? 861 : base;
  const v = p.fijo ? fin : Math.round(interpolate(f, [6, 30], [ini, fin], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  const z = p.zoom ? interpolate(f, [0, 50], [1.7, 1.95], clamp) : interpolate(f, [0, 50], [1.08, 1.18], clamp);
  const parp = modo === 'quieto' ? 0.55 + 0.45 * Math.abs(Math.sin(f / 4)) : 1;
  const col = modo === 'sube' ? '#C62828' : modo === 'baja' ? '#1E8E4E' : '#1d2a26';
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(160deg,#D9B98C,#C29A68)' }}>
      {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: i * 220 + 40, height: 3, background: 'rgba(90,60,30,.18)' }} />)}
      <AbsoluteFill style={{ transform: `scale(${z}) rotate(-4deg)`, transformOrigin: p.zoom ? '420px 960px' : '540px 960px' }}>
        <div style={{ position: 'absolute', left: 620, top: 160, width: 230, height: 230, borderRadius: 115, background: '#F4F1EA', boxShadow: '0 16px 30px rgba(0,0,0,.25)' }}><div style={{ margin: 35, width: 160, height: 160, borderRadius: 80, background: '#6B4A2E' }} /></div>
        <div style={{ position: 'absolute', left: 150, top: 380, width: 720, height: 780, background: '#FFFDF7', boxShadow: '0 30px 60px rgba(0,0,0,.3)', padding: 50, boxSizing: 'border-box', color: '#1d2a26' }}>
          <div style={{ ...mono(tema), fontSize: 30, borderBottom: '3px solid #1d2a26', paddingBottom: 12 }}>BANCO · RECIBO DE PRÉSTAMO</div>
          {['Tipo: variable (Euríbor + diferencial)', 'Capital pendiente', 'Plazo restante'].map((l) => <div key={l} style={{ ...mono(tema), fontSize: 30, marginTop: 30, borderBottom: '2px dotted #9c917c', paddingBottom: 8 }}>{l}</div>)}
          <div style={{ ...mono(tema), fontSize: 34, marginTop: 60 }}>CUOTA MENSUAL</div>
          <div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 170, color: col, opacity: parp, lineHeight: 1.1 }}>{v} €</div>
          {modo !== 'quieto' && <div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 90, color: col, position: 'absolute', right: 60, top: 520, opacity: ease(f, 10, 16) }}>{modo === 'sube' ? '▲' : '▼'}</div>}
          <div style={{ ...mono(tema), fontSize: 22, marginTop: 20, color: '#8a8270' }}>Cifras de ejemplo</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
// Ventana: de la cocina a una sala de mármol lejana; la cámara empuja a través del cristal
const Ventana: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const z = interpolate(f, [0, 40], [1, 3.2], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: '#E8DCC6', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: '540px 640px' }}>
        <div style={{ position: 'absolute', left: 190, top: 250, width: 700, height: 800, background: 'linear-gradient(#BFD9EA,#EAF2F6)', border: '30px solid #FBF8F1', boxShadow: 'inset 0 0 0 6px #d8cfbf' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 220, background: '#B9C4B0' }} />
          <svg width={640} height={740} style={{ position: 'absolute', left: 0, top: 0 }}>
            <rect x={240} y={260} width={160} height={330} fill="#EFEAE0" stroke="#b7ad9a" strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={256 + i * 28} y={300} width={14} height={260} fill="#d4ccbc" />)}
            <polygon points="230,262 320,215 410,262" fill="#E3DDD0" stroke="#b7ad9a" strokeWidth={4} />
            <text x={320} y={250} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={30} fill="#B8902F">€</text>
          </svg>
          <div style={{ position: 'absolute', left: 337, top: 0, width: 26, height: '100%', background: '#FBF8F1' }} />
        </div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 52, letterSpacing: '0.2em', color: '#1d2a26', opacity: ease(f, 6, 12) * (1 - ease(f, 34, 40)) }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
// Sillas: la sala de mármol con la mesa y la silla presidencial. Modos: vacia, placa (i), gira, general, consejo, arriba, llena
const Sillas: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'vacia';
  const placas: [string, string][] = [['🇳🇱', 'Países Bajos'], ['🇫🇷', 'Francia'], ['🇮🇹', 'Italia'], ['🇫🇷', 'Francia']];
  if (modo === 'placa') {
    const i = p.i as number; const [b, n] = placas[i]; const k = ease(f, 0, 5);
    return (
      <AbsoluteFill style={{ background: MARMOL }}>
        <svg width={1080} height={1920} style={{ position: 'absolute' }}><SillaSVG x={540} y={760} s={2.2} luz={k * (1 - ease(f, 12, 18))} color="#3b5a51" /></svg>
        <div style={{ position: 'absolute', left: 240, right: 240, top: 930, background: '#B8902F', borderRadius: 10, padding: '18px 0', textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 64, color: '#FFFDF7', transform: `translateY(${(1 - k) * 40}px)`, opacity: k }}>{b} {n}</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 46, color: '#5E7D72' }}>{['1998', '2003', '2011', '2019'][i]}</div>
      </AbsoluteFill>
    );
  }
  if (modo === 'gira') {
    const g = interpolate(f, [2, 16], [180, 0], { ...clamp, easing: Easing.out(Easing.cubic) }); const k = ease(f, 14, 22);
    return (
      <AbsoluteFill style={{ background: MARMOL }}>
        <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 40%, rgba(247,215,116,.75), transparent 55%)', opacity: k }} />
        <svg width={1080} height={1920} style={{ position: 'absolute' }}><SillaSVG x={540} y={900} s={2.2} giro={g} espaldas={g > 90} color="#24433b" luz={k} /></svg>
        <div style={{ position: 'absolute', left: 200, right: 200, top: 1050, background: '#B8902F', borderRadius: 10, padding: '18px 0', textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 70, color: '#FFFDF7', opacity: k, transform: `scale(${ease(f, 14, 22, 1.3, 1)})` }}>🇪🇸 España</div>
        <div style={{ position: 'absolute', left: 40, right: 40, top: 300, textAlign: 'center', fontFamily: 'Instrument Serif', fontSize: 104, lineHeight: 1, color: '#1d2a26', opacity: ease(f, 20, 28) }}>Pablo Hernández de Cos</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 405, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 44, color: '#5E7D72', opacity: ease(f, 24, 30) }}>desde febrero de 2027</div>
      </AbsoluteFill>
    );
  }
  // Mesa larga en perspectiva
  const n = 10; const cons = modo === 'consejo'; const llena = modo === 'llena' || modo === 'arriba' || cons;
  const zoom = modo === 'arriba' ? interpolate(f, [0, 60], [1, 1.25], clamp) : modo === 'general' ? interpolate(f, [0, 60], [1.15, 1], clamp) : modo === 'vacia' ? interpolate(f, [0, 100], [1, 1.22], clamp) : 1;
  const luzPres = modo === 'vacia' ? 0 : llena ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: MARMOL, overflow: 'hidden' }}>
      {modo === 'llena' && <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 30%, rgba(247,215,116,.6), transparent 60%)', opacity: ease(f, 0, 20) }} />}
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        {(modo === 'general' || modo === 'vacia') && <div style={{ position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: 'Instrument Serif', fontSize: 260, color: '#B8902F', opacity: modo === 'general' ? 0.9 : 0.25 }}>€</div>}
        <svg width={1080} height={1920} style={{ position: 'absolute' }}>
          <polygon points="420,560 660,560 900,1180 180,1180" fill="#6B4A2E" />
          <polygon points="420,560 660,560 670,575 410,575" fill="#8a6440" />
          {Array.from({ length: n }).map((_, i) => { const t = (i % 5) / 4; const izq = i < 5; const y = 600 + t * 520; const x = izq ? 400 - t * 250 : 680 + t * 250; const on = cons ? ease(f, 4 + (4 - (i % 5)) * 3, 10 + (4 - (i % 5)) * 3) : llena ? 1 : 0;
            return <SillaSVG key={i} x={x} y={y} s={0.45 + t * 0.5} color="#3b5a51" luz={on * 0.8} />; })}
          <SillaSVG x={540} y={540} s={0.75} color="#24433b" espaldas={modo === 'vacia'} luz={luzPres} />
        </svg>
        {modo === 'llena' && <div style={{ position: 'absolute', left: 390, right: 390, top: 590, background: '#B8902F', borderRadius: 8, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 40, color: '#fff', padding: '6px 0', opacity: ease(f, 6, 14) }}>🇪🇸</div>}
      </AbsoluteFill>
      {p.texto && <div style={{ position: 'absolute', left: 60, right: 60, top: 240, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 52, letterSpacing: '0.12em', color: '#1d2a26', opacity: ease(f, 4, 10) }}>{p.texto as string}</div>}
    </AbsoluteFill>
  );
};
// Martillo: mazo de presidencia que golpea una placa
const Martillo: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const a = interpolate(f, [0, 7, 9, 14], [-50, 8, 0, 0], { ...clamp, easing: Easing.in(Easing.quad) }); const golpe = f >= 7 && f < 12;
  return (
    <AbsoluteFill style={{ background: MARMOL }}>
      <Temblor desde={7} fuerza={26}>
        <div style={{ position: 'absolute', left: 140, right: 140, top: 820, height: 120, background: '#6B4A2E', borderRadius: 14, boxShadow: '0 20px 40px rgba(0,0,0,.25)' }} />
        <div style={{ position: 'absolute', left: 230, right: 230, top: 760, height: 80, background: '#B8902F', borderRadius: 8, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 48, lineHeight: '80px', color: '#FFFDF7', letterSpacing: '0.08em' }}>{p.texto as string}</div>
        <svg width={1080} height={1920} style={{ position: 'absolute' }}>
          <g transform={`rotate(${a} 880 760)`}><rect x={450} y={600} width={420} height={36} rx={18} fill="#5a3b22" /><rect x={360} y={540} width={150} height={150} rx={26} fill="#4a2f1a" /></g>
          {golpe && [0, 1, 2, 3, 4].map((i) => <line key={i} x1={435 + (i - 2) * 60} y1={740} x2={435 + (i - 2) * 110} y2={660} stroke="#B8902F" strokeWidth={8} strokeLinecap="round" />)}
        </svg>
      </Temblor>
    </AbsoluteFill>
  );
};
// Hojas: calendario de pared que pasa los años de un mandato
const Hojas: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const d = p.desde as number, n = p.años as number; const prog = interpolate(f, [2, 40], [0, n], { ...clamp, easing: Easing.inOut(Easing.quad) }); const y = d + Math.floor(prog); const fr = prog % 1;
  return (
    <AbsoluteFill style={{ background: '#F1ECE1' }}>
      <div style={{ position: 'absolute', left: 520, top: 170, width: 40, height: 40, borderRadius: 20, background: '#7a6a55' }} />
      <div style={{ position: 'absolute', left: 190, top: 220, width: 700, height: 740, background: '#FFFDF7', boxShadow: '0 30px 60px rgba(0,0,0,.2)', borderTop: '70px solid #24433b' }}>
        <div style={{ textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 250, color: '#1d2a26', lineHeight: '560px' }}>{Math.min(y, d + n)}</div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 60, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 40, color: '#5E7D72' }}>{p.texto as string}</div>
        {y < d + n && <div style={{ position: 'absolute', left: 0, top: 0, width: 700, height: 670, background: '#FBF7EE', transformOrigin: '350px 0', transform: `perspective(1600px) rotateX(${fr * 110}deg)`, opacity: 1 - fr * 0.6, boxShadow: '0 10px 30px rgba(0,0,0,.15)', textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 250, color: '#1d2a26', lineHeight: '560px' }}>{y}</div>}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1020, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 90, color: '#B8902F', opacity: ease(f, 36, 44), transform: `scale(${ease(f, 36, 44, 1.4, 1)})` }}>{p.sello as string}</div>
    </AbsoluteFill>
  );
};
// Sobre: el recibo se dobla y entra en un sobre listo para enviar
const SobreEnvio: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const k = ease(f, 2, 16); const sale = ease(f, 48, 60);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(160deg,#D9B98C,#C29A68)' }}>
      <div style={{ position: 'absolute', left: 190, top: 380, width: 700, height: 460, transform: `translate(${sale * 900}px, ${-sale * 300}px) rotate(${-sale * 18}deg)` }}>
        <div style={{ position: 'absolute', left: 60, top: -300 + k * 280, width: 580, height: 420, background: '#FFFDF7', boxShadow: '0 10px 20px rgba(0,0,0,.2)', fontFamily: 'Geist Mono', fontSize: 30, padding: 30, boxSizing: 'border-box', color: '#1d2a26' }}>CUOTA MENSUAL</div>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 700, height: 460, background: '#F4EEDF', boxShadow: '0 30px 50px rgba(0,0,0,.3)' }} />
        <svg width={700} height={460} style={{ position: 'absolute', left: 0, top: 0 }}><polyline points="0,0 350,250 700,0" fill="none" stroke="#c9bfa8" strokeWidth={6} /></svg>
        <div style={{ position: 'absolute', right: 40, top: 30, width: 90, height: 110, border: '4px dashed #B8902F', fontSize: 60, textAlign: 'center', lineHeight: '110px' }}>✈️</div>
      </div>
    </AbsoluteFill>
  );
};


// ——— Repertorio «El país que no pagó» (19-12, Francovich reconstruido): nave fría → sala cálida ———
const FRIO = 'linear-gradient(180deg,#E3E7E8 0%,#CFD5D7 60%,#B9C0C2 100%)';
const CALIDO = 'radial-gradient(ellipse at 50% 30%,#FFF1D6 0%,#F0D9B0 55%,#D8B985 100%)';
const HuchaSVG: React.FC<{ x: number; y: number; s?: number; color?: string; vacia?: boolean }> = ({ x, y, s = 1, color = '#E8A0A8', vacia = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={vacia ? 'none' : color} stroke={vacia ? '#ffffff' : '#9c5a63'} strokeWidth={vacia ? 8 : 5} strokeDasharray={vacia ? '24 16' : undefined}>
    <ellipse cx={0} cy={0} rx={170} ry={120} /><circle cx={150} cy={-10} r={45} /><rect x={-110} y={90} width={40} height={60} rx={10} /><rect x={60} y={90} width={40} height={60} rx={10} />
    <polygon points="-60,-110 -20,-170 10,-112" /><rect x={-40} y={-128} width={90} height={14} rx={7} fill={vacia ? 'none' : '#7a3d45'} />
  </g>
);
const Persiana: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const b = interpolate(f, [2, 12], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill style={{ background: FRIO }}>
      <Temblor desde={12} fuerza={20}>
        <div style={{ position: 'absolute', left: 90, right: 90, top: 260, height: 900, background: '#A9A39A', boxShadow: 'inset 0 -30px 60px rgba(0,0,0,.15)' }} />
        <div style={{ position: 'absolute', left: 200, right: 200, top: 300, height: 90, background: '#F2EFE8', border: '6px solid #6e6a62' }} />
        <div style={{ position: 'absolute', left: 200, width: 680, top: 460, height: 700, background: '#2b2b2b' }} />
        <div style={{ position: 'absolute', left: 200, width: 680, top: 460, height: 700 * b, background: 'repeating-linear-gradient(180deg,#8d939a 0 34px,#6f757c 34px 40px)', boxShadow: '0 10px 20px rgba(0,0,0,.3)' }} />
        <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}><g transform={`translate(560 ${460 + 700 * b - 30})`}><rect x={-60} y={0} width={120} height={26} rx={10} fill="#4b5056" /><path d="M-70 -10 C-60 -60 -20 -80 20 -70 L60 -60 C80 -50 80 -20 60 -10 L40 10 L-60 10 Z" fill="#E0B597" /><path d="M-40 -60 C-60 -160 -80 -260 -90 -420 L10 -420 C20 -260 30 -150 40 -64Z" fill="#3c4a57" /></g></svg>
        {f > 12 && Array.from({ length: 10 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: 200 + rnd(i) * 680, top: 1130 - (f - 12) * (2 + rnd(i + 3) * 4), width: 60, height: 60, borderRadius: 30, background: '#d9d4ca', opacity: Math.max(0, 0.7 - (f - 12) / 20) }} />)}
      </Temblor>
    </AbsoluteFill>
  );
};
const NominaCerca: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const z = interpolate(f, [0, 60], [1.05, 1.18], clamp); const s2 = p.sello2 as string | undefined;
  return (
    <AbsoluteFill style={{ background: FRIO, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${z}) rotate(3deg)` }}>
        <div style={{ position: 'absolute', left: 120, top: 260, width: 840, height: 900, background: '#FBF8F1', boxShadow: '0 30px 60px rgba(0,0,0,.25)', padding: 50, boxSizing: 'border-box', color: '#1c1714' }}>
          <div style={{ ...mono(tema), fontSize: 40, borderBottom: '4px solid #1c1714', paddingBottom: 12 }}>BUSTA PAGA · NÓMINA</div>
          {['Salario base', 'Horas extra', 'Retenciones'].map((l) => <div key={l} style={{ ...mono(tema), fontSize: 36, marginTop: 34, borderBottom: '2px dotted #998', paddingBottom: 8 }}>{l}</div>)}
          <div style={{ ...mono(tema), fontSize: 44, marginTop: 60, fontWeight: 700 }}>TOTAL A COBRAR</div>
          <div style={{ position: 'absolute', left: 150, top: 470, transform: `rotate(-14deg) scale(${interpolate(f, [3, 8], [2.2, 1], clamp)})`, opacity: f < 3 ? 0 : 0.9, border: '12px solid #C0392B', color: '#C0392B', fontFamily: 'Outfit', fontWeight: 900, fontSize: 108, padding: '0 30px', mixBlendMode: 'multiply' }}>IMPAGADA</div>
          {s2 && <div style={{ position: 'absolute', right: 60, top: 660, transform: `rotate(8deg) scale(${interpolate(f, [16, 21], [2.2, 1], clamp)})`, opacity: f < 16 ? 0 : 0.92, border: '10px solid #1F5FA8', color: '#1F5FA8', fontFamily: 'Outfit', fontWeight: 900, fontSize: 92, padding: '0 24px', mixBlendMode: 'multiply' }}>{s2}</div>}
        </div>
        <svg width={1080} height={1920} style={{ position: 'absolute' }}><path d="M0 1250 C120 1150 260 1120 330 1060 L380 1100 C320 1200 200 1300 0 1400Z" fill="#c99b7a" /></svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const Alquiler: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const x = interpolate(f, [2, 16], [-200, 330], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: '#D8D2C6' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 760, background: '#8C6E4E' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 760, height: 18, background: '#2a2018' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 778, bottom: 0, background: 'repeating-linear-gradient(90deg,#C9B08A 0 180px,#BFA47C 180px 184px)' }} />
      <div style={{ position: 'absolute', left: x, top: 800, width: 460, height: 280, background: '#F7F3EA', boxShadow: '0 12px 24px rgba(0,0,0,.25)', transform: 'rotate(-8deg)', fontFamily: 'Geist Mono', fontSize: 40, color: '#1c1714', padding: 30, boxSizing: 'border-box' }}>AFFITTO · ALQUILER<div style={{ marginTop: 40, fontFamily: 'Outfit', fontWeight: 900, fontSize: 60, color: '#C0392B' }}>VENCE</div></div>
    </AbsoluteFill>
  );
};
const Trabajador: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#B7BEC2,#9AA2A7)' }}>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 300, height: 800, background: 'repeating-linear-gradient(180deg,#8d939a 0 34px,#6f757c 34px 40px)' }} />
      {Array.from({ length: 40 }).map((_, i) => <div key={i} style={{ position: 'absolute', left: rnd(i) * 1080, top: ((f * 38 + rnd(i + 9) * 1900) % 1900) - 100, width: 3, height: 70, background: 'rgba(255,255,255,.55)', transform: 'rotate(12deg)' }} />)}
      <svg width={1080} height={1920} style={{ position: 'absolute', transform: `translateX(${interpolate(f, [0, 60], [20, -20], clamp)}px)` }}>
        <circle cx={540} cy={760} r={80} fill="#2b2622" /><path d="M380 1200 C390 950 450 860 540 850 C630 860 690 950 700 1200Z" fill="#2b2622" />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 52, letterSpacing: '0.25em', color: '#1c1714', opacity: ease(f, 4, 10) }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
const Carpeta: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const modo = p.modo as string; const ab = modo === 'cerrada' ? 0 : ease(f, 2, 12);
  const contenido = () => {
    if (modo === 'directiva') return (<>
      <svg width={600} height={420} style={{ position: 'absolute', left: 60, top: 40 }}>
        {Array.from({ length: 12 }).map((_, i) => { const a = i * Math.PI / 6; return <text key={i} x={120 + Math.cos(a) * 80} y={130 + Math.sin(a) * 80} fontSize={34} fill="#D9A400" textAnchor="middle">★</text>; })}
        <HuchaSVG x={420} y={150} s={0.6 * ease(f, 10, 18)} />
      </svg>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 400, fontFamily: 'Geist Mono', fontSize: 40, color: '#1c1714' }}>DIRECTIVA 80/987/CEE</div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 470, fontFamily: 'Outfit', fontWeight: 700, fontSize: 42, color: '#5b5247' }}>Fondo de garantía salarial</div>
    </>);
    if (modo === 'condena') return (<>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: 'absolute', left: 60, right: 60 + (i % 2) * 120, top: 80 + i * 60, height: 16, background: '#b7ad9a' }} />)}
      <div style={{ position: 'absolute', left: 80, top: 380, transform: `rotate(-10deg) scale(${interpolate(f, [10, 15], [2.2, 1], clamp)})`, opacity: f < 10 ? 0 : 0.92, border: '10px solid #C0392B', color: '#C0392B', fontFamily: 'Outfit', fontWeight: 900, fontSize: 84, padding: '0 24px', mixBlendMode: 'multiply' }}>INCUMPLE · 1989</div>
    </>);
    return <div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: 'Instrument Serif', fontSize: 120, color: '#1c1714' }}>¿?</div>;
  };
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#9DA6AA,#7F888C)' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 700, bottom: 0, background: '#6B5442' }} />
      <div style={{ position: 'absolute', left: 140, top: 340, width: 800, height: 640, background: '#FBF8F1', boxShadow: '0 20px 40px rgba(0,0,0,.3)', overflow: 'hidden' }}>{contenido()}</div>
      <div style={{ position: 'absolute', left: 140, top: 340, width: 800, height: 640, background: '#D9B36A', transformOrigin: '400px 0', transform: `perspective(1800px) rotateX(${ab * 175}deg)`, backfaceVisibility: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,.3)' }}>
        <div style={{ position: 'absolute', left: 60, top: 270, background: '#FBF8F1', padding: '14px 30px', fontFamily: 'Geist Mono', fontSize: 50, color: '#1c1714', border: '4px solid #1c1714' }}>PRUEBA {p.n as number}</div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 52, letterSpacing: '0.18em', color: '#1c1714', opacity: ease(f, 6, 12) }}>PRUEBA {p.n as number}</div>
    </AbsoluteFill>
  );
};
const Hueco: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame(); const pul = 0.6 + 0.4 * Math.abs(Math.sin(f / 6));
  if (p.llena) return (
    <AbsoluteFill style={{ background: FRIO }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><HuchaSVG x={540} y={760} s={1.7} />
        {Array.from({ length: 8 }).map((_, i) => { const t = f - i * 5; if (t < 0) return null; const y = Math.min(540, 120 + t * t * 2.2); return <g key={i} opacity={y >= 540 ? 0 : 1}><circle cx={555} cy={y} r={42} fill="#D9A441" stroke="#a8701f" strokeWidth={5} /><text x={555} y={y + 16} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={44} fill="#5a3a0a">€</text></g>; })}
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 48, letterSpacing: '0.12em', color: '#1c1714', opacity: ease(f, 4, 10) }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><Silueta id="380" x={540} y={140} w={560} h={960} fill="#3a322b" /><g opacity={pul}><HuchaSVG x={540} y={640} s={1.1} vacia /></g></svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 52, letterSpacing: '0.25em', color: '#F1E9DC', opacity: ease(f, 4, 10) }}>ITALIA</div>
    </Oscuro>
  );
};
const Arena: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const k = interpolate(f, [0, 36], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: FRIO }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <rect x={330} y={230} width={420} height={30} rx={10} fill="#6B5442" /><rect x={330} y={1060} width={420} height={30} rx={10} fill="#6B5442" />
        <path d="M370 260 L710 260 C710 470 560 600 548 660 L532 660 C520 600 370 470 370 260Z" fill="#ffffff" opacity={0.5} stroke="#7d8589" strokeWidth={6} />
        <path d="M532 660 C520 720 370 850 370 1060 L710 1060 C710 850 560 720 548 660Z" fill="#ffffff" opacity={0.5} stroke="#7d8589" strokeWidth={6} />
        <path d={`M${380 + 150 * k} ${300 + 330 * k} L${700 - 150 * k} ${300 + 330 * k} L548 650 L532 650Z`} fill="#D9A441" />
        <rect x={536} y={660} width={8} height={400} fill="#D9A441" opacity={k < 1 ? 1 : 0} />
        <path d={`M370 1060 L710 1060 L${540 + 150 * k} ${1060 - 260 * k} L${540 - 150 * k} ${1060 - 260 * k}Z`} fill="#D9A441" />
      </svg>
    </AbsoluteFill>
  );
};
const Porton: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const a = interpolate(f, [6, 40], [0, 62], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: '#8C8F8E' }}>
      <div style={{ position: 'absolute', left: 190, top: 160, width: 700, height: 1060, background: CALIDO, opacity: 0.4 + a / 100 }} />
      <div style={{ position: 'absolute', left: 190, top: 160, width: 700, height: 1060, background: 'repeating-linear-gradient(90deg,#5a3b22 0 116px,#4a2f1a 116px 120px)', transformOrigin: '0 50%', transform: `perspective(2000px) rotateY(${-a}deg)`, boxShadow: '0 0 40px rgba(0,0,0,.4)' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><circle cx={600 + a * 2} cy={990} r={38} fill="#1c1714" /><path d={`M${540 + a * 2} 1220 C${545 + a * 2} 1080 ${565 + a * 2} 1030 ${600 + a * 2} 1030 C${635 + a * 2} 1030 ${655 + a * 2} 1080 ${660 + a * 2} 1220Z`} fill="#1c1714" /></svg>
    </AbsoluteFill>
  );
};
const Demanda: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const pal = (p.texto as string).split(' ');
  return (
    <AbsoluteFill style={{ background: '#F4EEDF' }}>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 330, textAlign: 'center' }}>
        {pal.map((w, i) => { const t = 2 + i * 3; return <div key={i} style={{ display: 'inline-block', margin: '0 18px', fontFamily: 'Instrument Serif', fontSize: w === 'contra' ? 80 : 130, fontStyle: w === 'contra' ? 'italic' : 'normal', color: w === 'contra' ? '#A3352E' : '#1c1714', transform: `scale(${interpolate(f, [t, t + 3], [1.8, 1], clamp)})`, opacity: f < t ? 0 : 1 }}>{w}</div>; })}
      </div>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 980, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 34, lineHeight: 1.4, color: '#6e6457', opacity: ease(f, 14, 20) }}>Pretura di Vicenza · Pretura di Bassano del Grappa</div>
    </AbsoluteFill>
  );
};
const Lacre: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const modo = p.modo as string;
  if (modo === 'sala') return (
    <AbsoluteFill style={{ background: CALIDO }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><rect x={140} y={860} width={800} height={260} fill="#6B4A2E" /><rect x={110} y={840} width={860} height={40} fill="#8a6440" />{[300, 540, 780].map((x) => <g key={x}><circle cx={x} cy={740} r={52} fill="#2b2119" /><path d={`M${x - 90} 860 C${x - 85} 790 ${x - 50} 770 ${x} 770 C${x + 50} 770 ${x + 85} 790 ${x + 90} 860Z`} fill="#2b2119" /></g>)}</svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: 'Instrument Serif', fontSize: 170, color: '#1c1714', opacity: ease(f, 2, 10), transform: `scale(${ease(f, 2, 12, 1.15, 1)})` }}>19-11-1991</div>
    </AbsoluteFill>
  );
  if (modo === 'lista') {
    const items = (p.items as string[]) || []; const at = (p.at as number[]) || [];
    return (
      <AbsoluteFill style={{ background: CALIDO, transform: p.zoom ? `scale(${interpolate(f, [0, 40], [1.12, 1.22], clamp)})` : undefined, transformOrigin: '420px 760px' }}>
        <div style={{ position: 'absolute', left: 110, top: 260, width: 700, height: 860, background: '#FFFBF2', boxShadow: '0 30px 60px rgba(80,50,20,.3)', padding: 60, boxSizing: 'border-box' }}>
          <div style={{ fontFamily: 'Geist Mono', fontSize: 38, color: '#6e6457', borderBottom: '3px solid #1c1714', paddingBottom: 12 }}>C-6/90 y C-9/90</div>
          {items.map((t, i) => { const on = f >= (at[i] || 0); return <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 30, marginTop: 70 }}><div style={{ width: 90, height: 90, border: '6px solid #1c1714', fontSize: 80, lineHeight: '84px', textAlign: 'center', color: '#1F7A4D', fontWeight: 900 }}>{on ? '✓' : ''}</div><div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 62, color: on ? '#1c1714' : '#b9ad98' }}>{t}</div></div>; })}
        </div>
      </AbsoluteFill>
    );
  }
  const y = interpolate(f, [0, 7], [-500, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: CALIDO }}>
      <Temblor desde={7} fuerza={24}>
        <div style={{ position: 'absolute', left: 160, top: 260, width: 760, height: 860, background: '#FFFBF2', boxShadow: '0 30px 60px rgba(80,50,20,.3)' }}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: 'absolute', left: 70, right: 70 + (i % 3) * 90, top: 90 + i * 70, height: 18, background: '#d6cbb6' }} />)}</div>
        <svg width={1080} height={1920} style={{ position: 'absolute' }}>
          <g transform={`translate(540 ${880 + Math.min(0, y)})`}><path d="M-150 0 C-160 -90 -90 -160 0 -150 C100 -165 165 -90 150 0 C160 95 90 160 0 150 C-95 165 -160 90 -150 0Z" fill="#A3352E" /><circle r={95} fill="none" stroke="#7d2420" strokeWidth={10} /><text y={22} textAnchor="middle" fontFamily="Instrument Serif" fontSize={70} fill="#7d2420">TJ</text></g>
          {y > -1 && f < 14 && [0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return <line key={i} x1={540 + Math.cos(a) * 190} y1={880 + Math.sin(a) * 190} x2={540 + Math.cos(a) * 250} y2={880 + Math.sin(a) * 250} stroke="#A3352E" strokeWidth={10} strokeLinecap="round" />; })}
        </svg>
      </Temblor>
    </AbsoluteFill>
  );
};
const FacturaEstado: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const y = interpolate(f, [6, 26], [260, 560], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const clip = Math.max(0, y - 560 + 40);
  return (
    <AbsoluteFill style={{ background: CALIDO }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><HuchaSVG x={540} y={800} s={1.6} /></svg>
      <div style={{ position: 'absolute', left: 350, top: y, width: 380, height: 300, background: '#FFFBF2', boxShadow: '0 10px 20px rgba(0,0,0,.2)', padding: 26, boxSizing: 'border-box', clipPath: `inset(0 0 ${clip}px 0)`, fontFamily: 'Geist Mono', fontSize: 34, color: '#1c1714' }}>FACTURA<div style={{ marginTop: 26, fontFamily: 'Outfit', fontWeight: 900, fontSize: 50, color: '#A3352E' }}>A: el Estado</div></div>
    </AbsoluteFill>
  );
};


// ——— Repertorio «Tu coche, en 2036» (20-12, CO₂ reconstruido): concesionario blanco, giro a oscuro ———
const SALA = 'linear-gradient(180deg,#FFFFFF 0%,#F1F2F4 60%,#DADDE2 100%)';
const CocheSVG: React.FC<{ x: number; y: number; s?: number; color?: string; placa?: string }> = ({ x, y, s = 1, color = '#3E5C76', placa }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300 40 L-280 -40 Q-260 -60 -200 -70 L-120 -140 Q-90 -160 0 -160 L110 -160 Q150 -160 190 -110 L240 -70 Q300 -60 310 -20 L310 40 Z" fill={color} />
    <path d="M-100 -130 L-20 -130 L-20 -75 L-170 -75 Z M10 -130 L100 -130 Q130 -130 160 -90 L175 -75 L10 -75 Z" fill="#cfe3f0" />
    <circle cx={-180} cy={45} r={58} fill="#1f2328" /><circle cx={-180} cy={45} r={26} fill="#9aa3ad" /><circle cx={190} cy={45} r={58} fill="#1f2328" /><circle cx={190} cy={45} r={26} fill="#9aa3ad" />
    {placa && <g><rect x={-60} y={-10} width={120} height={38} rx={4} fill="#fff" stroke="#1f2328" strokeWidth={3} /><rect x={-60} y={-10} width={18} height={38} fill="#1F4BA8" /><text x={8} y={18} textAnchor="middle" fontFamily="Geist Mono" fontSize={24} fontWeight={700} fill="#1f2328">{placa}</text></g>}
  </g>
);
const Llave: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'entra';
  const y = modo === 'entra' ? interpolate(f, [0, 10], [500, 0], { ...clamp, easing: Easing.out(Easing.back(1.2)) }) : 0;
  const z = modo === 'final' ? interpolate(f, [0, 90], [1, 1.25], clamp) : 1; const g = modo === 'gira' ? interpolate(f, [2, 18], [0, 75], clamp) : 0;
  return (
    <AbsoluteFill style={{ background: SALA, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 1000, height: 6, background: '#c9ccd2' }} />
        <svg width={1080} height={1920} style={{ position: 'absolute', transform: `translateY(${y}px)` }}>
          <g transform={`rotate(${-20 + g} 540 640)`}>
            <rect x={380} y={560} width={220} height={160} rx={60} fill="#22262b" /><circle cx={440} cy={640} r={22} fill="#3a4047" />
            <path d="M600 615 L860 615 L860 640 L830 640 L830 665 L800 665 L800 640 L770 640 L770 665 L600 665 Z" fill="#B9BEC5" />
          </g>
          <path d="M260 1100 C300 900 360 760 430 700 L520 740 C470 820 420 950 400 1100Z" fill="#E0B597" />
        </svg>
        <div style={{ position: 'absolute', left: 620, top: 300, transform: `rotate(10deg)`, background: '#FFE16A', padding: '16px 30px', fontFamily: 'Outfit', fontWeight: 900, fontSize: 70, color: '#1f2328', boxShadow: '0 10px 20px rgba(0,0,0,.15)' }}>{(p.etiqueta as string) || '2035'}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const Expositor: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const rompe = p.modo === 'rompe'; const sw = rompe ? 0 : Math.sin(f / 5) * 8 * Math.max(0, 1 - f / 40) + (f < 6 ? -30 + f * 5 : 0); const r = rompe ? ease(f, 2, 12) : 0;
  const cartel = (lado: number) => (
    <div style={{ position: 'absolute', left: 240, top: 270, width: 600, height: 300, background: '#C62828', clipPath: lado === 0 ? 'none' : lado < 0 ? 'polygon(0 0,52% 0,46% 35%,55% 65%,48% 100%,0 100%)' : 'polygon(52% 0,100% 0,100% 100%,48% 100%,55% 65%,46% 35%)', transformOrigin: '300px -100px', transform: `rotate(${sw}deg) translate(${lado * 260 * r}px, ${r * 500}px) rotate(${lado * 25 * r}deg)`, fontFamily: 'Outfit', fontWeight: 900, fontSize: 130, color: '#fff', textAlign: 'center', lineHeight: '300px' }}>FIN 2035</div>
  );
  return (
    <AbsoluteFill style={{ background: SALA }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1020, height: 6, background: '#c9ccd2' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><CocheSVG x={540} y={940} s={1.45} color="#7A3B2E" /><line x1={540} y1={0} x2={540} y2={130} stroke="#6b7078" strokeWidth={6} /></svg>
      {rompe && <div style={{ position: 'absolute', left: 260, top: 250, width: 560, height: 360, background: '#FBF8F1', border: '4px solid #1F4BA8', boxShadow: '0 20px 40px rgba(0,0,0,.2)', transform: `scale(${ease(f, 4, 14, 0.85, 1)})`, padding: 30, boxSizing: 'border-box' }}><div style={{ fontFamily: 'Geist Mono', fontSize: 34, color: '#1F4BA8' }}>PARLAMENTO EUROPEO</div><div style={{ fontFamily: 'Geist Mono', fontSize: 30, color: '#555', marginTop: 10 }}>Votación en el pleno</div><div style={{ marginTop: 40, display: 'flex', gap: 20 }}>{['SÍ', 'NO'].map((t, i) => <div key={t} style={{ width: 120, height: 100, border: '5px solid #1f2328', fontFamily: 'Outfit', fontWeight: 900, fontSize: 50, textAlign: 'center', lineHeight: '90px', color: i === 0 && f > 14 ? '#fff' : '#1f2328', background: i === 0 && f > 14 ? '#1F4BA8' : 'transparent' }}>{t}</div>)}</div></div>}
      {rompe ? <>{cartel(-1)}{cartel(1)}</> : cartel(0)}
    </AbsoluteFill>
  );
};
const Escape: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: SALA }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <rect x={0} y={700} width={560} height={420} fill="#7A3B2E" /><rect x={0} y={1080} width={1080} height={60} fill="#2b2f35" />
        <rect x={430} y={960} width={260} height={90} rx={45} fill="#9aa3ad" /><ellipse cx={690} cy={1005} rx={30} ry={45} fill="#3a4047" />
        {Array.from({ length: 7 }).map((_, i) => { const t = (f + i * 9) % 60; return <circle key={i} cx={720 + t * 5} cy={1000 - t * 6} r={30 + t * 1.6} fill="#9097a0" opacity={Math.max(0, 0.6 - t / 80)} />; })}
        <text x={820} y={560} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={120} fill="#6b7078" opacity={ease(f, 6, 14)}>CO₂</text>
      </svg>
    </AbsoluteFill>
  );
};
const Flota: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const baja = p.modo === 'baja'; const llena = baja ? 1 : ease(f, 2, 20); const k = baja ? ease(f, 4, 16) : 0;
  return (
    <AbsoluteFill style={{ background: '#FFFFFF' }}>
      <div style={{ position: 'absolute', left: 100, top: 360, width: 720, height: 120, border: '6px solid #1f2328', borderRadius: 20, overflow: 'hidden' }}>
        <div style={{ width: `${llena * (100 - 5 * k)}%`, height: '100%', background: '#C62828' }} />
      </div>
      {baja && <div style={{ position: 'absolute', left: 100 + 720 * 0.95, top: 366, width: 720 * 0.05 - 6, height: 108, background: '#C62828', transform: `translate(${-300 * k}px, ${360 * k}px) scale(${1 + 2.2 * k}, ${1 + 1.6 * k})`, transformOrigin: '0 0', borderRadius: 6 * k }} />}
      {baja && <div style={{ position: 'absolute', left: 515, top: 780, width: 110, height: 230, border: '8px solid #1f2328', opacity: ease(f, 14, 20) }}><div style={{ position: 'absolute', right: 12, top: 110, width: 16, height: 16, borderRadius: 8, background: '#1f2328' }} /></div>}
      <div style={{ position: 'absolute', left: 60, right: 230, top: 510, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 190, color: '#1f2328' }}>{baja ? Math.round(100 - 5 * k) : Math.round(100 * llena)} %</div>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 290, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 42, color: '#6b7078' }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
const PuertaCinco: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'abre';
  if (modo === 'abre') { const a = interpolate(f, [4, 30], [0, 55], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const z = interpolate(f, [0, 40], [1, 1.5], clamp);
    return (
      <AbsoluteFill style={{ background: '#FFFFFF', overflow: 'hidden' }}><AbsoluteFill style={{ transform: `scale(${z})` }}>
        <div style={{ position: 'absolute', left: 340, top: 360, width: 400, height: 780, background: 'linear-gradient(#cfe3f0,#eef5f9)' }} />
        <div style={{ position: 'absolute', left: 340, top: 360, width: 400, height: 780, background: '#C62828', transformOrigin: '0 50%', transform: `perspective(1600px) rotateY(${-a}deg)`, boxShadow: '0 0 30px rgba(0,0,0,.25)' }}><div style={{ position: 'absolute', right: 40, top: 380, width: 30, height: 30, borderRadius: 15, background: '#fff' }} /><div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 110, color: '#fff' }}>5 %</div></div>
      </AbsoluteFill></AbsoluteFill>);
  }
  const desfile = modo === 'desfile';
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#cfe3f0,#eef5f9 60%,#c9ccd2 60%)' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {desfile ? [0, 1, 2].map((i) => <CocheSVG key={i} x={-400 + ((f * 22 + i * 520) % 1900)} y={1100} s={0.9} color={['#3E5C76', '#7A3B2E', '#4E6B3A'][i]} />) : <CocheSVG x={540} y={1120} s={1.4} color="#3E5C76" placa={f > 6 ? '2036' : undefined} />}
      </svg>
      {!desfile && <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 120, color: '#1f2328', opacity: ease(f, 6, 12), transform: `scale(${ease(f, 6, 12, 1.4, 1)})` }}>2036</div>}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 44, color: '#3a4047' }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
const ContadorVotos: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const v = Math.round(interpolate(f, [0, 22], [0, p.n as number], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: '#FFFFFF' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 330, color: '#1F4BA8', letterSpacing: '-0.03em' }}>{v}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 64, color: '#1f2328' }}>{p.texto as string}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 870, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 46, color: '#6b7078', opacity: ease(f, 18, 26) }}>{p.sub as string}</div>
    </AbsoluteFill>
  );
};
const Obra: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const luz = ease(f, 0, 6); const on = Math.floor(f / 8) % 2 === 0;
  return (
    <AbsoluteFill style={{ background: `rgb(${Math.round(255 - 235 * luz)},${Math.round(255 - 232 * luz)},${Math.round(255 - 228 * luz)})` }}>
      <div style={{ position: 'absolute', left: 140, right: 140, top: 640, height: 160, background: 'repeating-linear-gradient(-45deg,#F2C200 0 70px,#1f2328 70px 140px)', transform: `translateY(${ease(f, 2, 10, -600, 0)}px)` }} />
      {[180, 860].map((x) => <div key={x} style={{ position: 'absolute', left: x, top: 800, width: 40, height: 360, background: '#9aa3ad' }} />)}
      {[200, 880].map((x, i) => <div key={x} style={{ position: 'absolute', left: x - 20, top: 570, width: 40, height: 40, borderRadius: 20, background: (on ? i === 0 : i === 1) ? '#FF8A00' : '#5a3a10', boxShadow: (on ? i === 0 : i === 1) ? '0 0 40px #FF8A00' : 'none' }} />)}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 100, color: '#F2F2EE', opacity: ease(f, 8, 14) }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
const Negocia: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const k = ease(f, 8, 40);
  const doc = (x: number, t: string, c: string) => <div style={{ position: 'absolute', left: x, top: 330, width: 400, height: 560, background: '#FBF8F1', boxShadow: '0 20px 40px rgba(0,0,0,.18)', padding: 30, boxSizing: 'border-box' }}><div style={{ fontFamily: 'Geist Mono', fontSize: 30, color: c, borderBottom: `3px solid ${c}`, paddingBottom: 10 }}>{t}</div>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ height: 14, background: '#cfc6b4', marginTop: 40, width: `${70 + rnd(i + x) * 30}%`, position: 'relative' }}>{x > 500 && i === 2 && <div style={{ position: 'absolute', left: 0, top: 4, height: 6, width: `${k * 100}%`, background: '#C62828' }} />}</div>)}</div>;
  return (
    <AbsoluteFill style={{ background: '#EEF0F2' }}>
      {doc(80, 'PARLAMENTO', '#1F4BA8')}{doc(600, 'GOBIERNOS', '#3a4047')}
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><g transform={`translate(${640 + 260 * k} 600) rotate(35)`}><rect x={-12} y={-140} width={24} height={160} rx={8} fill="#1f2328" /><polygon points="-12,20 12,20 0,50" fill="#C62828" /></g></svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 120, color: '#1f2328', opacity: ease(f, 4, 10) }}>⇄</div>
    </AbsoluteFill>
  );
};
const Etiqueta: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const k = interpolate(f, [4, 16], [0, 0.55], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: SALA }}>
      <div style={{ position: 'absolute', left: 190, top: 380, width: 700, height: 420, background: '#FFE16A', borderRadius: 30, boxShadow: '0 20px 40px rgba(0,0,0,.15)', transform: 'rotate(-6deg)', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 230, lineHeight: '420px', color: '#1f2328' }}>2035</div>
        <div style={{ position: 'absolute', left: 60, top: 200, height: 22, width: `${k * 100}%`, background: '#C62828', borderRadius: 11 }} />
        <div style={{ position: 'absolute', right: 40, top: -50, fontFamily: 'Instrument Serif', fontSize: 200, color: '#C62828', opacity: ease(f, 18, 26) }}>?</div>
      </div>
    </AbsoluteFill>
  );
};


// ——— Repertorio «Inmigración en la UE» (18-12, primer vídeo con las skills): terminal de llegadas, mar, carta y reglamento ———
const TERMINAL = 'linear-gradient(180deg,#F5F6F7 0%,#E6E9EC 70%,#D3D8DD 100%)';
const Solapa: React.FC<{ txt: string; f: number; d?: number; tam?: number; color?: string }> = ({ txt, f, d = 0, tam = 96, color = '#F2C14E' }) => (
  <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
    {txt.split('').map((ch, i) => { const t = f - d - i * 1.2; const gira = t < 6; const mostrado = gira ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.abs(Math.floor(t * 3 + i * 7)) % 36] : ch;
      return <div key={i} style={{ width: tam * 0.68, height: tam * 1.15, background: '#1b1e22', borderRadius: 8, fontFamily: 'Geist Mono', fontWeight: 700, fontSize: tam, lineHeight: `${tam * 1.15}px`, textAlign: 'center', color: ch === ' ' && !gira ? 'transparent' : color, position: 'relative', boxShadow: 'inset 0 -4px 0 rgba(0,0,0,.4)' }}>{ch === ' ' && !gira ? '·' : mostrado}<div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 3, background: '#000' }} /></div>; })}
  </div>
);
const Paleta: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const filas = (p.filas as string[]) || []; const mano = p.mano as boolean;
  return (
    <AbsoluteFill style={{ background: TERMINAL }}>
      <div style={{ position: 'absolute', left: 70, right: 70, top: 330, padding: '40px 20px', background: '#2a2e33', borderRadius: 20, boxShadow: '0 30px 60px rgba(0,0,0,.25)' }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 34, color: '#9aa3ad', textAlign: 'center', letterSpacing: '0.3em', marginBottom: 26 }}>{p.cabecera as string}</div>
        {filas.map((t, i) => <div key={i} style={{ marginTop: i ? 20 : 0 }}><Solapa txt={t} f={f} d={i * 6} tam={i === 0 ? 110 : 60} color={i === 0 ? '#F2C14E' : '#E9ECEF'} /></div>)}
      </div>
      {mano && <svg width={1080} height={1920} style={{ position: 'absolute' }}><g transform={`translate(${interpolate(f, [0, 10], [1200, 860], { ...clamp, easing: Easing.out(Easing.cubic) })} 900) rotate(-20)`}><path d="M0 0 C40 -30 90 -30 120 0 L260 120 L180 220 L40 110 C10 90 -10 40 0 0Z" fill="#C99572" /><rect x={150} y={120} width={260} height={130} rx={30} fill="#3c4a57" transform="rotate(40 150 120)" /></g></svg>}
      <div style={{ position: 'absolute', left: 60, right: 230, top: 900, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 36, color: '#5b636c', opacity: ease(f, 14, 20) }}>{p.pie as string}</div>
    </AbsoluteFill>
  );
};
const Ruta: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const esp = p.modo === 'espana'; const k = ease(f, 4, 22);
  const ancho = esp ? 26 + 30 * k : 60 - 42 * k; const x0 = esp ? 170 : 860;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#EDE6D6 0 34%,#7FB3D5 34% 70%,#E7D9BC 70%)' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <Silueta id={esp ? '724' : '380'} x={esp ? 330 : 660} y={130} w={esp ? 380 : 300} h={esp ? 300 : 460} fill={esp ? '#C9A227' : '#B7472A'} />
        <path d={`M${x0} 1260 C${x0 + (esp ? 60 : -60)} 1000 ${x0} 820 ${x0} 690`} fill="none" stroke={esp ? '#C62828' : '#1F4BA8'} strokeWidth={ancho} strokeLinecap="round" strokeDasharray={esp ? undefined : '1 0'} opacity={0.9} />
        <polygon points={`${x0 - ancho},${700} ${x0 + ancho},${700} ${x0},${640 - ancho * 0.6}`} fill={esp ? '#C62828' : '#1F4BA8'} />
      </svg>
      <div style={{ position: 'absolute', left: esp ? 260 : 60, right: esp ? 230 : 330, top: 840, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 170, color: esp ? '#C62828' : '#1F4BA8', textShadow: '0 4px 0 rgba(255,255,255,.6)', opacity: ease(f, 10, 16), transform: `scale(${ease(f, 10, 16, 1.4, 1)})` }}>{p.cifra as string}</div>
      <div style={{ position: 'absolute', left: esp ? 260 : 60, right: esp ? 230 : 330, top: 1010, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 38, color: '#1b2a33', opacity: ease(f, 12, 18) }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
const Libro: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const a = interpolate(f, [2, 10], [-150, 0], { ...clamp, easing: Easing.in(Easing.cubic) }); const luz = ease(f, 0, 6);
  return (
    <AbsoluteFill style={{ background: `rgb(${Math.round(245 - 225 * luz)},${Math.round(246 - 224 * luz)},${Math.round(247 - 220 * luz)})` }}>
      <Temblor desde={10} fuerza={26}>
        <div style={{ position: 'absolute', left: 200, top: 520, width: 640, height: 200, background: '#7A1F1F', borderRadius: 10, boxShadow: '0 20px 40px rgba(0,0,0,.5)' }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ position: 'absolute', left: 20, right: 20, top: 30 + i * 40, height: 8, background: '#F2EBDD' }} />)}</div>
        <div style={{ position: 'absolute', left: 200, top: 320, width: 640, height: 200, background: '#9E2A2A', borderRadius: 10, transformOrigin: '50% 100%', transform: `perspective(1400px) rotateX(${a}deg)`, fontFamily: 'Instrument Serif', fontSize: 90, color: '#F2C14E', textAlign: 'center', lineHeight: '200px' }}>{p.texto as string}</div>
      </Temblor>
    </AbsoluteFill>
  );
};
const Escaner: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const y = 380 + ((f * 18) % 620);
  return (
    <AbsoluteFill style={{ background: TERMINAL }}>
      <div style={{ position: 'absolute', left: 300, top: 330, width: 60, height: 760, background: '#9aa3ad', borderRadius: 10 }} /><div style={{ position: 'absolute', left: 720, top: 330, width: 60, height: 760, background: '#9aa3ad', borderRadius: 10 }} /><div style={{ position: 'absolute', left: 300, top: 300, width: 480, height: 60, background: '#6b7480', borderRadius: 10 }} />
      <div style={{ position: 'absolute', left: 360, top: y, width: 360, height: 12, background: '#2ECC71', boxShadow: '0 0 30px #2ECC71', opacity: 0.85 }} />
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>{[0, 1, 2].map((i) => { const x = interpolate((f + i * 25) % 75, [0, 75], [120, 960]); return <g key={i} transform={`translate(${x} 0)`}><circle cy={640} r={50} fill="#3c4a57" /><path d="M-80 1090 C-75 830 -40 720 0 715 C40 720 75 830 80 1090Z" fill="#3c4a57" /></g>; })}</svg>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 1130, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 0, color: '#1b2a33' }}>.</div>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 250, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 34, letterSpacing: '0.04em', color: '#1b2a33', opacity: ease(f, 4, 10) }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
const Atril: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const k = ease(f, 4, 12);
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#EEF0F2,#D8DCE0)' }}>
      {p.bandera === 'es'
        ? [0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 300, top: [330, 392, 518][i], width: 480, height: [62, 126, 62][i], background: i === 1 ? '#F1BF00' : '#AA151B', opacity: 0.85 * k }} />)
        : [0, 1, 2].map((i) => <div key={i} style={{ position: 'absolute', left: 300 + i * 160, top: 330, width: 160, height: 250, background: ['#009246', '#F1F2F1', '#CE2B37'][i], opacity: p.bandera ? 0.85 * k : 0 }} />)}
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <path d="M380 1100 L420 700 L660 700 L700 1100Z" fill="#5a3b22" /><rect x={400} y={670} width={280} height={40} rx={8} fill="#6B4A2E" />
        <line x1={540} y1={670} x2={540} y2={560} stroke="#2b2f35" strokeWidth={10} /><rect x={520} y={510} width={40} height={70} rx={20} fill="#2b2f35" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${590 + i * 34} ${520 - i * 6} q30 25 0 50`} fill="none" stroke="#2b2f35" strokeWidth={6} opacity={Math.abs(Math.sin((f - i * 4) / 6))} />)}
      </svg>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 1130 - 0, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 0 }}>.</div>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 260, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 40, letterSpacing: '0.1em', color: '#1b2a33', opacity: ease(f, 6, 12) }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
const CentroFuera: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const k = ease(f, 6, 26); const cond = p.modo === 'condicion';
  return (
    <AbsoluteFill style={{ background: '#E9EEF2' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <circle cx={360} cy={700} r={230} fill="#1F3A8A" opacity={p.solido ? 0.95 : 0.12} />
        {Array.from({ length: 12 }).map((_, i) => { const a = i * Math.PI / 6; return <text key={i} x={360 + Math.cos(a) * 230} y={712 + Math.sin(a) * 230} fontSize={40} textAnchor="middle" fill="#D9A400">★</text>; })}
        <path d={`M440 700 Q620 ${560} ${440 + 340 * k} 720`} fill="none" stroke={p.solido ? '#FFFFFF' : '#1F3A8A'} strokeWidth={p.solido ? 10 : 8} strokeDasharray="20 14" />
        <g transform="translate(800 700)"><rect x={-90} y={-60} width={180} height={150} fill="#B8BEC6" /><polygon points="-110,-60 0,-130 110,-60" fill="#8A929C" /><rect x={-25} y={20} width={50} height={70} fill="#4b535c" />
          {cond && <g transform={`scale(${ease(f, 4, 12, 1.6, 1)})`} opacity={ease(f, 4, 12)}><path d="M0 -40 L60 -15 C60 40 30 80 0 95 C-30 80 -60 40 -60 -15Z" fill="#2E8B57" stroke="#fff" strokeWidth={6} /><path d="M-25 25 L-5 45 L30 5" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>}
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 1000, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 800, fontSize: 52, color: '#1b2a33', opacity: ease(f, 10, 16) }}>{p.texto as string}</div>
    </AbsoluteFill>
  );
};
const Carta: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const n = Math.round(interpolate(f, [4, 30], [0, 19], clamp)); const dest = p.destaca as boolean;
  return (
    <AbsoluteFill style={{ background: '#F1ECE1' }}>
      <div style={{ position: 'absolute', left: 150, top: 300, width: 780, height: 820, background: '#FFFDF7', boxShadow: '0 30px 60px rgba(0,0,0,.18)', padding: 50, boxSizing: 'border-box' }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 32, color: '#6e6457', width: 520 }}>19-06-2026 · Carta a los líderes de la UE</div>
        {[0, 1, 2].map((i) => <div key={i} style={{ height: 14, background: '#d6cbb6', marginTop: 30, width: `${80 + i * 6}%` }} />)}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '22px 30px', marginTop: 60 }}>
          {Array.from({ length: 19 }).map((_, i) => <svg key={i} width={110} height={60} style={{ opacity: dest ? (i === 1 ? 1 : 0.25) : (i < n ? 1 : 0) }}><path d={`M5 40 C20 ${10 + (i % 3) * 8} 35 50 50 25 S80 ${20 + (i % 4) * 6} 105 30`} fill="none" stroke={dest && i === 1 ? '#C62828' : '#1b2a33'} strokeWidth={4} /></svg>)}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 60, right: 230, top: 1150 - 20, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 0 }}>.</div>
      {!dest && <div style={{ position: 'absolute', left: 760, top: 250, fontFamily: 'Outfit', fontWeight: 900, fontSize: 110, color: '#1F3A8A' }}>{n}</div>}
      {dest && <div style={{ position: 'absolute', left: 150, right: 230, top: 990, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 38, color: '#C62828', opacity: ease(f, 4, 10) }}>{p.texto as string}</div>}
    </AbsoluteFill>
  );
};
const Reglamento: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const s = interpolate(f, [8, 13], [2.4, 1], clamp);
  return (
    <AbsoluteFill style={{ background: '#EEF0F2' }}>
      <div style={{ position: 'absolute', left: 170, top: 300, width: 740, height: 820, background: '#FFFFFF', boxShadow: '0 30px 60px rgba(0,0,0,.18)', padding: 50, boxSizing: 'border-box', transform: `translateY(${ease(f, 0, 8, 300, 0)}px)` }}>
        <div style={{ fontFamily: 'Instrument Serif', fontSize: 64, color: '#1b2a33', borderBottom: '3px solid #1b2a33', paddingBottom: 14 }}>Reglamento de retorno</div>
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ height: 14, background: '#d0d5da', marginTop: 34, width: `${70 + rnd(i + 40) * 30}%` }} />)}
      </div>
      <div style={{ position: 'absolute', left: 230, top: 780, transform: `rotate(-10deg) scale(${s})`, opacity: f < 8 ? 0 : 0.92, border: '10px solid #1F3A8A', color: '#1F3A8A', fontFamily: 'Outfit', fontWeight: 900, fontSize: 80, padding: '0 26px', mixBlendMode: 'multiply' }}>{p.sello as string}</div>
    </AbsoluteFill>
  );
};
const Avion: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const k = ease(f, 6, 40);
  return (
    <AbsoluteFill style={{ background: TERMINAL }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <path d={`M200 900 Q500 ${700} ${200 + 600 * k} ${900 - 500 * k}`} fill="none" stroke="#9aa3ad" strokeWidth={5} strokeDasharray="14 12" />
        <g transform={`translate(${200 + 600 * k} ${900 - 500 * k}) rotate(${-35})`}><polygon points="0,0 160,40 0,80 30,40" fill="#FFFFFF" stroke="#1b2a33" strokeWidth={5} /><line x1={30} y1={40} x2={160} y2={40} stroke="#1b2a33" strokeWidth={4} /></g>
      </svg>
    </AbsoluteFill>
  );
};

const Propuesta: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const items = (p.items as { t: string; sub: string }[]) || []; const n = (p.n as number) || items.length;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#F3EFE6,#E4DED2)' }}>
      <div style={{ position: 'absolute', left: 90, top: 290, width: 720, height: 830, background: '#FFFDF8', boxShadow: '0 30px 60px rgba(0,0,0,.16)', padding: '50px 54px', boxSizing: 'border-box', transform: `rotate(-1.5deg) translateY(${ease(f, 0, 8, 200, 0)}px)` }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 32, color: '#6e6457', borderBottom: '3px solid #1c1714', paddingBottom: 14 }}>{p.titulo as string}</div>
        {items.slice(0, n).map((it, i) => { const nuevoItem = i === n - 1; const o = nuevoItem ? ease(f, 4, 10) : 1; return (
          <div key={i} style={{ marginTop: 56, opacity: nuevoItem ? o : 0.45, transform: `translateX(${nuevoItem ? (1 - o) * 60 : 0}px)` }}>
            <div style={{ fontFamily: 'Instrument Serif', fontSize: 84, lineHeight: 1, color: '#1c1714' }}>«{it.t}»</div>
            <div style={{ fontFamily: 'Outfit', fontWeight: 600, fontSize: 40, lineHeight: 1.25, color: '#5b5247', marginTop: 16 }}>{it.sub}</div>
          </div>); })}
      </div>
    </AbsoluteFill>
  );
};


// ===== Sájarov a la CPI (17) =====
const ORO = '#E9B419', ORO2 = '#B8860B';
const Medalla: React.FC<{ x: number; y: number; s?: number; t1?: string; t2?: string; rot?: number }> = ({ x, y, s = 1, t1 = 'PREMIO', t2 = '2026', rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-70 -250 L-20 -90 L20 -90 L70 -250Z" fill="#3D5AFE" /><path d="M-30 -250 L0 -90 L30 -250Z" fill="#FFC800" />
    <circle r={150} fill={ORO2} /><circle r={135} fill={ORO} /><circle r={112} fill="none" stroke={ORO2} strokeWidth={6} />
    <text y={-14} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={44} fill="#5a3d00">{t1}</text>
    <text y={44} textAnchor="middle" fontFamily="Instrument Serif" fontSize={58} fill="#5a3d00">{t2}</text>
  </g>
);
const Mazo2: React.FC<{ x: number; y: number; s?: number; golpe?: number }> = ({ x, y, s = 1, golpe = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={40} width={420} height={60} rx={14} fill="#6B3F1D" /><rect x={-170} y={20} width={340} height={30} rx={10} fill="#8B5A2B" />
    <g transform={`rotate(${-35 + golpe * 35} 150 -40)`}><rect x={-40} y={-60} width={250} height={34} rx={14} fill="#8B5A2B" /><rect x={-130} y={-120} width={110} height={150} rx={22} fill="#5C3317" /><rect x={-140} y={-92} width={130} height={22} fill="#C99A5B" /></g>
  </g>
);
const Galardon: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'entra';
  const cae = interpolate(f, [0, 12], [-700, 0], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const vaiven = Math.sin(f / 7) * 6 * Math.max(0, 1 - f / 60);
  const t1 = (p.t1 as string) || 'PREMIO', t2 = (p.t2 as string) || '2026';
  return (
    <AbsoluteFill style={{ background: '#E8F0FF' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {modo === 'mazo' && <g transform={`translate(${f >= 6 && f < 16 ? (rnd(f) - 0.5) * 20 * (1 - (f - 6) / 10) : 0} 0)`}><Mazo2 x={500} y={850} s={1.25} golpe={ease(f, 0, 6, 0, 1, Easing.in(Easing.cubic))} /></g>}
        <Medalla x={modo === 'mazo' ? 470 : 470} y={(modo === 'mazo' ? 480 : 620) + (modo === 'entra' || modo === 'final' ? cae : 0)} s={modo === 'mazo' ? 0.85 : modo === 'final' ? 0.9 : 1.05} rot={vaiven} t1={t1} t2={t2} />
      </svg>
      {!!p.etiqueta && <div style={{ position: 'absolute', left: 90, width: 720, top: 830, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 54, lineHeight: 1.1, color: '#101935', opacity: ease(f, 6, 12), transform: `translateY(${ease(f, 6, 12, 30, 0)}px)` }}>{p.etiqueta as string}{!!p.sub && <div style={{ fontFamily: 'Geist Mono', fontWeight: 400, fontSize: 32, marginTop: 14, color: '#3b4566' }}>{p.sub as string}</div>}</div>}
    </AbsoluteFill>
  );
};
const Edificio: React.FC<{ x: number; y: number; color: string; techo: 'cupula' | 'plano'; on: number; tachado?: number; estrellas?: boolean }> = ({ x, y, color, techo, on, tachado = 0, estrellas }) => (
  <g transform={`translate(${x} ${y}) scale(${0.9 + on * 0.15})`} opacity={0.45 + on * 0.55}>
    {techo === 'cupula' ? <path d="M-150 -170 Q0 -330 150 -170Z" fill={color} /> : <path d="M-170 -170 L0 -260 L170 -170Z" fill={color} />}
    <rect x={-170} y={-170} width={340} height={30} fill={color} />
    {[-120, -60, 0, 60, 120].map((cx) => <rect key={cx} x={cx - 16} y={-130} width={32} height={200} fill={color} opacity={0.85} />)}
    <rect x={-190} y={70} width={380} height={34} fill={color} />
    {estrellas && <Estrellas cx={0} cy={-205} r={40} tam={9} color="#FFC800" />}
    {tachado > 0 && <g stroke="#E4572E" strokeWidth={26} strokeLinecap="round"><line x1={-190} y1={-250} x2={-190 + 380 * tachado} y2={-250 + 360 * tachado} /><line x1={190} y1={-250} x2={190 - 380 * Math.max(0, tachado * 2 - 1)} y2={-250 + 360 * Math.max(0, tachado * 2 - 1)} /></g>}
  </g>
);
const DosSedes: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'ambos';
  const L = modo === 'izq' ? 1 : modo === 'der' ? 0.2 : modo === 'tachar' ? 1 : modo === 'incognita' ? 0.5 : 0.85;
  const R = modo === 'der' ? 1 : modo === 'izq' ? 0.2 : modo === 'tachar' ? 0.2 : modo === 'incognita' ? 0.5 : 0.85;
  const solo = modo === 'tachar';
  const Ficha = ({ x, titulo, lugar, que, on, color }: any) => <div style={{ position: 'absolute', left: x, top: 700, width: 330, textAlign: 'center', opacity: modo === 'incognita' ? 0 : 0.35 + on * 0.65, transform: `scale(${0.92 + on * 0.1})` }}>
    <div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 50, color }}>{lugar}</div>
    <div style={{ fontFamily: 'Geist Mono', fontSize: 27, color: '#101935', marginTop: 8 }}>{titulo}</div>
    <div style={{ display: 'inline-block', marginTop: 18, background: color, color: '#fff', fontFamily: 'Outfit', fontWeight: 800, fontSize: 36, padding: '8px 18px', borderRadius: 10 }}>{que}</div></div>;
  return (
    <AbsoluteFill style={{ background: '#E6FFF4' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <Edificio x={solo ? 450 : 260} y={520} color="#3D5AFE" techo="cupula" on={L} estrellas tachado={solo ? ease(f, 3, 14, 0, 1, (x) => x) : 0} />
        {!solo && <Edificio x={640} y={520} color="#00A878" techo="plano" on={R} />}
        {modo === 'incognita' && [260, 640].map((x, i) => <text key={x} x={x} y={440} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={200} fill="#101935" opacity={ease(f, 2 + i * 4, 8 + i * 4)}>?</text>)}
      </svg>
      {!solo && <><Ficha x={95} lugar="Luxemburgo" titulo="Tribunal de Justicia de la UE" que="Derecho de la UE" on={L} color="#3D5AFE" /><Ficha x={475} lugar="La Haya" titulo="Corte Penal Internacional" que="Personas" on={R} color="#00A878" /></>}
      {solo && <div style={{ position: 'absolute', left: 90, width: 720, top: 720, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 56, color: '#101935' }}>Tribunal de Justicia de la UE</div>}
    </AbsoluteFill>
  );
};
const Banquillo: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const cargos = (p.cargos as string[]) || ['GENOCIDIO', 'CRÍMENES DE GUERRA'];
  return (
    <AbsoluteFill style={{ background: '#E6FFF4' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', top: -160 }}>
        <rect x={150} y={900} width={640} height={230} rx={10} fill="#5C3317" /><rect x={130} y={880} width={680} height={36} rx={8} fill="#8B5A2B" />
        {[230, 350, 470, 590, 710].map((x) => <rect key={x} x={x} y={760} width={16} height={130} fill="#8B5A2B" />)}<rect x={200} y={750} width={540} height={20} rx={8} fill="#8B5A2B" />
        <g opacity={0.9}><circle cx={470} cy={640} r={70} fill="#101935" /><path d="M350 880 C355 760 400 715 470 712 C540 715 585 760 590 880Z" fill="#101935" /></g>
      </svg>
      {cargos.map((c, i) => { const a = 4 + i * 7; const y = interpolate(f, [a, a + 8], [-300, 280 + i * 140], { ...clamp, easing: Easing.out(Easing.back(1.6)) }); return (
        <div key={c} style={{ position: 'absolute', left: 120 + (i % 2) * 120, top: y, width: 560, padding: '18px 26px', background: '#fff', borderLeft: '16px solid #E4572E', boxShadow: '0 16px 30px rgba(0,0,0,.18)', transform: `rotate(${i % 2 ? 2.5 : -2.5}deg)`, fontFamily: 'Outfit', fontWeight: 900, fontSize: 54, color: '#101935', opacity: f >= a ? 1 : 0 }}>{c}</div>); })}
      <div style={{ position: 'absolute', left: 150, width: 640, top: 800, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 34, color: '#FFE9C9', letterSpacing: '.06em' }}>JUZGA A PERSONAS</div>
    </AbsoluteFill>
  );
};
const TarjetaDenegada: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'tarjeta';
  if (modo === 'personas') {
    const roles = ['JUEZA', 'FISCAL', 'PERSONAL'];
    return (
      <AbsoluteFill style={{ background: '#FFE9E0' }}>
        {roles.map((r, i) => { const a = i * 5; const sello = ease(f, a + 6, a + 9, 2.2, 1, Easing.out(Easing.cubic)); return (
          <div key={r} style={{ position: 'absolute', left: 110, top: 410 + i * 215, width: 680, height: 180, background: '#fff', borderRadius: 22, boxShadow: '0 18px 36px rgba(0,0,0,.16)', opacity: ease(f, a, a + 4), transform: `translateX(${ease(f, a, a + 6, -200, 0)}px)` }}>
            <svg width={200} height={220} style={{ position: 'absolute', left: 20 }}><circle cx={100} cy={80} r={46} fill="#101935" /><path d="M30 210 C35 140 60 125 100 125 C140 125 165 140 170 210Z" fill="#101935" /></svg>
            <div style={{ position: 'absolute', left: 230, top: 26, fontFamily: 'Outfit', fontWeight: 900, fontSize: 58, color: '#101935' }}>{r}</div>
                        {f >= a + 6 && <div style={{ position: 'absolute', left: 230, top: 104, border: '7px solid #E4572E', color: '#E4572E', fontFamily: 'Outfit', fontWeight: 900, fontSize: 34, padding: '2px 12px', borderRadius: 10, transform: `rotate(-4deg) scale(${sello})`, transformOrigin: 'left center', background: 'rgba(255,255,255,.85)' }}>CON SANCIONES</div>}
          </div>); })}
      </AbsoluteFill>
    );
  }
  const entra = interpolate(f, [0, 10], [500, 0], { ...clamp, easing: Easing.out(Easing.cubic) }); const no = f >= 14;
  return (
    <AbsoluteFill style={{ background: '#FFE9E0' }}>
      <Temblor desde={14} fuerza={22}>
        <div style={{ position: 'absolute', left: 260, top: 290, width: 400, height: 560, background: '#101935', borderRadius: 40, boxShadow: '0 30px 60px rgba(0,0,0,.3)' }}>
          <div style={{ position: 'absolute', left: 30, right: 30, top: 40, height: 200, borderRadius: 16, background: no ? '#E4572E' : '#2a3560', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: no ? 66 : 44, color: '#fff' }}>{no ? 'DENEGADA' : 'PROCESANDO…'}</div>
          {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <div key={`${r}${c}`} style={{ position: 'absolute', left: 50 + c * 105, top: 290 + r * 80, width: 90, height: 60, borderRadius: 10, background: '#2a3560' }} />))}
        </div>
        <div style={{ position: 'absolute', left: 160, top: 690 + entra, width: 600, height: 360, borderRadius: 30, background: 'linear-gradient(135deg,#00A878,#3D5AFE)', boxShadow: '0 20px 40px rgba(0,0,0,.25)', transform: 'rotate(-6deg)' }}>
          <div style={{ position: 'absolute', left: 40, top: 60, width: 110, height: 80, borderRadius: 12, background: '#FFC800' }} />
          <div style={{ position: 'absolute', left: 40, bottom: 50, fontFamily: 'Geist Mono', fontSize: 34, color: '#fff' }}>CORTE PENAL INTERNACIONAL</div>
        </div>
      </Temblor>
      <div style={{ position: 'absolute', left: 90, width: 720, top: 230, textAlign: 'center', fontFamily: 'Geist Mono', fontSize: 34, color: '#101935', opacity: ease(f, 14, 18) }}>{(p.texto as string) || 'SANCIONES · DESDE 2025'}</div>
    </AbsoluteFill>
  );
};
const FondoVictimas: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame() + (p.lleno ? 40 : 0); const n = Math.round(ease(f, 4, 34, 0, 50000, (x) => x));
  return (
    <AbsoluteFill style={{ background: '#FFE9E0' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', top: -170 }}>
        <path d="M250 700 L690 700 L650 1120 L290 1120Z" fill="#fff" stroke="#101935" strokeWidth={10} /><rect x={230} y={670} width={480} height={44} rx={12} fill="#101935" />
        <rect x={280} y={1120 - ease(f, 4, 34, 0, 380)} width={380} height={ease(f, 4, 34, 0, 380)} fill={ORO} opacity={0.9} />
        {Array.from({ length: 10 }).map((_, i) => { const a = 2 + i * 3; const y = interpolate(f, [a, a + 8], [260, 760 + (i % 3) * 40], clamp); return f >= a && f < a + 9 ? <g key={i}><circle cx={380 + (i * 53) % 200} cy={y} r={36} fill={ORO} stroke={ORO2} strokeWidth={6} /><text x={380 + (i * 53) % 200} y={y + 14} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={38} fill="#5a3d00">€</text></g> : null; })}
      </svg>
      <div style={{ position: 'absolute', left: 90, width: 720, top: 290, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 120, color: '#101935' }}>{n.toLocaleString('es-ES').replace(/\./g, ' ')} €</div>
      <div style={{ position: 'absolute', left: 260, width: 420, top: 730, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: '#101935' }}>FONDO PARA LAS VÍCTIMAS</div>
    </AbsoluteFill>
  );
};
const Paraguas: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const abre = ease(f, 2, 12, 0.15, 1, Easing.out(Easing.back(1.5)));
  return (
    <AbsoluteFill style={{ background: '#FFE9E0' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', top: -130 }}>
        {Array.from({ length: 6 }).map((_, i) => { const a = 10 + i * 4; const t = ease(f, a, a + 6, 0, 1, (x) => x); const x = 180 + i * 110; const y = 260 + t * 330; const reb = f > a + 6 ? ease(f, a + 6, a + 12, 0, 1) : 0; return f >= a ? <g key={i} transform={`translate(${x + reb * (i % 2 ? 160 : -160)} ${y - reb * 140}) rotate(${reb * (i % 2 ? 60 : -60)})`} opacity={1 - reb * 0.6}><path d="M0 -60 L0 30 M-18 10 L0 34 L18 10" stroke="#E4572E" strokeWidth={12} fill="none" strokeLinecap="round" /></g> : null; })}
        <g transform={`translate(470 700) scale(${abre} 1)`}><path d="M-300 0 Q-300 -260 0 -270 Q300 -260 300 0 Q250 -40 200 0 Q150 -40 100 0 Q50 -40 0 0 Q-50 -40 -100 0 Q-150 -40 -200 0 Q-250 -40 -300 0Z" fill="#3D5AFE" /><Estrellas cx={0} cy={-140} r={70} tam={14} color="#FFC800" /></g>
        <path d="M470 700 L470 1000 Q470 1050 420 1050" stroke="#101935" strokeWidth={18} fill="none" strokeLinecap="round" />
        <g transform="translate(470 860)"><path d="M-120 140 L-90 -40 L90 -40 L120 140Z" fill="#00A878" /><rect x={-70} y={-120} width={140} height={90} fill="#00A878" /><text y={70} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={60} fill="#fff">CPI</text></g>
      </svg>
      <div style={{ position: 'absolute', left: 90, width: 720, top: 910, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 46, color: '#101935', opacity: ease(f, 8, 14) }}>{(p.texto as string) || 'Lo que pide la Corte a la UE'}</div>
    </AbsoluteFill>
  );
};


// ===== Superliga, tres años (18) =====
const TINTA18 = '#1A1030';
const Mito: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const sello = f >= 8 ? ease(f, 8, 12, 2.4, 1) : 0;
  return (
    <AbsoluteFill style={{ background: '#F2FFE0' }}>
      <div style={{ position: 'absolute', left: 110, top: 270, width: 680, padding: '40px 44px', background: '#fff', borderRadius: 28, boxShadow: '0 24px 50px rgba(0,0,0,.18)', transform: `rotate(-2deg) translateY(${ease(f, 0, 8, 300, 0)}px)`, opacity: ease(f, 0, 5) }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 30, color: '#6b6380' }}>LO QUE MUCHOS CREEN</div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 74, lineHeight: 1.05, color: TINTA18, marginTop: 18 }}>«La UE aprobó la Superliga»</div>
      </div>
      {sello > 0 && <div style={{ position: 'absolute', left: 300, top: 520, border: '14px solid #FF2E63', color: '#FF2E63', fontFamily: 'Outfit', fontWeight: 900, fontSize: 150, padding: '0 40px', borderRadius: 24, transform: `rotate(-12deg) scale(${sello})`, background: 'rgba(255,255,255,.8)' }}>NO</div>}
    </AbsoluteFill>
  );
};
const Calendario: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const anios = ['2023', '2024', '2025', '2026'];
  const k = Math.min(3, Math.floor(ease(f, 4, 22, 0, 3.99, (x) => x)));
  return (
    <AbsoluteFill style={{ background: '#F2FFE0' }}>
      <div style={{ position: 'absolute', left: 190, top: 380, width: 520, height: 520, background: '#fff', borderRadius: 26, boxShadow: '0 26px 50px rgba(0,0,0,.2)', overflow: 'hidden' }}>
        <div style={{ height: 150, background: '#7BC639', color: '#fff', fontFamily: 'Outfit', fontWeight: 900, fontSize: 80, textAlign: 'center', lineHeight: '150px' }}>DICIEMBRE</div>
        <div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 220, color: TINTA18, textAlign: 'center', lineHeight: '240px' }}>21</div>
        <div key={k} style={{ fontFamily: 'Geist Mono', fontSize: 70, color: '#7B3FE4', textAlign: 'center', transform: `translateY(${ease(f % 6, 0, 3, -30, 0)}px)` }}>{anios[k]}</div>
      </div>
      <div style={{ position: 'absolute', left: 60, width: 780, top: 925, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 38, color: TINTA18, opacity: ease(f, 6, 12) }}>{(p.texto as string) || 'Juzgado de lo Mercantil n.º 17 · Madrid'}</div>
    </AbsoluteFill>
  );
};
const Escudo12: React.FC<{ x: number; y: number; c: string[]; s: number }> = ({ x, y, c, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-50 -60 L50 -60 L50 10 C50 50 0 70 0 70 C0 70 -50 50 -50 10Z" fill={c[0]} stroke={TINTA18} strokeWidth={6} /><path d="M-50 -20 L50 -20 L50 5 L-50 5Z" fill={c[1]} /><circle cy={30} r={12} fill={c[2]} /></g>
);
const Escudos12: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame();
  const paises = [['#AA151B', '#F1BF00', '#fff'], ['#AA151B', '#F1BF00', '#fff'], ['#AA151B', '#F1BF00', '#fff'], ['#009246', '#fff', '#CE2B37'], ['#009246', '#fff', '#CE2B37'], ['#009246', '#fff', '#CE2B37'], ['#fff', '#CE1124', '#CE1124'], ['#fff', '#CE1124', '#CE1124'], ['#fff', '#CE1124', '#CE1124'], ['#fff', '#CE1124', '#CE1124'], ['#fff', '#CE1124', '#CE1124'], ['#fff', '#CE1124', '#CE1124']];
  return (
    <AbsoluteFill style={{ background: '#F2FFE0' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        {paises.map((c, i) => { const a = 2 + i * 1.5; return <Escudo12 key={i} x={170 + (i % 4) * 180} y={430 + Math.floor(i / 4) * 180} c={c} s={ease(f, a, a + 5, 0, 1.2, Easing.out(Easing.back(2)))} />; })}
      </svg>
      <div style={{ position: 'absolute', left: 90, width: 720, top: 935, display: 'flex', justifyContent: 'space-around', fontFamily: 'Geist Mono', fontSize: 34, color: TINTA18, opacity: ease(f, 18, 24) }}><span>3 ESPAÑA</span><span>3 ITALIA</span><span>6 INGLATERRA</span></div>
    </AbsoluteFill>
  );
};
const Barrera: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const modo = (p.modo as string) || 'cierra';
  const baja = ease(f, 2, 10, -70, 0, Easing.out(Easing.back(1.5)));
  return (
    <AbsoluteFill style={{ background: '#EFE6FF' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <rect x={110} y={560} width={110} height={420} rx={14} fill={TINTA18} /><rect x={680} y={560} width={110} height={420} rx={14} fill={TINTA18} />
        <g transform={`rotate(${baja} 165 600)`}>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={165 + i * 70} y={575} width={70} height={50} fill={i % 2 ? '#fff' : '#FF2E63'} />)}</g>
        {modo === 'tarjetas' && Array.from({ length: 7 }).map((_, i) => { const a = 3 + i * 2.5; const y = interpolate(f, [a, a + 10], [180, 700 + (i % 3) * 60], clamp); return f >= a ? <rect key={i} x={170 + i * 85} y={y} width={70} height={100} rx={8} fill="#E8112D" transform={`rotate(${(i % 2 ? 14 : -14) + f} ${205 + i * 85} ${y + 50})`} /> : null; })}
      </svg>
      <div style={{ position: 'absolute', left: 230, width: 440, top: 640, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 62, color: TINTA18 }}>FIFA · UEFA</div>
      {!p.sintexto && <div style={{ position: 'absolute', left: 90, width: 720, top: 300, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 64, color: '#7B3FE4', opacity: ease(f, 6, 12) }}>{modo === 'tarjetas' ? 'SANCIONES' : '«NO LA RECONOCEREMOS»'}</div>}
    </AbsoluteFill>
  );
};
const BalonNegocio: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const r = f * 4;
  return (
    <AbsoluteFill style={{ background: '#EFE6FF' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <g transform={`translate(450 620) rotate(${r})`}><circle r={210} fill="#fff" stroke={TINTA18} strokeWidth={10} />{[0, 72, 144, 216, 288].map((a) => <polygon key={a} transform={`rotate(${a}) translate(0 -130)`} points="0,-45 43,-14 27,36 -27,36 -43,-14" fill={TINTA18} />)}<polygon points="0,-55 52,-17 32,45 -32,45 -52,-17" fill={TINTA18} /></g>
        <g transform={`translate(${560 + ease(f, 6, 14, 300, 0)} 470) rotate(18)`}><path d="M0 0 L190 0 L230 50 L190 100 L0 100Z" fill="#FFE600" stroke={TINTA18} strokeWidth={6} /><circle cx={200} cy={50} r={12} fill={TINTA18} /><text x={90} y={70} textAnchor="middle" fontFamily="Outfit" fontWeight={900} fontSize={64} fill={TINTA18}>€</text></g>
      </svg>
      <div style={{ position: 'absolute', left: 90, width: 720, top: 900, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 60, color: TINTA18, opacity: ease(f, 8, 14) }}>ACTIVIDAD ECONÓMICA</div>
    </AbsoluteFill>
  );
};
const Criterios: React.FC<RecursoProps> = ({ p }) => {
  const f = useCurrentFrame(); const items = ['Transparentes', 'Objetivos', 'No discriminatorios', 'Proporcionados']; const ok = !!p.ok;
  return (
    <AbsoluteFill style={{ background: ok ? '#FFF0D6' : '#EFE6FF' }}>
      <div style={{ position: 'absolute', left: 100, top: 290, width: 700, padding: '40px 46px', background: '#fff', borderRadius: 26, boxShadow: '0 24px 50px rgba(0,0,0,.16)' }}>
        <div style={{ fontFamily: 'Geist Mono', fontSize: 30, color: '#6b6380', borderBottom: `4px solid ${TINTA18}`, paddingBottom: 14 }}>{ok ? 'LO QUE EXIGE EL TRIBUNAL' : 'CRITERIOS PARA VETAR'}</div>
        {items.map((t, i) => { const a = 3 + i * 4; const on = f >= a; return (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 26, marginTop: 40, opacity: ease(f, a - 2, a + 2, 0.25, 1) }}>
            <div style={{ width: 80, height: 80, borderRadius: 16, background: on ? (ok ? '#7BC639' : '#FF2E63') : '#e6e2ee', color: '#fff', fontFamily: 'Outfit', fontWeight: 900, fontSize: 60, textAlign: 'center', lineHeight: '80px', transform: `scale(${on ? ease(f, a, a + 4, 1.6, 1) : 1})` }}>{on ? (ok ? '✓' : '✗') : ''}</div>
            <div style={{ fontFamily: 'Outfit', fontWeight: 800, fontSize: 56, color: TINTA18 }}>{t}</div></div>); })}
      </div>
    </AbsoluteFill>
  );
};
const Relevo: React.FC<RecursoProps> = () => {
  const f = useCurrentFrame(); const x = ease(f, 6, 20, 0, 1, Easing.inOut(Easing.cubic));
  const Tarj = ({ left, anio, nombre, on }: any) => <div style={{ position: 'absolute', left, top: 520, width: 300, height: 360, borderRadius: 24, background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,.18)', textAlign: 'center', opacity: 0.75 + on * 0.25, transform: `scale(${0.95 + on * 0.15})` }}><div style={{ fontFamily: 'Geist Mono', fontSize: 46, color: '#FF8A00', marginTop: 60 }}>{anio}</div><div style={{ fontFamily: 'Outfit', fontWeight: 900, fontSize: 60, color: TINTA18, marginTop: 40 }}>{nombre}</div></div>;
  return (
    <AbsoluteFill style={{ background: '#FFF0D6' }}>
      <Tarj left={90} anio="1995" nombre="Bosman" on={1 - x} /><Tarj left={510} anio="2023" nombre="Superliga" on={x} />
      <svg width={1080} height={1920} style={{ position: 'absolute' }}><g transform={`translate(${240 + x * 420} ${480 - Math.sin(x * Math.PI) * 160})`}><circle r={46} fill="#fff" stroke={TINTA18} strokeWidth={8} /><polygon points="0,-20 19,-6 12,16 -12,16 -19,-6" fill={TINTA18} /></g></svg>
      <div style={{ position: 'absolute', left: 90, width: 720, top: 930, textAlign: 'center', fontFamily: 'Outfit', fontWeight: 900, fontSize: 48, color: TINTA18, opacity: ease(f, 14, 20) }}>Si es negocio, se aplican las normas europeas</div>
    </AbsoluteFill>
  );
};

export const RECURSOS: Record<string, React.FC<RecursoProps>> = {
  paleta: Paleta, ruta: Ruta, libro: Libro, escaner: Escaner, atril: Atril, centrofuera: CentroFuera, carta: Carta, reglamento: Reglamento, avion: Avion, propuesta: Propuesta,
  llave: Llave, expositor: Expositor, escape: Escape, flota: Flota, puerta5: PuertaCinco, votos: ContadorVotos, obra: Obra, negocia: Negocia, etiqueta: Etiqueta,
  persiana: Persiana, nominacerca: NominaCerca, alquiler: Alquiler, trabajador: Trabajador, carpeta: Carpeta, hueco: Hueco, arena: Arena, porton: Porton, demanda: Demanda, lacre: Lacre, facturaestado: FacturaEstado,
  recibo: Recibo, ventana: Ventana, sillas: Sillas, martillo: Martillo, hojas: Hojas, envio: SobreEnvio,
  factura: Factura, mapa: Mapa, rotulo: Rotulo, titular: Titular, fichas: Fichas, personaje: Personaje,
  juzgado: Juzgado, duelo: Duelo, linea: Linea, sello: SelloGrande, documento: Documento, mazo: Mazo,
  puzle: (props) => <Mapa {...props} p={{ ...props.p, modo: 'puzle' }} />, bloques: Bloques, pregunta: Pregunta,
  gancho: Gancho, torres: Torres, balanza: Balanza, web: Web, marca: Marca, movil: Movil, lista: Lista,
  contador: Contador, carnet: Carnet, aduana: Aduana, atriles: Atriles, tachado: Tachado, puerta: Puerta, invoca: Invoca, candado: Candado, encuesta: Encuesta,
  camiseta: Camiseta, sueldo: Sueldo, traspaso: Traspaso, sobre: Sobre, escudos: Escudos, tarjeta: Tarjeta, campo: Campo, cupo: Cupo, marcador: Marcador, porterias: Porterias,
  mesa27: Mesa27, aplauso: Aplauso, interrogante: Interrogante, brujula: Brujula, cartas: Cartas, pila: Pila,
  tanteo: Tanteo, pitido: Pitido, jugada: Jugada, maraton: Maraton, reparto: Reparto, gol: Gol, techo: Techo, carpetas: Carpetas, cromos: Cromos, guante: Guante, var: Var,
  torre: Torre, galeria: Galeria, barras: Barras, flujo: Flujo, dial: Dial, mandato: Mandato, credencial: Credencial,
  nominas: Nominas, red: Red, plazo: Plazo, hilos: Hilos, columnas: Columnas, cheque: Cheque, semaforo: Semaforo,
  surtidor: Surtidor, anillo: Anillo, matricula: Matricula, multiplica: Multiplica, escanos: Escanos, valla: Valla,
  galardon: Galardon, dossedes: DosSedes, banquillo: Banquillo, denegada: TarjetaDenegada, fondovictimas: FondoVictimas, paraguas: Paraguas,
  mito: Mito, calendario: Calendario, escudos12: Escudos12, barrera: Barrera, balonnegocio: BalonNegocio, criterios: Criterios, relevo: Relevo,
};
