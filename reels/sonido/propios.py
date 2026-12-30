"""Sonidos propios de Overton (sin licencia de terceros):  python3 sonido/propios.py <carpeta>
La firma son seis pasos, como las seis posiciones de la ventana de Overton: de «impensable» a «ley»."""
import subprocess, sys, tempfile, wave, numpy as np, mido
from pathlib import Path
from scipy.signal import butter, sosfilt
SR = 48000; SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'; r = np.random.default_rng(11)
f = lambda x, a, t, o=2: sosfilt(butter(o, a, t, fs=SR, output='sos'), x)
T = lambda d: np.arange(int(d * SR)) / SR
def midi(notas, dur):  # (programa, nota, inicio, largo, fuerza)
    m = mido.MidiFile(ticks_per_beat=1000); tr = mido.MidiTrack(); m.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo', tempo=1000000)); pr = sorted({n[0] for n in notas})
    for i, p in enumerate(pr): tr.append(mido.Message('program_change', channel=i, program=p)); tr.append(mido.Message('control_change', channel=i, control=91, value=60))
    ev = sorted([(int(1000 * a), 1, pr.index(p), n, v) for p, n, a, l, v in notas] + [(int(1000 * (a + l)), 0, pr.index(p), n, 0) for p, n, a, l, v in notas]); t = 0
    for q, on, c, n, v in ev: tr.append(mido.Message('note_on' if on else 'note_off', channel=c, note=n, velocity=v, time=q - t)); t = q
    with tempfile.TemporaryDirectory() as d:
        m.save(d + '/a.mid'); subprocess.run(['fluidsynth', '-ni', '-g', '0.8', '-r', str(SR), '-F', d + '/a.wav', SF, d + '/a.mid'], check=True, capture_output=True)
        with wave.open(d + '/a.wav') as w: x = np.frombuffer(w.readframes(-1), np.int16).reshape(-1, 2).astype(float) / 32768
    y = np.zeros((int(dur * SR), 2)); n = min(len(x), len(y)); y[:n] = x[:n]; k = int(.25 * SR); y[-k:] *= np.linspace(1, 0, k)[:, None]; return y
def clic(g=1): t = T(.05); return (f(r.standard_normal(len(t)), [1800, 7000], 'band') * np.exp(-t * 260) * .8 + np.sin(2 * np.pi * 950 * t) * np.exp(-t * 170) * .4) * g
def sub(d=1.2, a=48, b=70): t = T(d); return np.sin(2 * np.pi * (a * t + b / 14 * (1 - np.exp(-t * 14)))) * np.exp(-t * 3.4 / d)
def pon(y, x, q, g=1.0):
    k = int(q * SR); x = x[:len(y) - k]; y[k:k + len(x)] += (x if x.ndim == 2 else x[:, None]) * g; return y
def firma(paso=.085, final='mayor', dur=1.9):
    N = [62, 64, 65, 67, 69, 74]; n = [(12, x, i * paso, .2, 74 + 7 * i) for i, x in enumerate(N)]; q = 5 * paso  # marimba: seis pasos en re
    if final == 'mayor': n += [(0, x, q, 1.3, 84) for x in (50, 57, 62, 66)] + [(48, x, q, 1.1, 52) for x in (50, 57, 66)]
    if final == 'grave': n += [(0, x, q, 1.3, 88) for x in (38, 45, 50)] + [(43, 38, q, 1.2, 80)]
    if final == 'ironica': n[-1] = (12, 73, q, .25, 100); n += [(45, 68, q + .22, .2, 100), (45, 62, q + .38, .3, 96)]
    y = midi(n, dur)
    for i in range(6): pon(y, clic(.10 + .02 * i), i * paso)
    return pon(y, sub(.9), q, .30) if final in ('mayor', 'grave') else y
