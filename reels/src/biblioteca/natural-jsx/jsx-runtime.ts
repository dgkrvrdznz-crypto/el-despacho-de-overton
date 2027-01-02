// Fábrica de JSX de la biblioteca. Los ficheros que empiezan por `/** @jsxRuntime automatic @jsxImportSource ./natural-jsx */` pasan sus
// formas SVG (rect, path, circle…) por Forma.tsx, que les da volumen y material cuando el acabado natural está encendido.
// Apagado, cada etiqueta sale exactamente igual que con el JSX normal de React.
import { Fragment, createElement, type ElementType, type ReactNode } from 'react';
import { ENVUELTAS } from './Forma';

export { Fragment };
export const pieza = (t: unknown, { children, ...p }: Record<string, unknown>, k?: string) => {
  const C = (typeof t === 'string' && ENVUELTAS[t]) || (t as ElementType), q = k === undefined ? p : { ...p, key: k };
  return Array.isArray(children) ? createElement(C, q, ...(children as ReactNode[])) : children === undefined ? createElement(C, q) : createElement(C, q, children as ReactNode);
};
export const jsx = (t: unknown, p: Record<string, unknown>, k?: string) => pieza(t, p, k);
export const jsxs = jsx;
export type { JSX } from 'react';
