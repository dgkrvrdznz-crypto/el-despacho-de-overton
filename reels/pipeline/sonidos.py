"""Efectos de sonido sintéticos (provisionales) en public/sonidos/*.wav. python3 pipeline/sonidos.py"""
import numpy as np, wave
from pathlib import Path
SR = 48000; D = Path(__file__).resolve().parent.parent / 'public/sonidos'; D.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)
def env(n, a=0.002, r=0.2):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / r)
def lp(x, k):  # paso bajo sencillo
    y = np.copy(x)
    for _ in range(k): y = np.convolve(y, np.ones(5) / 5, 'same')
    return y
def guardar(nombre, x, vol=0.8):
    x = x / (np.max(np.abs(x)) + 1e-9) * vol
    with wave.open(str(D / f'{nombre}.wav'), 'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
def seg(s): return int(SR * s)
t = lambda s: np.arange(seg(s)) / SR
golpe = np.sin(2 * np.pi * (55 + 60 * np.exp(-t(0.6) * 18)) * t(0.6)) * env(seg(0.6), r=0.18) + lp(rng.standard_normal(seg(0.6)), 6) * env(seg(0.6), r=0.03) * 0.6
guardar('golpe', golpe)
sello = golpe[:seg(0.4)] * 0.7 + lp(rng.standard_normal(seg(0.4)), 2) * env(seg(0.4), r=0.015)
guardar('sello', sello)
mazo = np.sin(2 * np.pi * 180 * t(0.5)) * env(seg(0.5), r=0.06) + lp(rng.standard_normal(seg(0.5)), 1) * env(seg(0.5), r=0.02) + golpe[:seg(0.5)] * 0.5
guardar('mazo', mazo)
papel = lp(rng.standard_normal(seg(0.45)), 1) * (np.sin(np.pi * np.linspace(0, 1, seg(0.45))) ** 2) * (0.6 + 0.4 * rng.random(seg(0.45)))
guardar('papel', papel, 0.5)
n = seg(0.6); sw = np.linspace(0, 1, n)
whoosh = lp(rng.standard_normal(n), 3) * np.sin(np.pi * sw) ** 3
guardar('whoosh', whoosh, 0.5)
maq = np.zeros(seg(0.9))
for k in range(7):
    i = seg(0.05 + k * 0.11 + rng.random() * 0.02); c = lp(rng.standard_normal(seg(0.03)), 1) * env(seg(0.03), r=0.006)
    maq[i:i + len(c)] += c
guardar('maquina', maq, 0.45)
golpes = np.zeros(seg(1.2))
for k in range(6):
    i = seg(k * 0.18); golpes[i:i + seg(0.3)] += golpe[:seg(0.3)] * (0.6 + 0.08 * k)
guardar('golpes', golpes, 0.7)
piezas = np.zeros(seg(1.0))
for k in range(9):
    i = seg(rng.random() * 0.8); c = np.sin(2 * np.pi * (300 + rng.random() * 500) * t(0.08)) * env(seg(0.08), r=0.02); piezas[i:i + len(c)] += c
guardar('piezas', piezas, 0.4)
proy = (rng.standard_normal(seg(1.5)) * 0.05 + np.sign(np.sin(2 * np.pi * 24 * t(1.5))) * 0.03)
guardar('proyector', lp(proy, 2), 0.25)
nota = lambda f, d: np.sin(2 * np.pi * f * t(d)) * env(seg(d), a=0.01, r=d * 0.5) + 0.3 * np.sin(2 * np.pi * 2 * f * t(d)) * env(seg(d), a=0.01, r=d * 0.3)
triste = np.concatenate([nota(392, 0.35), nota(370, 0.35), nota(349, 0.35), nota(330, 0.9)])
guardar('triste', triste, 0.45)
acorde = sum(nota(f, 1.4) for f in (262, 330, 392, 523))
guardar('acorde', acorde, 0.5)
guardar('corte', golpe[:seg(0.3)], 0.6)
# cama musical provisional: pulso grave y tic de reloj a 96 ppm
dur = 60; tt = np.arange(seg(dur)) / SR; beat = 60 / 96
bajo = np.sin(2 * np.pi * 55 * tt) * (0.5 + 0.5 * np.cos(2 * np.pi * tt / beat)) * 0.5
tic = np.zeros_like(tt)
for k in range(int(dur / beat * 2)):
    i = seg(k * beat / 2); c = lp(rng.standard_normal(seg(0.02)), 1) * env(seg(0.02), r=0.004) * (1 if k % 2 == 0 else 0.5); tic[i:i + len(c)] += c[:len(tic) - i]
pad = sum(np.sin(2 * np.pi * f * tt + 0.3 * np.sin(2 * np.pi * 0.1 * tt)) for f in (110, 164.8, 220)) * 0.08
guardar('musica', bajo + tic * 0.25 + pad, 0.5)
print('ok', sorted(p.name for p in D.glob('*.wav')))

# silbato de árbitro (Bosman, 17-12)
_t = np.arange(seg(0.7)) / SR
silbato = np.sin(2 * np.pi * (2900 + 120 * np.sin(2 * np.pi * 28 * _t)) * _t) * np.minimum(1, _t * 40) * np.minimum(1, (0.7 - _t) * 12)
guardar('silbato', silbato, 0.35)
