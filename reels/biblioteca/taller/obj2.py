from obj1 import *
import obj1
def eslabon(a,b,r,m,loc=(0,0,0),rot=(0,0,0),padre=None,abre=0):
    """Eslabón ovalado de barra redonda."""
    p=[]; n=40
    for i in range(n+(1 if abre else 0)):
        t=2*math.pi*(i/n)*(1-abre)+math.pi*abre; c,s=math.cos(t),math.sin(t); p.append((a*math.copysign(abs(c)**.75,c),b*math.copysign(abs(s)**.9,s),0))
    return tubo(p,r,m,not abre,8,padre,True,loc,rot)
def cadena(ps,a,b,r,m,paso=None):
    """Eslabones encadenados a lo largo de una línea de puntos."""
    ps=[Vector(p) for p in ps]; paso=paso or 2*(a-r)*.98; L=[0]
    for p,q in zip(ps,ps[1:]): L.append(L[-1]+(q-p).length)
    def en(d):
        for i in range(len(ps)-1):
            if d<=L[i+1]: return ps[i].lerp(ps[i+1],(d-L[i])/(L[i+1]-L[i]))
        return ps[-1]
    d=paso/2;i=0
    while d+paso/2<=L[-1]:
        p=en(d-paso/2);q=en(d+paso/2); o=eslabon(a,b,r,m); o.rotation_mode='QUATERNION'; o.location=(p+q)/2
        o.rotation_quaternion=(q-p).to_track_quat('X','Z')@Matrix.Rotation(math.radians(38+90*(i%2)),4,'X').to_quaternion(); d+=paso; i+=1
def CANDADO():
    l=metal('#c4934a','#6a4718',rug=.3,patina=.45,cepillo=2); a=acero(rug=.14,patina=.15); h=hierro(rug=.4)
    g=grupo((0,0,.9)); pl=[(x,y) for x,y in circ(.16,10,.74,-.66,-90,0)+circ(.16,10,.74,.5,0,90)+circ(.16,10,-.74,.5,90,180)+circ(.16,10,-.74,-.66,180,270)]
    placa(pl,.56,l,.06,(0,0,0),(90,0,0),g,seg=6)
    tubo([(-.55,0,.5),(-.55,0,1.0),(-.53,0,1.25),(-.38,0,1.55),(0,0,1.72),(.38,0,1.55),(.53,0,1.25),(.55,0,1.0),(.55,0,.5)],.125,a,padre=g,res=16)
    for x in(-.55,.55): torno([(.125,0),(.17,0),(.17,.03),(.125,.035)],h,loc=(x,0,.66),padre=g,suave=.008)
    torno([(0,0),(.27,0),(.28,-.03),(.25,-.045),(.24,-.03),(0,-.03)][::-1],l,loc=(0,-.28,-.1),rot=(-90,0,0),padre=g,suave=.006)
    n=plastico('#050505',rug=.7); torno([(0,0),(.085,0),(.085,.012),(0,.012)],n,loc=(0,-.305,-.05),rot=(90,0,0),padre=g); caja(.075,.012,.24,n,.004,(0,-.311,-.18),padre=g)
    cadena([(-.42,-.02,2.33),(-.78,-.10,2.18),(-1.02,-.18,1.75),(-1.16,-.28,1.1),(-1.27,-.40,.5),(-1.42,-.5,.2),(-1.75,-.55,.13),(-2.1,-.35,.13),(-2.3,0,.13)],.25,.155,.056,a)
    cadena([(.42,-.02,2.33),(.78,-.10,2.18),(1.02,-.14,1.75),(1.14,-.2,1.1),(1.25,-.3,.5),(1.42,-.45,.2),(1.75,-.6,.13),(2.1,-.5,.13),(2.3,-.2,.13)],.25,.155,.056,a)
    escena('OBJETO_CANDADO_SANCIONES_01',dist=12,alt=10,giro=-20,lleno=.94)
