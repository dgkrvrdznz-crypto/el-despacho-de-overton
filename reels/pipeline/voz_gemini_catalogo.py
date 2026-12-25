"""Catálogo de voces de Gemini TTS (API de AI Studio, secreto GEMINI_API_KEY). Solo para comparar voces (Bitan, 25-12-2026);
no cambia la voz de producción.

Uso: python3 pipeline/voz_gemini_catalogo.py muestras-voz/catalogo/plan.json <carpeta de salida>
plan.json: {"textos": {"A": [[estilo, texto], ...]}, "estilo_base": "...", "listar": true,
            "disenar": [{"id", "base_voice"?, "input"}], "muestras": [{"id", "voz", "texto", "modelo"?}]}
Cada texto es una lista de tramos [estilo, texto]: el estilo de cada tramo dirige la interpretación (intriga, sorpresa…).
Deja <salida>/<id>.wav y <salida>/manifiesto.json con lo que salió bien y los errores reales.
"""
import base64, json, os, sys, time, urllib.error, urllib.parse, urllib.request, wave
from pathlib import Path

plan = json.loads(Path(sys.argv[1]).read_text()); sal = Path(sys.argv[2]); sal.mkdir(parents=True, exist_ok=True)
clave = os.environ.get('GEMINI_API_KEY') or sys.exit('Falta GEMINI_API_KEY')
API = 'https://generativelanguage.googleapis.com/v1beta/'
man_f = sal / 'manifiesto.json'
man = json.loads(man_f.read_text()) if man_f.exists() else {'muestras': {}, 'voces_disenadas': {}, 'errores': {}}
ESPERA = plan.get('espera_s', 8)

def llamar(ruta, cuerpo=None, metodo=None):
    for intento in range(7):
        req = urllib.request.Request(API + ruta, data=json.dumps(cuerpo).encode() if cuerpo is not None else None, method=metodo,
                                     headers={'Content-Type': 'application/json', 'x-goog-api-key': clave})
        try:
            return json.load(urllib.request.urlopen(req, timeout=300))
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:1500]
            if e.code in (429, 500, 503) and intento < 6 and 'per day' not in msg.lower() and 'PerDay' not in msg:
                t = 15 * (intento + 1); print(f'  {e.code}, reintento en {t} s'); time.sleep(t); continue
            raise RuntimeError(f'{e.code}: {msg}')

def audio_de(o):
    if isinstance(o, dict):
        if isinstance(o.get('data'), str) and len(o['data']) > 1000: return o['data']
        o = list(o.values())
    if isinstance(o, list):
        for x in o:
            d = audio_de(x)
            if d: return d

def guardar_wav(b64, f):
    audio = base64.b64decode(b64)
    if audio[:4] == b'RIFF': f.write_bytes(audio); return
    with wave.open(str(f), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(audio)

def guardar_man(): man_f.write_text(json.dumps(man, ensure_ascii=False, indent=1))

if plan.get('listar'):
    voces, tok = [], ''
    while True:
        try:
            r = llamar('voices?' + urllib.parse.urlencode({'pageSize': 1000, **({'pageToken': tok} if tok else {})}))
        except RuntimeError as e:
            man['errores']['listar'] = str(e); break
        voces += r.get('voices', []); tok = r.get('nextPageToken') or r.get('next_page_token') or ''
        if not tok: break
    (sal / 'voces-todas.json').write_text(json.dumps(voces, ensure_ascii=False, indent=1))
    es = [v for v in voces if 'es' in json.dumps(v).lower()[:400]]
    print('Voces en la biblioteca:', len(voces), '· con «es» en sus datos:', len(es))
    guardar_man()

if plan.get('listar_propias'):  # voces diseñadas o remezcladas guardadas en el proyecto (no gasta cupo de voz)
    try:
        r = llamar('voices?type=prompted'); (sal / 'voces-propias.json').write_text(json.dumps(r, ensure_ascii=False, indent=1))
        print('Voces propias:', json.dumps(r, ensure_ascii=False)[:800])
        for nombre, dv in man['voces_disenadas'].items():  # recuperar el id real (voice_…) si no se guardó
            if not str(dv.get('id', '')).startswith('voice'):
                for v in r.get('voices', []):
                    if dv.get('input', '')[:60] in json.dumps(v, ensure_ascii=False):
                        dv['id'] = v.get('id') or v.get('name'); print('Recuperada', nombre, dv['id'])
    except RuntimeError as e:
        man['errores']['listar_propias'] = str(e)

for d in plan.get('disenar', []):
    if d['id'] in man['voces_disenadas']: continue
    prompted = {'input': d['input'], **({'base_voice': d['base_voice']} if d.get('base_voice') else {})}
    try:
        r = llamar('voices', {'store': True, 'voice': {'model': 'gemini-3.8-flash-tts', 'type': 'prompted', 'prompted': prompted}})
        man['voces_disenadas'][d['id']] = {**d, 'id': r.get('id') or r.get('name'), 'respuesta': {k: v for k, v in r.items() if k not in ('sample_audio', 'sampleAudio')}}
        if audio_de(r.get('sample_audio') or r.get('sampleAudio') or {}): guardar_wav(audio_de(r.get('sample_audio') or r.get('sampleAudio')), sal / f"{d['id']}-preview.wav")
        print('Diseñada', d['id'], man['voces_disenadas'][d['id']]['id'])
    except RuntimeError as e:
        man['errores'][d['id']] = str(e); print('ERROR', d['id'], e)
    guardar_man(); time.sleep(ESPERA)

for m in plan.get('muestras', []):
    if m['id'] in man['muestras']: continue
    voz = m['voz']
    if voz.startswith('@'):  # voz diseñada en este plan
        dv = man['voces_disenadas'].get(voz[1:])
        if not dv: man['errores'][m['id']] = f'falta la voz diseñada {voz}'; continue
        voz = dv['id']
    tramos = plan['textos'][m['texto']]
    contenido = [{'type': 'text', 'text': t, 'annotations': [{'type': 'speech_metadata', 'style': (plan['estilo_base'] + ' ' + e + ' ' + m.get('estilo', '')).strip()}]}
                 for e, t in tramos]
    cuerpo = {'model': m.get('modelo', 'gemini-3.8-flash-tts'), 'input': [{'type': 'user_input', 'content': contenido}],
              'response_format': {'type': 'audio'}, 'generation_config': {'speech_config': [{'voice': voz}]}}
    try:
        r = llamar('interactions', cuerpo); b = audio_de(r)
        if not b: raise RuntimeError('respuesta sin audio: ' + json.dumps(r)[:500])
        guardar_wav(b, sal / f"{m['id']}.wav")
        man['muestras'][m['id']] = {**m, 'voz_api': voz, 'uso': r.get('usage', {})}
        man['errores'].pop(m['id'], None); print('Guardada', m['id'])
    except RuntimeError as e:
        man['errores'][m['id']] = str(e); print('ERROR', m['id'], str(e)[:300])
        if 'per day' in str(e).lower() or 'PerDay' in str(e): print('Límite diario alcanzado: se para aquí.'); guardar_man(); break
    guardar_man(); time.sleep(ESPERA)
print(json.dumps({k: len(v) for k, v in man.items()}))
