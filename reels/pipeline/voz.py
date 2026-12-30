"""Voz de un Reel: python3 pipeline/voz.py <id> [--motor piper|google|gemini] [--voz NOMBRE]

1. Aplica el diccionario de pronunciación y locuta el guion frase a frase.
2. Whisper vuelve a transcribir el audio: da el instante de cada palabra (subtítulos y cortes)
   y detecta palabras mal pronunciadas comparando con el guion.
Salida: public/<id>/voz.wav, public/<id>/palabras.json, public/<id>/informe-voz.txt
Motores: piper (gratis, local), google (Chirp 3 HD, clave en GOOGLE_TTS_KEY),
gemini (Gemini-TTS por Cloud: bloqueado en Reels), gemini-api (VOZ OFICIAL desde el 25-12-2026: Gemini TTS por la API de
AI Studio, voz es-es-concierge-4, clave GEMINI_API_KEY, plan gratis de 10 audios al día; se acelera x1,2 y se recortan las
pausas, la versión que eligió Bitan; si falla o se agota el cupo, sale con Chirp 3 HD Fenrir de reserva).
"""
import argparse, base64, difflib, json, os, re, subprocess, sys, unicodedata, urllib.error, urllib.request, wave
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
import interpreta
ap = argparse.ArgumentParser()
ap.add_argument('id'); ap.add_argument('--motor', default=os.environ.get('VOZ_MOTOR', 'google'))
ap.add_argument('--voz', default=None); ap.add_argument('--pausa', type=float, default=0.15)
ap.add_argument('--velocidad', type=float, default=float(os.environ.get('VOZ_VELOCIDAD', '1.15')))
ap.add_argument('--modo', default=None, help='continuo (guion entero en una llamada, por defecto) | frases (una llamada por frase, sistema anterior)')
a = ap.parse_args()
caso = json.loads((RAIZ / 'casos' / a.id / 'caso.json').read_text())
if a.motor == 'gemini':
    sys.exit('Gemini-TTS solo se usa en vídeos de personajes, con pipeline/dialogo.py y su tope (Bitan, 17-12-2026). Los Reels van con Chirp.')
dic = {k: v for k, v in json.loads((RAIZ / 'pronunciacion.json').read_text()).items() if not k.startswith('_')}
# Pronunciaciones en IPA (Chirp 3 HD las acepta con input.customPronunciations): sustituyen a los apaños ortográficos
IPA_F = RAIZ / 'pronunciacion-ipa.json'
ipa = {k: v for k, v in json.loads(IPA_F.read_text()).items() if not k.startswith('_')} if IPA_F.exists() else {}
modo = a.modo or caso['voz'].get('modo') or 'continuo'
if a.motor == 'piper': modo = 'frases'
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
    frases = [interpreta.ETIQUETA.sub('', re.sub(r'‖\{[\d.]+\}', '‖', x['t'])).replace('*', '') for x in caso['voz']['frases']]  # Chirp no entiende las marcas de interpretación
    direccion = [(x.get('vel'), x.get('pausa')) for x in caso['voz']['frases']]
    caso['voz']['texto'] = ' '.join(interpreta.limpia(x['t']) for x in caso['voz']['frases'])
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

def pausa_de(i, fr):
    p = direccion[i][1] if direccion[i][1] is not None else a.pausa * (1.8 if fr.endswith('?') else 1)
    return max(p, 0.01)

def sintetiza(cuerpo_input, vel, f):
    """Chirp 3 HD. Devuelve True si fue bien con lo pedido."""
    clave = os.environ.get('GOOGLE_TTS_KEY')
    voz = {'languageCode': 'es-ES', 'name': a.voz or 'es-ES-Chirp3-HD-Fenrir'}
    cuerpo = {'input': cuerpo_input, 'voice': voz, 'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': SR, 'speakingRate': vel}}
    cab = {'Content-Type': 'application/json', **({'X-Goog-Api-Key': clave} if clave else {})}
    req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', data=json.dumps(cuerpo).encode(), headers=cab)
    f.write_bytes(base64.b64decode(json.load(urllib.request.urlopen(req, timeout=180))['audioContent']))

