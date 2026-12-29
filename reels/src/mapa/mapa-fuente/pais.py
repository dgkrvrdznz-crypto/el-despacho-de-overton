#!/usr/bin/env python3
"""Añade países o puntos al mapa sin rehacer el relieve (tarda segundos).
  python3 pais.py FRA NLD PRT GBR          pinta esas banderas (códigos ISO de 3 letras)
  python3 pais.py --punto haya 4.30 52.07  añade un punto: nombre, longitud, latitud
Necesita: pip install numpy pillow scipy fiona shapely rasterio cairosvg
Escribe la bandera en project-files (fuente-mapa/<ISO3>.webp) y los datos en ../mapa.json."""
import sys, os, io, json, math, warnings, urllib.request
warnings.filterwarnings('ignore')
AQUI = os.path.dirname(os.path.abspath(__file__)); J = AQUI + '/../mapa.json'
PF = os.environ.get('MAPA_FUENTE', '/mnt/project-files/videos/nueva-etapa') + '/fuente-mapa/'
import numpy as np
x0, y0, n, H, W = 118, 75, 65536, 9728, 6400   # Web Mercator z8: de 14° O a 21° E y de 20° a 59° N
f = lambda X, Y, z=None: ((np.asarray(X) + 180) / 360 * n - x0 * 256, (1 - np.arcsinh(np.tan(np.radians(np.clip(Y, -85, 85)))) / math.pi) / 2 * n - y0 * 256)
d = json.load(open(J)); a = sys.argv[1:]
if not a: sys.exit(__doc__)
if a[0] == '--punto':
    px, py = (round(float(v), 1) for v in f(float(a[2]), float(a[3])))
    if not (0 < px < W and 0 < py < H): sys.exit(f'{a[1]} cae fuera del mapa ({px}, {py}): hay que ampliar la zona, ver MAPA.md')
    d['pts'][a[1]] = [px, py]; json.dump(d, open(J, 'w')); sys.exit(print(a[1], px, py))
import fiona, cairosvg
from PIL import Image
from scipy.ndimage import gaussian_filter
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import shape, mapping, box
from shapely.ops import transform
rel = Image.open(PF + 'relieve.jpg').convert('L')          # sombreado guardado: 128 = llano
def path(g):
    out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.geom_type != 'Polygon' or p.area < 60: continue
        for r in [p.exterior, *p.interiors]: out.append('M' + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in r.coords[:-1]) + 'Z')
    return ''.join(out)
marco = box(0, 0, W, H); geo = {}
with fiona.open('zip://' + PF + 'ne_10m_admin_0_countries.zip') as S:
    for r in S:
        if r['properties']['ADM0_A3'] in a: geo[r['properties']['ADM0_A3']] = (r['properties']['ISO_A2_EH'], shape(r['geometry']))
for c in a:
    if c not in geo: print(c, 'no existe: usa el código ISO de 3 letras'); continue
    iso2, g = geo[c]; g = transform(f, g).buffer(0).intersection(marco)
    if g.is_empty: print(c, 'cae fuera del mapa: ver MAPA.md'); continue
    may = max((g.geoms if hasattr(g, 'geoms') else [g]), key=lambda p: p.area); X0, Y0, X1, Y1 = may.bounds
    bx0, by0, bx1, by1 = g.bounds; bx0 = max(0, int(bx0) - 6); by0 = max(0, int(by0) - 6); bx1 = min(W, int(bx1) + 7); by1 = min(H, int(by1) + 7); w, h = bx1 - bx0, by1 - by0
    svg = urllib.request.urlopen(f'https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/{iso2.lower()}.svg', timeout=30).read()
    ban = np.asarray(Image.open(io.BytesIO(cairosvg.svg2png(svg, output_width=1600, output_height=1200))).convert('RGB'))
    # la bandera se estira sobre el territorio mayor; las islas toman el color del borde más cercano
    ix = np.clip((np.arange(w) + bx0 - X0) / (X1 - X0) * 1600, 0, 1599).astype(int); iy = np.clip((np.arange(h) + by0 - Y0) / (Y1 - Y0) * 1200, 0, 1199).astype(int)
    col = ban[iy][:, ix].astype(np.float32)
    m = rasterize([(mapping(g), 1)], out_shape=(h, w), transform=Affine.translation(bx0, by0), dtype='uint8').astype(np.float32)
    s = 1 + (np.asarray(rel.crop((bx0, by0, bx1, by1))).astype(np.float32) - 128) / 150
    sh = np.clip(1 + (s - 1) * .95, .42, 1.35) * (.72 + .28 * np.clip((gaussian_filter(m, 14) - .5) * 2.4, 0, 1)) * .95
    Image.fromarray(np.dstack([np.clip(col * sh[..., None], 0, 255), gaussian_filter(m, .8) * 255]).astype(np.uint8)).save(PF + c + '.webp', quality=88)
    d['paises'][c] = dict(x=bx0, y=by0, w=w, h=h, d=path(g.simplify(.8))); print(c, 'hecha', w, h)
json.dump(d, open(J, 'w'))
