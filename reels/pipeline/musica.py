"""Banda sonora de un Reel con instrumentos sampleados (FluidSynth + FluidR3_GM, licencia MIT).
python3 pipeline/musica.py <id>   ->  public/<id>/musica.wav

La música sigue la voz: lee palabras.json y las anclas de caso.json["musica"]:
  giro   - empieza la subida de tensión (trémolo de cuerdas y timbal)
  golpe  - silencio justo antes y golpe orquestal en la palabra
  calma  - baja a piano solo
  final  - acorde abierto para la pregunta final
Requisitos: apt install fluidsynth fluid-soundfont-gm; pip install mido
"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path
import mido

RAIZ = Path(__file__).resolve().parent.parent
cid = sys.argv[1]
caso = json.loads((RAIZ / 'casos' / cid / 'caso.json').read_text())
pal = json.loads((RAIZ / 'public' / cid / 'palabras.json').read_text())
SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'

def norm(w):
    w = unicodedata.normalize('NFD', w.lower()); w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9ñ]', '', w)

W = [norm(p['w']) for p in pal['palabras']]
def ancla(txt):
    a = [norm(x) for x in txt.split()]
    for k in range(len(W)):
        if W[k:k + len(a)] == a: return pal['palabras'][k]['s']
    raise SystemExit(f'Ancla de música no encontrada: {txt}')

m = caso.get('musica', {})
T_GIRO, T_GOLPE, T_CALMA, T_FINAL = (ancla(m[k]) for k in ('giro', 'golpe', 'calma', 'final'))
FIN = pal['duracion'] + 0.5
BPM = 96; NEGRA = 60 / BPM
TPS = 960  # ticks por segundo (tempo fijo 60 bpm en el MIDI, 960 ticks por negra = 1 s)

eventos = []  # (segundo, canal, tipo, a, b)
def nota(t, canal, n, dur, vel):
    eventos.append((t, canal, 'on', n, vel)); eventos.append((t + dur, canal, 'off', n, 0))
def cc(t, canal, num, val): eventos.append((t, canal, 'cc', num, val))

# Canales: 0 cuerdas (48), 1 pizzicato (45), 2 trémolo (44), 3 piano (0), 4 contrabajo (32+... usamos 43 cello), 5 metales (61), 9 percusión
PROG = {0: 48, 1: 45, 2: 44, 3: 0, 4: 42, 5: 61}
# Re menor: progresión i - VI - III - VII (Dm - Bb - F - C), un acorde por compás de 4 negras
ACORDES = [(50, [62, 65, 69]), (46, [62, 65, 70]), (41, [60, 65, 69]), (48, [60, 64, 67])]
COMPAS = 4 * NEGRA

t = 0.0; k = 0
while t < FIN:
    raiz, tri = ACORDES[k % 4]
    fase = 'calma' if t >= T_CALMA and t < T_FINAL else 'final' if t >= T_FINAL else 'tension' if t >= T_GIRO else 'caso'
    if not (T_GOLPE - 0.35 <= t < T_GOLPE):
        # pad de cuerdas
        if fase != 'calma':
            for n in tri: nota(t, 0, n - 12, COMPAS * 0.98, 52 if fase == 'caso' else 64)
        nota(t, 4, raiz - 12, COMPAS * 0.98, 70 if fase != 'calma' else 0)
    # pulso: pizzicato en corcheas durante el caso, trémolo en la tensión, piano en la calma
    for b in range(8):
        tb = t + b * NEGRA / 2
        if tb >= FIN or (T_GOLPE - 0.35 <= tb < T_GOLPE + 0.05): continue
        if fase == 'caso':
            nota(tb, 1, (tri + [tri[0] + 12])[b % 4], 0.2, 62 if b % 2 == 0 else 48)
        elif fase == 'tension' and tb < T_CALMA:
            nota(tb, 1, raiz + 12, 0.15, 70)
        elif fase in ('calma', 'final') and b % 2 == 0:
            nota(tb, 3, (tri + [tri[1] + 12])[(b // 2) % 4], NEGRA * 1.5, 46)
    t += COMPAS; k += 1

# subida: trémolo de cuerdas creciente del giro al golpe, con timbal en redoble
d = T_GOLPE - 0.35 - T_GIRO
if d > 0.5:
    for n in (62, 69, 74): nota(T_GIRO, 2, n, d, 80)
    for i in range(int(d * 10)):
        cc(T_GIRO + i * 0.1, 2, 11, int(40 + 87 * i / (d * 10)))
        nota(T_GIRO + i * 0.1, 9, 41, 0.08, int(30 + 70 * i / (d * 10)))  # tom grave como redoble
# golpe: bombo + platillo + metales en la palabra clave
nota(T_GOLPE, 9, 36, 0.5, 120); nota(T_GOLPE, 9, 49, 1.6, 100)
for n in (50, 57, 62, 65): nota(T_GOLPE, 5, n, 1.2, 105)
nota(T_GOLPE, 0, 38, 2.0, 100)
# final: acorde abierto (Re sus) en cuerdas y piano, sin resolver: la pregunta queda en el aire
for n in (50, 57, 62, 64, 69): nota(T_FINAL, 0, n, FIN - T_FINAL, 58)
nota(T_FINAL, 3, 74, FIN - T_FINAL, 50)

mid = mido.MidiFile(ticks_per_beat=TPS); pista = mido.MidiTrack(); mid.tracks.append(pista)
pista.append(mido.MetaMessage('set_tempo', tempo=1_000_000))
for c, pr in PROG.items(): pista.append(mido.Message('program_change', channel=c, program=pr, time=0))
for c in range(16):
    if c != 9: pista.append(mido.Message('control_change', channel=c, control=91, value=60, time=0))  # reverberación
pista.append(mido.Message('control_change', channel=2, control=11, value=40, time=0))
orden = {'off': 0, 'cc': 1, 'on': 2}
eventos.sort(key=lambda e: (e[0], orden[e[2]]))
ant = 0
for s, c, tipo, a, b in eventos:
    tick = int(round(s * TPS)); dt = max(0, tick - ant); ant = tick
    if tipo == 'on': pista.append(mido.Message('note_on', channel=c, note=a, velocity=b, time=dt))
    elif tipo == 'off': pista.append(mido.Message('note_off', channel=c, note=a, velocity=0, time=dt))
    else: pista.append(mido.Message('control_change', channel=c, control=a, value=b, time=dt))
sal = RAIZ / 'public' / cid; tmp = sal / 'tmp'; tmp.mkdir(parents=True, exist_ok=True)
mid.save(tmp / 'musica.mid')
subprocess.run(['fluidsynth', '-ni', '-g', '0.6', '-r', '48000', '-F', str(tmp / 'musica_bruta.wav'), SF, str(tmp / 'musica.mid')], check=True, capture_output=True)
# recorte a la duración del vídeo, normalización y compresión suave
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp / 'musica_bruta.wav'), '-t', f'{FIN:.2f}',
                '-af', f'acompressor=threshold=-20dB:ratio=2.5,loudnorm=I=-23:TP=-3,afade=t=out:st={FIN - 0.6:.2f}:d=0.6', '-ar', '48000', '-ac', '2', str(tmp / 'musica_n.wav')], check=True)
# atenuación bajo la voz: la música baja 5 dB mientras se habla y sube en las pausas (rampas de 120 ms)
import numpy as np, wave
w = wave.open(str(tmp / 'musica_n.wav')); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float32)
hablando = np.zeros(len(x), bool)
for p in pal['palabras']: hablando[int(p['s'] * 48000):int((p['e'] + 0.08) * 48000)] = True
env = np.where(hablando, 10 ** (-5 / 20), 1.0).astype(np.float32)
r = int(0.12 * 48000); env = np.convolve(env, np.ones(r) / r, 'same')
y = np.clip(x * env[:, None], -32768, 32767).astype(np.int16)
with wave.open(str(sal / 'musica.wav'), 'w') as o:
    o.setnchannels(2); o.setsampwidth(2); o.setframerate(48000); o.writeframes(y.tobytes())
print(f'musica.wav · {FIN:.1f} s · giro {T_GIRO:.1f} · golpe {T_GOLPE:.1f} · calma {T_CALMA:.1f} · final {T_FINAL:.1f}')
