import numpy as np, rasterio, math, warnings
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
Image.MAX_IMAGE_PIXELS=None
x0,x1,y0,y1=118,142,75,112
W=(x1-x0+1)*256;H=(y1-y0+1)*256
E=np.zeros((H,W),np.float32)
for x in range(x0,x1+1):
  for y in range(y0,y1+1):
    a=np.asarray(Image.open(f't/{x}_{y}.png').convert('RGB')).astype(np.float32)
    E[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
np.save('E.npy',E)
print(W,H,E.min(),E.max())
# color de cobertura del suelo (Natural Earth, dominio público)
n=65536
lon=(np.arange(W)+x0*256+.5)/n*360-180
lat=np.degrees(np.arctan(np.sinh(math.pi*(1-2*(np.arange(H)+y0*256+.5)/n))))
with rasterio.open('r1/NE1_HR_LC_SR_W_DR.tif') as s:
    c0=int((lon[0]+180)*60)-2;c1=int((lon[-1]+180)*60)+3;r0=int((90-lat[0])*60)-2;r1=int((90-lat[-1])*60)+3
    ne=s.read(window=((r0,r1),(c0,c1))).astype(np.float32)
cc=(lon+180)*60-.5-c0; rr=(90-lat)*60-.5-r0
C=np.stack([map_coordinates(gaussian_filter(ne[i],1.2),np.meshgrid(rr,cc,indexing='ij'),order=1) for i in range(3)],-1)
# sombreado propio, varias escalas y dos luces
mpp=156543/256*np.cos(np.radians(lat))[:,None]
def sombra(e,exa,az,alt):
    gy,gx=np.gradient(e); gx=gx*exa/mpp; gy=gy*exa/mpp
    k=1/np.sqrt(1+gx*gx+gy*gy); a=math.radians(az);h=math.radians(alt)
    return np.clip((-gx*math.sin(a)*math.cos(h)+gy*math.cos(a)*math.cos(h)+math.sin(h))*k,0,1)
L=np.maximum(E,0)
s=.55*sombra(gaussian_filter(L,.8),4,315,42)+.3*sombra(gaussian_filter(L,4),7,315,42)+.15*sombra(gaussian_filter(L,2),5,20,45)
s=s/np.median(s[E>5])
np.save('s.npy',s.astype(np.float16)); np.save('C.npy',C.astype(np.uint8))
