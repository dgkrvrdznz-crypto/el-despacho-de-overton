"""Control de interpretación y sincronía:  python3 pipeline/expresion.py <id>

No sustituye a escuchar (una voz sin indicaciones ya varía por sí sola): mide si la voz cambia de verdad y si la imagen acompaña. Por cada tramo de tono: tono medio (Hz)
y su variación (semitonos), volumen (dB) y velocidad (palabras/s). Avisa si
  · hay menos de 3 tonos distintos, o un tramo pasa de 9 s sin cambiar;
  · un tramo marcado suena igual que la voz neutra (la indicación no ha surtido efecto: cambiarla o reescribir la frase);
  · un cambio de tono no tiene respuesta en la imagen (cambio de escena o beat a menos de 0,5 s);
  · un silencio largo cae sobre un plano sin nada que mirar (ningún beat ni escena justo antes o después).
"""
import json, sys, unicodedata, wave
from pathlib import Path
import numpy as np
RAIZ = Path(__file__).resolve().parent.parent
cid = sys.argv[1]; caso = json.loads((RAIZ / 'casos' / cid / 'caso.json').read_text()); d = json.loads((RAIZ / 'public' / cid / 'palabras.json').read_text())
if not d.get('tonos'): sys.exit('Sin datos de interpretación: caso.json no lleva voz.frases[].tono o falta pasar interpreta.py')
norm = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum() and unicodedata.category(c) != 'Mn')
ps = d['palabras']; W = [norm(p['w']) for p in ps]
def busca(fr, k0):
    a = [norm(x) for x in fr.split() if norm(x)]
    return next((k for k in range(k0, len(W)) if W[k:k + len(a)] == a), None)
marcas, k0 = [], 0
for i, e in enumerate(caso.get('escenas', [])):
    k = 0 if i == 0 else busca(e['en'], k0)
    if k is None: sys.exit(f"Ancla no encontrada: {e['en']}")
    marcas.append(ps[k]['s']); k0 = k + 1
    for b in e.get('beats', {}).values():
        j = busca(b, k)
        if j is not None: marcas.append(ps[j]['s'])
with wave.open(str(RAIZ / 'public' / cid / 'voz.wav')) as w: sr = w.getframerate(); x = np.frombuffer(w.readframes(-1), np.int16).reshape(-1, w.getnchannels())[:, 0].astype(np.float32) / 32768
def f0(seg):
    n = int(0.04 * sr); out = []
    for i in range(0, len(seg) - n, int(0.02 * sr)):
        q = seg[i:i + n] - seg[i:i + n].mean()
        if np.sqrt((q ** 2).mean()) < 0.02: continue
        F = np.fft.rfft(q * np.hanning(n), 2 * n); ac = np.fft.irfft(np.abs(F) ** 2)[:n]; a, b = int(sr / 320), int(sr / 65)
        p = a + int(ac[a:b].argmax())
        if ac[p] > 0.45 * ac[0]: out.append(sr / p)
    return np.array(out)
filas = []
for t in d['tonos']:
    seg = x[int(t['s'] * sr):int(t['e'] * sr)]; h = f0(seg); n = sum(t['s'] <= p['s'] < t['e'] for p in ps); sil = sum(z['e'] - z['s'] for z in d['silencios'] if t['s'] <= z['s'] < t['e'])
    act = seg[np.abs(seg) > 0.01]
    filas.append((t, float(np.median(h)) if len(h) else 0, float(np.std(12 * np.log2(h / np.median(h)))) if len(h) else 0, 20 * np.log10(np.sqrt((act ** 2).mean()) + 1e-9) if len(act) else -90, n / max(0.2, t['e'] - t['s'] - sil)))
base = [f for f in filas if f[0]['tono'] == 'neutro'] or filas
med = [float(np.mean([f[i] for f in base])) for i in (1, 2, 3, 4)]; avisos = []
print(f'{"tono":14}{"s":>6}{"e":>7}{"Hz":>7}{"±st":>6}{"dB":>7}{"pal/s":>7}  imagen')
for t, hz, st, db, v in filas:
    cerca = min((abs(m - t['s']) for m in marcas), default=99); print(f"{t['tono']:14}{t['s']:6.1f}{t['e']:7.1f}{hz:7.0f}{st:6.1f}{db:7.1f}{v:7.1f}  {'sí' if cerca <= 0.5 else f'a {cerca:.1f} s'}")
    if t['e'] - t['s'] > 9: avisos.append(f"{t['tono']} dura {t['e'] - t['s']:.0f} s seguidos (desde {t['s']:.1f})")
    if t['s'] > 0.1 and cerca > 0.5: avisos.append(f"el cambio a {t['tono']} (s {t['s']:.1f}) no coincide con ningún cambio en la imagen")
    if t['tono'] not in ('neutro',) and hz and abs(12 * np.log2(hz / med[0])) < 1 and abs(st - med[1]) < 0.6 and abs(db - med[2]) < 1.2 and abs(v - med[3]) / med[3] < 0.1: avisos.append(f"{t['tono']} (s {t['s']:.1f}) mide casi igual que la voz neutra: revisar la indicación o la frase")
for z in d['silencios']:
    if z['e'] - z['s'] >= 0.45 and not any(z['s'] - 0.8 <= m <= z['e'] + 0.4 for m in marcas): avisos.append(f"silencio de {z['e'] - z['s']:.2f} s en {z['s']:.1f} sin nada nuevo en pantalla")
if len({f[0]['tono'] for f in filas}) < 3: avisos.append('menos de tres tonos distintos en todo el vídeo')
print('\n'.join('AVISO: ' + a for a in avisos) or 'Sin avisos'); print(f'{len(avisos)} avisos')
