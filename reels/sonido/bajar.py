"""Descarga sin convertir los recursos de sonido/descarga.json [{"archivo": "...", "url": "..."}] a sonido/bajados/."""
import json, time, urllib.request
from pathlib import Path
A = Path(__file__).resolve().parent; (A / 'bajados').mkdir(exist_ok=True); UA = 'EduReelsMediaSearch/1.0 (short educational videos with attribution)'
for x in json.loads((A / 'descarga.json').read_text()):
    f = A / 'bajados' / x['archivo']
    if f.exists(): continue
    for k in range(4):
        try:
            f.write_bytes(urllib.request.urlopen(urllib.request.Request(x['url'], headers={'User-Agent': UA}), timeout=60).read()); print('OK', f.name, f.stat().st_size, flush=True); break
        except Exception as e:
            print('FALLO', f.name, str(e)[:80], flush=True); time.sleep(8 * (k + 1))
    time.sleep(2.5 if 'wikimedia' in x['url'] else .5)
