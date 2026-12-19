// Demostración móvil: zoom a través de la pantalla, notificación que entra, marcador que teclea y píldora de estado.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { CameraRig } from '../animations/CameraRig';
import { PhoneMockup } from '../components/PhoneMockup';
import { C, T, SOMBRA, R, ACENTO } from '../theme/tokens';
import { entra, tween, clamp } from '../animations/easing';
import { ImpactFX } from '../components/ImpactFX';

export const Scene05_ProductUI: React.FC<EscenaProps> = ({ dur, beats, p, fps, preset }) => {
  const f = useCurrentFrame(); const ac = ACENTO[preset];
  const num: string = p.numero || '112';
  const tTec = beats.teclea ?? 14;
  const n = Math.min(num.length, Math.floor(interpolate(f, [tTec, tTec + num.length * 6], [0, num.length], clamp)));
  const tPill = tTec + num.length * 6 + 6;
  const noti = entra(f, fps, 4);
  const tecla = (d: string) => num.slice(0, n).endsWith(d) && f < tTec + num.slice(0, n).length * 6 + 4;
  return (
    <AbsoluteFill>
      <CameraRig keys={[{ t: 0, scale: 2.2, y: 60 }, { t: 12, scale: 1.0, y: 0, tiltY: -4 }, { t: dur, scale: 1.08, y: -30, tiltY: 4 }]}>
        <PhoneMockup x={295} y={460} w={470} tiltY={-8} pantalla="#0f1420">
          <div style={{ position: 'absolute', left: 24, right: 24, top: 70, background: 'rgba(255,255,255,.95)', borderRadius: 24, padding: '18px 22px', boxShadow: SOMBRA.tarjeta, transform: `translateY(${(1 - noti) * -200}px)`, opacity: noti }}>
            <div style={{ fontFamily: T.ui, fontWeight: 700, fontSize: 20, color: C.tinta2 }}>MENSAJES · ahora</div>
            <div style={{ fontFamily: T.ui, fontWeight: 600, fontSize: 24, color: C.tinta, marginTop: 6, lineHeight: 1.25 }}>{p.aviso || 'Bienvenido. Emergencias: 112, gratis.'}</div>
          </div>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', fontFamily: T.ui, fontWeight: 300, fontSize: 96, color: '#fff', letterSpacing: '.08em' }}>{num.slice(0, n)}<span style={{ color: ac, opacity: f % 30 < 15 ? 1 : 0 }}>|</span></div>
          <div style={{ position: 'absolute', left: 60, right: 60, top: 390, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((d) => (
              <div key={d} style={{ height: 80, borderRadius: 40, background: tecla(d) ? '#5a6577' : '#252c3a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.ui, fontWeight: 500, fontSize: 38, color: '#fff' }}>{d}</div>
            ))}
          </div>
          <div style={{ position: 'absolute', left: '50%', marginLeft: -52, top: 800, width: 104, height: 104, borderRadius: 52, background: '#2EC27E', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * Math.sin(f / 5) * (f > tPill ? 1 : 0)})` }}>
            <svg width={50} height={50} viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="#fff" /></svg>
          </div>
        </PhoneMockup>
        <div style={{ position: 'absolute', left: 150, right: 280, top: 1385, display: 'flex', justifyContent: 'center' }}>
          <div style={{ background: ac, color: '#fff', fontFamily: T.ui, fontWeight: 800, fontSize: 44, padding: '16px 36px', borderRadius: R.pill, boxShadow: SOMBRA.flotante, transform: `scale(${entra(f, fps, tPill, 'golpe')})` }}>{p.pill || 'Gratis en toda la UE'}</div>
        </div>
      </CameraRig>
      <ImpactFX en={tPill} x={480} y={1425} color={ac} />
    </AbsoluteFill>
  );
};
