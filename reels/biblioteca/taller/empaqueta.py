import os; W=os.environ.get('TALLER','/home/user/w')  # carpeta de trabajo, fuera del repo
# fin/*.png -> webp en project-files + real.json
import glob,os,json,sys
from PIL import Image
D='/mnt/project-files/biblioteca-visual/real/'; os.makedirs(D,exist_ok=True); J=W+'/cy/reels/src/biblioteca/real.json'; C=json.load(open(J))
T={'OBJETO':(600,600),'ICONO':(300,300),'BANDERA':(360,260),'CONCEPTO':(900,900),'INSTITUCION':(900,900),'INTERIOR':(1080,1920)}
for f in sorted(glob.glob(W+'/fin/*.png')):
    k=os.path.basename(f)[:-4]; o=D+k+'.webp'
    if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(f): Image.open(f).save(o,quality=90,method=5,exact=False)
    w,h=T[k.split('_')[0]]; C.setdefault(k,{}).update(w=w,h=h)
json.dump(dict(sorted(C.items())),open(J,'w'),ensure_ascii=False,indent=1); print(len(C))
