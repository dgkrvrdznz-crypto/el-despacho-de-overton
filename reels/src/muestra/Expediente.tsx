// MUESTRA «expediente» (29-12-2026): un solo escenario con paradas y cinco transiciones. Sin voz. No es un Reel publicable.
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { geoMercator, geoPath } from 'd3-geo';
import { paises } from '../biblioteca/geo';
import { Persona, PERSONAS, PintaSede } from '../biblioteca';

export const FPS_M = 30, DUR_M = 21 * FPS_M;
const NAVY = '#13286B', NAVY2 = '#1C3488', OSC = '#0B1838', CREMA = '#F4F1EA', VERDE = '#1E8E3E', ROJO = '#D6304A', AMA = '#F5E84B', TINTA = '#1A2342', GRIS = '#6B7590';
const UI = "'Inter',sans-serif", SERIF = "'Instrument Serif',serif", MONO = "'JetBrains Mono',monospace";
const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const io = Easing.inOut(Easing.cubic), sale = Easing.out(Easing.back(1.5));
const tw = (s: number, a: number, b: number, x = 0, y = 1, e = io) => interpolate(s, [a, b], [x, y], { ...cl, easing: e });

// ── El escenario: mapa sobre la mesa, y a su derecha el tablero de posturas y la ventana ──
const pr = geoMercator().scale(4900).center([4, 46.6]).translate([0, 0]).clipExtent([[-1050, -1500], [1050, 1350]]);
const xy = (lon: number, lat: number) => pr([lon, lat]) as [number, number];
const BCN = xy(2.17, 41.39), WAT = xy(4.4, 50.71), LUX = xy(6.13, 49.61);
const pth = geoPath(pr);
const formas = paises('50').features.map((ft) => ({ n: ft.properties.name, d: pth(ft) ?? '' })).filter((x) => x.d);
const TAB = [2350, -350] as const, VEN = [2350, 1450] as const;

// Paradas de cámara: [segundo, x, y, zoom]. La cámara sale en la pausa entre frases y llega con la siguiente.
const CAM: [number, number, number, number][] = [
  [0, BCN[0] + 10, BCN[1] - 120, 1.32], [2.7, BCN[0] + 10, BCN[1] - 120, 1.4],
  [3.5, 0, -40, 0.7], [4.1, WAT[0] - 40, WAT[1] + 60, 1.3], [6.4, WAT[0] - 40, WAT[1] + 60, 1.37],
  [7.3, LUX[0] + 10, LUX[1] - 90, 1.75], [9.4, LUX[0] + 10, LUX[1] - 90, 1.83],
  [13.4, LUX[0] + 10, LUX[1] - 90, 1.83], [14.5, TAB[0], TAB[1], 1], [16.7, TAB[0], TAB[1], 1.04],
  [17.6, VEN[0], VEN[1], 1], [21, VEN[0], VEN[1], 1.03],
];
const cam = (s: number) => { const t = CAM.map((c) => c[0]); return [1, 2, 3].map((k) => interpolate(s, t, CAM.map((c) => c[k]), { ...cl, easing: io })) as [number, number, number]; };

const Chapa: React.FC<{ x: number; y: number; t: string; k: number; c?: string; tc?: string; s?: number }> = ({ x, y, t, k, c = '#fff', tc = TINTA, s = 30 }) => {
  const w = t.length * s * 0.62 + s * 1.2; return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={s * 0.45} fill={c} stroke="rgba(11,24,56,.18)" strokeWidth={2} /><text textAnchor="middle" y={s * 0.36} fontFamily={UI} fontWeight={800} fontSize={s} fill={tc}>{t}</text></g>;
};
const Pin: React.FC<{ p: [number, number]; k: number; c: string }> = ({ p, k, c }) => <g transform={`translate(${p[0]} ${p[1]}) scale(${k})`}><circle r={24} fill={c} opacity={0.25} /><circle r={12} fill={c} stroke="#fff" strokeWidth={5} /></g>;