def CADENA():
    h=metal('#8b8f94','#4b2c1a',rug=.34,patina=.75)
    for s in(-1,1):
        for i in range(4):
            x=s*(.72+i*.78); o=grupo((x,.03*math.sin(i*2),.30 if i%2 else .125),(90 if i%2 else 0,0,s*6*math.sin(i*1.3)))
            if i==0:
                g=grupo((x+s*.05,-.06,.125),(0,0,0 if s>0 else 180)); q=[]
                for k in range(34): t=math.radians(38+k*(284/33)); c,d=math.cos(t),math.sin(t); ab=.16*max(0,1-abs(t-math.pi*2+.66)/1.1); q.append((-.5*math.copysign(abs(c)**.75,c)*-1*-1,(.3+ab*.9)*math.copysign(abs(d)**.9,d),0))
                tubo([( -a,b,c) if 0 else (a*-1,b,c) for a,b,c in q],.115,h,padre=g,res=12)
            else: eslabon(.5,.3,.115,h,padre=o)
    R.seed(5)
    for i in range(16): a=R.uniform(0,6.28); d=R.uniform(.05,.5); r=R.uniform(.012,.035); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=r,location=(d*math.cos(a),-.1+d*.7*math.sin(a),r*.7)); C.object.data.materials.append(h)
    escena('OBJETO_CADENA_ROTA_01',dist=12,alt=33,giro=-38,lleno=.96)
