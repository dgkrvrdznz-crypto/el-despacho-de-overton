"""Voces de un vídeo de PERSONAJES (diálogo): python3 pipeline/dialogo.py <id>

Solo para casos con "tipo": "personajes". Cada línea de caso.dialogo la dice su personaje con su voz:
  "personajes": {"Greta": {"voz": "Kore"}, ...}, "dialogo": [{"quien": "Greta", "t": "...", "tono": "indignada", "pausa": 0.2}]
Motor: Gemini-TTS (actúa según "tono") SOLO en estos vídeos y con TOPE de gasto (aprobado por Bitan el 17-12-2026:
2 € en total, solo para la prueba de personajes; los Reels automáticos van siempre con Chirp, gratis).
El gasto se apunta en gemini-gasto.json (cada intento cuenta). Si el siguiente audio pasaría del tope, esa línea y las
siguientes se hacen con Chirp 3 HD (gratis) y se avisa en el informe.
Salida: public/<id>/voz.wav, palabras.json (con "quien" por palabra y "lineas"), informe-voz.txt
"""
import base64, json, os, re, subprocess, sys, unicodedata, urllib.request, wave, difflib
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ID = sys.argv[1]
caso = json.loads((RAIZ / 'casos' / ID / 'caso.json').read_text())
if caso.get('tipo') != 'personajes':
    sys.exit('dialogo.py solo vale para casos "tipo": "personajes" (los demás van con voz.py y Chirp).')
dic = {k: v for k, v in json.loads((RAIZ / 'pronunciacion.json').read_text()).items() if not k.startswith('_')}
GASTO = RAIZ / 'gemini-gasto.json'
gasto = json.loads(GASTO.read_text()) if GASTO.exists() else {'tope_usd': 2.0, 'gastado_usd': 0.0, 'registros': []}
MODELO = 'gemini-2.5-pro-tts'
USD_AUDIO = 20.0 / 1e6 * 25   # 20 $ por millón de tokens de audio, 25 tokens por segundo (tabla oficial, 17-12-2026)
USD_TEXTO = 1.0 / 1e6         # 1 $ por millón de tokens de texto (≈ 4 caracteres por token)
sal = RAIZ / 'public' / ID; sal.mkdir(parents=True, exist_ok=True)
tmp = sal / 'tmp'; tmp.mkdir(exist_ok=True)
SR = 24000

def para_voz(t):
    for k, v in sorted(dic.items(), key=lambda kv: -len(kv[0])):
        t = re.sub(r'(?<!\w)' + re.escape(k) + r'(?!\w)', v, t)
    return t

def norm(w):
    w = unicodedata.normalize('NFD', w.lower()); w = ''.join(c for c in w if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9ñ]', '', w)

def tts(texto, voz, f, tono=None, gemini=False, vel=1.0):
    clave = os.environ.get('GOOGLE_TTS_KEY')
    v = {'languageCode': 'es-ES', 'name': voz if gemini else f'es-ES-Chirp3-HD-{voz}'}
    entrada = {'text': texto}
    if gemini:
        v['modelName'] = MODELO
        entrada['prompt'] = (caso.get('direccion', '') + ' ' + (tono or '')).strip() or 'Natural, en español de España.'
    cuerpo = {'input': entrada, 'voice': v, 'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': SR, **({} if gemini else {'speakingRate': 1.1 * vel})}}
    cab = {'Content-Type': 'application/json', **({'X-Goog-Api-Key': clave} if clave else {})}
    req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', data=json.dumps(cuerpo).encode(), headers=cab)
    f.write_bytes(base64.b64decode(json.load(urllib.request.urlopen(req, timeout=180))['audioContent']))

def duracion(f):
    w = wave.open(str(f)); return w.getnframes() / w.getframerate()

