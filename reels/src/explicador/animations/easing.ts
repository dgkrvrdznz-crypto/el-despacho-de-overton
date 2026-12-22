import { interpolate, Easing, spring } from 'remotion';
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const easeOutCubic = Easing.out(Easing.cubic);
export const easeInOutCubic = Easing.inOut(Easing.cubic);
export const tween = (f: number, a: number, b: number, from = 0, to = 1, e = easeOutCubic) => interpolate(f, [a, b], [from, to], { ...clamp, easing: e });
// Entrada amortiguada: rebote 0 para UI, leve para sellos/chinchetas/monedas
export const entra = (f: number, fps: number, delay = 0, rebote: 'ui' | 'leve' | 'golpe' = 'ui') =>
  spring({ frame: f - delay, fps, config: rebote === 'ui' ? { damping: 200, stiffness: 120 } : rebote === 'leve' ? { damping: 14, stiffness: 160 } : { damping: 10, stiffness: 260, mass: 0.7 } });
// Pseudoaleatorio determinista y micro-vibración por semilla
export const rnd = (n: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
export const shake = (f: number, desde: number, seed = 1, amp = 10, dur = 12) => {
  const k = f - desde; if (k < 0 || k > dur) return { x: 0, y: 0 };
  const a = amp * (1 - k / dur);
  return { x: (rnd(seed * 31 + k) - 0.5) * 2 * a, y: (rnd(seed * 17 + k * 3) - 0.5) * 2 * a };
};
