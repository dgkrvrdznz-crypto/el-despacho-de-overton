import os; W=os.environ.get('TALLER','/home/user/w')  # carpeta de trabajo, fuera del repo
from kit import *
T=W+'/tex/'
R=random.Random(4)
def pagina(w,h,mat,curva=.03,riz=.05,loc=(0,0,0),rot=(0,0,0),padre=None,sem=0,esq=.0,g=.004):
    """Hoja suelta con ondulación natural y esquina algo levantada."""
    a=R.random()*6
    def f(u,v): x=(u-.5)*w;y=(v-.5)*h; z=curva*math.sin(u*3+a)*math.cos(v*2.3+a)+riz*max(0,u-.75)**2*8*max(0,.35-v)*3+esq*max(0,u+1-v-1.55)**2*6; return (x,y,z)
    return rejilla(40,56,f,mat,g,loc,rot,padre)
def bloque(w,h,g,loc=(0,0,0),rot=(0,0,0),padre=None): return caja(w,h,g,cantos(),.006,loc,rot,padre)
def sello_lacre(loc,rot,padre=None,r=.27,cinta=None):
    g=grupo(loc,rot,1,padre); q=random.Random(7); n=96; fa=[q.random()*6 for _ in range(4)]
    def R1(a): return r*(1+.07*math.sin(3*a+fa[0])+.05*math.sin(5*a+fa[1])+.035*math.sin(9*a+fa[2]))
    def f(u,v):
        a=u*2*math.pi; k=v; rr=R1(a)*k
        if k<.66: z=.045+.006*math.sin(a*2)
        elif k<.74: z=.045+.05*(k-.66)/.08
        else: z=.095*math.sqrt(max(0,1-((k-.8)/.2)**2)) if k>.8 else .095
        x,y=rr*math.cos(a),rr*math.sin(a)
        if k<.66: # cuño: globo de meridianos en relieve
            X,Y=x/(r*.58),y/(r*.58); d=min(abs(math.hypot(X,Y)-.92),abs(math.hypot(X/.45,Y)-.92)*.6,abs(X),abs(Y),abs(abs(Y)-.5)) if math.hypot(X,Y)<1 else 1; z+=.02*max(0,1-(d/.07)**2)
        return (x,y,z)
    rejilla(160,110,f,lacre(),0,padre=g); return g
def cinta(ps,w,mat,padre=None,g=.006):
    """Cinta plana que sigue una lista de puntos (x,y,z)."""
    def f(u,v):
        t=u*(len(ps)-1); i=min(int(t),len(ps)-2); k=t-i; k=k*k*(3-2*k); a,b=Vector(ps[i]),Vector(ps[i+1]); p=a.lerp(b,k); d=(b-a).normalized(); n=Vector((-d.y,d.x,0)); n=n.normalized() if n.length>1e-5 else Vector((1,0,0)); return tuple(p+n*(v-.5)*w)
    return rejilla(70,6,f,mat,g,padre=padre)
def MAZO():
    w=madera(); l=laton(patina=.12,rug=.2)
    torno([(0,0),(1.02,0),(1.08,.05),(1.08,.13),(.98,.19),(.94,.24),(.94,.30),(1.0,.34),(1.0,.40),(.93,.45),(.0,.45)],w,loc=(.15,0,0),suave=.03)
    g=grupo((-.05,-.05,.985),(0,-7,24))
    cab=[(0,-.82),(.40,-.82),(.47,-.77),(.50,-.68),(.50,-.60),(.44,-.55),(.44,-.50),(.475,-.45),(.455,-.34),(.455,-.17)]; cab+=[(r,-z) for r,z in cab[::-1]]
    torno(cab,w,rot=(0,90,0),padre=g,suave=.022)
    torno([(.455,-.15),(.478,-.15),(.486,-.12),(.486,.12),(.478,.15),(.455,.15)],l,rot=(0,90,0),padre=g,suave=.008)
    torno([(0,0),(.13,0),(.13,.3),(.10,.42),(.095,.6),(.12,1.1),(.145,1.6),(.15,2.0),(.12,2.25),(.10,2.34),(.14,2.40),(.17,2.5),(.15,2.62),(.08,2.69),(0,2.7)],w,loc=(0,-.3,0),rot=(83,0,0),padre=g,suave=.05)
    escena('OBJETO_MAZO_JUDICIAL_01',dist=11.5,alt=24,giro=28)
