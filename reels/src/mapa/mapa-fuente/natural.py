"""Acabado natural del mapa (Bitan, 30-12-2026): tierra verde con vegetación, relieve y profundidad; mar azul con fondo marino.
Misma geometría que sobrio.py y base-es.py: solo cambia el color. Uso: natural.py eu|es|mu <carpeta con t/> <NE2_HR_LC.tif> <salida.jpg> <carpeta wc/>
Alturas y fondo marino: elevation-tiles-prod (Terrarium). Bosques, cultivos, matorral y ciudades reales: ESA WorldCover 2021 (CC BY 4.0, hay que citarlo). Zonas áridas: Natural Earth II, dominio público.
Prueba rápida de una zona: RECORTE=x0,y0,x1,y1 (teselas)."""
import numpy as np, math, fiona, sys, json, os, warnings
warnings.filterwarnings('ignore')
import rasterio
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import shape, mapping, box
from shapely.ops import transform
Q, CARP, NE, SAL, WC = sys.argv[1:6]; PF = '/mnt/project-files/videos/nueva-etapa/'
ZN, x0, y0, x1, y1 = (256, 118, 75, 143, 113) if Q == 'eu' else (64, 12, 14, 44, 34) if Q == 'mu' else (512, 241, 177, 263, 217)
if os.environ.get('RECORTE'): x0, y0, x1, y1 = map(int, os.environ['RECORTE'].split(','))
N = ZN * 256; esc = 2 if Q == 'es' else 1; PG = 50 if Q == 'mu' else 600; KE = 2.4 if Q == 'mu' else 1  # mundo («mu»): Atlántico, América y Europa a z6; el mapa de España tiene el doble de detalle
rng = np.random.default_rng(7); A = lambda *v: np.array(v, np.float32)
def mosaico(a, b, c, d):
    E = np.zeros(((d - b) * 256, (c - a) * 256), np.float32)
    for x in range(a, c):
        for y in range(b, d):
            t = np.asarray(Image.open(f'{CARP}/t/{x}_{y}.png').convert('RGB')).astype(np.float32)
            E[(y - b) * 256:(y - b + 1) * 256, (x - a) * 256:(x - a + 1) * 256] = t[..., 0] * 256 + t[..., 1] + t[..., 2] / 256 - 32768
    return E
def ejes(w, h, cx, fy, k=1):
    lon = ((np.arange(w) + .5) / k + cx * 256) / N * 360 - 180
    return lon, np.degrees(np.arctan(np.sinh(math.pi * (1 - 2 * ((np.arange(h) + .5) / k + fy * 256) / N))))
def cobertura(lon, lat):
    with rasterio.open(NE) as s:
        c0 = int((lon[0] + 180) * 60) - 3; c1 = int((lon[-1] + 180) * 60) + 4; r0 = int((90 - lat[0]) * 60) - 3; r1 = int((90 - lat[-1]) * 60) + 4
        ne = s.read(window=((r0, r1), (c0, c1))).astype(np.float32)
    g = np.meshgrid((90 - lat) * 60 - .5 - r0, (lon + 180) * 60 - .5 - c0, indexing='ij')
    return np.stack([map_coordinates(gaussian_filter(b, .7), g, order=1) for b in ne], -1)
