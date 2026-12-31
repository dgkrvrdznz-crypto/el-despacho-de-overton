#!/usr/bin/env python3
"""Contornos, banderas y puntos del mapa del mundo (`mapa: 'mundo'`): Atlántico, América, Europa y Oriente Próximo, Web Mercator z6.
  python3 mundo.py USA RUS GBR …            pinta esas banderas (ISO de 3 letras) y rehace los contornos
  python3 mundo.py --punto nombre lon lat   añade un punto
La base se rehace con natural.py mu. De 112° O a 67° E y de 13° S a 71° N, más o menos."""
import sys, os, io, json, math, warnings, urllib.request
warnings.filterwarnings('ignore')
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__)); J = AQUI + '/../mapa-mundo.json'; PF = '/mnt/project-files/videos/nueva-etapa/'; SAL = PF + 'fuente-mapa-mu/'
x0, y0, n, W, H = 12, 14, 64 * 256, 8192, 5120
f = lambda X, Y, z=None: ((np.asarray(X) + 180) / 360 * n - x0 * 256, (1 - np.arcsinh(np.tan(np.radians(np.clip(Y, -85, 85)))) / math.pi) / 2 * n - y0 * 256)
d = json.load(open(J)) if os.path.exists(J) else dict(ancho=W, alto=H, bordes='', paises={}, pts={}); a = sys.argv[1:]
if not a: sys.exit(__doc__)
if a[0] == '--punto':
    d['pts'][a[1]] = [round(float(v), 1) for v in f(float(a[2]), float(a[3]))]; json.dump(d, open(J, 'w')); sys.exit(print(a[1], d['pts'][a[1]]))
import fiona, cairosvg
from PIL import Image
from scipy.ndimage import gaussian_filter
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import shape, mapping, box
from shapely.ops import transform
def path(g):
    out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.geom_type != 'Polygon' or p.area < 40: continue
        for r in [p.exterior, *p.interiors]: out.append('M' + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in r.coords[:-1]) + 'Z')
    return ''.join(out)
base = np.asarray(Image.open(SAL + 'base.jpg').convert('L')).astype(np.float32); marco = box(-300, -300, W + 300, H + 300); geo = {}; todos = []
with fiona.open('zip://' + PF + 'fuente-mapa/ne_10m_admin_0_countries.zip') as S:
    for r in S:
        g = transform(f, shape(r['geometry']).buffer(0).intersection(box(-179.9, -30, 179.9, 80))).buffer(0).intersection(marco)
        if g.is_empty: continue
        todos.append(path(g.simplify(1.1)))
        if r['properties']['ADM0_A3'] in a: geo[r['properties']['ADM0_A3']] = (r['properties']['ISO_A2_EH'], g)
d['bordes'] = ''.join(todos)
for c in a:
    iso2, g = geo[c]; g = g.intersection(box(0, 0, W, H)); X0, Y0, X1, Y1 = max((g.geoms if hasattr(g, 'geoms') else [g]), key=lambda p: p.area).bounds
    bx0, by0, bx1, by1 = g.bounds; bx0 = max(0, int(bx0) - 6); by0 = max(0, int(by0) - 6); bx1 = min(W, int(bx1) + 7); by1 = min(H, int(by1) + 7); w, h = bx1 - bx0, by1 - by0
    ban = np.asarray(Image.open(io.BytesIO(cairosvg.svg2png(urllib.request.urlopen(f'https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/{iso2.lower()}.svg', timeout=30).read(), output_width=1600, output_height=1200))).convert('RGB'))
    ix = np.clip((np.arange(w) + bx0 - X0) / (X1 - X0) * 1600, 0, 1599).astype(int); iy = np.clip((np.arange(h) + by0 - Y0) / (Y1 - Y0) * 1200, 0, 1199).astype(int)
    m = rasterize([(mapping(g), 1)], out_shape=(h, w), transform=Affine.translation(bx0, by0), dtype='uint8').astype(np.float32)
    z = base[by0:by1, bx0:bx1]; s = z / np.maximum(gaussian_filter(z, 9), 8)  # relieve fino de la propia base
    sh = np.clip(1 + (s - 1) * .8, .55, 1.3) * (.72 + .28 * np.clip((gaussian_filter(m, 7) - .5) * 2.4, 0, 1)) * .95
    Image.fromarray(np.dstack([np.clip(ban[iy][:, ix] * sh[..., None], 0, 255), gaussian_filter(m, .8) * 255]).astype(np.uint8)).save(SAL + c + '.webp', quality=88)
    d['paises'][c] = dict(x=bx0, y=by0, w=w, h=h, d=path(g.simplify(.8))); print(c, w, h)
json.dump(d, open(J, 'w'))