def BALANZA():
    o=laton(rug=.22,patina=.45); w=madera()
    torno([(0,0),(.95,0),(.98,.03),(.98,.13),(.92,.17),(.0,.17)],w,suave=.02)
    torno([(0,.17),(.62,.17),(.64,.2),(.6,.25),(.42,.30),(.3,.38),(.2,.47),(.14,.55),(.17,.60),(.17,.66),(.10,.72),(.085,1.2),(.12,1.3),(.12,1.36),(.075,1.45),(.065,2.9),(.1,2.98),(.1,3.05),(.06,3.1),(.05,3.3),(.12,3.4),(.15,3.5),(.12,3.62),(.05,3.68),(.05,3.72),(.03,3.84),(0,3.86)],o,suave=.02)
    g=grupo((0,0,3.2),(0,-7,0))
    torno([(0,-.13),(.1,-.13),(.13,-.1),(.13,.1),(.1,.13),(0,.13)],o,rot=(90,0,0),padre=g,suave=.02)
    for s in(-1,1):
        tubo([(0,0,.02),(s*.35,0,.10),(s*.9,0,.03),(s*1.35,0,.07),(s*1.52,0,-.02)],.05,o,padre=g,radios=[1.25,1,.8,.65,.5])
        tubo([(s*1.52,0,-.02),(s*1.60,0,-.08),(s*1.56,0,-.15),(s*1.49,0,-.12)],.018,o,padre=g)
        e=Matrix.Rotation(math.radians(-7),4,'Y')@Vector((s*1.55,0,-.14)); p=Vector((e.x,0,3.2+e.z)); L=1.5
        torno([(0,0),(.25,.012),(.45,.06),(.58,.14),(.63,.2),(.655,.205),(.65,.185),(.6,.12),(.46,.035),(.25,-.015),(0,-.028)],o,loc=(p.x,0,p.z-L-.2),suave=.006)
        for k in range(3):
            a=math.radians(90+120*k+12*s); q=Vector((p.x+.64*math.cos(a),.64*math.sin(a),p.z-L)); n=34
            for i in range(n):
                c=p.lerp(q,(i+.5)/n); d=(q-p).normalized(); e2=tubo([(.014*math.cos(t),.027*math.sin(t),0) for t in [j*math.pi/3 for j in range(6)]],.0055,o,True,3)
                e2.rotation_mode='QUATERNION'; e2.location=c; e2.rotation_quaternion=d.to_track_quat('Y','Z')@Matrix.Rotation(math.pi/2*(i%2),4,'Y').to_quaternion()
    escena('OBJETO_BALANZA_JUSTICIA_01',dist=14,alt=9,giro=-16,lleno=.9)
def TRATADO():
    g=grupo((0,0,0),(0,0,7)); W,H=2.1,2.95
    for i in range(3): pagina(W,H,papel('#e9dfc6'),.012,.02,(R.uniform(-.02,.02),R.uniform(-.02,.02),-.03-.02*i),(0,0,R.uniform(-.8,.8)),g)
    pagina(W,H,papel('#efe5cc',img=T+'p_trat.png',edad=.5),.02,.0,padre=g)
    s=tela('#0a1c5c',esc=.5,sheen=.15,rug=.5)
    cinta([(.84,1.48,.03),(.84,.4,.035),(.83,-.6,.04),(.82,-1.05,.05)],.11,s,g); cinta([(.82,-1.05,.05),(.72,-1.35,.09),(.69,-1.42,.07)],.11,s,g); cinta([(.82,-1.05,.055),(.93,-1.38,.1),(.92,-1.43,.07)],.11,s,g)
    sello_lacre((.82,-1.03,.05),(0,0,12),g,.26); apoya(g); escena('OBJETO_TRATADO_LACRE_01',dist=12,alt=60,giro=-10,lleno=.9)
def _legajo(nom,img,c='#f3efe6',n=5,extra=None):
    g=grupo((0,0,0),(0,0,8)); W,H=2.1,2.95
    for i in range(n): pagina(W,H,papel(c,edad=.15),.016,.03,(R.uniform(-.07,.07),R.uniform(-.05,.05),-.03-.022*i),(0,0,R.uniform(-3.2,3.2)),g)
    pagina(W,H,papel(c,img=T+img,edad=.15),.022,.0 if extra else .05,padre=g,esq=0 if extra else .35)
    if extra: extra(g,W,H)
    apoya(g); escena(nom,dist=12,alt=60,giro=-10,lleno=.9)