CLASE = {10: (46, 80, 44), 20: (112, 118, 66), 30: (122, 144, 76), 40: (146, 156, 88), 50: (142, 138, 120), 60: (192, 168, 122), 70: (238, 242, 246), 80: (40, 96, 132), 90: (92, 122, 82), 95: (52, 88, 56), 100: (132, 136, 98)}
def suelo(lon, lat, sig):
    la0 = int(math.floor(lat[-1] / 3) * 3); la1 = int(math.floor(lat[0] / 3) * 3) + 3; lo0 = int(math.floor(lon[0] / 3) * 3); lo1 = int(math.floor(lon[-1] / 3) * 3) + 3
    M = np.zeros(((la1 - la0) * PG, (lo1 - lo0) * PG), np.uint8)
    for la in range(la0, la1, 3):
        for lo in range(lo0, lo1, 3):
            q = f'{WC}/{la}_{lo}.npy'
            if os.path.exists(q): M[(la1 - la - 3) * PG:(la1 - la) * PG, (lo - lo0) * PG:(lo - lo0 + 3) * PG] = np.load(q)
    T = np.zeros((256, 3), np.float32); hay = np.zeros(256, np.float32)
    for k, c in CLASE.items(): T[k] = c; hay[k] = 1
    S = [sig / np.cos(np.radians(lat.mean())) * .8, sig]; fil = (la1 - lat) * PG - .5; col = (lon - lo0) * PG - .5
    sal = np.zeros((len(lat), len(lon), 3), np.float32); q = np.zeros((len(lat), len(lon)), np.float32)
    for i in range(0, len(lat), 768):  # por franjas: Europa entera no cabe en memoria
        ff = fil[i:i + 768]; a = max(0, int(ff[0]) - 24); trozo = M[a:int(ff[-1]) + 25, max(0, int(col[0]) - 24):int(col[-1]) + 25]
        g = np.meshgrid(ff - a, col - max(0, int(col[0]) - 24), indexing='ij'); peso = gaussian_filter(hay[trozo], S); q[i:i + 768] = map_coordinates(peso, g, order=1)
        for k in range(3): sal[i:i + 768, :, k] = map_coordinates(gaussian_filter(T[trozo, k], S) / np.maximum(peso, 1e-3), g, order=1)
    return sal, q
def luz(e, mpp, exa, az, alt):
    gy, gx = np.gradient(e); gx = gx * exa / mpp; gy = gy * exa / mpp; a = math.radians(az); h = math.radians(alt)
    return np.clip((-gx * math.sin(a) * math.cos(h) + gy * math.cos(a) * math.cos(h) + math.sin(h)) / np.sqrt(1 + gx * gx + gy * gy), 0, 1)
