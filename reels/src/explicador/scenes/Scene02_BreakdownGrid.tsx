// Desglose sobre pizarra isométrica: categorías en tarjetas inclinadas con su píldora, calendario con marcador
// y fichas extra que se pegan con cinta.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { CameraRig } from '../animations/CameraRig';
import { C, T, SOMBRA, R, ACENTO } from '../theme/tokens';
import { entra, tween, clamp, shake } from '../animations/easing';
import { CalloutFrame } from '../components/CalloutFrame';
import { TapeBadge } from '../components/PaperCard';
import { ImpactFX } from '../components/ImpactFX';

const Icono: React.FC<{ k: string }> = ({ k }) => {
  const s = { width: 84, height: 84, viewBox: '0 0 24 24', fill: 'none', stroke: C.tinta, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (k === 'llamadas') return <svg {...s}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
  if (k === 'mensajes') return <svg {...s}><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></svg>;
  return <svg {...s}><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" /><circle cx="12" cy="19" r="1.2" fill={C.tinta} /></svg>;
};

export const Scene02_BreakdownGrid: React.FC<EscenaProps> = ({ dur, beats, p, fps, preset }) => {
  const f = useCurrentFrame(); const ac = ACENTO[preset];
  const cats: string[] = p.categorias || ['Llamadas', 'Mensajes', 'Datos'];
  const tCal = beats.calendario ?? Math.round(dur * 0.45);
  const tExtra = beats.extra ?? Math.round(dur * 0.75);
  const anios: number[] = p.anios || [2017, 2022, 2027, 2032];
  const meta = p.meta ?? 2032;
  const fase2 = tween(f, tCal - 6, tCal + 10);
  const sh = shake(f, tCal + 26, 3, 9);
  return (
    <AbsoluteFill>
      <CameraRig keys={[{ t: 0, scale: 1.08, y: 30, tiltX: 8 }, { t: tCal, scale: 1, y: 0, tiltX: 0 }, { t: dur, scale: 1.05, y: -30 }]}>
        {/* Tarjetas de categoría en perspectiva */}
        <div style={{ position: 'absolute', left: 60, right: 200, top: 540, display: 'flex', gap: 24, transform: `perspective(1400px) rotateX(${interpolate(fase2, [0, 1], [18, 30])}deg) translateY(${fase2 * -120}px) scale(${1 - fase2 * 0.18})`, transformOrigin: '50% 0' }}>
          {cats.map((c, k) => {
            const e = entra(f, fps, 2 + k * 5); const pill = entra(f, fps, 14 + k * 5, 'golpe');
            return (
              <div key={c} style={{ flex: 1, height: 440, background: C.tarjeta, border: `1px solid ${C.borde}`, borderRadius: R.m, boxShadow: SOMBRA.tarjeta, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, transform: `translateY(${(1 - e) * 120}px)`, opacity: e }}>
                <div style={{ transform: 'scale(1.35)' }}><Icono k={c.toLowerCase()} /></div>
                <div style={{ fontFamily: T.ui, fontWeight: 700, fontSize: 40, color: C.tinta }}>{c}</div>
                <div style={{ background: ac, color: '#fff', fontFamily: T.mono, fontWeight: 700, fontSize: 40, padding: '8px 22px', borderRadius: R.pill, transform: `scale(${pill})` }}>+0 €</div>
              </div>
            );
          })}
        </div>
        {/* Calendario con marcador */}
        <div style={{ position: 'absolute', left: 90, right: 250, top: 920, height: 300, background: C.tarjeta, borderRadius: R.l, boxShadow: SOMBRA.tarjeta, border: `1px solid ${C.borde}`, opacity: fase2, transform: `translate(${sh.x}px, ${(1 - fase2) * 160 + sh.y}px)` }}>
          <div style={{ position: 'absolute', left: 34, top: 26, fontFamily: T.mono, fontSize: 24, letterSpacing: '.14em', color: C.tinta2 }}>{p.etiquetaCal || 'GARANTIZADO HASTA'}</div>
          <div style={{ position: 'absolute', left: 34, right: 34, top: 150, height: 6, background: C.borde, borderRadius: 3 }}>
            <div style={{ width: `${tween(f, tCal + 4, tCal + 26) * 100}%`, height: '100%', background: ac, borderRadius: 3 }} />
          </div>
          {anios.map((a, k) => {
            const x = 34 + (k / (anios.length - 1)) * (740 - 68 - 34);
            const llega = tween(f, tCal + 4 + k * 6, tCal + 10 + k * 6);
            const final = a === meta;
            return (
              <div key={a} style={{ position: 'absolute', left: x - 60, top: 112, width: 120, textAlign: 'center' }}>
                <div style={{ margin: '0 auto', width: final ? 34 : 22, height: final ? 34 : 22, marginTop: final ? 24 : 30, borderRadius: '50%', background: llega > 0.5 ? ac : C.borde, border: '4px solid #fff', boxShadow: '0 2px 6px rgba(0,0,0,.2)' }} />
                <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: final ? 58 : 30, color: final ? C.tinta : C.tinta2, marginTop: 10, fontVariantNumeric: 'tabular-nums' }}>{a}</div>
              </div>
            );
          })}
        </div>
        <CalloutFrame x={90 + 600} y={920 + 196} w={150} h={84} p={tween(f, tCal + 26, tCal + 40)} color={C.rojo} modo="circulo" />
        <ImpactFX en={tCal + 26} x={90 + 672} y={920 + 236} color={ac} tam={140} />
        {/* Fichas extra con cinta */}
        {(p.extra || []).map((t: string, k: number) => {
          const e = entra(f, fps, tExtra + k * 5, 'leve');
          return <div key={t} style={{ position: 'absolute', left: 90 + k * 238, top: 1300 + (k % 2) * 24, opacity: Math.min(1, e * 2), transform: `translateY(${(1 - e) * -200}px) rotate(${[-4, 3, -2][k % 3]}deg)` }}>
            <div style={{ width: 220, padding: '28px 0 20px', background: C.tarjeta, boxShadow: SOMBRA.tarjeta, textAlign: 'center', fontFamily: T.ui, fontWeight: 700, fontSize: 32, color: C.tinta, borderRadius: 6 }}>{t}</div>
            <TapeBadge x={30} y={-24} w={150} rot={[-4, 5, -7][k % 3]} />
          </div>;
        })}
        {p.extraTitulo && <div style={{ position: 'absolute', left: 90, top: 1250, fontFamily: T.mono, fontSize: 24, letterSpacing: '.14em', color: C.tinta2, opacity: tween(f, tExtra - 4, tExtra + 6) }}>{p.extraTitulo}</div>}
      </CameraRig>
    </AbsoluteFill>
  );
};
