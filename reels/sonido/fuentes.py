"""Catálogo oficial de Kevin MacLeod (incompetech, CC BY 4.0) y de Scott Buckley (CC BY 4.0): deja sonido/fuentes-musica.json."""
import json, re, time, urllib.request
from pathlib import Path
A = Path(__file__).resolve().parent; UA = 'Mozilla/5.0 (compatible; EduReelsMediaSearch/1.0)'
def pide(u): return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=40).read().decode('utf8', 'replace')
sal = {}
try:
    d = json.loads(pide('https://incompetech.com/music/royalty-free/pieces.json')); print('incompetech', len(d), list(d[0])[:20])
    sal['incompetech'] = [{k: x.get(k) for k in ('title', 'filename', 'bpm', 'feel', 'genre', 'collection', 'length', 'instruments', 'isrc', 'description', 'uploaded')} for x in d]
except Exception as e: print('incompetech FALLO', e)
try:
    L = {}
    for p in range(1, 13):
        h = pide('https://www.scottbuckley.com.au/library/' + (f'page/{p}/' if p > 1 else ''))
        n = len(L)
        for u in re.findall(r'https://www\.scottbuckley\.com\.au/library/([a-z0-9-]+)/', h): L[u] = 1
        if len(L) == n: break
        time.sleep(1)
    print('buckley', len(L), list(L)[:300]); sal['buckley'] = list(L)
    for u in list(L)[:2]: h = pide(f'https://www.scottbuckley.com.au/library/{u}/'); print(u, re.findall(r'https?://[^"\']+\.mp3[^"\']*', h)[:4], re.sub(r'\s+', ' ', re.sub('<[^>]+>', ' ', h))[1500:2600])
except Exception as e: print('buckley FALLO', e)
(A / 'fuentes-musica.json').write_text(json.dumps(sal, ensure_ascii=False))
