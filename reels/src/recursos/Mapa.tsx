import React from 'react';
import { useCurrentFrame } from 'remotion';
import { geoConicConformal, geoPath, geoCentroid } from 'd3-geo';
import { feature } from 'topojson-client';
import mundo from 'world-atlas/countries-50m.json';
import { Oscuro, Estrellas } from './base';
import { RecursoProps } from '../Reel';
import { ease, clamp } from '../util';
import { interpolate } from 'remotion';

export const PAISES = (feature(mundo as any, (mundo as any).objects.countries) as any).features as any[];
const FUND = ['056', '276', '250', '380', '442', '528'];
const UE27 = ['040', '056', '100', '191', '196', '203', '208', '233', '246', '250', '276', '300', '348', '372', '380', '428', '440', '442', '470', '528', '616', '620', '642', '703', '705', '724', '752'];
const CIUDAD: Record<string, [number, number]> = { 'Milán': [9.19, 45.46], 'Luxemburgo': [6.13, 49.61], 'Madrid': [-3.7, 40.42], 'Alemania': [9.5, 51.0], 'Países Bajos': [5.1, 52.2] };
const caja = (lon0: number, lat0: number, lon1: number, lat1: number) => ({ type: 'MultiPoint', coordinates: [[lon0, lat0], [lon1, lat0], [lon1, lat1], [lon0, lat1], [(lon0 + lon1) / 2, lat0], [(lon0 + lon1) / 2, lat1]] });

export const Mapa: React.FC<RecursoProps> = ({ p, tema }) => {
  const f = useCurrentFrame();
  const modo = p.modo as string;
  // modo italia: acercamiento progresivo de Europa a Italia
  const zi = modo === 'italia' ? ease(f, 0, 70) : 0;
  const mix = (a: number, b: number) => a + (b - a) * zi;
  const vista = modo === 'ue' ? caja(-11, 35, 30, 66) : modo === 'ruta' ? caja(1, 42.5, 16, 52.5) : modo === 'espana' ? caja(-11, 34.5, 6, 45.5) : modo === 'italia' ? caja(mix(-10, 5), mix(36, 36.5), mix(22, 19.5), mix(57, 47.5)) : caja(-10, 36, 22, 57);
  const proj = geoConicConformal().rotate([-10, 0]).parallels([40, 55]).fitExtent([[60, 180], [1020, 1100]], vista as any);
  const path = geoPath(proj);
  const ruta = () => {
    const a = proj(CIUDAD[p.desde as string])!, b = proj(CIUDAD[p.hasta as string])!;
    const k = ease(f, 3, 22); const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const cx = (a[0] + b[0]) / 2 - 120, cy = (a[1] + b[1]) / 2;
    return (
      <g>
        <path d={`M${a[0]},${a[1]} Q${cx},${cy} ${b[0]},${b[1]}`} fill="none" stroke={tema.acento} strokeWidth={9} strokeDasharray={`${len * 1.3}`} strokeDashoffset={len * 1.3 * (1 - k)} strokeLinecap="round" />
        {[[a, p.desde, 0], [b, p.hasta, 18]].map(([pt, nombre, d]: any, i) => (
          <g key={i} opacity={ease(f, d, d + 6)}>
            <circle cx={pt[0]} cy={pt[1]} r={16 + 8 * Math.abs(Math.sin(f / 6))} fill="none" stroke={tema.papel} strokeWidth={3} />
            <circle cx={pt[0]} cy={pt[1]} r={11} fill={tema.papel} />
            <text x={pt[0] + 26} y={pt[1] + (i ? -18 : 40)} fill={tema.papel} fontFamily="Instrument Serif" fontStyle="italic" fontSize={74}>{nombre}</text>
          </g>
        ))}
      </g>
    );
  };
  const es = PAISES.find((x) => x.id === '724');
  return (
    <Oscuro tema={tema}>
      <svg width={1080} height={1920}>
        {PAISES.map((c, i) => {
          const fund = FUND.includes(c.id); const idx = FUND.indexOf(c.id);
          let fill = tema.tierra || '#3a342a', op = 1, tr = '';
          if (modo === 'fundadores' && fund) { const k = ease(f, 4 + idx * 4, 10 + idx * 4); fill = k > 0.5 ? tema.papel : (tema.tierra || '#3a342a'); op = 0.6 + 0.4 * k; }
          if (modo === 'puzle') {
            if (!fund) { op = 0.25; } else {
              const [cx, cy] = proj(geoCentroid(c))!; const k = ease(f, 2, 30);
              const dx = (cx - 540) * 0.7 * k, dy = (cy - 640) * 0.7 * k; tr = `translate(${dx},${dy}) rotate(${(idx % 2 ? 1 : -1) * 14 * k} ${cx} ${cy})`;
              fill = tema.papel; op = 1 - 0.35 * k;
            }
          }
          if (modo === 'espana' && c.id === '724') fill = tema.acento;
          if (modo === 'ue' && UE27.includes(c.id)) { const k = ease(f, 2 + (UE27.indexOf(c.id) % 9) * 2, 8 + (UE27.indexOf(c.id) % 9) * 2); fill = k > 0.5 ? tema.papel : (tema.tierra || '#3a342a'); op = 0.55 + 0.45 * k; }
          if (modo === 'italia' && c.id === '380') fill = interpolate(f, [8, 18], [0, 1], clamp) > 0.5 ? tema.acento : tema.papel;
          return <path key={i} d={path(c) || ''} fill={fill} opacity={op} stroke={tema.fondo} strokeWidth={modo === 'ue' ? 1.5 : 2} transform={tr} />;
        })}
        {modo === 'ruta' && ruta()}
        {modo === 'italia' && (() => { const pt = proj(CIUDAD['Milán'])!; return (
          <g opacity={ease(f, 14, 20)}>
            <circle cx={pt[0]} cy={pt[1]} r={14} fill={tema.papel} />
            <text x={pt[0] + 30} y={pt[1] + 20} fill={tema.papel} fontFamily="Instrument Serif" fontStyle="italic" fontSize={80}>Milán</text>
          </g>); })()}
        {modo === 'espana' && (() => { const [x, y] = proj(geoCentroid(es))!; return <Estrellas cx={x} cy={y} r={300} tam={26} aparecer={4} />; })()}
      </svg>
      {modo === 'italia' && p.rotulo && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 980, textAlign: 'center', fontFamily: tema.maquina, fontSize: 150, letterSpacing: '0.2em', color: tema.papel, opacity: ease(f, 2, 8), transform: `translateY(${ease(f, 2, 10, -30, 0)}px)` }}>{p.rotulo as string}</div>
      )}
    </Oscuro>
  );
};

// Silueta de un país ajustada a una caja (para duelos y comparaciones)
export const Silueta: React.FC<{ id: string; x: number; y: number; w: number; h: number; fill: string }> = ({ id, x, y, w, h, fill }) => {
  const c = PAISES.find((k) => k.id === id);
  const proj = geoConicConformal().rotate([-10, 0]).parallels([40, 55]).fitExtent([[x, y], [x + w, y + h]], c);
  return <path d={geoPath(proj)(c) || ''} fill={fill} />;
};
