"""Uso: lote.py lote.json destino. Baja sin convertir [{"archivo","url"}] o [{"buckley": slug}] (busca el mp3 y el texto en la página oficial)."""
import json, re, sys, time, urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
D = Path(sys.argv[2]); D.mkdir(parents=True, exist_ok=True)
def pide(u, k=4):
    for i in range(k):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'EduReelsMediaSearch/1.0 (short educational videos with attribution)'}), timeout=60).read()
        except Exception as e:
            if i + 1 == k: raise
            time.sleep(6 * (i + 1))
def uno(x):
    try:
        if x.get('buckley'):
            s = x['buckley']; h = pide(f'https://www.scottbuckley.com.au/library/{s}/').decode('utf8', 'replace')
            t = re.sub(r'\s+', ' ', re.sub('<[^>]+>', ' ', re.sub(r'(?s)<(script|style).*?</\1>', ' ', h)))
            m = [u for u in re.findall(r'https?://[^"\'\s]+\.mp3', h)]; i = t.find('CC-BY'); i = max(i, 0) or t.find('Creative Commons')
            print('BUCKLEY', s, m[:1], '|', t[max(0, i - 900):i + 250], flush=True)
            if m: (D / f'buckley_{s}.mp3').write_bytes(pide(m[0]))
        else: (D / x['archivo']).write_bytes(pide(x['url'])); print('OK', x['archivo'], flush=True); time.sleep(1.5 if 'wikimedia' in x['url'] else .3)
    except Exception as e: print('FALLO', x, str(e)[:90], flush=True)
with ThreadPoolExecutor(2) as p: list(p.map(uno, json.loads(Path(sys.argv[1]).read_text())))
