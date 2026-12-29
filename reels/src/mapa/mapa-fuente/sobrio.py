import numpy as np, math, fiona, warnings
warnings.filterwarnings('ignore')
from PIL import Image
from scipy.ndimage import gaussian_filter
from rasterio.features import rasterize
from rasterio.transform import Affine
from shapely.geometry import shape,mapping
from shapely.ops import transform
x0,y0=118,75;n=65536;H,W=9728,6400
E=np.load('E.npy');s=np.load('s.npy').astype(np.float32);C=np.load('C.npy').astype(np.float32)
f=lambda X,Y,z=None:((np.asarray(X)+180)/360*n-x0*256,(1-np.arcsinh(np.tan(np.radians(np.clip(Y,-85,85))))/math.pi)/2*n-y0*256)
gs=[]
with fiona.open('shp/ne_10m_admin_0_countries.shp') as S:
    for r in S.filter(bbox=(-20,15,30,62)): gs.append(transform(f,shape(r['geometry'])))
m=rasterize([(mapping(g),255) for g in gs],out_shape=(H,W),transform=Affine.identity(),dtype='uint8').astype(np.float32)/255
m=gaussian_filter(m,.7)
rng=np.random.default_rng(1);gr=gaussian_filter(rng.normal(size=(H,W)).astype(np.float32),.8)*2.4
g=C.mean(-1); lc=(g-g[m>.5].mean())/g[m>.5].std()
v=np.clip(58+lc*4+(s-1)*74,22,150)+gr
t=np.stack([v*1.03,v*.985,v*.92],-1)
D=np.clip(-E,0,4500)/4500
mar=np.array([222,208,182],np.float32)*(1-D[...,None]**.6)+np.array([160,146,122],np.float32)*D[...,None]**.6
B=np.minimum(E,0);e=gaussian_filter(B,2);gy,gx=np.gradient(e);sm=np.clip(1+(-gx-gy)*.0022*-1,.8,1.15)
mar=mar*sm[...,None]+gr[...,None]*1.2
sombra=gaussian_filter(m,16)
mar=mar*(1-.38*sombra[...,None])
out=mar*(1-m[...,None])+t*m[...,None]
im=Image.fromarray(np.clip(out,0,255).astype(np.uint8));im.save('mapa.jpg',quality=91,subsampling=0)
# capa de relieve para multiplicar sobre las banderas
rel=np.clip(128+(s-1)*150,0,255)*(m>.02)+128*(m<=.02)
Image.fromarray(rel.astype(np.uint8)).save('relieve.jpg',quality=88)
im.resize((W//6,H//6),3).save('v2.jpg'); im.crop((3300,2500,4000,3200)).save('v2z.jpg')
