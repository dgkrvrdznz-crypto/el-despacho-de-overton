"""Busca en Openverse (Freesound y Wikimedia) sonidos CC0 o CC BY. Lee sonido/busqueda.json [[clave, consulta, seg_min, seg_max], …]
y deja sonido/candidatos.json con título, autor, licencia, duración, enlace y, si es de Freesound, descargas y valoración."""
import json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path
A = Path(__file__).resolve().parent; UA = 'EduReelsMediaSearch/1.0 (short educational videos with attribution)'
def pide(u, k=4):
    for i in range(k):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=30).read()
        except urllib.error.HTTPError as e:
            if e.code == 429 and i + 1 < k and int(e.headers.get('Retry-After') or 5) < 70: time.sleep(int(e.headers.get('Retry-After') or 5) + 1); continue
            raise
sal = json.loads((A / 'candidatos.json').read_text()) if (A / 'candidatos.json').exists() else {}
for clave, q, a, b in json.loads((A / 'busqueda.json').read_text()):
    if sal.get(clave): continue
    try: r = json.loads(pide('https://api.openverse.org/v1/audio/?' + urllib.parse.urlencode({'q': q, 'license': 'cc0,by', 'page_size': 20})))['results']
    except Exception as e: print(clave, 'FALLO', str(e)[:80], flush=True); continue
    L = []
    for x in r:
        d = (x.get('duration') or 0) / 1000
        if a <= d <= b: L.append({'titulo': x['title'], 'autor': x.get('creator'), 'licencia': 'CC0' if x['license'] == 'cc0' else f"CC BY {x.get('license_version')}", 'dur': round(d, 2), 'origen': x['foreign_landing_url'], 'url': x['url'], 'fuente': x['source'], 'tags': [t['name'] for t in (x.get('tags') or [])][:8]})
    for x in L[:7]:
        if x['fuente'] == 'freesound':
            try:
                h = pide(x['origen'], 2).decode('utf8', 'replace'); m = re.search(r'([\d,.]+k?)\s*(?:</[^>]+>\s*)*downloads?', re.sub(r'\s+', ' ', h), re.I)
                x['descargas'] = m and m.group(1); m = re.search(r'(?:average rating|overall rating|data-rating|title="?Average)[^0-9]{0,60}([\d.]+)', h, re.I); x['nota'] = m and m.group(1)
            except Exception as e: x['descargas'] = 'error ' + str(e)[:30]
            time.sleep(.4)
    sal[clave] = L[:7]; print(clave, len(r), len(L), flush=True); (A / 'candidatos.json').write_text(json.dumps(sal, ensure_ascii=False, indent=1)); time.sleep(3)
