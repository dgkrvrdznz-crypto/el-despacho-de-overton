import os; W=os.environ.get('TALLER','/home/user/w')  # carpeta de trabajo, fuera del repo
# Recorte de objeto en una fotografía (BiRefNet, licencia MIT). No se altera la imagen: solo se separa del fondo.
import sys,numpy as np,onnxruntime as ort
from PIL import Image
so=ort.SessionOptions(); so.intra_op_num_threads=2; S=ort.InferenceSession(W+'/mod/b.onnx',so)
def corta(f,o,lleno=.9,T=1200,aire=1.):
    im=Image.open(f).convert('RGB'); im.thumbnail((2400,2400)); x=np.asarray(im.resize((1024,1024),Image.BILINEAR),np.float32)/255; x=((x-[.485,.456,.406])/[.229,.224,.225]).astype(np.float32).transpose(2,0,1)[None]
    y=S.run(None,{S.get_inputs()[0].name:x})[-1].squeeze(); y=1/(1+np.exp(-y)) if y.min()<0 or y.max()>1 else y; a=Image.fromarray((y*255).astype(np.uint8)).resize(im.size,Image.LANCZOS); im.putalpha(a); b=a.point(lambda v:255 if v>90 else 0).getbbox(); im=im.crop(b); k=T*lleno/max(im.size); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS); C=Image.new('RGBA',(T,T)); C.alpha_composite(im,((T-im.width)//2,(T-im.height)//2)); C.save(o)
if __name__=='__main__': corta(sys.argv[1],sys.argv[2])