const Mapa: React.FC<{ s: number; f: number }> = ({ s, f }) => {
  const ruta = `M${BCN[0]} ${BCN[1]} Q${BCN[0] - 230} ${(BCN[1] + WAT[1]) / 2} ${WAT[0]} ${WAT[1]}`, r = tw(s, 2.9, 4.2), v = tw(s, 6.5, 7.3);
  const tinte: Record<string, [string, number]> = { Spain: ['#F7D9A0', tw(s, 0.2, 0.9)], Belgium: [AMA, tw(s, 4.2, 4.7)], Luxembourg: ['#8ED3A4', tw(s, 7.3, 7.8)] };
  return <g>
    <rect x={-1080} y={-1530} width={2160} height={2910} rx={26} fill="#0006" transform="translate(18 26)" />
    <rect x={-1080} y={-1530} width={2160} height={2910} rx={26} fill="#fff" />
    <rect x={-1050} y={-1500} width={2100} height={2850} rx={12} fill="#C9DAF0" />
    {formas.map((p) => <path key={p.n} d={p.d} fill="#F7F5EE" stroke="#A9B7CC" strokeWidth={3} strokeLinejoin="round" />)}
    {formas.filter((p) => tinte[p.n]).map((p) => <path key={p.n + 't'} d={p.d} fill={tinte[p.n][0]} stroke="#8895AE" strokeWidth={3} opacity={tinte[p.n][1]} />)}
    <path d={ruta} fill="none" stroke={ROJO} strokeWidth={9} strokeLinecap="round" strokeDasharray="4 22" pathLength={undefined} mask="url(#mr)" />
    <mask id="mr" maskUnits="userSpaceOnUse" x={-1100} y={-1600} width={2300} height={3100}><path d={ruta} fill="none" stroke="#fff" strokeWidth={40} pathLength={1} strokeDasharray={`${r} 2`} /></mask>
    <Pin p={BCN} k={1} c={ROJO} /><Pin p={WAT} k={tw(s, 4, 4.4, 0, 1, sale)} c={ROJO} /><Pin p={LUX} k={tw(s, 7.1, 7.5, 0, 0.7, sale)} c={VERDE} />
    <path d={`M${WAT[0]} ${WAT[1]} L${LUX[0]} ${LUX[1]}`} stroke={VERDE} strokeWidth={6} strokeDasharray={`${v * 220} 400`} opacity={v} />
    {/* Barcelona */}
    <g transform={`translate(${BCN[0] + 20} ${BCN[1] - 225}) scale(${0.44 * tw(s, 0, 0.35, 0.86, 1, sale)})`}><Persona fi={PERSONAS.puigdemont} pose="saluda" gesto="sonrisa" f={f * 2} /></g>
    <Chapa x={BCN[0] + 20} y={BCN[1] + 62} t="Barcelona" k={1} s={24} />
    {/* Waterloo */}
    <g opacity={tw(s, 4, 4.3) * tw(s, 6.5, 7, 1, 0.35)} transform={`translate(${WAT[0] - 130} ${WAT[1] - 40}) scale(${0.5 * tw(s, 4, 4.5, 0.6, 1, sale)})`}><rect x={-90} y={0} width={180} height={150} rx={14} fill="#8A5A34" stroke="#5B3A20" strokeWidth={8} /><path d="M-40 0 V-34 H40 V0" fill="none" stroke="#5B3A20" strokeWidth={14} /><rect x={-90} y={56} width={180} height={18} fill="#C9A227" /></g>
    <g opacity={tw(s, 6.5, 7, 1, 0)}><Chapa x={WAT[0] - 40} y={WAT[1] + 150} t="Bélgica · 9 años" k={tw(s, 4.6, 5, 0, 1, sale)} s={26} /></g>
    {/* Luxemburgo */}
    <g opacity={tw(s, 7, 7.3)} transform={`translate(${LUX[0] + 10} ${LUX[1] - 125}) scale(${0.33 * tw(s, 7.1, 7.6, 0.7, 1, sale)}) translate(-450 -560)`}><PintaSede id="TJUE" f={f * 2} /></g>
    <Chapa x={LUX[0] + 10} y={LUX[1] + 60} t="Tribunal de Justicia de la UE" k={tw(s, 7.9, 8.3, 0, 1, sale)} c={VERDE} tc="#fff" s={17} />
  </g>;
};

const Postura: React.FC<{ x: number; k: number; tono: string; t: string[]; quien: string }> = ({ x, k, tono, t, quien }) => <g transform={`translate(${x} ${40 * (1 - k)})`} opacity={k}>
  <rect x={-205} y={-300} width={410} height={620} rx={26} fill="#0B1838" opacity={0.25} transform="translate(8 12)" /><rect x={-205} y={-300} width={410} height={620} rx={26} fill="#fff" /><path d="M-60 210 H60" stroke={tono} strokeWidth={10} strokeLinecap="round" /><rect x={-205} y={-300} width={410} height={92} rx={26} fill={tono} /><rect x={-205} y={-240} width={410} height={32} fill={tono} />
  <text textAnchor="middle" y={-238} fontFamily={UI} fontWeight={800} fontSize={36} fill="#fff">{quien}</text>
  {t.map((l, i) => <text key={l} textAnchor="middle" y={-60 + i * 62} fontFamily={UI} fontWeight={800} fontSize={44} fill={TINTA}>{l}</text>)}</g>;

