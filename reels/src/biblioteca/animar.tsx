// Entrada de la página de consulta: dibuja cualquier pieza en movimiento dentro de un elemento (ver construir.mjs).
import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Natural } from './natural-base';
import { ACTIVOS } from './registro';

const POR_ID = new Map(ACTIVOS.map((a) => [a.id, a]));
/** Monta la pieza en un shadow root (así los degradados de dos piezas no chocan) y devuelve cómo pintar un fotograma y cómo quitarla. */
const monta = (el: HTMLElement, id: string) => {
  const a = POR_ID.get(id);
  if (!a) return null;
  const casa = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
  const raiz = createRoot(casa);
  const estilo = { display: 'block', width: '100%', height: '100%' };
  return {
    /** `nat`: con el acabado natural (el de los Reels desde el caso 48) o con el dibujo anterior. */
    pinta: (f: number, nat = true) => flushSync(() => raiz.render(<svg viewBox={`0 0 ${a.w} ${a.h}`} style={estilo} role="img" aria-label={a.quien}><Natural si={nat}>{a.pinta(f)}</Natural></svg>)),
    quita: () => raiz.unmount(),
  };
};
Object.assign(window, { BIB: { monta } });