def ESPOSAS():
    a=metal('#b4b7ba','#6c6f73',rug=.2,patina=.25)
    for s in(-1,1):
        g=grupo((s*1.02,0,.13),(0,s*3,s*16))
        ar=[(.72*math.cos(math.radians(t)),.78*math.sin(math.radians(t))+.12) for t in range(-62,243,5)]; an=[(.60*math.cos(math.radians(t)),.66*math.sin(math.radians(t))+.12) for t in range(-62,243,5)]
        for z in(-.075,.075): placa(ar+an[::-1],.045,a,.012,(0,0,z),padre=g)
        di=[]
        for i in range(-62,100,3): t=math.radians(i); r=.66+(.035 if (i//3)%2 else 0); di.append((r*math.cos(t),(r+.06)*math.sin(t)+.12))
        placa(di+[(.58*math.cos(math.radians(t)),.64*math.sin(math.radians(t))+.12) for t in range(100,-63,-5)],.07,a,.008,padre=g)
        cu=[(-.42,-.62),(.42,-.62),(.50,-.5),(.44,-.30),(.2,-.38),(-.2,-.38),(-.44,-.30),(-.50,-.5)]; cu=[(x,y-.12) for x,y in cu]
        for z in(-.1,.1): placa(cu,.05,a,.014,(0,0,z),padre=g)
        placa([(x*.93,-.58+(y+.58)*.9) for x,y in cu],.16,a,.01,padre=g)
        for x,y in((-.36,-.55),(.36,-.55),(.0,-.66)): torno([(0,.03),(.035,.022),(.045,0)],a,loc=(x,y,.123),padre=g,suave=.01)
        torno([(0,0),(.05,0),(.05,.006),(0,.006)],plastico('#060606'),loc=(.14,-.58,.124),padre=g)
        torno([(0,.03),(.05,.022),(.06,0)],a,loc=(.66*math.cos(2.2),.72*math.sin(2.2)+.12,.1),padre=g,suave=.01)
        torno([(0,-.06),(.07,-.06),(.07,.06),(0,.06)],a,loc=(-s*.0,-.80,0),rot=(90,0,0),padre=g,suave=.015)
    p=[(-.80,-.90),(-.52,-1.12),(-.18,-1.24),(.18,-1.24),(.52,-1.12),(.80,-.90)]
    for i in range(5): 
        (x0,y0),(x1,y1)=p[i],p[i+1]; q=grupo(((x0+x1)/2,(y0+y1)/2,.08),(90*(i%2),0,0)); q.rotation_euler=(math.radians(90*(i%2)+10),0,math.atan2(y1-y0,x1-x0)); eslabon(.235,.12,.036,a,padre=q)
    escena('OBJETO_ESPOSAS_01',dist=12,alt=50,giro=-12,lleno=.94,hdri='hall',amb=.7)
def LUPA():
    l=laton(rug=.18,patina=.3); w=madera(); h=rejilla(2,2,lambda u,v:((u-.5)*.01,(v-.5)*.01,-.2),None)
    g=grupo((0,0,0),(0,0,-38)); 
    o=torno([(1.02,-.10),(1.12,-.11),(1.16,-.06),(1.16,.06),(1.12,.11),(1.02,.10),(1.0,.05),(1.0,-.05),(1.02,-.10)],l,padre=g,suave=.02)
    torno([(1.01*i/24,.022+.05*(1-(i/24)**2)) for i in range(25)]+[(1.01*i/24,-.022-.05*(1-(i/24)**2)) for i in range(24,-1,-1)],cristal(),padre=g,ang=180)
    q=grupo((0,-1.12,0),(90,0,0),1,g)
    torno([(0,0),(.085,0),(.085,.1),(.12,.12),(.12,.2),(.08,.22),(.08,.34),(.135,.36),(.145,.46),(.11,.5)],l,padre=q,suave=.015)
    torno([(0,.5),(.11,.5),(.135,.7),(.17,1.2),(.19,1.7),(.175,2.0),(.13,2.12),(0,2.12)],w,padre=q,suave=.03); torno([(.13,2.1),(.15,2.12),(.15,2.2),(.09,2.26),(0,2.28)],l,padre=q,suave=.015)
    p=apoya(grupo(padre=None)) if 0 else None; g.location.z=.36; g.rotation_euler=(math.radians(8),math.radians(-9),math.radians(-38))
    d=rejilla(30,40,lambda u,v:((u-.5)*3.1,(v-.5)*4.2,.01*math.sin(u*5+v*3)),papel('#ece3cc',img=T+'p_doc.png',edad=.5),.005,(.35,-.35,.03),(0,0,-9))
    escena('OBJETO_LUPA_01',dist=12,alt=56,giro=-10,lleno=.93)
def PLUMA():
    o=oro(rug=.16,patina=.12); n=plastico('#08090c',rug=.12,grano=40); 
    rejilla(50,40,lambda u,v:((u-.5)*3.3,(v-.5)*2.33,.02+.02*math.sin(u*4+1)*math.sin(v*3)),papel('#f3ecda',img=T+'p_firma2.png',edad=.35),.006,(0,0,0),(0,0,6))
    g=grupo((.62,-.28,.06),(0,0,0)); g.rotation_euler=(math.radians(0),math.radians(52),math.radians(38))
    def pl(u,v): # plumín
        a=(u-.5)*2.5; z=v*.62; r=.005+.115*min(1,(v*1.35))**.75; return (r*math.sin(a),-r*math.cos(a)+.02,z)
    q=grupo((0,0,0),(0,0,-90),1,g); rejilla(40,40,pl,o,.008,padre=q); tubo([(0,-.02-.0,.03),(0,-.075,.2),(0,-.1,.36)],.004,n,padre=q,res=3); torno([(0,0),(.018,0),(.018,.01),(0,.01)],n,loc=(0,-.092,.36),rot=(85,0,0),padre=q)
    torno([(0,.0),(.01,.05),(.055,.2),(.085,.5)],n,loc=(.0,0,.04),padre=g)
    torno([(.085,.5),(.112,.5),(.118,.54),(.118,.60),(.112,.63)],o,padre=g,suave=.01)
    torno([(.112,.63),(.12,.9),(.14,1.3),(.15,1.34)],n,padre=g); torno([(.15,1.34),(.168,1.35),(.168,1.42),(.16,1.44)],o,padre=g,suave=.01)
    torno([(.16,1.44),(.172,1.8),(.17,2.6),(.15,2.95),(.13,3.02)],n,padre=g); torno([(.13,3.02),(.14,3.03),(.135,3.09),(.08,3.17),(0,3.2)],o,padre=g,suave=.02)
    escena('OBJETO_PLUMA_FIRMA_01',dist=12,alt=30,giro=-18,lleno=.94)
def RELOJ():
    w=madera(); l=laton(patina=.3); v=cristal(suc=.03); ar=N('arena'); q=ar.noise(160,3,.7); A=ar.fin(Base_Color=ar.ramp(q,(.3,'#b9863f'),(.7,'#e7c489')),Roughness=.9,Normal=ar.bump(q,.5,.008))
    for z in(0,3.1): torno([(0,z),(1.0,z),(1.05,z+.04),(1.05,z+.1),(.97,z+.15),(.97,z+.19),(1.0,z+.22),(.96,z+.26),(0,z+.26)],w,suave=.03)
    f=lambda z:.07+.66*min(1,abs(z)/.62)**.62*(1 if abs(z)<1.1 else math.sqrt(max(.0,1-((abs(z)-1.1)/.34)**2)))
    zs=[-1.42+2.84*i/120 for i in range(121)]; ex=[(f(z),z+1.68) for z in zs]; 
    torno(ex+[(max(.02,r-.03),z) for r,z in ex[::-1]],v,ang=180)
    lo=[(f(z)-.036,z+1.68) for z in zs if z<-.72]; torno([(0,lo[0][1]+.03)]+[p for p in lo if p[1]>lo[0][1]+.03]+[(.3,1.16),(.05,1.36),(0,1.37)],A,ang=180)
    up=[(max(.02,f(z)-.036),z+1.68) for z in zs if .03<z<.55]; torno([(0,up[0][1])]+up+[(.35,up[-1][1]-.09),(0,up[-1][1]-.2)],A,ang=180); tubo([(0,0,1.75),(0,0,1.36)],.011,A,res=4,liso=False)
    for z in(.26,3.1-.09): torno([(.5,z),(.68,z),(.7,z+.03),(.66,z+.09),(.5,z+.09)],l,suave=.012)
    for k in range(4): a=math.radians(45+90*k+20); torno([(0,.26),(.09,.26),(.09,.34),(.05,.4),(.07,.8),(.085,1.3),(.06,1.5),(.1,1.6),(.1,1.76),(.06,1.86),(.085,2.06),(.07,2.56),(.05,2.96),(.09,3.02),(.09,3.1),(0,3.1)],w,loc=(.84*math.cos(a),.84*math.sin(a),0),suave=.03,seg=48)
    escena('OBJETO_RELOJ_ARENA_01',dist=13,alt=9,giro=-14,lleno=.9)
def GLOBO():
    l=laton(patina=.35); w=madera(); n=N('globo'); t=n.n('TexImage',{'image':D.images.load(T+'globo.jpg')}); n.pon(t,'Vector',n.co.outputs['UV']); c=n.mix(.25,t.outputs['Color'],n.ramp(n.noise(2,8,.7),(.3,.45),(.7,1.)),'MULTIPLY')
    m=n.fin(Base_Color=c,Roughness=n.rango(n.noise(6,8,.7),.3,.5),Coat_Weight=.6,Coat_Roughness=.12,Normal=n.bump(n.noise(40,4),.03,.01))
    g=grupo((0,0,2.05),(0,23.4,0)); b=rejilla(160,80,lambda u,v:(1.15*math.cos(2*math.pi*u)*math.sin(math.pi*v),1.15*math.sin(2*math.pi*u)*math.sin(math.pi*v),-1.15*math.cos(math.pi*v)),m,0,padre=g); b.rotation_euler[2]=math.radians(72)
    me=[]; 
    for i in range(61): a=math.radians(-95+190*i/60); me.append((1.30*math.cos(a),1.30*math.sin(a)))
    me+=[(1.22*math.cos(math.radians(a)),1.22*math.sin(math.radians(a))) for a in range(95,-96,-5)]
    placa(me,.09,l,.012,rot=(90,0,0),padre=g)
    for s in(-1,1): torno([(0,1.12*s),(.05,1.14*s),(.05,1.2*s),(.075,1.22*s),(.075,1.34*s),(.04,1.38*s),(0,1.4*s)],l,padre=g,suave=.01)
    torno([(0,0),(.85,0),(.9,.04),(.9,.12),(.8,.18),(.55,.24),(.35,.3),(.0,.3)],w,suave=.04); torno([(.0,.3),(.2,.3),(.2,.36),(.1,.44),(.085,.6),(.13,.68),(.08,.76),(.07,.82),(0,.82)],l,suave=.02)
    escena('OBJETO_GLOBO_TERRAQUEO_01',dist=13,alt=10,giro=-8,lleno=.9)
def BARRILES():
    def b(loc,c,rot=0):
        m=pintura(c,rug=.34,desgaste=.9,suc=.6); g=grupo(loc,(0,0,rot)); H=1.75;r=.58; p=[(0,.06),(r-.05,.06),(r-.045,.0),(r+.02,.0),(r+.025,.05),(r,.07)]
        for z in(.58,1.17): p+=[(r,z-.07),(r+.035,z-.03),(r+.035,z+.03),(r,z+.07)]
        p+=[(r,H-.07),(r+.025,H-.05),(r+.02,H),(r-.045,H),(r-.05,H-.06),(0,H-.06)]; torno(p,m,padre=g,suave=.016)
        for x,y,q in((.33,.05,.085),(-.36,-.1,.05)): torno([(0,.05),(q*.8,.05),(q,.035),(q,0)],acero(patina=.6),loc=(x,y,H-.06),padre=g,suave=.008)
    b((-.66,.0,0),'#0b0c0f',20); b((.66,.0,0),'#0c2060',140); b((0,1.12,0),'#5e0d10',80); b((0,.37,1.76),'#101317',250)
    escena('OBJETO_BARRILES_PETROLEO_01',dist=14,alt=14,giro=-16,lleno=.88)
def CONTENEDOR():
    def k(loc,c,rot,pu=True):
        m=pintura(c,rug=.45,desgaste=1.,suc=.75,coat=.15); g=grupo(loc,(0,0,rot)); L,W,H=3.6,1.44,1.53; o=.05
        def on(n): 
            q=[]; 
            for i in range(n): x=i/n; q+=[(x,0),(x+.28/n,0),(x+.5/n,1),(x+.78/n,1)]
            return q+[(1,0)]
        for s in(-1,1):
            q=on(18); rejilla(len(q)-1,1,lambda u,v,s=s:(-L/2+.08+(L-.16)*q[round(u*(len(q)-1))][0],s*(W/2-.02-.05*q[round(u*(len(q)-1))][1]),.1+v*(H-.18)),m,.01,padre=g).data.shade_flat()
        q=on(18); rejilla(len(q)-1,1,lambda u,v:(-L/2+.08+(L-.16)*q[round(u*(len(q)-1))][0],(v-.5)*(W-.1),H-.05-.025*q[round(u*(len(q)-1))][1]),m,.01,padre=g).data.shade_flat()
        for sy in(-1,1):
            for z in(.07,H-.06): caja(L,.09,.13,m,.01,(0,sy*(W/2-.045),z),padre=g)
            for sx in(-1,1):
                caja(.12,.12,H,m,.012,(sx*(L/2-.06),sy*(W/2-.06),H/2),padre=g)
                for z in(.075,H-.075): caja(.17,.15,.15,m,.02,(sx*(L/2-.075),sy*(W/2-.07),z),padre=g); caja(.07,.02,.045,plastico('#050505'),.006,(sx*(L/2-.075),sy*(W/2+.0),z),padre=g)
        for z in(.07,H-.06): caja(.09,W,.13,m,.01,(-L/2+.045,0,z),padre=g); caja(.09,W,.13,m,.01,(L/2-.045,0,z),padre=g)
        for s in(-1,1):
            caja(.04,W/2-.09,H-.24,m,.008,(-L/2+.05,s*(W/4-.03),H/2),padre=g)
            for d in(.16,.46): tubo([(-L/2-.0,s*d,.1),(-L/2-.0,s*d,H-.1)],.02,acero(patina=.7,rug=.4),padre=g,liso=False); caja(.03,.22,.035,acero(patina=.7,rug=.4),.008,(-L/2-.03,s*(d-.08),.62),padre=g)
            for z in(.3,.75,1.2): caja(.05,.14,.07,m,.01,(-L/2+.02,s*(W/2-.12),z),padre=g)
    k((0,0,0),'#6b0d15',0); k((.35,.1,1.54),'#0e2466',-9)
    escena('OBJETO_CONTENEDOR_01',dist=17,alt=16,giro=-48,lleno=.92)
if __name__=='__main__':
    for n in sys.argv[1:]:
        limpia()
        try: globals()[n](); saca()
        except Exception as e: import traceback; traceback.print_exc()
