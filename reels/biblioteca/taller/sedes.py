# sedes.py <carpeta de medios> ID=clave-n[@x,y] …  foto elegida -> real/<ID>.webp + autor y licencia en real.json
import os,sys,json; from PIL import Image
W=os.environ.get('TALLER','/home/user/w'); D='/mnt/project-files/biblioteca-visual/real/'; J=W+'/cy/reels/src/biblioteca/real.json'; C=json.load(open(J)); K=json.load(open(sys.argv[1]+'/creditos.json'))
T={'INSTITUCION':(900,900),'INTERIOR':(1080,1920)}
for a in sys.argv[2:]:
    i,q=a.split('='); q,_,pos=q.partition('@'); c=K[q]; im=Image.open(f'{sys.argv[1]}/{q}.jpg').convert('RGB'); im.thumbnail((2200,1700),Image.LANCZOS); im.save(f'{D}{i}_01.webp',quality=86,method=5)
    w,h=T[i.split('_')[0]]; aut=c['autor'].replace('Unknown authorUnknown author','Autor desconocido').split(' from ')[0][:44]
    C[i+'_01']=dict(w=w,h=h,foto=dict(autor=aut,licencia=c['licencia'].replace('Public domain','dominio público'),origen=c['origen'],**({'pos':' '.join(x+'%' for x in pos.split(','))} if pos else {})))
json.dump(dict(sorted(C.items())),open(J,'w'),ensure_ascii=False,indent=1); print(len(C))
