"""Banda sonora original sincronizada con la voz:  python3 pipeline/banda.py <id>

Sustituye la música General MIDI (musica.py) por una base de «informativo moderno» sintetizada aquí mismo:
pulso de bajo, pad de acordes desafinado y filtrado, reloj de hi-hat, y efectos en los puntos del guion
(subida antes del giro, leve bajada sin parar y golpe en el giro, cierre). Al ser 100 % propia no hay licencias
que revisar ni riesgo de reclamación de derechos en Instagram.

caso.json → "banda": {"giro": "trampa", "golpes": ["noventa", "Trescientos"], "bpm": 100, "tono": "la"}
Anclas = palabras del guion (como "en" de los planos). Sale public/<id>/musica.wav (48 kHz estéreo, ~-26 LUFS).
"""
import json, sys, unicodedata, wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
RAIZ = Path(__file__).resolve().parent.parent
NOTAS = {'la': 57, 'si': 59, 'do': 60, 're': 62, 'mi': 64, 'fa': 65, 'sol': 67}
PROG = [(0, [0, 3, 7]), (-4, [0, 4, 7]), (3, [0, 4, 7]), (-2, [0, 4, 7])]  # i–VI–III–VII en menor


def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    return ''.join(c for c in s if c.isalnum() and unicodedata.category(c) != 'Mn')


def ancla(ps, texto, desde=0):
    a = [norm(x) for x in texto.split() if norm(x)]
    W = [norm(p['w']) for p in ps]
    for k in range(desde, len(W)):
        if W[k:k + len(a)] == a: return ps[k]['s']
    return None


hz = lambda m: 440 * 2 ** ((m - 69) / 12)
filtro = lambda x, f, t='low', o=2: sosfilt(butter(o, f, t, fs=SR, output='sos'), x)


def env(n, a, r):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e


def saw(f, n, fase=0.0):
    t = np.arange(n) / SR
    return 2 * ((t * f + fase) % 1) - 1


