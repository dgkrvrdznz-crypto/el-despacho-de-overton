"""Buscador de fotos, vídeo y música reales con licencia libre:  python3 pipeline/medios.py <id>

Lee casos/<id>/medios.json:
  {"pedidos": [{"clave": "parlamento", "tipo": "imagen" | "video" | "audio",
                "buscar": ["European Parliament hemicycle vote"], "fuentes": ["commons", "openverse", "nasa", "archive"],
                "n": 3, "min_ancho": 1200}]}
Para cada pedido descarga hasta n candidatos a public/<id>/medios/<clave>-<k>.<ext> y apunta en
public/<id>/medios/creditos.json: título, autor, licencia, enlace de origen y fuente.

Solo se aceptan licencias que permiten uso comercial y modificación (dominio público, CC0, CC BY, CC BY-SA):
nunca NC ni ND. Las fotos con «derechos de imagen» marcados en Commons se apuntan para revisión.
Se ejecuta en GitHub Actions (workflow reel-medios.yml) porque el entorno de trabajo no puede salir a estas webs.
"""
import json, re, subprocess, sys, time, urllib.parse, urllib.request
from html import unescape
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
UA = 'OvertonReelsMedia/1.0 (+https://github.com/dgkrvrdznz-crypto/el-despacho-de-overton; documentary short videos) python-urllib'
LIC_OK = re.compile(r'^(cc0|cc[- ]?zero|pdm|public domain|dominio público|pd|cc[- ]?by(?:[- ]sa)?(?:[- ][\d.]+)?)', re.I)
LIC_NO = re.compile(r'\b(nc|nd|non-?commercial|no ?deriv)', re.I)


