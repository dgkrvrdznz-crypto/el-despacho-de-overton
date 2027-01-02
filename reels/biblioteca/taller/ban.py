import os; W=os.environ.get('TALLER','/home/user/w')  # carpeta de trabajo, fuera del repo
# Banderas de tela: UNA malla ondeante con pliegues de viento, mástil con remate y trama real. Dibujo oficial como textura.
from kit import *
from PIL import Image
def BAN(k):
    f=f'{W}/ban/{k}.png'; im=Image.open(f).convert('RGBA'); bg=Image.new('RGBA',im.size,(255,255,255,255)); bg.alpha_composite(im); p=f'/tmp/ban_{k}.png'; bg.convert('RGB').save(p)
    H=2.0; W=H*max(1.0,min(1.75,im.width/im.height)); r=random.Random(k); a1,a2,a3=[r.uniform(0,6.28) for _ in range(3)]; e=r.uniform(.9,1.12); d=r.uniform(.25,.42)
    def g(u,v):
        q=u**.75; fase=u*W; x=.03+u*W*.955; y=-e*(.30*q*math.sin(fase*2.9+a1-1.1*v)+.12*q*math.sin(fase*5.7+a2+1.9*v)+.035*q*math.sin(fase*11+a3-3*v)+.05*q*math.sin(v*4+a2))
        z=(v-.5)*H-.10*q*u+.045*q*math.sin(fase*2.9+a1+1.2)-.05*math.sin(math.pi*v)*0
        # arrugas que nacen de las dos anillas
        for s in(0,1): dd=math.hypot(u*W,(v-s)*H); y+=.022*math.sin(math.atan2((v-s)*H,u*W+.02)*13+a3)*math.exp(-dd*1.5)*min(1,u*14)
        return (x,y,z)
    o=rejilla(220,130,g,tela(img=p,esc=1.5,sheen=.12,rug=.62,trans=.16),.006)
    m=acero(rug=.25,patina=.15,cepillo=1); l=oro(rug=.2,patina=.2); torno([(0,-H/2-.42),(.042,-H/2-.42),(.042,H/2+.12),(0,H/2+.12)],m,loc=(-.05,0,0),seg=48)
    torno([(0,H/2+.1),(.06,H/2+.1),(.065,H/2+.14),(.045,H/2+.17),(.08,H/2+.24),(.085,H/2+.29),(.06,H/2+.36),(0,H/2+.38)],l,loc=(-.05,0,0),seg=48,suave=.02)
    for s in(-1,1): tubo([(.055*math.cos(i*math.pi/8)-.02,.055*math.sin(i*math.pi/8),s*(H/2-.07)) for i in range(16)],.012,l,True,6)
    escena(f'BANDERA_{k}_01',dist=12,alt=2,giro=-12,ancho=1080,alto=780,lleno=.95,suelo=False,f=None,hdri='sky',amb=.55,clave=.95,exp=-.1)
if __name__=='__main__':
    for n in sys.argv[1:]:
        if n.startswith('-'): continue
        if '-s' in sys.argv and os.path.exists(f'{SAL}/BANDERA_{n}_01.png'): continue
        limpia()
        try: BAN(n); saca()
        except Exception as e: import traceback; traceback.print_exc()
