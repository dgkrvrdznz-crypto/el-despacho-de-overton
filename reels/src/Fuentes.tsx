import React from 'react';
import { staticFile } from 'remotion';
const f = (fam: string, file: string, extra = '') => `@font-face{font-family:'${fam}';src:url(${staticFile('fuentes/' + file)}) format('woff2');${extra}}`;
export const Fuentes: React.FC = () => (
  <style>{[
    f('Outfit', 'outfit-latin-700-normal.woff2', 'font-weight:700'), f('Outfit', 'outfit-latin-500-normal.woff2', 'font-weight:500'),
    f('Instrument Serif', 'instrument-serif-latin-400-normal.woff2'), f('Instrument Serif', 'instrument-serif-latin-400-italic.woff2', 'font-style:italic'),
    f('Geist Mono', 'geist-mono-latin-wght-normal.woff2', 'font-weight:100 900'),
  ].join('')}</style>
);
