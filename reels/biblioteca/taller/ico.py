import os; W=os.environ.get('TALLER','/home/user/w')  # carpeta de trabajo, fuera del repo
# Iconos: medallón institucional. Esmalte al fuego sobre metal, canto moleteado y pictograma macizo en relieve.
from kit import *
import numpy as np, cv2, re
@memo
def esmalte(c):
    n=N('esmalte'); return n.fin(Base_Color=n.mix(n.ramp(n.noise(2.2,6,.6),(.3,0.),(.8,.35)),c,'#05070d'),Roughness=n.rango(n.noise(9,9,.7),.10,.28),Coat_Weight=.8,Coat_Roughness=n.rango(n.noise(13,8,.72),.03,.16),Normal=n.bump(n.noise(7,3,.5),.05,.02))
def osc(h,k=.55):
    v=[int(h[i:i+2],16) for i in(1,3,5)]; return '#%02x%02x%02x'%tuple(int(x*k) for x in v)
def ICO(k):
    svg=open(f'{W}/cy/reels/biblioteca/svg/ICONO_{k}_01.svg').read(); disco=re.search(r'<circle[^>]*fill="(#\w{6}|#\w{3})"',svg).group(1); disco='#'+''.join(c*2 for c in disco[1:]) if len(disco)==4 else disco
    a=cv2.imread(f'{W}/ico/ICONO_{k}_01.png',cv2.IMREAD_UNCHANGED).astype(np.float32); n=a.shape[0]; B=np.array([int(disco[i:i+2],16) for i in(5,3,1)],np.float32)
    m=(np.linalg.norm(a[...,:3]-B,axis=2)>90).astype(np.uint8)*255; yy,xx=np.mgrid[:n,:n]; m[np.hypot(xx-n/2,yy-n/2)>n*.452]=0; m=cv2.GaussianBlur(m,(0,0),2.2); m=(m>127).astype(np.uint8)
    clara=sum(B)>680; met=oro(rug=.3,patina=.06,pulido=1.); ra=laton(rug=.3,patina=.18,pulido=1.) 
    dorado=B[2]>140 and B[0]<130 and B[1]>110  # sobre disco dorado, pictograma marfil: si no, no se lee
    pic=esmalte('#8c0d16') if k=='CRUZ_ROJA' else esmalte('#efe9da') if dorado else met
    torno([(0,0),(1.36,0),(1.40,.03),(1.40,.17),(1.36,.21),(1.27,.21),(1.235,.17),(1.235,.12),(0,.12)],ra,suave=.02,seg=200)
    for i in range(150): t=2*math.pi*i/150; caja(.018,.03,.12,ra,.005,(1.405*math.cos(t),1.405*math.sin(t),.10),(0,0,math.degrees(t)))
    torno([(0,.145),(1.1,.142),(1.2,.135),(1.236,.12)],esmalte('#e9e4d8' if clara else osc(disco)),seg=200)
    tubo([(1.145*math.cos(i*math.pi/60),1.145*math.sin(i*math.pi/60),.143) for i in range(120)],.011,met,True,5)
    cs,h=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); E=2.16/(n*.93)
    def P(c): 
        c=c[:,0,:].astype(np.float32); q=max(8,min(260,len(c)//7)); ix=np.linspace(0,len(c),q,endpoint=False).astype(int); w=5; s=sum(np.roll(c,j,0) for j in range(-w,w+1))/(2*w+1); return [((x-n/2)*E,-(y-n/2)*E) for x,y in s[ix]]
    for i,c in enumerate(cs):
        if h[0][i][3]>=0 or cv2.contourArea(c)<120: continue
        ag=[P(cs[j]) for j in range(len(cs)) if h[0][j][3]==i and cv2.contourArea(cs[j])>60]
        placa(P(c),.12,pic,.026,(0,0,.185),agujeros=ag,seg=4)
    escena(f'ICONO_{k}_01',dist=11,alt=74,giro=-6,ancho=900,alto=900,lleno=.93,f=None,hdri='studio',amb=.6)
if __name__=='__main__':
    for n in sys.argv[1:]:
        if n.startswith('-'): continue
        if '-s' in sys.argv and os.path.exists(f'{SAL}/ICONO_{n}_01.png'): continue
        limpia()
        try: ICO(n); saca()
        except Exception as e: import traceback; traceback.print_exc()