def get(url, binario=False, intentos=4):
    for k in range(intentos):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': '*/*'})
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            return data if binario else json.loads(data)
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and k + 1 < intentos:
                time.sleep(5 * (k + 1)); continue
            raise


def limpio(html):
    return re.sub(r'\s+', ' ', unescape(re.sub(r'<[^>]+>', '', html or ''))).strip()


def lic_valida(nombre):
    return bool(nombre) and bool(LIC_OK.search(nombre.strip())) and not LIC_NO.search(nombre)


# ---------- fuentes ----------
def commons(q, tipo, n):
    filtro = {'imagen': 'filetype:bitmap', 'video': 'filetype:video', 'audio': 'filetype:audio'}[tipo]
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({
        'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': f'{q} {filtro}', 'gsrnamespace': 6,
        'gsrlimit': max(n * 4, 12), 'prop': 'imageinfo', 'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': 2000})
    d = get(u); out = []
    for p in sorted(d.get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99)):
        ii = p['imageinfo'][0]; m = ii.get('extmetadata', {})
        lic = m.get('LicenseShortName', {}).get('value', '')
        out.append({'fuente': 'Wikimedia Commons', 'titulo': p['title'].removeprefix('File:'), 'autor': limpio(m.get('Artist', {}).get('value')),
                    'licencia': lic, 'licencia_url': m.get('LicenseUrl', {}).get('value', ''), 'origen': ii.get('descriptionurl'),
                    'url': ii.get('thumburl') if tipo == 'imagen' else ii.get('url'), 'ancho': ii.get('width'), 'alto': ii.get('height'),
                    'restricciones': m.get('Restrictions', {}).get('value', ''), 'fecha': limpio(m.get('DateTimeOriginal', {}).get('value'))})
    return out


def openverse(q, tipo, n):
    ruta = 'audio' if tipo == 'audio' else 'images'
    if tipo == 'video': return []
    par = {'q': q, 'license_type': 'commercial,modification', 'page_size': max(n * 5, 20), 'mature': 'false'}
    if tipo == 'imagen': par['size'] = 'large'
    u = f'https://api.openverse.org/v1/{ruta}/?' + urllib.parse.urlencode(par)
    d = get(u); out = []
    res = d.get('results', [])
    res = sorted(res[: n * 3], key=lambda r: -(r.get('width') or 0) * (r.get('height') or 0))  # de las más relevantes, las de más resolución primero
    for r in res:
        lic = ('CC0' if r['license'] == 'cc0' else 'Public domain' if r['license'] == 'pdm' else f"CC {r['license'].upper()} {r.get('license_version') or ''}").strip()
        out.append({'fuente': f"Openverse / {r.get('source')}", 'titulo': r.get('title') or '', 'autor': r.get('creator') or '', 'licencia': lic,
                    'licencia_url': r.get('license_url', ''), 'origen': r.get('foreign_landing_url'), 'url': r.get('url'),
                    'ancho': r.get('width'), 'alto': r.get('height'), 'duracion': (r.get('duration') or 0) / 1000})
    return out


def nasa(q, tipo, n):
    if tipo == 'audio': return []
    u = 'https://images-api.nasa.gov/search?' + urllib.parse.urlencode({'q': q, 'media_type': 'image' if tipo == 'imagen' else 'video'})
    d = get(u); out = []
    for it in d.get('collection', {}).get('items', [])[: n * 3]:
        dat = it['data'][0]
        try:
            ficheros = get(it['href'])
        except Exception:
            continue
        if tipo == 'imagen':
            url = next((f for f in ficheros if f.endswith('~large.jpg')), None) or next((f for f in ficheros if f.endswith('~orig.jpg')), None)
        else:
            url = next((f for f in ficheros if f.endswith('~mobile.mp4') or f.endswith('~medium.mp4')), None) or next((f for f in ficheros if f.endswith('.mp4')), None)
        if url:
            out.append({'fuente': 'NASA', 'titulo': dat.get('title', ''), 'autor': dat.get('photographer') or dat.get('center') or 'NASA',
                        'licencia': 'Public domain', 'licencia_url': 'https://www.nasa.gov/nasa-brand-center/images-and-media/', 'origen': f"https://images.nasa.gov/details/{dat.get('nasa_id')}",
                        'url': url.replace('http://', 'https://'), 'fecha': dat.get('date_created', '')[:10]})
    return out


def archive(q, tipo, n):
    if tipo == 'imagen': return []
    mt = 'movies' if tipo == 'video' else 'audio'
    u = 'https://archive.org/advancedsearch.php?' + urllib.parse.urlencode({
        'q': f'({q}) AND mediatype:{mt} AND (licenseurl:*publicdomain* OR licenseurl:*creativecommons.org/licenses/by/* OR licenseurl:*creativecommons.org/licenses/by-sa/*)',
        'fl[]': ['identifier', 'title', 'creator', 'licenseurl', 'date'], 'rows': n * 3, 'output': 'json'}, doseq=True)
    d = get(u); out = []
    for doc in d.get('response', {}).get('docs', []):
        try:
            meta = get(f"https://archive.org/metadata/{doc['identifier']}")
        except Exception:
            continue
        ext = ('.mp4',) if tipo == 'video' else ('.mp3', '.ogg')
        f = next((x for x in meta.get('files', []) if x['name'].lower().endswith(ext) and int(x.get('size', 0) or 0) < 400e6), None)
        if not f: continue
        lu = doc.get('licenseurl', '')
        lic = 'Public domain' if 'publicdomain' in lu else ('CC BY-SA' if 'by-sa' in lu else 'CC BY')
        out.append({'fuente': 'Internet Archive', 'titulo': doc.get('title', ''), 'autor': doc.get('creator', '') if isinstance(doc.get('creator'), str) else ', '.join(doc.get('creator') or []),
                    'licencia': lic, 'licencia_url': lu, 'origen': f"https://archive.org/details/{doc['identifier']}",
                    'url': f"https://archive.org/download/{doc['identifier']}/{urllib.parse.quote(f['name'])}", 'fecha': str(doc.get('date', ''))[:10]})
    return out


FUENTES = {'commons': commons, 'openverse': openverse, 'nasa': nasa, 'archive': archive}


def baja(c, destino, tipo):
    data = get(c['url'], binario=True)
    tmp = destino.with_suffix('.orig')
    tmp.write_bytes(data)
    if tipo == 'imagen':  # JPEG de 2000 px como máximo
        destino = destino.with_suffix('.jpg')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-vf', "scale='min(2000,iw)':-2", '-q:v', '3', str(destino)], check=True)
    elif tipo == 'video':  # H.264 de 1080 px de alto como máximo, sin audio, 20 s como mucho
        destino = destino.with_suffix('.mp4')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-t', '20', '-an', '-vf', "scale=-2:'min(1080,ih)',fps=30", '-c:v', 'libx264', '-crf', '22', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(destino)], check=True)
    else:  # audio: WAV 48 kHz
        destino = destino.with_suffix('.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-ar', '48000', '-ac', '2', str(destino)], check=True)
    tmp.unlink()
    return destino


def main(cid):
    pedido = json.loads((RAIZ / 'casos' / cid / 'medios.json').read_text())
    sal = RAIZ / 'public' / cid / 'medios'; sal.mkdir(parents=True, exist_ok=True)
    cred_f = sal / 'creditos.json'
    creditos = json.loads(cred_f.read_text()) if cred_f.exists() else {}
    informe = []
    for p in pedido['pedidos']:
        clave, tipo, n = p['clave'], p.get('tipo', 'imagen'), p.get('n', 3)
        if any(k.startswith(clave + '-') for k in creditos) and not p.get('rehacer'):
            informe.append(f'{clave}: ya descargado'); continue
        vistos, elegidos = set(), []
        for q in p['buscar']:
            for fu in p.get('fuentes', ['openverse', 'nasa']):
                try:
                    cands = FUENTES[fu](q, tipo, n)
                except Exception as e:
                    informe.append(f'{clave}: {fu} falló ({str(e)[:80]})'); continue
                for c in cands:
                    if len(elegidos) >= n: break
                    if not c.get('url') or c['url'] in vistos: continue
                    if not lic_valida(c['licencia']):
                        continue
                    if tipo == 'imagen' and (c.get('ancho') or 9999) < p.get('min_ancho', 1000): continue
                    vistos.add(c['url'])
                    try:
                        f = baja(c, sal / f'{clave}-{len(elegidos) + 1}', tipo)
                    except Exception as e:
                        informe.append(f'{clave}: no se pudo bajar {c["url"][:80]} ({str(e)[:60]})'); continue
                    c['archivo'] = f'medios/{f.name}'; c['busqueda'] = q
                    creditos[f.stem] = c; elegidos.append(c)
                    time.sleep(0.5)
        informe.append(f'{clave}: {len(elegidos)} de {n} ({", ".join(c["fuente"] + " · " + c["licencia"] for c in elegidos)})')
    cred_f.write_text(json.dumps(creditos, ensure_ascii=False, indent=1))
    (sal / 'informe.txt').write_text('\n'.join(informe) + '\n')
    print('\n'.join(informe))


if __name__ == '__main__':
    for cid in sys.argv[1:]:
        main(cid)