# Gemini TTS por la API de AI Studio (voz elegida por Bitan el 25-12-2026: es-es-concierge-4 «dinámica»).
GEMINI_VOZ = 'es-es-concierge-4'
GEMINI_ESTILO = ('Locutor masculino de España, castellano peninsular con la z y la c bien pronunciadas (sin seseo), '
                 'tono natural de creador de contenido que habla a cámara, cercano y seguro, ritmo rápido y ágil; '
                 'nada de doblaje, anuncio ni telediario.')
GEMINI_POST = ('silenceremove=start_periods=1:stop_periods=-1:stop_duration=0.22:stop_threshold=-40dB:stop_silence=0.12,'
               'atempo=1.2')  # acelerado x1,2 y pausas recortadas: la versión «dinámica» que eligió Bitan

def gemini_api(salida):
    import time
    clave = os.environ.get('GEMINI_API_KEY')
    if not clave: raise RuntimeError('no hay GEMINI_API_KEY en este entorno')
    base = caso['voz'].get('instrucciones_gemini') or GEMINI_ESTILO
    # Un bloque por cambio de tono, cada uno con su estilo, en una sola llamada (documentación de Gemini TTS: speech_metadata)
    partes_g = interpreta.bloques(caso['voz']['frases']) if caso['voz'].get('frases') else [('neutro', ' '.join(frases))]
    contenido = [{'type': 'text', 'text': para_voz(t), 'annotations': [{'type': 'speech_metadata', 'style': f'{base} {interpreta.TONOS[tono]}'.strip()}]} for tono, t in partes_g]
    cuerpo = {'model': 'gemini-3.8-flash-tts',
              'input': [{'type': 'user_input', 'content': contenido}],
              'response_format': {'type': 'audio'},
              'generation_config': {'speech_config': [{'voice': a.voz if (a.voz or '').startswith(('es-', 'voice_')) else GEMINI_VOZ}]}}
    for intento in range(5):
        req = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', data=json.dumps(cuerpo).encode(),
                                     headers={'Content-Type': 'application/json', 'x-goog-api-key': clave})
        try:
            r = json.load(urllib.request.urlopen(req, timeout=300)); break
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf8', 'replace')[:600]
            if e.code in (429, 500, 503) and intento < 4 and 'per day' not in msg.lower():
                time.sleep(20 * (intento + 1)); continue
            raise RuntimeError(f'{e.code}: {msg}')
    def busca(o):  # todos los audios de la respuesta, en orden: con varios tramos podrían llegar por separado
        if isinstance(o, dict):
            if isinstance(o.get('data'), str) and len(o['data']) > 1000: return [o['data']]
            o = list(o.values())
        return [d for x in o for d in busca(x)] if isinstance(o, list) else []
    datos = busca(r)
    if not datos: raise RuntimeError('respuesta sin audio')
    crudo = tmp / 'gemini.wav'; pcm = b''; frec = 24000
    for d in datos:
        bruto = base64.b64decode(d)
        if bruto[:4] == b'RIFF':
            parte = tmp / 'parte.wav'; parte.write_bytes(bruto)
            # por ffmpeg: las cabeceras de streaming traen a veces un tamaño falso
            bruto = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(parte), '-f', 's16le', '-ar', str(frec), '-ac', '1', '-'], check=True, capture_output=True).stdout
        pcm += bruto
    with wave.open(str(crudo), 'wb') as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(frec); wf.writeframes(pcm)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(crudo), '-af',
                    'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08,' + GEMINI_POST + ',areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5',
                    '-ar', '48000', '-ac', '1', str(salida)], check=True)

voz = sal / 'voz.wav'
nota_ipa = ''
hecho = False
if a.motor == 'gemini-api':
    try:
        gemini_api(voz); hecho = True; modo = 'gemini'
        nota_ipa = f'voz {GEMINI_VOZ} (Gemini TTS, x1,2 y pausas recortadas)'
        print('Gemini TTS:', nota_ipa)
    except Exception as e:
        print(f'AVISO: Gemini TTS falló ({e}). Sale con la voz de reserva Chirp 3 HD Fenrir.')
        a.motor = 'google'; a.voz = 'es-ES-Chirp3-HD-Fenrir'; modo = caso['voz'].get('modo') or 'continuo'
        reserva = f'RESERVA FENRIR: Gemini falló ({str(e)[:160]})'
if hecho:
    pass
