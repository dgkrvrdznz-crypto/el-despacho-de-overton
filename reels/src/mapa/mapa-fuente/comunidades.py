#!/usr/bin/env python3
"""Banderas de las comunidades sobre el mapa de España (lo escribe todo: contornos, puntos y mapa-es.json).
  python3 comunidades.py            todas          python3 comunidades.py CT MD   solo esas banderas
Datos: Natural Earth (dominio público). Banderas en fuente-mapa-es/banderas/<XX>.png."""
import sys,os,json,math,warnings; warnings.filterwarnings('ignore')
import numpy as np, fiona
from PIL import Image
from scipy.ndimage import gaussian_filter
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import shape,mapping,box
from shapely.ops import transform,unary_union,polylabel
AQUI=os.path.dirname(os.path.abspath(__file__)); J=AQUI+'/../mapa-es.json'
PF=os.environ.get('MAPA_FUENTE','/mnt/project-files/videos/nueva-etapa')+'/fuente-mapa-es/'
G=json.load(open(PF+'geo.json')); W,H,x0,y0,N,C=G['W'],G['H'],G['x0'],G['y0'],G['N'],G['can']
f=lambda X,Y,z=None:((np.asarray(X)+180)/360*N-x0*256,(1-np.arcsinh(np.tan(np.radians(np.clip(Y,-85,85))))/math.pi)/2*N-y0*256)
fc=lambda X,Y,z=None:(((np.asarray(X)+180)/360*N-C['cx0']*256)*C['K']+C['dx'],((1-np.arcsinh(np.tan(np.radians(Y)))/math.pi)/2*N-C['cy0']*256)*C['K']+C['dy'])
COD={'ES.AN':'AN','ES.AR':'AR','ES.AS':'AS','ES.PM':'IB','ES.CN':'CN','ES.CB':'CB','ES.CM':'CM','ES.CL':'CL','ES.CT':'CT','ES.EX':'EX','ES.GA':'GA','ES.LO':'RI','ES.MD':'MD','ES.MU':'MC','ES.NA':'NC','ES.PV':'PV','ES.VC':'VC'}
ENTERA={'MD':.62,'MC':.6}
def path(g,mn=60):
    o=[]
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon' or p.area<mn: continue
        for r in [p.exterior,*p.interiors]: o.append('M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in r.coords[:-1])+'Z')
    return ''.join(o)
marco=box(0,0,W,H); geo={}
with fiona.open('zip://'+PF+'ne_10m_admin_1_states_provinces.zip') as S:
    for r in S:
        p=r['properties']
        if p['adm0_a3']=='ESP':
            c='CE' if p['region']=='Ceuta' else 'ML' if p['region']=='Melilla' else COD[p['region_cod']]
            geo.setdefault(c,[]).append(transform(fc if c=='CN' else f,shape(r['geometry'])).buffer(0))
geo={c:unary_union([q.buffer(.6) for q in v]).buffer(-.6) for c,v in geo.items()}
geo['ESP']=unary_union([g.buffer(1) for g in geo.values()]).buffer(-1)
bordes=[]
with fiona.open('zip://'+PF+'../fuente-mapa/ne_10m_admin_0_countries.zip') as S:
    for r in S.filter(bbox=(-13,25,8,50)):
        if r['properties']['ADM0_A3']!='ESP': bordes.append(transform(f,shape(r['geometry']).intersection(box(-20,15,15,55))).buffer(0).intersection(marco.buffer(200)).simplify(1.2))
rel=Image.open(PF+'relieve.jpg').convert('L'); d=json.load(open(J)) if os.path.exists(J) else {'paises':{},'pts':{}}
d['bordes']=''.join(path(b) for b in bordes)+''.join(path(geo[c].simplify(1)) for c in geo if c!='ESP')
for c in (sys.argv[1:] or geo):
    fp=PF+f'banderas/{c}.png'
    if not os.path.exists(fp): print(c,'sin bandera'); continue
    g=geo[c]; b=g.bounds; bx0,by0,bx1,by1=max(0,int(b[0])-6),max(0,int(b[1])-6),min(W,int(b[2])+7),min(H,int(b[3])+7); w,h=bx1-bx0,by1-by0
    may=g if c in('CN','IB') else max((g.geoms if hasattr(g,'geoms') else [g]),key=lambda p:p.area); X0,Y0,X1,Y1=may.bounds
    ban=Image.open(fp).convert('RGBA'); fo=Image.new('RGBA',ban.size,'white'); ban=np.asarray(Image.alpha_composite(fo,ban).convert('RGB')); bh,bw=ban.shape[:2]
    # la bandera cubre el territorio; se deforma como mucho un 30 % y lo que sobra se recorta por los lados
    sx,sy=(X1-X0)/bw,(Y1-Y0)/bh; sx,sy=max(sx,sy/1.3),max(sy,sx/1.3); q=may.centroid; cx=min(max(q.x,X1-sx*bw/2),X0+sx*bw/2); cy=min(max(q.y,Y1-sy*bh/2),Y0+sy*bh/2)
    if c in ENTERA: q=polylabel(may,5); sx,sy=sx*ENTERA[c],sy*ENTERA[c]; cx,cy=q.x,q.y   # fondo liso: la bandera entera dentro y el color sigue hasta el borde
    if c=='VC': sx=(X1-X0)/bw/.85; cx=X0+sx*bw/2                                                                # que se vea la franja azul con la corona
    ix=np.clip((np.arange(w)+bx0-cx)/sx+bw/2,0,bw-1).astype(int); iy=np.clip((np.arange(h)+by0-cy)/sy+bh/2,0,bh-1).astype(int)
    col=gaussian_filter(ban[iy][:,ix].astype(np.float32),(max(0,(sy-1)*.5),max(0,(sx-1)*.5),0))
    m=rasterize([(mapping(g),1)],out_shape=(h,w),transform=Affine.translation(bx0,by0),dtype='uint8').astype(np.float32)
    s=1+(np.asarray(rel.crop((bx0,by0,bx1,by1))).astype(np.float32)-128)/150
    sh=np.clip(1+(s-1)*.8,.5,1.3)*(.72+.28*np.clip((gaussian_filter(m,14)-.5)*2.4,0,1))*.95
    Image.fromarray(np.dstack([np.clip(col*sh[...,None],0,255),gaussian_filter(m,.8)*255]).astype(np.uint8)).save(PF+c+'.webp',quality=88)
    d['paises'][c]=dict(x=bx0,y=by0,w=w,h=h,d=path(g.simplify(.8))); print(c,w,h,flush=True)
CAP=dict(madrid=(-3.70,40.42),barcelona=(2.17,41.39),valencia=(-.38,39.47),sevilla=(-5.99,37.39),zaragoza=(-.88,41.65),santiago=(-8.54,42.88),oviedo=(-5.84,43.36),santander=(-3.80,43.46),vitoria=(-2.67,42.85),bilbao=(-2.93,43.26),pamplona=(-1.64,42.81),logrono=(-2.45,42.47),valladolid=(-4.72,41.65),toledo=(-4.02,39.86),merida=(-6.34,38.92),murcia=(-1.13,37.99),palma=(2.65,39.57),ceuta=(-5.32,35.89),melilla=(-2.94,35.29),malaga=(-4.42,36.72),alicante=(-.48,38.35))
for k,(a,b) in CAP.items(): d['pts'][k]=[round(float(v),1) for v in f(a,b)]
for k,(a,b) in dict(laspalmas=(-15.41,28.10),santacruz=(-16.25,28.47)).items(): d['pts'][k]=[round(float(v),1) for v in fc(a,b)]
d['ancho'],d['alto']=W,H; json.dump(d,open(J,'w'),ensure_ascii=False); print(len(json.dumps(d))//1024,'KB')
