// Movimiento de las figuras: funciones puras de `f` (30 fps), sin estado, para que Remotion repita siempre el mismo fotograma.
// Reglas (principios clásicos de animación y fases del gesto):
//  · el gesto tiene preparación → golpe → pausa sostenida → regreso, y vuelve a empezar;
//  · el movimiento nace en el hombro y llega con retraso al codo, la muñeca y el dedo;
//  · los ojos se adelantan a la cabeza; pelo, cadenas y manos llegan tarde;
//  · nadie está quieto del todo ni se mueve en simetría.
import { rnd } from './base';

export type Pt = [number, number];
export const lim = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
export const mezclaPt = (a: Pt, b: Pt, t: number): Pt => [mezcla(a[0], b[0], t), mezcla(a[1], b[1], t)];
/** Arranque y frenada suaves. */
export const suave = (t: number) => { const x = lim(t); return x * x * (3 - 2 * x); };
/** Arranca despacio, llega, se pasa un poco y se asienta. */
export const rebote = (t: number) => { const x = lim(t) ** 1.4 - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; };
/** 0 → 1 → 0: sube en [a, a+sube] y baja en [b, b+baja]. */
export const tramo = (u: number, a: number, sube: number, b: number, baja: number) => (u < b ? rebote((u - a) / sube) * (u >= a ? 1 : 0) : 1 - suave((u - b) / baja));
const mod = (f: number, n: number) => ((f % n) + n) % n;

/** Objetivos al azar entre -1 y 1 que cambian cada `periodo` fotogramas, con transición de `dura`. */
export const vaiven = (f: number, periodo: number, dura: number, semilla: number) => {
  const k = Math.floor(f / periodo), u = f - k * periodo;
  const v = (i: number) => rnd(i * 3.7 + semilla) * 2 - 1;
  return mezcla(v(k - 1), v(k), suave(u / dura));
};
/** Apertura de los párpados (1 abiertos, 0,1 cerrados): parpadeos irregulares, alguno doble. */
export const parpado = (f: number) => {
  const T = 96, k = Math.floor(f / T), u = f - k * T - 34 - rnd(k + 5) * 44;
  const cierre = (x: number) => (x < 0 || x > 7 ? 0 : x < 3 ? suave(x / 3) : 1 - suave((x - 3) / 4));
  return 1 - 0.9 * Math.max(cierre(u), rnd(k + 9) > 0.72 ? cierre(u - 10) : 0);
};
/** Apertura de la boca al hablar (0-1): sílabas agrupadas en frases, con pausas para respirar. */
export const silabas = (f: number) => {
  const u = mod(f, 88), frase = Math.min(suave(u / 5), 1 - suave((u - 68) / 7));
  return frase * (0.18 + 0.82 * Math.abs(Math.sin(f / 2.9) * Math.cos(f / 7.3)));
};
/** Golpes de énfasis (0-1) que acompañan a la frase: caída rápida y vuelta lenta. */
export const enfasis = (f: number, cada = 22) => { const u = mod(f, cada) / cada; return u < 0.25 ? suave(u / 0.25) : 1 - suave((u - 0.25) / 0.75); };

/** Codo de un brazo de dos huesos entre hombro y mano: cae hacia abajo y hacia fuera (`lado` 1 derecha de la imagen, -1 izquierda). */
export const codo = (h: Pt, m: Pt, l1: number, l2: number, lado: number): Pt => {
  const dx = m[0] - h[0], dy = m[1] - h[1], d = lim(Math.hypot(dx, dy), Math.abs(l1 - l2) + 1, l1 + l2 - 1);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), alto = Math.sqrt(Math.max(0, l1 * l1 - a * a)), ux = dx / d, uy = dy / d;
  const k = -uy * lado * 0.6 + ux > 0 ? 1 : -1;
  return [h[0] + ux * a - uy * alto * k, h[1] + uy * a + ux * alto * k];
};
/** Gira un punto alrededor de otro (grados). */
export const gira = (p: Pt, c: Pt, g: number): Pt => { const r = (g * Math.PI) / 180, x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)]; };

/** Estado del cuerpo en el fotograma: lo comparten cabeza, torso y brazos. */
export const cuerpoVivo = (f: number, gesto: string, energia: number) => {
  const e = energia, habla = gesto === 'habla';
  const golpe = habla ? enfasis(f) * (0.4 + 0.6 * rnd(Math.floor(f / 22) + 2)) : 0;
  const niega = gesto === 'enfado' ? Math.sin(f / 3.4) * suave(1 - Math.abs(mod(f, 120) - 50) / 26) : 0;
  const susto = gesto === 'sorpresa' ? 1 - rebote(f / 11) : 0;
  return {
    respira: Math.sin(f / 19) * e,
    balanceo: (Math.sin(f / 47) * 0.55 + vaiven(f, 130, 50, 3) * 0.3) * e,
    mira: (vaiven(f, gesto === 'tension' ? 26 : 74, 4, 11) * (gesto === 'tension' ? 1 : 0.6)) * e,
    giro: (vaiven(f - 5, 74, 16, 11) * (habla ? 0.2 : 0.13) + niega * 0.32) * e,
    ladea: (vaiven(f, 97, 26, 21) * (habla ? 2.4 : 1.5) + (gesto === 'duda' ? 4 : 0) + Math.sin(f / 31) * 0.5) * e,
    asiente: (golpe * 7 - susto * 22) * e,
    ceja: ((habla ? golpe * 7 : Math.max(0, vaiven(f, 83, 9, 31) - 0.35) * 9) + susto * -10 + (gesto === 'enfado' ? -2 * Math.abs(Math.sin(f / 26)) : 0)) * e,
    golpe: golpe * e,
  };
};
