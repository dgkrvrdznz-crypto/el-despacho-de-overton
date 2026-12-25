"""Muestra de voz con Gemini TTS por la API de Google AI Studio (clave GEMINI_API_KEY).

Uso: python3 pipeline/voz_gemini_api.py <carpeta con caso.json> <salida.wav> [--voz Rasalgethi] [--modelo gemini-3.8-flash-tts]
Solo para comparar voces (23-12-2026). Los Reels diarios siguen con Chirp 3 HD (voz.py) hasta que Bitan decida;
Gemini en Reels necesita su permiso (17-12-2026: solo personajes, tope 2 €).
"""
import argparse, base64, io, json, os, sys, time, urllib.error, urllib.request, wave
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument('carpeta'); ap.add_argument('salida')
ap.add_argument('--voz', default='Rasalgethi'); ap.add_argument('--modelo', default='gemini-3.8-flash-tts')
a = ap.parse_args()
caso = json.loads((Path(a.carpeta) / 'caso.json').read_text())
texto = ' '.join(f['t'] for f in caso['voz']['frases']).replace('‖', '[short pause]')
estilo = caso['voz'].get('instrucciones_gemini') or (
    'Narrador masculino de España, castellano peninsular. Voz grave, cálida y agradable, con cuerpo, pegada al micrófono. '
    'Ritmo RÁPIDO y con energía, como un creador de TikTok que cuenta una historia a un amigo; frases encadenadas, sin pausas largas. '
    'Nada de voz de anuncio, ni de locutor solemne, ni robótica.')
clave = os.environ.get('GEMINI_API_KEY') or sys.exit('Falta GEMINI_API_KEY')
cuerpo = {
    'model': a.modelo,
    'input': [{'type': 'user_input', 'content': [{'type': 'text', 'text': texto,
               'annotations': [{'type': 'speech_metadata', 'style': estilo}]}]}],
    'response_format': {'type': 'audio'},
    'generation_config': {'speech_config': [{'voice': a.voz}]},
}
req = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions', data=json.dumps(cuerpo).encode(),
                             headers={'Content-Type': 'application/json', 'x-goog-api-key': clave})
for intento in range(6):  # 503 (demanda alta) y 429 (límite) suelen ser pasajeros
    try:
        r = json.load(urllib.request.urlopen(req, timeout=300)); break
    except urllib.error.HTTPError as e:
        msg = e.read().decode()[:800]
        if e.code in (429, 500, 503) and intento < 5:
            print(f'Error {e.code}, reintento en {20 * (intento + 1)} s'); time.sleep(20 * (intento + 1)); continue
        sys.exit(f'Error {e.code}: {msg}')

def buscar(o):  # primer campo "data" en base64 dentro de la respuesta
    if isinstance(o, dict):
        if isinstance(o.get('data'), str) and len(o['data']) > 1000: return o['data']
        o = list(o.values())
    if isinstance(o, list):
        for x in o:
            d = buscar(x)
            if d: return d
datos = buscar(r) or sys.exit('Respuesta sin audio: ' + json.dumps(r)[:800])
audio = base64.b64decode(datos)
Path(a.salida).parent.mkdir(parents=True, exist_ok=True)
if audio[:4] == b'RIFF':
    Path(a.salida).write_bytes(audio)
else:  # PCM 16 bits, 24 kHz, mono
    with wave.open(a.salida, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(audio)
print('Uso:', json.dumps(r.get('usage') or r.get('usageMetadata') or {}, ensure_ascii=False))
print('Guardado', a.salida)