avisos, partes, lineas, t0 = [], [], [], 0.0
for i, ln in enumerate(caso['dialogo']):
    voz = caso['personajes'][ln['quien']]['voz']
    texto = para_voz(ln['t']); f = tmp / f'l{i:02d}.wav'
    # estimación previa: ~0,08 s de audio por carácter, con margen
    previsto = len(texto) * 0.08 * 1.5 * USD_AUDIO + (len(texto) + 300) / 4 * USD_TEXTO
    usar_gemini = gasto['gastado_usd'] + previsto <= gasto['tope_usd']
    motor = 'gemini'
    if usar_gemini:
        try:
            tts(texto, voz, f, ln.get('tono'), gemini=True)
            coste = duracion(f) * USD_AUDIO + (len(texto) + len(caso.get('direccion', '')) + len(ln.get('tono', ''))) / 4 * USD_TEXTO
            gasto['gastado_usd'] = round(gasto['gastado_usd'] + coste, 5)
            gasto['registros'].append({'caso': ID, 'linea': i, 'seg': round(duracion(f), 2), 'usd': round(coste, 5)})
        except Exception as e:
            det = e.read().decode()[:400] if hasattr(e, 'read') else ''
            avisos.append(f'línea {i}: Gemini falló ({e}) {det}; uso Chirp'); usar_gemini = False
    if not usar_gemini:
        motor = 'chirp'; tts(texto, voz, f, vel=ln.get('vel', 1.0))
        if not avisos or 'tope' not in avisos[-1]: avisos.append(f'línea {i}: Chirp (tope de Gemini alcanzado o fallo)')
    g = tmp / f'g{i:02d}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-af', f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur={max(ln.get("pausa", 0.12), 0.01)}', '-ar', '48000', '-ac', '1', str(g)], check=True)
    d = duracion(g); lineas.append({'quien': ln['quien'], 's': round(t0, 3), 'e': round(t0 + d, 3), 'motor': motor}); t0 += d
    partes.append(g)
GASTO.write_text(json.dumps(gasto, ensure_ascii=False, indent=1))
(tmp / 'lista.txt').write_text(''.join(f"file '{p}'\n" for p in partes))
voz = sal / 'voz.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(tmp / 'lista.txt'), '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '48000', str(voz)], check=True)

# Whisper línea a línea: instante de cada palabra y control de pronunciación
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
import numpy as np
from faster_whisper import WhisperModel
modelo = WhisperModel(os.environ.get('WHISPER_MODELO', 'small'), device='cpu', compute_type='int8')
palabras, fallos = [], []
for i, (ln, li, g) in enumerate(zip(caso['dialogo'], lineas, partes)):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(g), '-ar', '16000', '-ac', '1', str(tmp / 'w.wav')], check=True)
    w = wave.open(str(tmp / 'w.wav')); au = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    oidas = [(x.word.strip(), x.start, x.end) for s in modelo.transcribe(au, language='es', word_timestamps=True)[0] for x in s.words]
    gu = ln['t'].split(); A = [norm(x) for x in gu]; B = [norm(o[0]) for o in oidas]
    tiempos = [None] * len(gu)
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if op == 'equal':
            for k in range(i2 - i1): tiempos[i1 + k] = oidas[j1 + k][1:]
        elif i2 > i1: fallos.append((ln['quien'], ' '.join(gu[i1:i2]), ' '.join(o[0] for o in oidas[j1:j2]) or '(nada)'))
    dur = li['e'] - li['s']
    for k, t in enumerate(tiempos):  # sin tiempo: reparto proporcional
        if t is None: tiempos[k] = (dur * k / len(gu), dur * (k + 1) / len(gu))
    palabras += [{'w': p, 's': round(li['s'] + t[0], 3), 'e': round(li['s'] + t[1], 3), 'quien': ln['quien']} for p, t in zip(gu, tiempos)]
(sal / 'palabras.json').write_text(json.dumps({'duracion': round(t0, 3), 'palabras': palabras, 'lineas': lineas}, ensure_ascii=False, indent=1))
inf = [f'Duración: {t0:.1f} s · motor: {MODELO} (tope {gasto["tope_usd"]} $) · gastado en total: {gasto["gastado_usd"]:.4f} $',
       f'Líneas: {len(lineas)} · Gemini: {sum(l["motor"] == "gemini" for l in lineas)} · Chirp: {sum(l["motor"] == "chirp" for l in lineas)}']
inf += avisos + [f'  {q}: guion «{x}» → se oye «{y}»' for q, x, y in fallos]
(sal / 'informe-voz.txt').write_text('\n'.join(inf) + '\n'); print('\n'.join(inf))
