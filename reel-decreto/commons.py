"""Descarga fotos con licencia libre de categorías de Wikimedia Commons (para el Reel del decreto ley).
Uso: python3 commons.py categorias.json salida/"""
import json, sys, time, urllib.request, urllib.parse, re, html
from pathlib import Path
UA = "OvertonReels/1.0 (eldespachodeoverton@gmail.com)"
API = "https://commons.wikimedia.org/w/api.php"
def get(params):
    u = API + "?" + urllib.parse.urlencode({**params, "format": "json"})
    for i in range(5):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=60))
        except Exception as e:
            print("reintento", e); time.sleep(3 * (i + 1))
    return {}
cats = json.load(open(sys.argv[1])); out = Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
creditos = []
for clave, cat, n in cats:
    d = out / clave; d.mkdir(exist_ok=True)
    base = {"prop": "imageinfo", "iiprop": "url|extmetadata|size|mime", "iiurlwidth": 1920, "action": "query"}
    if cat.startswith("search:"):
        r = get({**base, "generator": "search", "gsrsearch": cat[7:], "gsrnamespace": 6, "gsrlimit": 40})
    else:
        r = get({**base, "generator": "categorymembers", "gcmtitle": "Category:" + cat, "gcmtype": "file", "gcmlimit": 60})
    pages = sorted((r.get("query", {}).get("pages", {}) or {}).values(), key=lambda p: -(p.get("imageinfo", [{}])[0].get("width", 0)))
    print(clave, 'candidatas', len(pages), list(r.keys()), str(r.get('error',''))[:200], str(r.get('warnings',''))[:200]); k = 0
    for p in pages:
        ii = p.get("imageinfo", [{}])[0]
        if ii.get("mime") not in ("image/jpeg", "image/png") or ii.get("width", 0) < 1400: continue
        m = ii.get("extmetadata", {})
        lic = m.get("LicenseShortName", {}).get("value", "")
        if not re.search(r"CC BY|CC0|Public domain|Dominio público|CC-BY", lic, re.I) or "NC" in lic or "ND" in lic: continue
        artist = html.unescape(re.sub(r"<[^>]+>", "", m.get("Artist", {}).get("value", ""))).strip()
        nombre = f"{k:02d}.jpg"
        try:
            data = urllib.request.urlopen(urllib.request.Request(ii["thumburl"], headers={"User-Agent": UA}), timeout=90).read()
        except Exception as e:
            print("fallo", p["title"], e); continue
        (d / nombre).write_bytes(data)
        creditos.append({"clave": clave, "archivo": f"{clave}/{nombre}", "titulo": p["title"], "autor": artist, "licencia": lic, "url": ii.get("descriptionurl")})
        print(clave, nombre, p["title"], lic, artist[:40]); k += 1; time.sleep(1)
        if k >= n: break
json.dump(creditos, open(out / f"creditos-{Path(sys.argv[1]).stem}.json", "w"), ensure_ascii=False, indent=1)
