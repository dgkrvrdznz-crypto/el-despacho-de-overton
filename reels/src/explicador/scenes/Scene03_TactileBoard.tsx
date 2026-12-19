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

// Recibo que se imprime (modo 'recibo'): líneas con importes desconocidos y sello final.
const Recibo: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const lineas: [string, string][] = p.lineas || [['Llamadas', '? €'], ['Mensajes', '? €'], ['Datos', '? €']];
  const imp = tween(f, 2, 26); const tSel = beats.sello ?? Math.round(dur * 0.55);
  const sel = entra(f, fps, tSel, 'golpe'); const sh = shake(f, tSel + 3, 4, 12);
  return (
    <CameraRig keys={[{ t: 0, scale: 1.35, y: 140, rot: -2 }, { t: tSel, scale: 1.18, y: 40, rot: 0 }, { t: dur, scale: 1.24, y: 20, rot: 1 }]}>
      <div style={{ position: 'absolute', left: 250, top: 470, width: 520, height: 70, background: '#2b2f38', borderRadius: '18px 18px 6px 6px', boxShadow: '0 10px 30px rgba(0,0,0,.3)' }} />
      <div style={{ position: 'absolute', left: 290, top: 520, width: 440, height: 860 * imp, overflow: 'hidden', transform: `translate(${sh.x}px, ${sh.y}px)` }}>
        <div style={{ width: 440, minHeight: 860, background: '#FFFEFA', boxShadow: SOMBRA_RECIBO, padding: '40px 36px', fontFamily: T.mono, color: C.tinta, clipPath: 'polygon(0 0,100% 0,100% 98%,95% 100%,90% 98%,85% 100%,80% 98%,75% 100%,70% 98%,65% 100%,60% 98%,55% 100%,50% 98%,45% 100%,40% 98%,35% 100%,30% 98%,25% 100%,20% 98%,15% 100%,10% 98%,5% 100%,0 98%)' }}>
          <div style={{ fontWeight: 700, fontSize: 30, textAlign: 'center', letterSpacing: '.1em' }}>{p.cabecera || 'ROAMING'}</div>
          <div style={{ fontSize: 22, textAlign: 'center', color: C.tinta2, marginTop: 6 }}>{p.sub || 'FUERA DE LA UE'}</div>
          <div style={{ borderTop: '3px dashed #c9c3b5', margin: '26px 0' }} />
          {lineas.map(([a, b], k) => <div key={a} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32, margin: '22px 0', opacity: tween(f, 8 + k * 6, 12 + k * 6) }}><span>{a}</span><span style={{ fontWeight: 700, color: C.rojo }}>{b}</span></div>)}
          <div style={{ borderTop: '3px dashed #c9c3b5', margin: '26px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 40, fontWeight: 700, opacity: tween(f, 26, 32) }}><span>TOTAL</span><span style={{ color: C.rojo }}>{p.total || '¿? €'}</span></div>
        </div>
      </div>
      {f >= tSel && <Sello x={540} y={1220} texto={p.sello || 'SEGÚN TU COMPAÑÍA'} s={1.9 - 0.9 * sel} rot={-8} />}
      <ImpactFX en={tSel} x={540} y={1220} color={C.rojo} />
    </CameraRig>
  );
};
const SOMBRA_RECIBO = '0 2px 2px rgba(0,0,0,.08), 0 18px 40px rgba(40,30,10,.18)';

export const Scene03_TactileBoard: React.FC<EscenaProps> = (props) => props.p.modo === 'recibo' ? <Recibo {...props} /> : <Mesa {...props} />;

const Mesa: React.FC<EscenaProps> = ({ dur, beats, p, fps }) => {
  const f = useCurrentFrame();
  const tSel = beats.sello ?? Math.round(dur * 0.45), tNota = beats.nota ?? Math.round(dur * 0.8);
  const a1 = entra(f, fps, 0, 'leve'), a2 = entra(f, fps, 6, 'leve'), sat = entra(f, fps, 14, 'leve');
  const sel = entra(f, fps, tSel, 'golpe'); const sh = shake(f, tSel + 3, 5, 14);
  const nota = entra(f, fps, tNota, 'leve');
  return (
    <AbsoluteFill>
      <CameraRig keys={[{ t: 0, scale: 1.25, x: 120, y: 60, rot: -1.5 }, { t: Math.round(dur * 0.5), scale: 1.08, x: 0, y: -40, rot: 0 }, { t: dur, scale: 1.12, x: -30, y: -90 }]}>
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
        {p.nota && f >= tNota && (
          <div style={{ position: 'absolute', left: 520, top: 1270, width: 330, height: 220, background: C.ambar2, boxShadow: '0 12px 26px rgba(60,50,0,.25)', transform: `rotate(5deg) scale(${nota})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: T.mano, fontWeight: 700, fontSize: 64, color: C.tinta, textAlign: 'center', lineHeight: 1 }}>{p.nota || 'Modo avión ✈'}</div>
        )}
      </CameraRig>
    </AbsoluteFill>
  );
};