const Ventana: React.FC<{ s: number }> = ({ s }) => {
  const G = ['Impensable', 'Radical', 'Aceptable', 'Sensato', 'Popular', 'Ley']; const m = interpolate(s, [17.9, 18.5, 19.1, 19.6], [0, 5, 1, 2.5], { ...cl, easing: io }), todo = tw(s, 19.5, 20);
  return <g><text textAnchor="middle" y={-330} fontFamily={SERIF} fontSize={92} fill="#fff">La amnistía.</text><text textAnchor="middle" y={-230} fontFamily={SERIF} fontStyle="italic" fontSize={92} fill={AMA}>¿Dónde la pones tú?</text>
    {G.map((g, i) => { const k = tw(s, 17.3 + i * 0.09, 17.7 + i * 0.09, 0, 1, sale); return <g key={g} transform={`translate(${(i - 2.5) * 134} 0) scale(${k})`}><rect x={-60} y={-90} width={120} height={180} rx={16} fill={NAVY2} stroke="#8EA2EC" strokeWidth={3} /><text textAnchor="middle" y={26} fontFamily={UI} fontWeight={800} fontSize={76} fill="#fff">{i + 1}</text><text textAnchor="middle" y={132} fontFamily={UI} fontWeight={700} fontSize={22} fill="#C9D4F2">{g}</text></g>; })}
    <rect x={(m - 2.5) * 134 - 72 - 335 * todo + (2.5 - m) * 134 * todo} y={-104} width={144 + 670 * todo} height={208} rx={14} fill="none" stroke={AMA} strokeWidth={12} opacity={tw(s, 17.8, 18)} />
    <text textAnchor="middle" y={245} fontFamily={UI} fontWeight={800} fontSize={44} fill="#fff" opacity={tw(s, 18.6, 19)}>Comenta un número del 1 al 6</text>
    <text textAnchor="middle" y={330} fontFamily={UI} fontWeight={700} fontSize={28} fill="#A9B8E4" opacity={tw(s, 19.2, 19.6)}>Medio neutral · el resultado, en el próximo vídeo</text></g>;
};

