"""Descarga sin convertir los recursos de sonido/descarga.json [{"archivo": "...", "url": "..."}] a sonido/bajados/."""
import json, time, urllib.request
from pathlib import Path
A = Path(__file__).resolve().parent; (A / 'bajados').mkdir(exist_ok=True); UA = 'EduReelsMediaSearch/1.0 (short educational videos with attribution)'
INI = time.time()
for x in json.loads((A / 'descarga.json').read_text()):
    if time.time() - INI > 420: print('QUEDAN MÁS: volver a lanzar'); break
    f = A / 'bajados' / x['archivo']
    if f.exists(): continue
    for k in range(3):
        try:
            f.write_bytes(urllib.request.urlopen(urllib.request.Request(x['url'], headers={'User-Agent': UA}), timeout=25).read()); print('OK', f.name, f.stat().st_size, flush=True); break
        except Exception as e:
            print('FALLO', f.name, str(e)[:80], flush=True); print('  espera', getattr(e, 'headers', {}) and e.headers.get('Retry-After') if hasattr(e, 'headers') else ''); time.sleep(10 * (k + 1))
    time.sleep(2.5 if 'wikimedia' in x['url'] else .5)
