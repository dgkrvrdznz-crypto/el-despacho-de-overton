// Versión de desarrollo de la misma fábrica de JSX.
import { Fragment, pieza } from './jsx-runtime';
export { Fragment };
export const jsxDEV = (t: unknown, p: Record<string, unknown>, k?: string) => pieza(t, p, k);