def ruido(d, fa, fb, forma, g=1):  # viento con filtro que se mueve
    t = T(d); x = r.standard_normal((len(t), 2)); y = np.zeros_like(x); n = 480; z = [np.zeros((1, 2)), np.zeros((1, 2))]; ba = lp = np.zeros(2)
    fr = fa * (fb / fa) ** (t / d); k = 2 * np.sin(np.pi * np.minimum(fr, 9000) / SR)
    for i in range(len(t)): lp = lp + k[i] * ba; hp = x[i] - lp - .9 * ba; ba = ba + k[i] * hp; y[i] = ba
    return y * forma(t / d)[:, None] * g
def hojas(ts, d):
    y = np.zeros((int(d * SR), 2))
    for i, q in enumerate(ts):
        t = T(.16); c = np.maximum(t - .085, 0)
        pon(y, f(r.standard_normal(len(t)), [1200, 6500], 'band') * np.exp(-((t - .045) / .028) ** 2) * .35 + (f(r.standard_normal(len(t)), [700, 3800], 'band') * np.exp(-c * 130) + .5 * np.sin(2 * np.pi * 310 * c) * np.exp(-c * 75)) * (t > .085), q, .75 + .25 * i / len(ts))
    return y
def golpe(d, g):  # el altavoz del móvil no da graves: el golpe lleva cuerpo a 180-700 Hz además del sub
    y = np.zeros((int(d * SR), 2)); t = T(d); pon(y, np.tanh(2.6 * sub(d, 44, 80)) * .7, 0)
    pon(y, np.tanh(2 * np.sin(2 * np.pi * (190 * t + 6 * (1 - np.exp(-t * 40)))) * np.exp(-t * 17)) * .8, 0); pon(y, f(r.standard_normal(len(t)), [300, 2600], 'band') * np.exp(-t * 32), 0, 1.3 * g); return y
P = {
 '11_ENDINGS_AND_SIGNATURE/overton_firma_seis_pasos_01': lambda: firma(), '11_ENDINGS_AND_SIGNATURE/overton_firma_grave_02': lambda: firma(final='grave'),
 '11_ENDINGS_AND_SIGNATURE/overton_firma_ironica_03': lambda: firma(final='ironica', dur=1.5), '11_ENDINGS_AND_SIGNATURE/overton_firma_corta_04': lambda: firma(.06, None, .8),
 '08_DATA_GRAPHICS/overton_libreta_anos_corta_01': lambda: hojas([0, .13, .27], .6), '08_DATA_GRAPHICS/overton_libreta_anos_larga_02': lambda: hojas([0, .12, .25, .39, .55, .72], 1.0), '08_DATA_GRAPHICS/overton_libreta_una_hoja_03': lambda: hojas([0], .3),
 '02_WHOOSH_TRANSITIONS/overton_viaje_mapa_01': lambda: ruido(.9, 300, 1500, lambda q: np.sin(np.pi * q ** .7) ** 2), '02_WHOOSH_TRANSITIONS/overton_paso_rapido_02': lambda: ruido(.32, 900, 4200, lambda q: np.sin(np.pi * q ** .8) ** 2),
 '03_RISERS/overton_subida_breve_01': lambda: ruido(1.4, 250, 5000, lambda q: q ** 2.6 * (1 - np.maximum(0, (q - .97) / .03))),
 '04_IMPACTS/overton_golpe_suave_cifra_01': lambda: golpe(.5, .5), '04_IMPACTS/overton_golpe_titular_02': lambda: golpe(1.1, 1.0)}
if __name__ == '__main__':
    for n, h in P.items():
        y = h(); y = y * (10 ** (-3 / 20) / np.abs(y).max()); k = int(.004 * SR); y[-k:] *= np.linspace(1, 0, k)[:, None]; p = Path(sys.argv[1]) / (n + '.wav'); p.parent.mkdir(parents=True, exist_ok=True)
        with wave.open(str(p), 'wb') as w: w.setparams((2, 2, SR, 0, 'NONE', '')); w.writeframes((y * 32767).astype('<i2').tobytes())
        print(p.name, round(len(y) / SR, 2))
