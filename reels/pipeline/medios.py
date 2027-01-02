"""Buscador de fotos, vídeo y música reales con licencia libre:  python3 pipeline/medios.py <id>

Lee casos/<id>/medios.json:
  {"pedidos": [{"clave": "parlamento", "tipo": "imagen" | "video" | "audio",
                "buscar": ["European Parliament hemicycle vote"], "fuentes": ["commons", "openverse", "nasa", "archive"],
                "n": 3, "min_ancho": 1200}]}
Para cada pedido descarga hasta n candidatos a public/<id>/medios/<clave>-<k>.<ext> y apunta en
public/<id>/medios/creditos.json: título, autor, licencia, enlace de origen y fuente.

Solo se aceptan licencias que permiten uso comercial y modificación (dominio público, CC0, CC BY, CC BY-SA):
nunca NC ni ND. Las fotos con «derechos de imagen» marcados en Commons se apuntan para revisión.
Openverse: con app registrada (credenciales en ~/.config/overton/openverse.json, fuera del repo) el límite pasa de 10 a
~1000 búsquedas al día; sin ellas va anónimo. Commons suele dar 429 desde aquí: Openverse ya indexa Commons y Flickr.
"""
import json, re, urllib.error, subprocess, sys, time, urllib.parse, urllib.request
from html import unescape
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
UA = 'EduReelsMediaSearch/1.0 python-urllib'
CRED_OV = Path.home() / '.config' / 'overton' / 'openverse.json'  # client_id/secret de la app registrada (fuera del repo)
_TOKEN = {}
LIC_OK = re.compile(r'^(cc0|cc[- ]?zero|pdm|public domain|dominio público|pd|cc[- ]?by(?:[- ]sa)?(?:[- ][\d.]+)?)', re.I)
LIC_NO = re.compile(r'\b(nc|nd|non-?commercial|no ?deriv)', re.I)


def token_openverse():
    if 'v' in _TOKEN or not CRED_OV.exists(): return _TOKEN.get('v')
    c = json.loads(CRED_OV.read_text())
    d = urllib.parse.urlencode({'grant_type': 'client_credentials', 'client_id': c['client_id'], 'client_secret': c['client_secret']}).encode()
    try:
        with urllib.request.urlopen(urllib.request.Request('https://api.openverse.org/v1/auth_tokens/token/', d, {'User-Agent': UA}), timeout=30) as r:
            _TOKEN['v'] = json.load(r)['access_token']
    except Exception as e:
        print('Openverse sin token (va anónimo):', str(e)[:80]); _TOKEN['v'] = None
    return _TOKEN['v']


def get(url, binario=False, intentos=7):
    for k in range(intentos):
        try:
            cab = {'User-Agent': UA, 'Accept': '*/*'}
            if url.startswith('https://api.openverse.org/') and token_openverse(): cab['Authorization'] = 'Bearer ' + token_openverse()
            req = urllib.request.Request(url, headers=cab)
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            return data if binario else json.loads(data)
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and k + 1 < intentos:
                espera = int(e.headers.get('Retry-After') or 0) or 6 * (k + 1)
                if espera > 120: raise  # cupo diario agotado: no tiene sentido esperar
                time.sleep(espera + 2); continue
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
    for k in range(5):  # con mucha carga, la API contesta 200 pero con un error dentro: sin esto parecía «0 resultados»
        if 'error' not in d: break
        if k == 4: raise RuntimeError(d['error'].get('code', 'error de la API'))
        time.sleep(10 * (k + 1)); d = get(u)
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


def _pagina(url):
    time.sleep(1.0)  # educado: una página por segundo
    return get(url, binario=True).decode('utf-8', 'replace')


def commons_web(cat, tipo, n):
    """Commons sin API (la API da 429 desde aquí): lee la página de la CATEGORÍA y la ficha HTML de cada archivo.
    Licencia, autor y tamaño salen de las plantillas legibles por máquina (licensetpl_*, fileinfotpl_aut)."""
    if tipo != 'imagen': return []
    base = 'https://commons.wikimedia.org'
    try:
        html = unescape(_pagina(f"{base}/wiki/Category:{urllib.parse.quote(cat.replace(' ', '_'))}"))
    except urllib.error.HTTPError:
        return []
    fichas = list(dict.fromkeys(re.findall(r'href="(/wiki/File:[^"#?]+\.(?:jpe?g|png|webp|tiff?))"', html, re.I)))
    out = []
    for f in fichas[: n * 4]:
        try:
            h = unescape(_pagina(base + f))
        except Exception:
            continue
        lic = limpio((re.search(r'class="licensetpl_short"[^>]*>(.*?)</span>', h, re.S) or [None, ''])[1])
        aut = re.search(r'id="fileinfotpl_aut"[^>]*>.*?</td>\s*<td[^>]*>(.*?)</td>', h, re.S)
        tam = re.search(r'\(([\d,.]+) × ([\d,.]+) pixels', h)
        orig = re.search(r'href="(https://upload\.wikimedia\.org/wikipedia/commons/([0-9a-f])/([0-9a-f]{2})/([^"?]+))', h)
        if not (lic and tam and orig): continue
        ancho, alto = (int(re.sub(r'\D', '', x)) for x in tam.groups())
        nombre = orig.group(4)
        url = orig.group(1) if ancho <= 1920 else f"https://upload.wikimedia.org/wikipedia/commons/thumb/{orig.group(2)}/{orig.group(3)}/{nombre}/1920px-{nombre}" + ('.jpg' if nombre.lower().endswith(('.tif', '.tiff')) else '')
        aviso = 'derechos de imagen: revisar' if re.search(r'Personality rights|identifiable person', h) else ''
        out.append({'fuente': 'Wikimedia Commons', 'titulo': urllib.parse.unquote(f[11:]).replace('_', ' '), 'autor': limpio(aut.group(1))[:120] if aut else '',
                    'licencia': lic, 'origen': base + f, 'url': url, 'ancho': ancho, 'alto': alto, 'restricciones': aviso})
    return out


FUENTES = {'commons_web': commons_web, 'commons': commons, 'openverse': openverse, 'nasa': nasa, 'archive': archive}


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
    else:  # audio: MP3 de 192 kb/s, los primeros 100 s (sobra para un Reel y no llena el repositorio)
        destino = destino.with_suffix('.mp3')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-vn', '-t', '100', '-ar', '48000', '-ac', '2', '-b:a', '192k', str(destino)], check=True)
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
        fuentes = p.get('fuentes') or (['commons_web'] if p.get('categorias') else []) + (['openverse', 'nasa'] if p.get('buscar') else [])
        for fu in fuentes:
            for q in (p.get('categorias', []) if fu == 'commons_web' else p.get('buscar', [])):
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
                    time.sleep(6 if 'wikimedia' in c['url'] else 0.5)  # Wikimedia limita mucho a los clientes sin registrar
        print(f'{clave}: {len(elegidos)}/{n}', flush=True)
        cred_f.write_text(json.dumps(creditos, ensure_ascii=False, indent=1))
        informe.append(f'{clave}: {len(elegidos)} de {n} ({", ".join(c["fuente"] + " · " + c["licencia"] for c in elegidos)})')
    cred_f.write_text(json.dumps(creditos, ensure_ascii=False, indent=1))
    (sal / 'informe.txt').write_text('\n'.join(informe) + '\n')
    print('\n'.join(informe))


if __name__ == '__main__':
    for cid in sys.argv[1:]:
        main(cid)
