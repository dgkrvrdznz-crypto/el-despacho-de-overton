import React from 'react';
import type { EscenaProps } from '../types/timeline';
import { OutroSequence } from '../components/OutroSequence';
export const Scene06_OutroCTA: React.FC<EscenaProps> = ({ dur, p }) => (
  <OutroSequence dur={dur} frase={p.frase || ['Europa, contada claro.', 'Más en']} dominio={p.dominio || 'eldespachodeoverton.es'} usuario={p.usuario || 'eldespachodeoverton'} />
);