def ruido(h, w, *cap):
    t = np.zeros((h, w), np.float32)
    for sig, p in cap:
        k = max(1, int(sig / 2)); r = gaussian_filter(rng.normal(size=(h // k + 3, w // k + 3)).astype(np.float32), sig / k); r /= r.std()
        t += p * (zoom(r, k, order=1)[:h, :w] if k > 1 else r[:h, :w])
    return t
def rampa(v, xs, cols): return np.stack([np.interp(v, xs, [c[i] for c in cols]) for i in range(3)], -1).astype(np.float32)
def pinta(E, m, lon, lat, k=1):
    h, w = E.shape; mpp = (156543 / ZN / KE * np.cos(np.radians(lat)) / k)[:, None]; g = esc * k; L = np.maximum(E, 0)
    s = .5 * luz(gaussian_filter(L, .7 * g), mpp, 3.2, 315, 44) + .32 * luz(gaussian_filter(L, 4 * g), mpp, 6, 315, 44) + .18 * luz(gaussian_filter(L, 2 * g), mpp, 4, 20, 50); s /= np.median(s[(E > 5) & (m > .5)])
    C = cobertura(lon, lat); r_ = ruido(h, w, (3 * g, .5), (11 * g, .6), (40 * g, .6))
    seco = np.clip((C[..., 0] - C[..., 1] - 4) / 26, 0, 1)  # desierto y estepa: siguen siendo arena
    t, q = suelo(lon, lat, 1.7 / esc ** .5); q = np.clip(q * 3 - .5, 0, 1)[..., None]; t = t * q + A(118, 138, 74) * (1 - q)
    t = t * (1 + .05 * r_[..., None]); claro = np.clip((t.mean(-1) - 95) / 40, 0, 1) * seco  # cultivo y pasto secos, más dorados
    t = t * (1 - .45 * claro[..., None]) + A(192, 168, 118) * .45 * claro[..., None]
    corte = 47 - lat[:, None]; alto = L + 110 * r_ + np.clip(-corte, 0, 12) * 70  # roca y nieve, antes cuanto más al norte
    roca = np.clip((alto - 1500) / 900, 0, 1)[..., None]; t = t * (1 - .75 * roca) + A(134, 126, 110) * .75 * roca
    nieve = np.clip((alto - np.interp(lat, [30, 38, 43, 47], [4600, 3300, 2750, 2450])[:, None]) / 500, 0, 1)[..., None]; t = t * (1 - nieve) + A(236, 240, 244) * nieve
    d = s - 1; t = t * np.clip(1 + 1.05 * d, .34, 1.5)[..., None] * (1 + d[..., None] * A(.10, .03, -.12))  # luz cálida, sombra fría
    gris = t @ A(.3, .59, .11); t = (gris[..., None] + (t - gris[..., None]) * .88) * A(1.08, 1.08, 1.08)  # menos saturado; claro, porque el vídeo le pone velos encima
    p = -np.minimum(E, 0); p = np.where(m > .5, 0, p); ps = gaussian_filter(p, 3 * g)
    mar = rampa(ps, [0, 25, 90, 200, 1000, 2600, 4500], [(74, 146, 168), (52, 122, 156), (34, 96, 140), (24, 78, 124), (15, 56, 102), (10, 42, 84), (7, 32, 70)])
    b = gaussian_filter(np.minimum(E, 0), 1.5 * g); sm = luz(b, mpp, 3, 315, 48); sm = sm / math.sin(math.radians(48))
    mar = mar * np.clip(1 + .55 * (sm - 1), .72, 1.28)[..., None] * (1 + .022 * ruido(h, w, (2 * g, .5), (60 * g, 1)))[..., None]
    mar = mar * (1 - .20 * gaussian_filter(m, 5 * g)[..., None])  # la costa se despega del agua
    mar = mar * 1.12; return np.clip(mar * (1 - m[..., None]) + t * m[..., None], 0, 255)
f = lambda X, Y, z=None: ((np.asarray(X) + 180) / 360 * N - x0 * 256, (1 - np.arcsinh(np.tan(np.radians(np.clip(Y, -85, 85)))) / math.pi) / 2 * N - y0 * 256)
def mascara(g, w, h): return gaussian_filter(rasterize([(mapping(q), 255) for q in g if not q.is_empty], out_shape=(h, w), transform=Affine.identity(), dtype='uint8').astype(np.float32) / 255, .75)
E = mosaico(x0, y0, x1, y1); H, W = E.shape; caja = box(-125, -20, 85, 75) if Q == 'mu' else box(-30, 10, 35, 65)
with fiona.open(f'zip://{PF}fuente-mapa/ne_10m_admin_0_countries.zip') as S: gs = [transform(f, shape(r['geometry']).buffer(0).intersection(caja)) for r in S.filter(bbox=(-120, -15, 75, 72) if Q == 'mu' else (-20, 15, 30, 62))]
B = pinta(E, mascara(gs, W, H), *ejes(W, H, x0, y0)); print(Q, W, H, flush=True)
if Q == 'es':  # recuadro de Canarias, en el mismo sitio que ya tenía
    G = json.load(open(PF + 'fuente-mapa-es/geo.json'))['can']; K, cx0, cy0 = G['K'], G['cx0'], G['cy0']; PX, PY, cw, ch = G['caja']; a, b = PX - G['dx'], PY - G['dy']
    Ec = zoom(mosaico(cx0, cy0, 238, 216), K, order=1); hc, wc = Ec.shape
    fc = lambda X, Y, z=None: (((np.asarray(X) + 180) / 360 * N - cx0 * 256) * K, ((1 - np.arcsinh(np.tan(np.radians(Y))) / math.pi) / 2 * N - cy0 * 256) * K)
    with fiona.open(f'zip://{PF}fuente-mapa-es/ne_10m_admin_1_states_provinces.zip') as S: can = [transform(fc, shape(r['geometry'])) for r in S if r['properties']['region_cod'] == 'ES.CN']
    B[PY:PY + ch, PX:PX + cw] = pinta(Ec, mascara(can, wc, hc), *ejes(wc, hc, cx0, cy0, K), K)[b:b + ch, a:a + cw]
    for g in range(5):
        for sl in [(PY + g, slice(PX, PX + cw)), (PY + ch - 1 - g, slice(PX, PX + cw)), (slice(PY, PY + ch), PX + g), (slice(PY, PY + ch), PX + cw - 1 - g)]: B[sl] = [214, 222, 226]
B = 255 * .72 * (B / 255) ** 1.18  # «algo más oscuros los tonos» (Bitan, 30-12-2026 14:10)
Image.fromarray(B.astype(np.uint8)).save(SAL, quality=90, subsampling=0)