elif modo == 'continuo' and a.motor == 'google':
    # 1. Guion ENTERO en una sola llamada: la entonación fluye de una frase a otra (antes cada frase arrancaba de cero).
    #    Pausas con las marcas oficiales de Chirp 3 HD en el campo markup; nombres difíciles en IPA (customPronunciations).
    def marca(p):
        return '' if p < 0.3 else (' [pause short] ' if p < 0.5 else ' [pause] ')
    usados = {k: v for k, v in ipa.items() if re.search(r'(?<!\w)' + re.escape(k) + r'(?!\w)', caso['voz']['texto'])}
    def aplica_dic(t):  # el diccionario ortográfico solo para lo que no tiene IPA
        for k, v in sorted(dic.items(), key=lambda kv: -len(kv[0])):
            if k in usados: continue
            t = re.sub(r'(?<!\w)' + re.escape(k) + r'(?!\w)', v, t)
        return t
    # «‖» dentro de una frase = pausa corta dramática (p. ej. «la trampa: ‖ esto aún no es ley»).
    def arma(idx):
        m = ''.join(aplica_dic(frases[i]).replace('‖', ' [pause short] ') + (marca(pausa_de(i, frases[i])) if i != idx[-1] else '') for i in idx)
        return re.sub(r'\s+', ' ', m).strip()
    def simple(v):
        for x, y in (('ˈ', ''), ('ˌ', ''), ('.', ''), ('ɾ', 'r'), ('ð', 'd'), ('ʝ', 'j'), ('ŋ', 'n'), ('β', 'b'), ('ɣ', 'g')): v = v.replace(x, y)
        return v
    quitados = []
    def locuta(idx, vel, salida):
        # Si Google rechaza alguna pronunciación, se prueba una versión simplificada y, si tampoco vale,
        # esa palabra vuelve al diccionario ortográfico. Se registra todo.
        for intento in range(6):
            texto_b = ' '.join(frases[i] for i in idx)
            uso = {k: v for k, v in usados.items() if re.search(r'(?<!\w)' + re.escape(k) + r'(?!\w)', texto_b)}
            entrada = {'markup': arma(idx)}
            if uso:
                entrada['customPronunciations'] = {'pronunciations': [{'phrase': k, 'phoneticEncoding': 'PHONETIC_ENCODING_IPA', 'pronunciation': v} for k, v in uso.items()]}
            try:
                sintetiza(entrada, vel, salida); return entrada['markup']
            except urllib.error.HTTPError as e:
                msg = e.read().decode('utf8', 'replace')
                malos = re.findall(r'phrases are invalid: ([^.]+)\.', msg)
                if e.code != 400 or not malos: raise
                for m in [x.strip() for x in malos[0].split(',')]:
                    if m in usados and usados[m] != simple(usados[m]): usados[m] = simple(usados[m]); print(f'IPA simplificada para «{m}»: {usados[m]}')
                    elif m in usados: del usados[m]; quitados.append(m); print(f'IPA rechazada para «{m}»: vuelve al diccionario ortográfico')
        raise RuntimeError('No se pudo locutar el bloque')
    # Ritmo por bloques: frases seguidas con la misma «vel» van en UNA llamada (entonación continua); al cambiar de
    # velocidad empieza otro bloque. Así el gancho puede ir ágil y el giro más pausado sin perder naturalidad.
    base = caso['voz'].get('velocidad') or 1.12
    bloques = []
    for i in range(len(frases)):
        v = direccion[i][0] or base
        if bloques and abs(bloques[-1][1] - v) < 1e-6: bloques[-1][0].append(i)
        else: bloques.append(([i], v))
    partes, markups = [], []
    for j, (idx, v) in enumerate(bloques):
        crudo = tmp / f'bloque{j}.wav'; limpio = tmp / f'bloque{j}l.wav'
        markups.append(locuta(idx, v, crudo))
        pausa = pausa_de(idx[-1], frases[idx[-1]]) if j + 1 < len(bloques) else 0.01
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(crudo), '-af', f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur={pausa}', '-ar', '48000', '-ac', '1', str(limpio)], check=True)
        partes.append(limpio)
    (tmp / 'lista.txt').write_text(''.join(f"file '{p}'\n" for p in partes))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(tmp / 'lista.txt'), '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '48000', str(voz)], check=True)
    markup = '\n'.join(f'[{v}] {m}' for (_, v), m in zip(bloques, markups))
    vel = ' / '.join(f'{v:g}' for _, v in bloques)
    nota_ipa = f'IPA aceptada: {", ".join(f"{k}=/{v}/" for k, v in usados.items()) or "ninguna"}' + (f' · rechazada: {", ".join(quitados)}' if quitados else '')
    (tmp / 'markup.txt').write_text(markup)
    if 'reserva' in globals(): nota_ipa = reserva + ' · ' + nota_ipa
    print(f'Modo continuo · velocidad {vel} · {nota_ipa}')
