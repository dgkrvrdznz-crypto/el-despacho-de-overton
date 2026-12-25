"""Acorta una voz ya grabada: recorta los silencios largos y acelera un poco, y ajusta palabras.json.
Uso: python3 pipeline/apretar.py <id> [aceleración, 1.03 por defecto, máximo 1.06]
Solo para voces Fenrir (la de Gemini ya sale acelerada y sin pausas: se copia tal cual).
Lee reels/voces/casos/voz-concierge-4/<id>/ (reserva Fenrir) o, si no existe, voz-Fenrir/<id>/ y escribe en public/<id>/. Después hay que repetir banda.py y subtitulos.py."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np

cid = sys.argv[1]
vel = min(float(sys.argv[2]) if len(sys.argv) > 2 else 1.03, 1.06)
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
des = f'{raiz}/public/{cid}/'
ori = next(d for d in (f'{raiz}/voces/casos/voz-{v}/{cid}/' for v in ('concierge-4', 'Fenrir')) if os.path.isdir(d))
os.makedirs(des, exist_ok=True)
with wave.open(ori + 'voz.wav') as w:
    par = w.getparams()
    a = np.frombuffer(w.readframes(-1), np.int16).reshape(-1, par.nchannels)
sr, paso = par.framerate, par.framerate // 100
n = len(a) // paso
silencio = np.sqrt((a[:n * paso].astype(np.float32) ** 2).reshape(n, -1).mean(1)) < 120

cortes, i = [], 0
while i < n:
    j = i
    while j < n and silencio[j]:
        j += 1
    largo = (j - i) / 100
    if i > 5 and j < n and largo >= 0.42:  # deja al menos 0,34 s de pausa
        c, medio = min(0.26, largo - 0.34), (i + j) / 200
        cortes.append((medio - c / 2, medio + c / 2))
    i = max(j, i + 1)

trozos, p, fundido = [], 0.0, int(0.008 * sr)
for s, e in cortes + [(len(a) / sr, None)]:
    trozos.append(a[int(p * sr):int(s * sr)].astype(np.float32))
    p = e
rampa = np.linspace(0, 1, fundido)[:, None]
for k, x in enumerate(trozos):
    if k:
        x[:fundido] *= rampa
    if k < len(trozos) - 1:
        x[-fundido:] *= rampa[::-1]
with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
    with wave.open(tmp.name, 'wb') as v:
        v.setparams(par)
        v.writeframes(np.concatenate(trozos).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp.name, '-af', f'atempo={vel}', des + 'voz.wav'], check=True)


def nuevo(t):
    return round((t - sum(min(max(t - s, 0), e - s) for s, e in cortes)) / vel, 3)


with open(ori + 'palabras.json') as f:
    d = json.load(f)
for x in d['palabras']:
    x['s'], x['e'] = nuevo(x['s']), nuevo(x['e'])
with wave.open(des + 'voz.wav') as v:
    antes, d['duracion'] = d['duracion'], round(v.getnframes() / v.getframerate(), 3)
with open(des + 'palabras.json', 'w') as f:
    json.dump(d, f, ensure_ascii=False)
print(f"{antes} s -> {d['duracion']} s · {len(cortes)} pausas recortadas · x{vel}")
