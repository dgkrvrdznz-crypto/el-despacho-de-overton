"""Voz de un Reel: python3 pipeline/voz.py <id> [--motor piper|google|gemini] [--voz NOMBRE]

1. Aplica el diccionario de pronunciación y locuta el guion frase a frase.
2. Whisper vuelve a transcribir el audio: da el instante de cada palabra (subtítulos y cortes)
   y detecta palabras mal pronunciadas comparando con el guion.
Salida: public/<id>/voz.wav, public/<id>/palabras.json, public/<id>/informe-voz.txt
Motores: piper (gratis, local), google (Chirp 3 HD, clave en GOOGLE_TTS_KEY),
gemini (Gemini-TTS con instrucciones de tono, misma clave).
"""
import argparse, base64, difflib, json, os, re, subprocess, sys, unicodedata, urllib.request, wave
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('id'); ap.add_argument('--motor', default=os.environ.get('VOZ_MOTOR', 'google'))
ap.add_argument('--voz', default=None); ap.add_argument('--pausa', type=float, default=0.15)
ap.add_argument('--velocidad', type=float, default=float(os.environ.get('VOZ_VELOCIDAD', '1.15')))
a = ap.parse_args()
caso = json.loads((RAIZ / 'casos' / a.id / 'caso.json').read_text())
if a.motor == 'gemini':
    sys.exit('Gemini-TTS solo se usa en vídeos de personajes, con pipeline/dialogo.py y su tope (Bitan, 17-12-2026). Los Reels van con Chirp.')
dic = {k: v for k, v in json.loads((RAIZ / 'pronunciacion.json').read_text()).items() if not k.startswith('_')}
sal = RAIZ / 'public' / a.id; sal.mkdir(parents=True, exist_ok=True)
tmp = sal / 'tmp'; tmp.mkdir(exist_ok=True)
SR = 24000

def norm(w):
    w = unicodedata.normalize('NFD', w.lower()); w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9ñ]', '', w)

def para_voz(t):
    for k, v in sorted(dic.items(), key=lambda kv: -len(kv[0])):
        t = re.sub(r'(?<!\w)' + re.escape(k) + r'(?!\w)', v, t)
    return t

# Dirección de voz: si el caso trae voz.frases, cada frase lleva su velocidad (vel) y su pausa posterior (pausa, s).
if caso['voz'].get('frases'):
    frases = [x['t'] for x in caso['voz']['frases']]
    direccion = [(x.get('vel'), x.get('pausa')) for x in caso['voz']['frases']]
    caso['voz']['texto'] = ' '.join(frases)
else:
    frases = [f.strip() for f in re.findall(r'[^.!?]+[.!?]+', caso['voz']['texto'])]
    direccion = [(None, None)] * len(frases)

def piper(texto, f):
    modelo = a.voz or str(RAIZ.parent / 'videos/voz/es_ES-sharvard-medium.onnx')
    subprocess.run(['piper', '--model', modelo, '--output_file', str(f), '--length_scale', '0.88'], input=texto.encode(), check=True, capture_output=True)

def google(texto, f, gemini=False, vel=None):
    clave = os.environ.get('GOOGLE_TTS_KEY')  # sin clave: la añade el entorno como cabecera X-Goog-Api-Key
    voz = {'languageCode': 'es-ES', 'name': a.voz or ('Fenrir' if gemini else 'es-ES-Chirp3-HD-Fenrir')}
    entrada = {'text': texto}
    if gemini:
        voz['modelName'] = 'gemini-2.5-flash-tts'; entrada['prompt'] = caso['voz']['instrucciones']
    cuerpo = {'input': entrada, 'voice': voz, 'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': SR, 'speakingRate': vel or a.velocidad}}
    cab = {'Content-Type': 'application/json', **({'X-Goog-Api-Key': clave} if clave else {})}
    req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', data=json.dumps(cuerpo).encode(), headers=cab)
    f.write_bytes(base64.b64decode(json.load(urllib.request.urlopen(req, timeout=120))['audioContent']))

# 1. Locución frase a frase, normalizada a 24 kHz mono
partes = []
for i, fr in enumerate(frases):
    f = tmp / f'f{i:02d}.wav'
    if a.motor == 'piper': piper(para_voz(fr), f)
    else: google(para_voz(fr), f, gemini=a.motor == 'gemini', vel=direccion[i][0])
    g = tmp / f'g{i:02d}.wav'
    pausa = direccion[i][1] if direccion[i][1] is not None else a.pausa * (1.8 if fr.endswith('?') else 1)
    pausa = max(pausa, 0.01)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-af', f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur={pausa}',
                    '-ar', str(SR), '-ac', '1', str(g)], check=True)
    partes.append(g)
(tmp / 'lista.txt').write_text(''.join(f"file '{p}'\n" for p in partes))
voz = sal / 'voz.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(tmp / 'lista.txt'), '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '48000', str(voz)], check=True)

# 2. Whisper: tiempos por palabra y control de pronunciación
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
import numpy as np
from faster_whisper import WhisperModel
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(voz), '-ar', '16000', '-ac', '1', str(tmp / 'w16.wav')], check=True)
w = wave.open(str(tmp / 'w16.wav')); audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
modelo = WhisperModel(os.environ.get('WHISPER_MODELO', 'small'), device='cpu', compute_type='int8')
segs, _ = modelo.transcribe(audio, language='es', word_timestamps=True)
oidas = [(x.word.strip(), x.start, x.end) for s in segs for x in s.words]

guion = caso['voz']['texto'].split()
A = [norm(x) for x in guion]; B = [norm(x[0]) for x in oidas]
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
tiempos = [None] * len(guion); fallos = []
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op == 'equal':
        for k in range(i2 - i1): tiempos[i1 + k] = (oidas[j1 + k][1], oidas[j1 + k][2])
    else:
        if i2 > i1: fallos.append((' '.join(guion[i1:i2]), ' '.join(o[0] for o in oidas[j1:j2]) or '(nada)'))
        if j2 > j1 and i2 > i1:
            s0, e0 = oidas[j1][1], oidas[j2 - 1][2]; paso = (e0 - s0) / (i2 - i1)
            for k in range(i2 - i1): tiempos[i1 + k] = (s0 + k * paso, s0 + (k + 1) * paso)
# huecos sin tiempo: se reparten entre vecinos
for k, t in enumerate(tiempos):
    if t is None:
        prev = next((tiempos[j][1] for j in range(k - 1, -1, -1) if tiempos[j]), 0.0)
        nxt = next((tiempos[j][0] for j in range(k + 1, len(tiempos)) if tiempos[j]), prev + 0.3)
        tiempos[k] = (prev, max(prev + 0.05, nxt))
palabras = [{'w': g, 's': round(t[0], 3), 'e': round(t[1], 3)} for g, t in zip(guion, tiempos)]
dur = len(audio) / 16000
(sal / 'palabras.json').write_text(json.dumps({'duracion': round(dur, 3), 'palabras': palabras}, ensure_ascii=False, indent=1))
informe = [f'Duración: {dur:.1f} s · motor: {a.motor}', f'Palabras: {len(guion)} · diferencias detectadas: {len(fallos)}']
informe += [f'  guion «{x}» → se oye «{y}»' for x, y in fallos]
(sal / 'informe-voz.txt').write_text('\n'.join(informe) + '\n')
print('\n'.join(informe))
