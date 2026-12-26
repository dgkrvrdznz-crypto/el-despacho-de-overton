// Punto de entrada para construir.mjs: pinta cada activo a SVG en el fotograma 0.
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ACTIVOS } from './registro';

/** Fotograma en el que se pintan las vistas fijas: las animaciones ya han terminado su entrada. */
export const FOTOGRAMA_MUESTRA = 120;
export const exportar = () => ACTIVOS.map(({ pinta, ...m }) => {
  const cuerpo = renderToStaticMarkup(<>{pinta(FOTOGRAMA_MUESTRA)}</>);
  return { ...m, codigo: (m as { codigo?: string }).codigo ?? `<Activo id="${m.id}" f={f} />`, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.w} ${m.h}" width="${m.w}" height="${m.h}">${cuerpo}</svg>` };
});