def clip(g,loc,rot=0,e=1):
    a=acero(rug=.16,patina=.1); k=.1*e; tubo([(-k,-.9*k,.02),(-k,2.2*k,.02),(0,3.1*k,.02),(k,2.2*k,.02),(k,-1.8*k,.02),(.15*k,-2.6*k,.02),(-.62*k,-1.8*k,.02),(-.62*k,1.6*k,.02),(0,2.3*k,.02),(.6*k,1.5*k,.02),(.6*k,-1*k,.02)],.013*e,a,loc=loc,rot=(0,0,rot),padre=g)
def DOCUMENTO():
    def x(g,W,H): clip(g,(-.72,1.38,.02),4,1.2)
    _legajo('OBJETO_DOCUMENTO_JURIDICO_01','p_doc.png',extra=x)
def RESOLUCION(): _legajo('OBJETO_RESOLUCION_01','p_resol.png',c='#f5f3ee',n=3)
def SENTENCIA():
    def x(g,W,H):
        s=tela('#0a1c5c',esc=.5,sheen=.15,rug=.5); l=laton(patina=.2)
        caja(.16,H+.04,.05,cuero('#0a1743',gasto='#34457f'),.012,(-W/2+.04,0,.02),padre=g)
        for y in(-1,0,1): torno([(0,.055),(.045,.05),(.05,.03),(.05,0)],l,loc=(-W/2+.04,y,.0),padre=g,suave=.01)
        sello_lacre((.66,-1.12,.035),(0,0,-20),g,.2)
    _legajo('OBJETO_SENTENCIA_01','p_sent.png',n=6,extra=x)
def libro(w,h,g,c,loc,rot,padre=None,gasto='#8a5a3a'):
    """Encuadernación en piel: lomo redondo con nervios, filetes dorados y bloque de hojas."""
    b=grupo(loc,rot,1,padre); m=cuero(c,gasto=gasto,esc=1.3); o=oro(rug=.3,patina=.3); t=.045
    bloque(w-.10,h-.12,g-2*t,(.02,0,g/2),padre=b)
    for z in(t/2,g-t/2): caja(w,h,t,m,.014,(.02,0,z),padre=b)
    def f(u,v):
        a=math.radians(90+180*u); n=.022*sum(math.exp(-((v-k)/.014)**4) for k in(.16,.33,.5,.67,.84)); r=g/2; return (-w/2+.03+(.55*r+n)*math.cos(a),(v-.5)*h,g/2+(r+n*.8)*math.sin(a))
    rejilla(28,240,f,m,.03,padre=b)
    for k in(.135,.185,.305,.355,.475,.525,.645,.695,.815,.865):
        q=[]
        for i in range(25): a=math.radians(92+176*i/24); q.append((-w/2+.03+(.55*g/2+.0175)*math.cos(a),(k-.5)*h,g/2+(g/2+.0155)*math.sin(a)))
        tubo(q,.0045,o,padre=b,res=3)
    for e in(.1,.14):
        x,y=w/2-e,h/2-e; tubo([(-x,-y,g+.001),(x,-y,g+.001),(x,y,g+.001),(-x,y,g+.001)],.004,o,True,3,b,False)
    return b
def LIBROS():
    z=0
    for c,w,h,g,r,dx,ga in(('#4a1020',2.0,2.9,.46,86,.03,'#9a5a4a'),('#0f2156',1.95,2.75,.42,95,-.05,'#56679c'),('#173f33',1.85,2.65,.40,84,.06,'#5f8a78'),('#4a2712',1.75,2.5,.38,97,-.04,'#a87848')):
        libro(w,h,g,c,(dx,0,z),(0,0,r),gasto=ga); z+=g+.006
    # libro abierto encima
    b=grupo((0,0,z+.03),(0,0,-6)); 
    for s in(-1,1):
        def f(u,v,s=s): u=u if s>0 else 1-u; x=u*1.02; return (s*x,(v-.5)*1.5,.30*math.sin(min(1,u*1.5)*math.pi*.62)*(1-.55*u)+.035)
        for k in range(7):
            rejilla(34,10,lambda u,v,k=k,f=f: (lambda p:(p[0],p[1],p[2]*(1-.11*k)))(f(u,v)),papel('#ece2ca',edad=.3,img=(T+('p_sent.png' if s>0 else 'p_doc.png') if k==0 else None)),.008,padre=b)
        caja(1.06,1.58,.035,cuero('#6E2233'),.012,(s*.53,0,.0),padre=b)
    escena('OBJETO_LIBROS_DERECHO_01',dist=12,alt=17,giro=-30,lleno=.86)
