import numpy as np, math, fiona, json, warnings
warnings.filterwarnings('ignore')
from PIL import Image
from scipy.ndimage import gaussian_filter, binary_erosion
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import shape,mapping,box
from shapely.ops import transform
import os
os.makedirs('/tmp/pub/mapa',exist_ok=True)
x0,y0=118,75;n=65536;H,W=9728,6400
f=lambda X,Y,z=None:((np.asarray(X)+180)/360*n-x0*256,(1-np.arcsinh(np.tan(np.radians(np.clip(Y,-85,85))))/math.pi)/2*n-y0*256)
s=np.load('s.npy').astype(np.float32)
marco=box(-300,-300,W+300,H+300)
geo={};bordes=[]
with fiona.open('shp/ne_10m_admin_0_countries.shp') as S:
    for r in S.filter(bbox=(-20,15,30,62)):
        g=transform(f,shape(r['geometry'])).buffer(0).intersection(marco)
        a3=r['properties']['ADM0_A3'];geo[a3]=g
        bordes.append(g.simplify(1.2))
def path(g):
    out=[]
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon' or p.area<60: continue
        for a in [p.exterior,*p.interiors]:
            out.append('M'+'L'.join(f'{x:.0f} {y:.0f}' for x,y in a.coords[:-1])+'Z')
    return ''.join(out)
B=''.join(path(b) for b in bordes)
h=lambda c:tuple(int(c[i:i+2],16) for i in (1,3,5))
F={'ESP':('h',[('#C8102E',1),('#FFC61E',2),('#C8102E',1)]),'BEL':('v',[('#1B1B1B',1),('#FDDA25',1),('#EF3340',1)]),
'DEU':('h',[('#1B1B1B',1),('#DD0000',1),('#FFCE00',1)]),'ITA':('v',[('#009246',1),('#F4F5F0',1),('#CE2B37',1)]),'LUX':('h',[('#EF3340',1),('#FFFFFF',1),('#00A3E0',1)])}
info={}
for a3,(o,fr) in F.items():
    g=geo[a3]
    ps=[p for p in (g.geoms if hasattr(g,'geoms') else [g])]
    may=max(ps,key=lambda p:p.area)
    X0,Y0,X1,Y1=[int(v) for v in may.bounds]
    bx0,by0,bx1,by1=g.bounds; bx0=max(0,int(bx0)-6);by0=max(0,int(by0)-6);bx1=min(W,int(bx1)+7);by1=min(H,int(by1)+7)
    w,hh=bx1-bx0,by1-by0
    m=rasterize([(mapping(g),1)],out_shape=(hh,w),transform=Affine.translation(bx0,by0),dtype='uint8').astype(np.float32)
    ms=gaussian_filter(m,.8)
    yy,xx=np.mgrid[0:hh,0:w]
    t=((yy+by0-Y0)/(Y1-Y0)) if o=='h' else ((xx+bx0-X0)/(X1-X0))
    tot=sum(k for _,k in fr);c=np.zeros((hh,w,3),np.float32);ac=0
    for i,(col,k) in enumerate(fr):
        a=ac/tot if i else -9; b=(ac+k)/tot if i<len(fr)-1 else 9
        c[(t>=a)&(t<b)]=h(col);ac+=k
    sh=np.clip(1+(s[by0:by1,bx0:bx1]-1)*.95,.42,1.35)
    dentro=gaussian_filter(m,14)
    c=c*(sh*(.72+.28*np.clip((dentro-.5)*2.4,0,1)))[...,None]*.95
    esc=max(1,1)
    Image.fromarray(np.dstack([np.clip(c,0,255),ms*255]).astype(np.uint8)).save(f'/tmp/pub/mapa/{a3}.webp',quality=88)
    info[a3]=dict(x=bx0,y=by0,w=w,h=hh,d=path(g.simplify(.8)))
P=lambda lo,la:[round(float(v),1) for v in f(lo,la)]
pts=dict(bcn=P(2.17,41.39),bru=P(4.35,50.85),sh=P(9.4,54.45),alg=P(8.32,40.56),lux=P(6.13,49.61),mad=P(-3.7,40.42))
json.dump(dict(bordes=B,paises=info,pts=pts),open('/tmp/repo/reels/src/muestra/mapa.json','w'))
print(len(B),pts,{k:(v['x'],v['y'],v['w'],v['h'],len(v['d'])) for k,v in info.items()})
Image.open('mapa.jpg').save('/tmp/pub/mapa/base.jpg',quality=88)
