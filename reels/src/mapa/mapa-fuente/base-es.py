"""Mapa de España (Web Mercator z9): base oscura con relieve, relieve suelto y recuadro de Canarias."""
import numpy as np, math, fiona, warnings, json, os
warnings.filterwarnings('ignore')
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import shape,mapping,box
from shapely.ops import transform
x0,y0,x1,y1=241,177,263,217; N=512*256; W=(x1-x0)*256; H=(y1-y0)*256
def mosaico(a,b,c,d):
    E=np.zeros(((d-b)*256,(c-a)*256),np.float32)
    for x in range(a,c):
        for y in range(b,d):
            t=np.asarray(Image.open(f't/{x}_{y}.png').convert('RGB')).astype(np.float32)
            E[(y-b)*256:(y-b+1)*256,(x-a)*256:(x-a+1)*256]=t[...,0]*256+t[...,1]+t[...,2]/256-32768
    return E
def sombras(E,fila0,esc=1):
    lat=np.degrees(np.arctan(np.sinh(math.pi*(1-2*(np.arange(E.shape[0])/esc+fila0+.5)/N)))); mpp=(156543/512*np.cos(np.radians(lat))/esc)[:,None]
    def so(e,exa,az,alt):
        gy,gx=np.gradient(e); gx=gx*exa/mpp; gy=gy*exa/mpp; k=1/np.sqrt(1+gx*gx+gy*gy); a=math.radians(az);h=math.radians(alt)
        return np.clip((-gx*math.sin(a)*math.cos(h)+gy*math.cos(a)*math.cos(h)+math.sin(h))*k,0,1)
    L=np.maximum(E,0); s=.55*so(gaussian_filter(L,1.2),4,315,42)+.3*so(gaussian_filter(L,7),7,315,42)+.15*so(gaussian_filter(L,3.5),5,20,45)
    return (s/np.median(s[E>5])).astype(np.float32)
f=lambda X,Y,z=None:((np.asarray(X)+180)/360*N-x0*256,(1-np.arcsinh(np.tan(np.radians(np.clip(Y,-85,85))))/math.pi)/2*N-y0*256)
E=mosaico(x0,y0,x1,y1); s=sombras(E,y0*256); print(W,H,flush=True)
gs=[]
with fiona.open('zip:///mnt/project-files/videos/nueva-etapa/fuente-mapa/ne_10m_admin_0_countries.zip') as S:
    for r in S.filter(bbox=(-20,20,12,55)): gs.append(transform(f,shape(r['geometry']).intersection(box(-20,20,12,55))))
mk=lambda g,w,h,tr:gaussian_filter(rasterize([(mapping(q),255) for q in g if not q.is_empty],out_shape=(h,w),transform=tr,dtype='uint8').astype(np.float32)/255,.8)
m=mk(gs,W,H,Affine.identity())
rng=np.random.default_rng(1)
def pinta(E,s,m):
    h,w=E.shape; gr=gaussian_filter(rng.normal(size=(h,w)).astype(np.float32),.8)*2.4
    v=np.clip(58+(s-1)*74,22,150)+gr; t=np.stack([v*1.03,v*.985,v*.92],-1)
    D=np.clip(-E,0,4500)/4500; D=D[...,None]**.6
    mar=np.array([222,208,182],np.float32)*(1-D)+np.array([160,146,122],np.float32)*D
    e=gaussian_filter(np.minimum(E,0),4); gy,gx=np.gradient(e); mar=mar*np.clip(1+(gx+gy)*.0044,.8,1.15)[...,None]+gr[...,None]*1.2
    mar=mar*(1-.38*gaussian_filter(m,20)[...,None]); return np.clip(mar*(1-m[...,None])+t*m[...,None],0,255)
B=pinta(E,s,m); rel=np.clip(128+(s-1)*150,0,255)*(m>.02)+128*(m<=.02)
# Canarias: su relieve real, movido a un recuadro al suroeste de la Península
K=.75; cx0,cy0,cx1,cy1=229,211,238,216; Ec=zoom(mosaico(cx0,cy0,cx1,cy1),K,order=1); hc,wc=Ec.shape; sc=sombras(Ec,cy0*256,K)
fc=lambda X,Y,z=None:(((np.asarray(X)+180)/360*N-cx0*256)*K,((1-np.arcsinh(np.tan(np.radians(Y)))/math.pi)/2*N-cy0*256)*K)
can=[transform(fc,shape(r['geometry'])) for r in fiona.open('zip:///tmp/esp/ne1.zip') if r['properties']['region_cod']=='ES.CN']
bb=box(*__import__('shapely').unary_union(can).bounds); mg=70
a,b,c,d=[int(v) for v in (bb.bounds[0]-mg,bb.bounds[1]-mg,bb.bounds[2]+mg,bb.bounds[3]+mg)]; a,b=max(a,0),max(b,0); c,d=min(c,wc),min(d,hc)
mc=mk(can,wc,hc,Affine.identity()); Bc=pinta(Ec,sc,mc)[b:d,a:c]; rc=(np.clip(128+(sc-1)*150,0,255)*(mc>.02)+128*(mc<=.02))[b:d,a:c]
PX,PY=70,int(f(0,36.55)[1]); print('recuadro',PX,PY,c-a,d-b,'fin lon',(PX+c-a+x0*256)/N*360-180, 'm',m[PY:PY+d-b,PX:PX+c-a].max())
B[PY:PY+d-b,PX:PX+c-a]=Bc; rel[PY:PY+d-b,PX:PX+c-a]=rc
for g in range(5): 
    for sl in [(PY+g,slice(PX,PX+c-a)),(PY+d-b-1-g,slice(PX,PX+c-a)),(slice(PY,PY+d-b),PX+g),(slice(PY,PY+d-b),PX+c-a-1-g)]: B[sl]=[90,80,62]
Image.fromarray(B.astype(np.uint8)).save('b/base.jpg',quality=88); Image.fromarray(rel.astype(np.uint8)).save('b/relieve.jpg',quality=88)
json.dump(dict(W=W,H=H,x0=x0,y0=y0,N=N,can=dict(K=K,cx0=cx0,cy0=cy0,dx=PX-a,dy=PY-b,caja=[PX,PY,c-a,d-b])),open('b/geo.json','w'))
Image.fromarray(B.astype(np.uint8)).resize((W//6,H//6)).save('b/v.jpg')
