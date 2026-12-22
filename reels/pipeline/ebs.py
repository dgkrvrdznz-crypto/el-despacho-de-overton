"""Vídeo oficial de la UE (Servicio Audiovisual de la Comisión: plenos del Parlamento, Consejo, ruedas de prensa).

  python3 pipeline/ebs.py buscar "Salini"                      → lista de vídeos con referencia, fecha y duración
  python3 pipeline/ebs.py info I-299597                         → ficha (títulos, resumen, derechos, idiomas)
  python3 pipeline/ebs.py clip <id> I-299597 1043 1051 voto [--calidad 1080p] [--audio spa]
        → public/<id>/medios/voto.mp4 (1080x1920 no: se guarda en 16:9; el montaje decide el encuadre)
          y su crédito en creditos.json: «© Unión Europea, 2026 – Fuente: CE – Servicio Audiovisual» (o PE).

Por qué así: la web multimedia del Parlamento tiene una barrera antibots, pero el Servicio Audiovisual de la
Comisión publica el mismo material (EbS) con una API pública, la misma que usa su web. Los vídeos están en HLS
con «byte ranges»: se bajan SOLO los segmentos de 6 s que cubren el tramo pedido (no la hora entera).
Condiciones de uso: material © Unión Europea, gratuito para fines informativos y educativos citando la fuente.
"""
import html, json, re, subprocess, sys, tempfile, urllib.parse, urllib.request
from pathlib import Path

API = 'https://8hwk2cyeyb.execute-api.eu-west-1.amazonaws.com/parrotfish-prod/'
UA = 'EduReelsMediaSearch/1.0 (short educational videos with attribution; eldespachodeoverton@gmail.com)'
RAIZ = Path(__file__).resolve().parent.parent


def get(url, binario=False, rango=None):
    cab = {'User-Agent': UA}
    if rango: cab['Range'] = f'bytes={rango[0]}-{rango[0] + rango[1] - 1}'
    with urllib.request.urlopen(urllib.request.Request(url, headers=cab), timeout=120) as r:
        d = r.read()
    return d if binario else json.loads(d)


def limpio(h):
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h or '')).strip())


def en(lista, lengua='EN'):
    return next((x['content'] for x in lista or [] if x.get('language') == lengua), (lista or [{}])[0].get('content', ''))


def buscar(q, n=20):
    d = get(API + 'media/search?' + urllib.parse.urlencode({'keywords': q, 'mediaType': 'VIDEO'}))
    for it in d['items'][:n]:
        print(f"{it['reference']}  {it.get('startDateTime', '')[:16]}  {float(it.get('duration') or 0) / 60:5.1f} min  {limpio(en(it['titles']))[:90]}")
    return d['items']


def ficha(ref):
    d = get(API + 'media/search?' + urllib.parse.urlencode({'references': ref, 'mediaType': 'VIDEO'}))
    it = next(x for x in d['items'] if x['reference'] == ref)
    return it


def clip(cid, ref, t0, t1, clave, calidad='1080p', audio=None):
    it = ficha(ref)
    url = next(f['url'] for f in it['solrVideoFiles'] if f['type'] == 'HLS')
    base = url.split('master.m3u8')[0]
    pl = get(base + f'{calidad}.m3u8', binario=True).decode()
    mapa = re.search(r'#EXT-X-MAP:URI="([^"]+)",BYTERANGE="(\d+)@(\d+)"', pl)
    segs, t = [], 0.0
    for dur, ln, off, fich in re.findall(r'#EXTINF:([\d.]+),\s*#EXT-X-BYTERANGE:(\d+)@(\d+)\s*(?:#EXT-X-PROGRAM-DATE-TIME:[^\n]*\s*)?([^\s#]+)', pl):
        if t + float(dur) > t0 and t < t1: segs.append((t, int(ln), int(off), fich))
        t += float(dur)
    if not segs: raise SystemExit('Tramo fuera del vídeo')
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp); f = tmp / 'v.mp4'
        with open(f, 'wb') as o:
            o.write(get(base + mapa.group(1), True, (int(mapa.group(3)), int(mapa.group(2)))))
            for _, ln, off, fich in segs: o.write(get(base + fich, True, (off, ln)))
        sal = RAIZ / 'public' / cid / 'medios'; sal.mkdir(parents=True, exist_ok=True)
        dest = sal / f'{clave}.mp4'
        ini = t0 - segs[0][0]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ini:.2f}', '-i', str(f), '-t', f'{t1 - t0:.2f}', '-an',
                        '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30', str(dest)], check=True)
    cred_f = sal / 'creditos.json'
    cred = json.loads(cred_f.read_text()) if cred_f.exists() else {}
    titulo = limpio(en(it['titles']))
    pe = 'EP ' in titulo or 'European Parliament' in titulo
    cred[clave] = {'fuente': 'Servicio Audiovisual de la Comisión Europea' + (' (Parlamento Europeo)' if pe else ''),
                   'titulo': titulo, 'autor': '© Unión Europea, ' + it['copyright'].get('year', '') + (' – Fuente: PE' if pe else ''),
                   'licencia': 'uso informativo y educativo con cita', 'origen': f'https://audiovisual.ec.europa.eu/en/video/{ref}',
                   'fecha': it.get('startDateTime', '')[:10], 'tramo': [t0, t1], 'archivo': f'medios/{clave}.mp4'}
    cred_f.write_text(json.dumps(cred, ensure_ascii=False, indent=1))
    print(dest, f'{t1 - t0:.1f} s', titulo)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[0] == 'buscar': buscar(' '.join(a[1:]))
    elif a[0] == 'info':
        it = ficha(a[1]); print(json.dumps({k: it[k] for k in ('reference', 'startDateTime', 'duration', 'copyright', 'isDownloadable')}, ensure_ascii=False, indent=1)); print(limpio(en(it['summaries']))[:1500])
    elif a[0] == 'clip':
        cal = a[a.index('--calidad') + 1] if '--calidad' in a else '1080p'
        clip(a[1], a[2], float(a[3]), float(a[4]), a[5], cal)
