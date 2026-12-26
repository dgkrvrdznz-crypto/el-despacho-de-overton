// La imagen y la música responden a la interpretación de la voz (dirección creativa de Bitan, 25-12-2026).
// Lee de palabras.json los tonos, énfasis y silencios que escribe pipeline/interpreta.py. Es la respuesta de fondo, común
// a todos los vídeos y discreta; el chiste o la revelación de cada frase los pone la escena con sus beats.
// Todo se escala desde el centro, así que no descentra nada, y sin datos de interpretación no cambia nada.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

export type Tono = 'neutro' | 'ironia' | 'sarcasmo' | 'indignacion' | 'incredulidad' | 'sorpresa' | 'gravedad' | 'expectacion' | 'complicidad' | 'contundencia';
export type DatosVoz = { tonos?: { tono: Tono; s: number; e: number }[]; enfasis?: number[]; silencios?: { s: number; e: number }[] };

// golpe: cuánto salta la cámara en cada énfasis · empuje: acercamiento lento durante el tono (negativo = se aleja)
// luz: oscurecido de los bordes · mus: volumen de la música · tiembla: px de sacudida en el golpe
const R: Record<Tono, { golpe: number; empuje: number; luz: number; mus: number; tiembla: number }> = {
  neutro: { golpe: 0.02, empuje: 0, luz: 0, mus: 1, tiembla: 0 },
  ironia: { golpe: 0.035, empuje: 0.03, luz: 0, mus: 0.9, tiembla: 0 },        // se acerca despacio, como quien mira de reojo
  sarcasmo: { golpe: 0.045, empuje: 0.02, luz: 0, mus: 0.88, tiembla: 0 },
  indignacion: { golpe: 0.045, empuje: 0.01, luz: 0.12, mus: 1.1, tiembla: 7 },
  incredulidad: { golpe: 0.02, empuje: -0.04, luz: 0, mus: 0.88, tiembla: 0 }, // se aleja: «¿esto va en serio?»
  sorpresa: { golpe: 0.05, empuje: 0, luz: 0, mus: 1.08, tiembla: 0 },
  gravedad: { golpe: 0.012, empuje: 0.015, luz: 0.3, mus: 0.8, tiembla: 0 },
  expectacion: { golpe: 0.04, empuje: 0.035, luz: 0.24, mus: 0.8, tiembla: 0 },
  complicidad: { golpe: 0.02, empuje: 0, luz: 0, mus: 0.95, tiembla: 0 },
  contundencia: { golpe: 0.04, empuje: 0, luz: 0, mus: 1.08, tiembla: 3 },
};
const lim = (x: number) => Math.min(1, Math.max(0, x));
const suave = (x: number) => { const k = lim(x); return k * k * (3 - 2 * k); };

export const estado = (d: DatosVoz, t: number) => {
  let zoom = 0, luz = 0, mus = 1, tx = 0;
  const T = d.tonos || [];
  T.forEach((x, i) => {
    const fin = T[i + 1]?.s ?? x.e + 0.3; // el tono dura hasta que empieza el siguiente: incluye su silencio
    const peso = suave((t - x.s + 0.1) / 0.25) * (1 - suave((t - fin + 0.1) / 0.25)); if (!peso) return;
    const r = R[x.tono] || R.neutro; const av = lim((t - x.s) / Math.max(0.4, fin - x.s));
    zoom += peso * (r.empuje >= 0 ? r.empuje * av : -r.empuje * (1 - av)); luz += peso * r.luz;
  });
  (d.enfasis || []).forEach((s) => {
    const dt = t - s; if (dt < -0.05 || dt > 0.6) return;
    const r = R[T.find((x) => s >= x.s - 0.01 && s <= x.e)?.tono || 'neutro'];
    const e = dt < 0.06 ? suave((dt + 0.05) / 0.11) : Math.exp(-(dt - 0.06) * 7);
    zoom += r.golpe * e; tx += r.tiembla * e * Math.sin(dt * 75);
  });
  // La música NO se corta en los silencios (Bitan, 26-12: «la música se para y las pausas son rarillas»): sostiene la pausa.
  // Sigue el tono de cada frase, pero con poca diferencia y transiciones de un segundo, para que no se note el escalón.
  let sm = 0, sp = 0;
  for (let k = -5; k <= 5; k++) { const u = t + k * 0.1; const x = T.find((y, i) => u >= y.s - 0.1 && u < (T[i + 1]?.s ?? y.e + 0.3) - 0.1); const w = 1 - Math.abs(k) / 6; sm += w * (R[x?.tono || 'neutro'] || R.neutro).mus; sp += w; }
  mus = sm / sp;
  return { zoom: 1 + Math.min(0.08, zoom), luz: Math.min(0.35, luz), mus, tx };
};

export const Respuesta: React.FC<{ d: DatosVoz; children: React.ReactNode }> = ({ d, children }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const s = estado(d, f / fps);
  const z = s.zoom + Math.abs(s.tx) / 400; // margen para que la sacudida no enseñe el borde
  return (
    <>
      <AbsoluteFill style={{ transform: `translateX(${s.tx}px) scale(${z})` }}>{children}</AbsoluteFill>
      {s.luz > 0.005 && <AbsoluteFill style={{ pointerEvents: 'none', background: `radial-gradient(75% 60% at 50% 50%, transparent 40%, rgba(6,10,28,${s.luz * 1.4}) 125%)` }} />}
    </>
  );
};
