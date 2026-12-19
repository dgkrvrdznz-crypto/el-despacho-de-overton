// Mesa editorial sobre papel: recortes con cinta, conector dibujado a mano, sello que golpea y nota manuscrita.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { EscenaProps } from '../types/timeline';
import { CameraRig } from '../animations/CameraRig';
import { PaperCard, TapeBadge, Sello, Chincheta } from '../components/PaperCard';
import { ConnectorSvg } from '../components/ConnectorSvg';
import { ImpactFX } from '../components/ImpactFX';
import { C, T } from '../theme/tokens';
import { entra, tween, shake } from '../animations/easing';

const Avion = () => <svg width="230" height="230" viewBox="0 0 24 24"><path d="M21 15.5v-2l-8-5V3.6a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z" fill="#2F5BD3" /></svg>;
const Barco = () => <svg width="250" height="200" viewBox="0 0 30 24"><path d="M3 15h24l-3 6H6z" fill="#18202C" /><path d="M8 15V9h12v6" fill="#E6EBF1" stroke="#18202C" strokeWidth="1" /><path d="M11 9V5h5v4" fill="#E04A2B" /><path d="M2 22c2 1 3 1 5 0s3-1 5 0 3 1 5 0 3-1 5 0 3 1 5 0" stroke="#2F5BD3" strokeWidth="1.2" fill="none" /></svg>;
const Satelite = () => <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="#18202C" strokeWidth="1.4"><rect x="9" y="9" width="6" height="6" transform="rotate(45 12 12)" fill="#F5D547" /><path d="M4 4l4 4M16 16l4 4" /><rect x="1" y="5" width="5" height="3" transform="rotate(45 3.5 6.5)" fill="#9AB4F5" /><rect x="18" y="16" width="5" height="3" transform="rotate(45 20.5 17.5)" fill="#9AB4F5" /><path d="M17 3a5 5 0 0 1 4 4M17 6a2 2 0 0 1 1.5 1.5" /></svg>;

export const Scene03_TactileBoard: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const tSel = beats.sello ?? Math.round(dur * 0.45), tNota = beats.nota ?? Math.round(dur * 0.8);
  const a1 = entra(f, fps, 0, 'leve'), a2 = entra(f, fps, 6, 'leve'), sat = entra(f, fps, 14, 'leve');
  const sel = entra(f, fps, tSel, 'golpe'); const sh = shake(f, tSel + 3, 5, 14);
  const nota = entra(f, fps, tNota, 'leve');
  return (
    <AbsoluteFill>
      <CameraRig keys={[{ t: 0, scale: 1.12, x: 30, rot: -1.5 }, { t: tSel, scale: 1.0, x: 0, rot: 0 }, { t: tNota, scale: 1.0 }, { t: dur, scale: 1.14, x: -40, y: -120 }]}>
        <div style={{ position: 'absolute', inset: 0, transform: `translate(${sh.x}px, ${sh.y}px)` }}>
          <PaperCard x={90} y={560} w={380} h={330} rot={-5} style={{ transform: `rotate(-5deg) translateY(${(1 - a1) * -500}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <Avion /><div style={{ fontFamily: T.ui, fontWeight: 700, fontSize: 30, color: C.tinta }}>{p.uno || 'Avión'}</div>
          </PaperCard>
          <TapeBadge x={180} y={535} rot={-9} />
          <PaperCard x={110} y={960} w={380} h={300} rot={4} doblez style={{ transform: `rotate(4deg) translateY(${(1 - a2) * 600}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <Barco /><div style={{ fontFamily: T.ui, fontWeight: 700, fontSize: 30, color: C.tinta }}>{p.dos || 'Barco'}</div>
          </PaperCard>
          <Chincheta x={300} y={975} s={a2} />
          <div style={{ position: 'absolute', left: 600, top: 700, transform: `scale(${sat}) rotate(${(1 - sat) * 40}deg)` }}><Satelite /></div>
          <div style={{ position: 'absolute', left: 590, top: 900, width: 230, textAlign: 'center', fontFamily: T.mano, fontSize: 46, color: C.tinta, opacity: tween(f, 20, 30) }}>{p.tres || 'satélite'}</div>
          <ConnectorSvg de={[470, 720]} a={[600, 790]} p={tween(f, 16, 32)} color={C.tinta} ancho={4} discontinua curva={-0.3} />
          <ConnectorSvg de={[490, 1080]} a={[650, 920]} p={tween(f, 22, 38)} color={C.tinta} ancho={4} discontinua curva={0.3} />
          {f >= tSel && <Sello x={700} y={1150} texto={p.sello || 'SIN NORMAS UE'} sub={p.selloSub} s={1.9 - 0.9 * sel} rot={-12} />}
        </div>
        <ImpactFX en={tSel} x={700} y={1150} color={C.rojo} />
        {f >= tNota && (
          <div style={{ position: 'absolute', left: 520, top: 1270, width: 330, height: 220, background: C.ambar2, boxShadow: '0 12px 26px rgba(60,50,0,.25)', transform: `rotate(5deg) scale(${nota})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.mano, fontWeight: 700, fontSize: 64, color: C.tinta, textAlign: 'center', lineHeight: 1 }}>{p.nota || 'Modo avión ✈'}</div>
        )}
      </CameraRig>
    </AbsoluteFill>
  );
};