def main(cid):
    caso = json.loads((RAIZ / 'casos' / cid / 'caso.json').read_text())
    ps = json.loads((RAIZ / 'public' / cid / 'palabras.json').read_text())
    dur = ps['duracion'] + 3.5  # la cola con el logo
    cfg = caso.get('banda', {})
    bpm = cfg.get('bpm', 100); tonica = NOTAS.get(cfg.get('tono', 'la'), 57)
    beat = 60 / bpm; compas = 4 * beat
    N = int(dur * SR); L = np.zeros(N); R = np.zeros(N)
    giro = ancla(ps['palabras'], cfg['giro']) if cfg.get('giro') else None
    golpes = [t for t in (ancla(ps['palabras'], g) for g in cfg.get('golpes', [])) if t is not None]
    animado = cfg.get('estilo') == 'animado'  # más pulso: bajo sincopado, palmas en 2 y 4, arpegio
    rng = np.random.default_rng(7)

    def pon(x, t, gan=1.0, pan=0.0):
        i = int(t * SR)
        if i >= N: return
        x = x[: N - i]
        L[i:i + len(x)] += x * gan * (1 - pan) ** 0.5; R[i:i + len(x)] += x * gan * (1 + pan) ** 0.5

    # pad: acorde por compás, 3 sierras desafinadas por nota, filtrado y con ataque lento
    k = 0; t = 0.0
    while t < dur:
        raiz, triada = PROG[k % 4]; n = int(compas * SR) + int(0.6 * SR)
        x = np.zeros(n)
        for iv in triada:
            for d, fa in ((-0.08, 0.0), (0.0, 0.33), (0.08, 0.66)):
                x += saw(hz(tonica + raiz + iv - 12) * 2 ** (d / 12), n, fa)
        x = filtro(x, 900 + 500 * (k % 2)) * env(n, 0.5, 0.6) * 0.045
        pon(x, t, pan=-0.3); pon(np.roll(x, 900), t, pan=0.3)
        # bajo: corcheas con «sidechain» (baja en cada negra)
        patron = [0, None, 12, 0, None, 0, 12, None] if animado else [0] * 8  # semitonos sobre la raíz (None = silencio)
        for c in range(8):
            if patron[c] is None: continue
            nb = int(beat / 2 * SR)
            fb = hz(tonica + raiz - 24 + patron[c])
            b = (np.sin(2 * np.pi * fb * np.arange(nb) / SR) + 0.3 * np.sin(4 * np.pi * fb * np.arange(nb) / SR)) * env(nb, 0.005, 0.12) * 0.22
            pon(b, t + c * beat / 2)
        k += 1; t += compas
    # reloj: hi-hat en semicorcheas (acentos en contratiempo), entra al segundo compás
    nh = int(0.05 * SR)
    hat = filtro(rng.standard_normal(nh), 7000, 'high') * np.exp(-np.arange(nh) / (0.012 * SR))
    t = compas
    i = 0
    while t < dur - 3:
        pon(hat, t, 0.05 if i % 4 == 2 else 0.022, pan=0.4 if i % 2 else -0.4)
        t += beat / 4; i += 1
    # bombo suave en cada negra desde el compás 2
    nk = int(0.3 * SR); tk = np.arange(nk) / SR
    kick = np.sin(2 * np.pi * (45 + 90 * np.exp(-tk * 30)) * tk) * np.exp(-tk * 9) * 0.35
    t = compas
    while t < dur - 3:
        pon(kick, t); t += beat
    if animado:
        # palmas (ruido filtrado con doble ataque) en los tiempos 2 y 4
        npal = int(0.18 * SR); tp = np.arange(npal) / SR
        palma = filtro(rng.standard_normal(npal), [900, 5000], 'band') * (np.exp(-tp * 40) + 0.6 * np.exp(-np.maximum(tp - 0.012, 0) * 30) * (tp > 0.012))
        t = 2 * compas + beat
        while t < dur - 3:
            pon(palma, t, 0.14); t += 2 * beat
        # arpegio brillante en semicorcheas a partir del compás 3 (notas del acorde, eco a la derecha)
        t = 2 * compas; k = 0
        while t < dur - 3.5:
            raiz, triada = PROG[int(t // compas) % 4]
            nota = tonica + raiz + [0, 7, 12, 7, 3 if triada[1] == 3 else 4, 7, 12, 15][k % 8]
            na = int(beat / 4 * SR * 0.9)
            x = (saw(hz(nota), na) + 0.5 * saw(hz(nota) * 2.002, na))
            x = filtro(x, 2600) * env(na, 0.003, 0.08) * 0.035
            pon(x, t, pan=-0.2); pon(x * 0.45, t + 3 * beat / 4, pan=0.5)
            t += beat / 4; k += 1
    # golpe (sub + ruido) en las cifras y en el giro
    ng = int(1.6 * SR); tg = np.arange(ng) / SR
    impacto = (np.sin(2 * np.pi * (38 + 60 * np.exp(-tg * 12)) * tg) * np.exp(-tg * 2.2) * 0.6
               + filtro(rng.standard_normal(ng), 2500) * np.exp(-tg * 7) * 0.25)
    for g in golpes: pon(impacto, g - 0.02, 0.8)
    if giro:
        # subida de ruido 2 s antes y golpe fuerte al decir la palabra
        nr = int(2.0 * SR)
        sub = filtro(rng.standard_normal(nr), 3000) * np.linspace(0, 1, nr) ** 2 * 0.12
        pon(sub, max(0, giro - 2.35))
        # la base baja un poco y vuelve, sin llegar a pararse (Bitan, 26-12: el corte total se notaba raro)
        a, b, c = int(max(0, giro - 0.5) * SR), int(giro * SR), int(min(dur, giro + 0.25) * SR)
        g = np.concatenate([np.linspace(1, 0.6, b - a), np.linspace(0.6, 1, c - b)]); L[a:c] *= g; R[a:c] *= g
        pon(impacto, giro, 1.2)
    # mezcla: suavizado de extremos, normaliza el pico a -3 dBFS (el render la baja con musica_vol)
    est = np.stack([L, R], 1)
    est *= env(N, 0.8, 2.5)[:, None]
    est = np.tanh(est * 1.4) / np.tanh(1.4)
    est *= 10 ** (-3 / 20) / max(1e-9, np.abs(est).max())
    sal = RAIZ / 'public' / cid / (sys.argv[2] if len(sys.argv) > 2 else 'musica.wav')
    with wave.open(str(sal), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((est * 32767).astype('<i2').tobytes())
    print(f'{sal} · {dur:.1f} s · {bpm} bpm · giro {giro} · golpes {golpes}')


if __name__ == '__main__':
    main(sys.argv[1])
