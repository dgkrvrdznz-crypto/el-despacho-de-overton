# Uso: python3 rotos.py video.mp4 (sale con error si hay alguno)
# Detecta fotogramas con bandas repetidas: compara la imagen consigo misma desplazada en vertical.
import sys,subprocess,numpy as np
v=sys.argv[1]
r=subprocess.run(['ffmpeg','-v','error','-i',v,'-vf','scale=108:192,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(r,np.uint8).reshape(-1,192,108).astype(float)
b=[]
for i,f in enumerate(a):
    m=f.std()+1e-6
    q=min(np.abs(f[k:]-f[:-k]).mean() for k in range(24,60))/m
    b.append(q)
b=np.array(b);print(len(a),'mín',b.min().round(3),'mediana',np.median(b).round(3));x=np.where(b<0.25)[0];print(len(x),[round(int(i)/30,2) for i in x][:60])
sys.exit(1 if len(x) else 0)
