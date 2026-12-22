// Cierre de 3 tiempos: (a) barrido a lienzo crema, (b) símbolo + frase de 2 líneas con el dominio resaltado en ámbar,
// (c) pantalla oscura de buscador de perfil con el usuario de la cuenta.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { Marco } from '../../Reel';
import { C, T, SOMBRA } from '../theme/tokens';
import { clamp, entra, tween, easeInOutCubic } from '../animations/easing';
import { BackgroundLayer } from './BackgroundLayer';

export const OutroSequence: React.FC<{ dur: number; frase: [string, string]; dominio: string; usuario: string }> = ({ dur, frase, dominio, usuario }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const barrido = tween(f, 0, 16, 0, 1, easeInOutCubic);
  const t3 = Math.max(dur - Math.round(1.7 * fps), Math.round(dur * 0.6));
  const logo = entra(f, fps, 10, 'leve');
  const l1 = entra(f, fps, 18), l2 = entra(f, fps, 24);
  const subr = tween(f, 32, 50);
  const oscuro = tween(f, t3, t3 + 12, 0, 1, easeInOutCubic);
  const q = '@' + usuario; const n = Math.floor(interpolate(f, [t3 + 10, t3 + 10 + q.length * 2], [0, q.length], clamp));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(0 ${100 - barrido * 100}% 0 0)` }}>
        <BackgroundLayer tipo="cream" />
        <div style={{ position: 'absolute', top: 640, width: 1080, display: 'flex', justifyContent: 'center', transform: `scale(${logo})` }}><Marco tam={220} tinta={C.tinta} azul="#2F5BD3" /></div>
        <div style={{ position: 'absolute', top: 900, left: 90, right: 90, textAlign: 'center', fontFamily: T.ui, color: C.tinta }}>
          <div style={{ fontWeight: 800, fontSize: 64, letterSpacing: '-0.02em', opacity: l1, transform: `translateY(${(1 - l1) * 30}px)` }}>{frase[0]}</div>
          <div style={{ fontWeight: 700, fontSize: 56, marginTop: 14, opacity: l2, transform: `translateY(${(1 - l2) * 30}px)` }}>
            {frase[1]} <span style={{ position: 'relative', whiteSpace: 'nowrap' }}>
              <span style={{ position: 'absolute', left: -8, right: -8, bottom: 2, height: '46%', background: C.ambar, width: `calc(${subr * 100}% + 16px)`, zIndex: 0, borderRadius: 6 }} />
              <span style={{ position: 'relative' }}>{dominio}</span>
            </span>
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: oscuro }}>
        <BackgroundLayer tipo="carbon" deriva={false} />
        <div style={{ position: 'absolute', left: 90, right: 90, top: 700, height: 110, borderRadius: 55, background: '#262b33', display: 'flex', alignItems: 'center', padding: '0 40px', gap: 22, boxShadow: SOMBRA.flotante }}>
          <svg width={44} height={44} viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" stroke="#aab3c2" strokeWidth="2.4" fill="none" /><path d="M15 15l6 6" stroke="#aab3c2" strokeWidth="2.6" strokeLinecap="round" /></svg>
          <span style={{ fontFamily: T.ui, fontWeight: 600, fontSize: 46, color: C.tintaClara }}>{q.slice(0, n)}<span style={{ opacity: f % 30 < 15 ? 1 : 0 }}>|</span></span>
        </div>
        <div style={{ position: 'absolute', left: 90, right: 90, top: 850, display: 'flex', alignItems: 'center', gap: 28, opacity: tween(f, t3 + 14 + q.length * 2, t3 + 26 + q.length * 2) }}>
          <div style={{ width: 130, height: 130, borderRadius: 65, background: C.crema, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Marco tam={96} tinta={C.tinta} azul="#2F5BD3" /></div>
          <div style={{ fontFamily: T.ui, color: C.tintaClara }}>
            <div style={{ fontWeight: 800, fontSize: 44 }}>{usuario}</div>
            <div style={{ fontSize: 30, color: '#aab3c2', marginTop: 6 }}>El Despacho de Overton</div>
          </div>
          <div style={{ marginLeft: 'auto', background: '#2F6BFF', color: '#fff', fontFamily: T.ui, fontWeight: 700, fontSize: 32, padding: '14px 30px', borderRadius: 14 }}>Seguir</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