def CARPETA():
    g=grupo((0,0,0),(0,0,9)); W,H=3.0,2.35; k=papel('#a37a48',mancha='#6f4c26',edad=.55,rug=.88)
    placa([(-W/2,-H/2),(W/2,-H/2),(W/2,H/2),(.15,H/2),(.05,H/2+.2),(-.85,H/2+.2),(-.95,H/2),(-W/2,H/2)],.03,k,.008,(0,.06,-.24),padre=g)
    for i in range(9): pagina(W*.93,H*.97,papel(edad=.2,c='#f2ede0'),.015,.03,(R.uniform(-.05,.05),.13+R.uniform(-.06,.06),-.2+.022*i),(0,0,R.uniform(-1.6,1.6)),g)
    def f(u,v): return ((u-.5)*W,(v-.5)*H-.06,.03+.05*math.sin(u*math.pi)*v)
    rejilla(50,40,f,k,.03,padre=g); caja(.74,.42,.006,papel('#f1ead8',edad=.5),.002,(0,-.18,.085),padre=g)
    clip(g,(.95,1.18,.07),-3,1.3)
    apoya(g); escena('OBJETO_CARPETA_EXPEDIENTE_01',dist=12,alt=54,giro=-14)
def PASAPORTE():
    g=grupo((0,0,0),(0,0,14)); W,H=2.05,2.9; m=cuero('#07080c',osc='#030304',esc=1.6,gasto='#26262c',rug=.48); o=oro(rug=.28,patina=.25)
    R0=[(x,y) for x,y in [(-W/2,-H/2)]+circ(.14,10,W/2-.14,-H/2+.14,-90,0)+circ(.14,10,W/2-.14,H/2-.14,0,90)+[(-W/2,H/2)]]
    placa([(x*.985,y*.985) for x,y in R0],.13,cantos('#e9e2cf'),.004,padre=g)
    for z in(-.085,.085): placa(R0,.034,m,.012,(0,0,z),padre=g)
    tubo([(-W/2,-H/2+.01,0),(-W/2,H/2-.01,0)],.098,m,padre=g,liso=False)
    z=.1035; e=.0075
    def an(r,cx=0,cy=.35,ex=1): tubo([(cx+ex*x,cy+y,z) for x,y in circ(r,40)],e,o,True,3,g)
    an(.52);an(.52,ex=.45); tubo([(-.52,.35,z),(.52,.35,z)],e,o,padre=g,res=3); tubo([(0,-.17,z),(0,.87,z)],e,o,padre=g,res=3)
    for s in(-1,1): q=.52*.866; tubo([(-q,.35+s*.26,z),(q,.35+s*.26,z)],e,o,padre=g,res=3)
    for s in(-1,1): # ramas de olivo
        for i in range(9):
            a=math.radians(-90+s*(14+i*13.5)); x,y=.68*math.cos(a),.35+.68*math.sin(a); l=placa([(.1*math.cos(t),.034*math.sin(t)*abs(math.sin(t))**.6) for t in [j*math.pi/10 for j in range(20)]],.008,o,.003,(x,y,z),(0,0,math.degrees(a)+s*90+s*(32 if i%2 else -24)),g)
    for y,w in((-.62,.95),(-.8,.6)): caja(w,.035,.008,o,.003,(0,y,z),padre=g)
    apoya(g); escena('OBJETO_PASAPORTE_DIPLOMATICO_01',dist=12,alt=56,giro=-14,lleno=.82)
def SELLO():
    w=madera('#200d05','#6a3314'); l=laton(patina=.4); g=grupo((.42,.2,1.02),(0,21,-18)); 
    torno([(0,-.72),(.55,-.72),(.57,-.69),(.57,-.56),(.5,-.52),(.5,-.45),(.3,-.38),(.19,-.2),(.165,.1),(.2,.35),(.3,.52),(.42,.7),(.44,.88),(.36,1.06),(.2,1.16),(0,1.18)],w,padre=g,suave=.05)
    torno([(.505,-.52),(.53,-.52),(.535,-.45),(.505,-.44)],l,padre=g,suave=.008); torno([(0,-.80),(.53,-.80),(.53,-.72),(0,-.72)],plastico('#5a1512',rug=.6),padre=g,suave=.01)
    h=rejilla(30,30,lambda u,v:((u-.5)*3.0,(v-.5)*2.3,.012+.01*math.sin(u*5)*math.sin(v*4)),papel('#f1ebdb',img=T+'p_tinta.png',edad=.3),.006,(-.45,-.15,0),(0,0,8))
    apoya(g,.02); escena('OBJETO_SELLO_INSTITUCIONAL_01',dist=12,alt=30,giro=-14)
if __name__=='__main__':
    for n in sys.argv[1:]:
        limpia()
        try: globals()[n](); saca()
        except Exception as e: import traceback; traceback.print_exc()