else:
    # 1. Sistema anterior: locución frase a frase, normalizada a 24 kHz mono
    partes = []
    for i, fr in enumerate(frases):
        f = tmp / f'f{i:02d}.wav'
        if a.motor == 'piper': piper(para_voz(fr.replace('‖', '')), f)
        else: google(para_voz(fr.replace('‖', '')), f, gemini=a.motor == 'gemini', vel=direccion[i][0])
        g = tmp / f'g{i:02d}.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-af', f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur={pausa_de(i, fr)}',
                        '-ar', str(SR), '-ac', '1', str(g)], check=True)
        partes.append(g)
    (tmp / 'lista.txt').write_text(''.join(f"file '{p}'\n" for p in partes))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(tmp / 'lista.txt'), '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '48000', str(voz)], check=True)

# 2. Whisper: tiempos por palabra y control de pronunciación
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
import numpy as np
from faster_whisper import WhisperModel
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(voz), '-ar', '16000', '-ac', '1', str(tmp / 'w16.wav')], check=True)
w = wave.open(str(tmp / 'w16.wav')); audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
modelo = WhisperModel(os.environ.get('WHISPER_MODELO', 'medium'), device='cpu', compute_type='int8')
segs, _ = modelo.transcribe(audio, language='es', word_timestamps=True)
oidas = [(x.word.strip(), x.start, x.end) for s in segs for x in s.words]

guion = caso['voz']['texto'].split()
# Whisper escribe las cifras con números («29 %») y el guion en letra: se pasan a letra antes de comparar,
# para que el informe solo marque fallos de verdad (antes 4 de cada 6 «fallos» eran cifras bien dichas).
try:
    from num2words import num2words
except ImportError:
    num2words = None
def a_letra(w):
    t = w.replace('%', ' por ciento').replace('€', ' euros')
    if num2words:
        t = re.sub(r'\d+(?:[.,]\d+)?', lambda m: ' ' + num2words(int(m.group().replace('.', '').replace(',', '')) if ',' not in m.group() else float(m.group().replace('.', '').replace(',', '.')), lang='es') + ' ', t)
    return t.split() or [w]
oidas2 = []
for (w, s0, e0) in oidas:
    partes_w = a_letra(w)
    if len(partes_w) == 1: oidas2.append((partes_w[0], s0, e0)); continue
    paso = (e0 - s0) / len(partes_w)
    oidas2 += [(pw, s0 + k * paso, s0 + (k + 1) * paso) for k, pw in enumerate(partes_w)]
oidas = oidas2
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
datos = {'duracion': round(dur, 3), 'palabras': palabras}
if caso['voz'].get('frases'):
    # voz sin tocar + montaje de silencios y ritmo (se puede rehacer en local con interpreta.py sin gastar cupo)
    (sal / 'palabras-base.json').write_text(json.dumps(datos, ensure_ascii=False, indent=1)); voz.replace(sal / 'voz-base.wav')
    datos = interpreta.monta(caso['voz']['frases'], sal / 'voz-base.wav', datos, voz); dur = datos['duracion']
(sal / 'palabras.json').write_text(json.dumps(datos, ensure_ascii=False, indent=1))
informe = [f'Duración: {dur:.1f} s · motor: {a.motor} · modo: {modo}' + (f' · {nota_ipa}' if nota_ipa else ''), f'Palabras: {len(guion)} · diferencias detectadas: {len(fallos)}']
informe += [f'  guion «{x}» → se oye «{y}»' for x, y in fallos]
(sal / 'informe-voz.txt').write_text('\n'.join(informe) + '\n')
print('\n'.join(informe))