// La prueba: se funde sobre el mapa, la cámara se acerca y se subraya; luego la hoja encoge y viaja con la cámara (relevo).
const Prueba: React.FC<{ s: number }> = ({ s }) => {
  const e = tw(s, 9.4, 10.2); if (e <= 0) return null;
  const z = tw(s, 9.4, 12.6, 1, 1.17), r = tw(s, 13, 14.4), esc = z + (0.24 - z) * r, sub = tw(s, 11, 11.9);
  const fin = s > 16.7 ? tw(s, 16.7, 17.3) : 0;
  return <div style={{ position: 'absolute', left: 540, top: 960, opacity: e * (1 - fin), transform: `translate(-50%,-50%) translateY(${400 * r - 900 * fin}px) scale(${esc}) rotate(${-4 * r}deg)`, width: 1240, height: 2060, background: '#FFFDF6', boxShadow: `0 30px 80px rgba(11,24,56,${0.5 * r + 0.1})`, color: TINTA }}>
    <div style={{ position: 'absolute', left: 190, right: 190, top: 640, fontFamily: UI, fontWeight: 700, fontSize: 28, color: GRIS, letterSpacing: 1 }}>BOLETÍN OFICIAL DEL ESTADO · 11 de junio de 2024</div>
    <div style={{ position: 'absolute', left: 190, right: 190, top: 705, height: 5, background: NAVY }} />
    <div style={{ position: 'absolute', left: 190, right: 190, top: 745, fontFamily: SERIF, fontSize: 74, lineHeight: 1.18 }}>Ley Orgánica 1/2024, de 10 de junio, <span style={{ position: 'relative', whiteSpace: 'nowrap' }}>de amnistía<svg style={{ position: 'absolute', left: -18, top: -10, overflow: 'visible' }} width={390} height={106}><path d="M22 60 C10 6 330 -8 366 38 C392 92 80 116 24 74" fill="none" stroke={ROJO} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${sub} 2`} /></svg></span> para la normalización institucional, política y social en Cataluña.</div>
    <div style={{ position: 'absolute', left: 190, top: 1240, fontFamily: UI, fontWeight: 700, fontSize: 26, color: GRIS }}>Recreación del título de la ley</div>
  </div>;
};

type Fr = [number, number, string]; // inicio, fin, texto; *clave*
const SUB: Fr[] = [[0.1, 2.7, 'Puigdemont está *muy* *de* *vuelta.*'], [3.9, 6.4, 'Se fue a Bélgica en *2017.*'], [7.2, 9.3, 'Este julio, Luxemburgo *avaló*'], [9.9, 13.1, 'la ley que le ha dejado *volver.*'], [14.4, 16.7, 'Para unos es *esto.* Para otros, *lo* *contrario.*']];
const Subs: React.FC<{ s: number }> = ({ s }) => { const q = SUB.find(([a, b]) => s >= a && s < b); if (!q) return null; const W = q[2].split(' '); const d = Math.min(0.32, (q[1] - q[0] - 0.4) / W.length);
  return <div style={{ position: 'absolute', left: 130, right: 130, top: 300, textAlign: 'center', fontFamily: UI, fontWeight: 800, fontSize: 62, lineHeight: 1.25 }}>{W.map((w, i) => { const on = s >= q[0] + i * d, k = w.startsWith('*'); return <span key={i} style={{ display: 'inline-block', margin: '0 9px', padding: k ? '0 12px' : 0, borderRadius: 10, color: '#fff', background: k && on ? VERDE : 'transparent', opacity: on ? 1 : 0.28 }}>{w.replace(/\*/g, '')}</span>; })}</div>; };
const LUGAR: [number, number, string][] = [[0, 3.1, 'EL PRAT · 12 DIC 2026'], [3.9, 6.7, 'BÉLGICA · 2017'], [7.1, 9.6, 'LUXEMBURGO · 16 JUL 2026']];

export const Expediente: React.FC = () => {
  const f = useCurrentFrame(), s = f / FPS_M, [x, y, z] = cam(s), osc = tw(s, 16.8, 17.5), claro = tw(s, 9.6, 10.1) * (1 - tw(s, 13, 13.5));
  const l = LUGAR.find(([a, b]) => s >= a && s < b);
  return <AbsoluteFill style={{ background: `radial-gradient(80% 55% at 50% 50%, ${NAVY2}, ${OSC} 85%)` }}>
    <style>{[500, 700, 800].map((w) => `@font-face{font-family:Inter;font-weight:${w};src:url(${staticFile(`fuentes/inter-latin-${w}-normal.woff2`)})}`).join('') + `@font-face{font-family:'Instrument Serif';src:url(${staticFile('fuentes/instrument-serif-latin-400-normal.woff2')})}@font-face{font-family:'Instrument Serif';font-style:italic;src:url(${staticFile('fuentes/instrument-serif-latin-400-italic.woff2')})}@font-face{font-family:'JetBrains Mono';font-weight:700;src:url(${staticFile('fuentes/jetbrains-mono-latin-700-normal.woff2')})}`}</style>
    <svg viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
      <g transform={`translate(540 1000) scale(${z}) translate(${-x} ${-y})`}>
        {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M-1900 ${-2200 + i * 190} H4200`} stroke="#fff" opacity={0.045} strokeWidth={3} />)}
        {s < 14.6 && <Mapa s={s} f={f} />}
        {s > 13 && s < 17.8 && <g transform={`translate(${TAB[0]} ${TAB[1]})`}><Postura x={-235} k={tw(s, 14.2, 14.7)} tono={ROJO} quien="En contra" t={['Impunidad', 'a cambio', 'de votos']} /><Postura x={235} k={tw(s, 14.2, 14.7)} tono={NAVY2} quien="A favor" t={['Pasar', 'página a un', 'conflicto']} /></g>}
        {s > 16.6 && <g transform={`translate(${VEN[0]} ${VEN[1]})`}><Ventana s={s} /></g>}
      </g>
    </svg>
    <Prueba s={s} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(11,24,56,${0.74 - 0.74 * osc}) 0, rgba(11,24,56,${0.68 - 0.68 * osc}) 25%, transparent 34%)` }} />
    {s < 2.7 && <div style={{ position: 'absolute', left: 0, right: 0, top: 1370, textAlign: 'center', fontFamily: UI, fontWeight: 800, fontSize: 76, lineHeight: 1.08, color: '#fff', textShadow: '0 4px 0 #0B1838, 0 0 30px #0B1838', transform: `scale(${tw(s, 0, 0.3, 1.15, 1, sale)})` }}>9 AÑOS FUERA.<br /><span style={{ color: AMA }}>VUELVE SIN JUICIO.</span></div>}
    <Subs s={s} />
    {l && <div style={{ position: 'absolute', left: 0, right: 0, top: 1610, textAlign: 'center' }}><span style={{ fontFamily: MONO, fontWeight: 700, fontSize: 32, color: '#fff', background: OSC, borderLeft: `8px solid ${AMA}`, padding: '12px 22px', opacity: tw(s, l[0], l[0] + 0.3) }}>{l[2]}</span></div>}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1700, textAlign: 'center', fontFamily: UI, fontWeight: 700, fontSize: 26, color: 'rgba(255,255,255,.85)' }}><span style={{ background: 'rgba(11,24,56,.75)', borderRadius: 20, padding: '8px 20px' }}>eldespachodeoverton.es · muestra sin voz · recreación ilustrada</span></div>
    {[2.7, 6.4, 13.2, 16.7].map((t) => <Sequence key={t} from={Math.round(t * FPS_M)} layout="none"><Audio src={staticFile('muestra-whoosh.wav')} volume={0.5} /></Sequence>)}
  </AbsoluteFill>;
};
