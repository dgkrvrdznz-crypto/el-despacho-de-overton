import re,json
src=open('paises.py').read(); pre=src[:src.index('B=\'\'.join')]
exec(pre)
from shapely.ops import unary_union
UE='AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE'.split()
g=unary_union([geo[a] for a in UE if a in geo]); e=.5
w,hh=int(W*e),int(6800*e)
T=Affine.scale(1/e)
m=rasterize([(mapping(geo[a]),1) for a in UE if a in geo],out_shape=(hh,w),transform=T,dtype='uint8').astype(np.float32)
ms=gaussian_filter(m,.6);S=s[:6800:2,::2][:hh,:w]
from PIL import ImageDraw
im=Image.new('RGB',(w,hh),(0,51,153));d=ImageDraw.Draw(im)
cx,cy=int(3700*e),int(3500*e);R=1050*e
for i in range(12):
    a=i*math.pi/6;x=cx+R*math.sin(a);y=cy-R*math.cos(a)
    d.polygon([(x+(120*e if k%2==0 else 46*e)*math.sin(k*math.pi/5),y-(120*e if k%2==0 else 46*e)*math.cos(k*math.pi/5)) for k in range(10)],fill=(255,204,0))
c=np.asarray(im).astype(np.float32)*np.clip(1.08+(S-1)*.95,.5,1.4)[...,None]
Image.fromarray(np.dstack([np.clip(c,0,255),ms*255]).astype(np.uint8)).save('/tmp/pub/mapa/UE.webp',quality=86)
p='/tmp/repo/reels/src/muestra/mapa.json';J=json.load(open(p));J['paises']['UE']=dict(x=0,y=0,w=W,h=6800,d='')
f2=f(7.75,48.58);J['pts']['est']=[float(f2[0]),float(f2[1])];json.dump(J,open(p,'w'));print(f2)
