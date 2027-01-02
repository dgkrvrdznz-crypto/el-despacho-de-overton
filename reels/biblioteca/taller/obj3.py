from obj2 import *
def mic(g,c,h=1.9,rot=(0,0,0),loc=(0,0,0),cuello=.10):
    """Micrófono de mano: rejilla de acero trenzado, anillo y cuerpo negro con cubo de color."""
    q=grupo(loc,rot,1,g); n=plastico('#0b0c0e',rug=.5); a=acero(rug=.3,patina=.3)
    torno([(0,-h),(.095,-h),(.105,-h+.03),(.125,-.55),(.155,-.28),(.17,-.24),(0,-.24)],n,padre=q,suave=.02)
    torno([(.17,-.24),(.2,-.23),(.2,-.17),(.18,-.15)],a,padre=q,suave=.01)
    m=N('rejilla'); 
    def o(d): w=m.n('TexWave',{'bands_direction':d},Scale=14,Distortion=0); m.pon(w,'Vector',m.map((1,.55,1),src='UV')); return sal(w)
    hh=m.math('MAXIMUM',o('X'),o('Y')); mm=m.fin(Base_Color=m.mix(m.ramp(hh,(.55,0.),(.75,1.)),'#08090a','#85888c'),Metallic=m.ramp(hh,(.5,0.),(.7,1.)),Roughness=.32,Normal=m.bump(hh,.9,.02))
    def f(u,v):
        t=-1.15+v*(math.pi/2+1.15); r=.235; return (r*math.cos(t)*math.cos(2*math.pi*u),r*math.cos(t)*math.sin(2*math.pi*u),.06+r*math.sin(t)*1.06)
    rejilla(64,40,f,mm,0,padre=q); torno([(.238,.03),(.25,.035),(.25,.085),(.238,.09)],a,padre=q,suave=.01)
    if c:
        k=pintura(c,rug=.4,desgaste=.15,suc=.15,metalbajo=False); b=caja(.44,.44,.36,k,.045,(0,0,-.50),(0,0,20),q,5)
    return q
def MICROFONOS():
    g=grupo((0,0,0))
    for i,(c,ry,rx) in enumerate((('#7c0f1c',-38,8),('#0d2160',-19,2),('#0e5226',0,10),('#a5550c',19,0),('#24262b',38,9))):
        a=math.radians(ry); L=2.5; q=grupo((.95*(i-2)*.42,-.15*(i%2),0),(rx,ry,0),1,g); mic(q,c,1.9,(0,0,15*i),(0,0,L)); tubo([(0,0,.75),(0,0,.2),(.02,.1,-.5),(.0,.3,-1.2)],.035,plastico('#08090a',rug=.55),padre=q,loc=(0,0,0))
    for o in C.scene.objects:
        pass
    escena('OBJETO_MICROFONOS_PRENSA_01',dist=12,alt=6,giro=-8,lleno=.94,suelo=False)
def ATRIL():
    az=pintura('#071241',rug=.45,desgaste=.12,suc=.2); w=madera('#1a0c05','#4a2410',eje='Z',barniz=.25,rug=.42); o=oro(rug=.25,patina=.2); n=plastico('#08090a',rug=.5)
    caja(1.95,1.3,.16,w,.03,(0,0,.08)); g=grupo((0,0,.16))
    p=[(-.74,0),(.74,0),(.9,2.75),(-.9,2.75)]; placa(p,.95,w,.03,(0,0,0),(90,0,0),g)
    placa([(-.56,.3),(.56,.3),(.68,2.45),(-.68,2.45)],.07,az,.025,(0,-.49,0),(90,0,0),g)
    for a,b in(((-.56,.3),(.56,.3)),((.56,.3),(.68,2.45)),((.68,2.45),(-.68,2.45)),((-.68,2.45),(-.56,.3))): tubo([(a[0],-.53,a[1]),(b[0],-.53,b[1])],.014,o,padre=g,liso=False)
    q=grupo((0,-.535,1.55),(90,0,0),1,g)
    for r,e in((.36,1),(.36,.45)): tubo([(e*x,y,0) for x,y in circ(r,40)],.013,o,True,4,q)
    for a,b in(((-.36,0),(.36,0)),((0,-.36),(0,.36)),((-.31,.18),(.31,.18)),((-.31,-.18),(.31,-.18))): tubo([(*a,0),(*b,0)],.013,o,padre=q,res=4,liso=False)
    t=grupo((0,-.02,2.98),(20,0,0),1,g); caja(2.1,1.35,.09,w,.025,padre=t); caja(1.9,.05,.07,w,.015,(0,-.62,.07),padre=t); 
    for i in range(3): pagina(.72,1.0,papel(edad=.15,img=T+'p_doc.png' if i==2 else None),.01,.02,(.02*i,.02,.055+.008*i),(0,0,2*i-3),t)
    for s in(-1,1): tubo([(s*.3,.55,.05),(s*.3,.5,.35),(s*.24,.25,.72),(s*.14,-.02,.9)],.016,acero(patina=.2),padre=t); torno([(0,0),(.035,.01),(.045,.05),(.045,.2),(.03,.25),(0,.26)],plastico('#08090a',grano=260),loc=(s*.155,.01,.88),rot=(70,0,s*25),padre=t)
    escena('OBJETO_ATRIL_01',dist=14,alt=11,giro=-22,lleno=.92)
def MALETIN():
    c=cuero('#2e1509',gasto='#8a5632',rug=.38); o=laton(rug=.2,patina=.3); hilo=plastico('#a8814e',rug=.8)
    W,H,G=3.0,2.1,.85; caja(W,G,H,c,.10,(0,0,H/2+.02),s=6)
    def f(u,v): a=v; y=-G/2-.03; z=H+.03-1.05*v; 
    def tapa(u,v):
        L=[(G/2+.02,H-.25),(G/2+.03,H+.0),(G/2-.08,H+.06),(-G/2+.06,H+.06),(-G/2-.045,H-.02),(-G/2-.05,H-.5),(-G/2-.05,H-.95)]; t=v*(len(L)-1); i=min(int(t),len(L)-2); k=t-i; y=L[i][0]*(1-k)+L[i+1][0]*k; z=L[i][1]*(1-k)+L[i+1][1]*k; return ((u-.5)*(W+.02),y,z)
    rejilla(40,60,tapa,c,.05,sub=1)
    for z,y in((H-.93,-G/2-.083),): 
        for i in range(66): x=-W/2+.07+i*(W-.14)/65; tubo([(x-.014,y,z),(x+.014,y,z)],.0065,hilo,liso=False,res=3)
    for s in(-1,1):
        x=s*.88; caja(.30,.05,.95,c,.02,(x,-G/2-.075,H-.78)); caja(.26,.06,.30,o,.025,(x,-G/2-.115,H-1.02)); torno([(0,0),(.05,0),(.05,.02),(0,.025)],hierro(),loc=(x,-G/2-.145,H-1.05),rot=(90,0,0)); caja(.11,.03,.05,o,.01,(x,-G/2-.155,H-.93))
        caja(.16,.10,.10,o,.02,(s*.47,0,H+.08)); tubo([(s*.47-.07,0,H+.13),(s*.47-.07,0,H+.24),(s*.47+.07,0,H+.24),(s*.47+.07,0,H+.13)],.02,o,liso=False)
        for z in(.05,): torno([(0,0),(.05,.0),(.06,.03),(0,.03)],o,loc=(s*1.35,-.3,0))
    tubo([(-.47,0,H+.22),(-.42,0,H+.38),(-.2,0,H+.44),(.2,0,H+.44),(.42,0,H+.38),(.47,0,H+.22)],.062,c)
    escena('OBJETO_MALETIN_DIPLOMATICO_01',dist=13,alt=13,giro=-24,lleno=.9)
def MALETA():
    c=cuero('#6b2414',gasto='#b87850',rug=.4); d=cuero('#3a1a0a',gasto='#8a5632',rug=.4); o=laton(rug=.22,patina=.35); n=plastico('#0a0a0b',rug=.5); W,G,H=1.9,.85,2.7; z0=.2
    caja(W,G,H,c,.14,(0,0,H/2+z0),s=7)
    for z in(.5,2.3): caja(W+.015,G+.015,.03,d,.01,(0,0,z+z0))
    for s in(-1,1):
        x=s*.52; caja(.19,G+.05,H+.05,d,.03,(x,0,H/2+z0)); b=grupo((x,-G/2-.05,1.75+z0),(90,0,0)); tubo([(-.14,-.1,0),(.14,-.1,0),(.14,.1,0),(-.14,.1,0)],.022,o,True,8,b,False); tubo([(0,-.1,.02),(0,.08,.03)],.015,o,padre=b,liso=False)
        for z in(0,H): 
            for y in(-1,1): caja(.40,.30,.40,d,.15,(s*(W/2-.19),y*(G/2-.14),z0+(.19 if z==0 else H-.19)),s=7)
        caja(.05,.05,.62,acero(patina=.2,rug=.25),.012,(s*.34,.18,H+z0+.3))
        for y in(-1,1): g=grupo((s*.72,y*.25,.1)); torno([(0,-.045),(.085,-.045),(.1,-.03),(.1,.03),(.085,.045),(0,.045)],n,rot=(0,90,0),padre=g,suave=.01); caja(.16,.14,.1,n,.02,(0,0,.1),padre=g)
    caja(.8,.13,.11,n,.04,(0,.18,H+z0+.64)); tubo([(-.28,-.1,H+z0+.02),(-.24,-.1,H+z0+.14),(.24,-.1,H+z0+.14),(.28,-.1,H+z0+.02)],.04,d)
    escena('OBJETO_MALETA_01',dist=13,alt=12,giro=-27,lleno=.92)
def TELEFONO():
    r=N('baquelita'); m=r.fin(Base_Color=r.mix(r.ramp(r.noise(3,8,.7),(.5,0.),(.8,.35)),'#7d0710','#3a0306'),Roughness=r.rango(r.noise(7,9,.72),.10,.26),Coat_Weight=.5,Coat_Roughness=.08,Normal=r.bump(r.noise(3,3),.03,.03)); c=acero(rug=.12,patina=.1); n=plastico('#070708',rug=.35)
    # cuerpo: sección que se estrecha hacia la horquilla
    def f(u,v):
        a=2*math.pi*u; e=.32; k=v; A=1.25-.62*k**.8; B=1.05-.62*k**.75; s=lambda q,w:math.copysign(abs(q)**w,q); x=A*s(math.cos(a),.72);y=B*s(math.sin(a),.72); return (x,y-.02+.22*k,.06+1.05*k)
    rejilla(120,50,f,m,0); caja(1.3,.80,.10,m,.04,(0,.20,1.10),s=5); [torno([(0,0),(.1,0),(.11,.07),(0,.07)],n,loc=(.72*sx,.6*sy,0)) for sx in(-1,1) for sy in(-1,1)]
    for s in(-1,1): 
        for y in(-.05,.45): torno([(0,0),(.07,0),(.06,.18),(.05,.24),(0,.25)],c,loc=(s*.52,y,1.12),suave=.02)
    # disco
    d=grupo((0,-.72,.56),(53,0,0)); torno([(0,0),(.62,0),(.64,.03),(.62,.06),(.0,.06)],n,padre=d,suave=.015); ag=[circ(.082,20,.43*math.cos(math.radians(60+i*30)),.43*math.sin(math.radians(60+i*30))) for i in range(10)]
    placa(circ(.57,80),.035,c,.008,(0,0,.11),padre=d,agujeros=ag); torno([(0,.1),(.2,.1),(.2,.14),(.17,.15),(0,.15)],papel('#efe9da'),padre=d,suave=.01); tubo([(.5,-.28,.13),(.6,-.34,.15)],.02,c,padre=d,liso=False)
    for i in range(10): a=math.radians(60+i*30); torno([(0,.062),(.06,.062),(.06,.066),(0,.066)],papel('#efe9da'),loc=(.43*math.cos(a),.43*math.sin(a),0),padre=d)
    h=grupo((0,.2,1.52)); tubo([(-1.02,0,-.02),(-.8,0,.16),(-.4,0,.24),(0,0,.26),(.4,0,.24),(.8,0,.16),(1.02,0,-.02)],.125,m,padre=h,res=16,radios=[1.25,1.1,1,1,1,1.1,1.25])
    for s in(-1,1): torno([(0,.14),(.2,.13),(.3,.04),(.36,-.14),(.37,-.24),(.34,-.28),(.0,-.27)],m,loc=(s*1.12,0,-.06),rot=(0,s*14,0),padre=h,suave=.03); torno([(0,-.285),(.28,-.285),(.3,-.26),(0,-.26)],n,loc=(s*1.12,0,-.06),rot=(0,s*14,0),padre=h)
    p=[]; 
    for i in range(520): t=i/520; b=[(-1.22,.2,1.2),(-1.75,.3,.55),(-1.7,.9,.09),(-.6,1.35,.09)]; q=sum((Vector(b[j])*[ (1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3][j] for j in range(4)),Vector()); a=i*2*math.pi/10; p.append((q.x+.055*math.cos(a),q.y+.055*math.sin(a),q.z+.03*math.sin(a)))
    tubo(p,.017,n,res=4); escena('OBJETO_TELEFONO_ROJO_01',dist=12,alt=20,giro=-20,lleno=.9)
def URNA():
    v=cristal('#eef6f6',suc=.03); t=pintura('#1a2030',rug=.35,desgaste=.1,suc=.1); pa=papel('#f6f3ea',edad=.08); W,G,H=2.2,1.7,1.75
    for x,y,a,b in((0,-G/2,W,.045),(0,G/2,W,.045),(-W/2,0,.045,G),(W/2,0,.045,G)): caja(a,b,H,v,.006,(x,y,H/2+.08),s=2)
    caja(W+.16,G+.16,.09,t,.02,(0,0,.045)); 
    for s in(-1,1): caja(W+.18,(G+.18)/2-.045,.13,t,.025,(0,s*((G+.18)/4+.0225),H+.14)); caja(.55,.09,.13,t,.01,(s*(W/2-.19),0,H+.14))
    def sobre(loc,rot,e=1,p=None):
        g=grupo(loc,rot,e,p); caja(.95,.66,.018,pa,.006,padre=g); 
        placa([(-.47,.325),(.47,.325),(.06,-.05),(0,-.075),(-.06,-.05)],.012,pa,.003,(0,0,.014),padre=g); return g
    for i in range(26): sobre((R.uniform(-.55,.55),R.uniform(-.38,.38),.16+.028*i+R.uniform(0,.02)),(R.uniform(-13,13),R.uniform(-13,13),R.uniform(0,360)),.82)
    sobre((0,0,H+.38),(90,0,-4),.95)
    torno([(0,0),(.1,0),(.12,.02),(.12,.1),(0,.12)],acero(patina=.1),loc=(W/2-.25,-G/2-.03,H+.14),rot=(90,0,0),suave=.01)
    escena('OBJETO_URNA_VOTO_01',dist=12.5,alt=15,giro=-24,lleno=.9)
def PERIODICO():
    g=grupo((0,0,0),(0,0,8)); W,H=2.3,3.25
    for i in range(7): pagina(W,H,papel('#dcd5c3',edad=.35,img=T+'p_peri.png' if i==6 else None),.02 if i==6 else 0,0,(R.uniform(-.012,.012),R.uniform(-.014,.014),.018*i+(.03 if i==6 else 0)),(0,0,R.uniform(-.35,.35)),g,esq=.3 if i==6 else 0,g=.006)
    apoya(g); escena('OBJETO_PERIODICO_01',dist=12,alt=58,giro=-10,lleno=.9)
def ORDEN():
    def x(g,W,H): sello_lacre((.66,-1.1,.035),(0,0,20),g,.2); clip(g,(.5,1.38,.02),-3,1.2)
    obj1._legajo('OBJETO_ORDEN_DETENCION_01','p_orden.png',n=3,extra=x)
def BILLETES():
    o=metal('#d9a441','#8a5a1c',rug=.24,patina=.3); oo=metal('#d8a23c','#8a5a1c',rug=.2,patina=.25); bi=papel('#ffffff',img=T+'p_bill.png',edad=.15); lat=cantos('#cfd6c6')
    def faja(loc,rot):
        g=grupo(loc,rot); caja(1.62,.78,.26,lat,.01,(0,0,.13),padre=g)
        rejilla(30,20,lambda u,v:((u-.5)*1.63,(v-.5)*.79,.265+.012*math.sin(u*3+1)),bi,.004,padre=g); caja(.24,.80,.272,papel('#e6ddc8',edad=.3),.006,(0,0,.136),padre=g)
    for i,(x,y,r) in enumerate(((-.45,.25,8),(-.40,.22,4),(-.48,.27,12),)): faja((x,y,.28*i),(0,0,r))
    faja((.55,.75,0),(0,0,-16)); faja((.52,.72,.28),(0,0,-22))
    def lingote(loc,rot):
        g=grupo(loc,rot); a,b,c=.62,.27,.2; v=[(-a,-b,0),(a,-b,0),(a,b,0),(-a,b,0),(-a*.9,-b*.74,c),(a*.9,-b*.74,c),(a*.9,b*.74,c),(-a*.9,b*.74,c)]; q=objeto('l',v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],o); bisel(q,.022,4); q.parent=g; caja(.5,.18,.004,o,.002,(0,0,c),padre=g)
    lingote((.62,-.35,0),(0,0,10)); lingote((.55,-.92,0),(0,0,14)); lingote((.57,-.62,.205),(0,0,20))
    for k,(x,y,n) in enumerate(((-.62,-.75,7),(-.12,-.98,4),(-.95,-1.1,3),(-.28,-.55,2))):
        for i in range(n): torno([(0,.006),(.15,.006),(.158,.014),(.17,.014),(.178,.008),(.18,.02),(.178,.036),(.17,.03),(.158,.03),(.15,.038),(0,.038)],oo,loc=(x+R.uniform(-.014,.014),y+R.uniform(-.014,.014),.042*i),seg=90)
    escena('OBJETO_BILLETES_01',dist=12,alt=27,giro=-16,lleno=.92)
def CASCO():
    a=pintura('#1c5fa8',rug=.55,gasto='#4b5660',desgaste=.55,suc=.45,coat=.05); n=tela('#1c2118',esc=.3)
    def f(u,v):
        t=2*math.pi*u; ph=v*math.pi/2; r=math.sin(ph)**.9; bx=1.32;by=1.05; oi=.07*math.exp(-((abs(math.cos(t))-.0))**2/.05)*v**6*0; z=1.12*math.cos(ph)**.85 if ph<math.pi/2-1e-3 else 0
        ala=max(0,(v-.90)/.10); baja=.20*abs(math.sin(t))**3*max(0,(v-.6)/.4)**1.5; return (r*bx*math.cos(t)*(1+.08*ala),r*by*math.sin(t)*(1+.08*ala),z+.28-baja*(1 if 1 else 0)-.05*ala)
    g=grupo((0,0,.1),(0,-5,0)); rejilla(160,70,f,a,.045,padre=g,sub=1)
    for s in(-1,1): tubo([(-.35,s*1.0,.15),(-.15,s*.82,-.08),(.1,s*.45,-.02)],.03,n,padre=g); 
    q=[f(i/80,1) for i in range(80)]; tubo([(x*1.002,y*1.002,z) for x,y,z in q],.03,plastico('#101214',rug=.6),True,6,g)
    apoya(g); escena('OBJETO_CASCO_AZUL_01',dist=12,alt=13,giro=-24,lleno=.9)
def MEGAFONO():
    b=pintura('#d8d8d4',rug=.3,desgaste=.12,suc=.25,metalbajo=False); r=pintura('#86101c',rug=.35,desgaste=.12,suc=.2,metalbajo=False); n=plastico('#0a0b0c'); a=acero(patina=.2)
    g=grupo((0,0,1.45),(0,0,0)); q=grupo((0,0,0),(0,-78,0),1,g)
    p=[(.30,-.5),(.31,0),(.36,.5),(.46,1.0),(.62,1.5),(.86,1.95),(1.06,2.2)]; torno(p+[(x-.03,z+.0) for x,z in p[::-1]],b,padre=q,ang=60); torno([(1.05,2.18),(1.11,2.2),(1.12,2.25),(1.08,2.28),(1.02,2.24)],r,padre=q,suave=.015)
    torno([(0,.35),(.26,.35),(.3,.5),(.34,1.1),(.3,1.3),(.18,1.42),(0,1.45)],b,padre=q,suave=.05)
    torno([(0,-1.05),(.36,-1.05),(.42,-1.0),(.43,-.9),(.42,-.35),(.33,-.28),(.3,-.28)],r,padre=q,suave=.05); torno([(0,-1.09),(.3,-1.09),(.33,-1.05),(0,-1.05)],n,padre=q,suave=.02)
    tubo([(.25,0,-.3),(.34,0,-.75),(.42,0,-1.25)],.12,n,padre=g,radios=[1.1,1,1.05]); tubo([(.2,-.05,-.42),(.14,-.05,-.62),(.24,-.05,-.72)],.035,r,padre=g)
    apoya(g); escena('OBJETO_MEGAFONO_01',dist=13,alt=10,giro=-30,lleno=.92,suelo=False)
def GASODUCTO():
    t=pintura('#5d646b',rug=.45,desgaste=.3,suc=.35,coat=.2,gasto='#6b4a35'); a=acero(patina=.6,rug=.35); r=pintura('#8a0f16',rug=.35,desgaste=.6,suc=.4)
    g=grupo((0,0,1.0),(0,0,0)); E=(0,90,0); torno([(.42,-2.6),(.42,2.6)],t,rot=E,padre=g); torno([(.36,-2.6),(.42,-2.6)],t,rot=E,padre=g); torno([(.36,2.6),(.42,2.6)],t,rot=E,padre=g); torno([(.36,-2.6),(.36,2.6)],hierro(),rot=E,padre=g)
    for x in(-1.55,-.62,.62,1.55):
        for d in(-.065,.065): torno([(.42,d-.055),(.66,d-.055),(.67,d-.04),(.67,d+.04),(.66,d+.055),(.42,d+.055)],t,loc=(x,0,0),rot=E,padre=g,suave=.01)
        for k in range(12):
            an=math.radians(15+k*30); 
            for s in(-1,1): torno([(0,0),(.05,0),(.05,.05),(0,.05)],a,seg=6,loc=(x+s*.12,.55*math.cos(an),.55*math.sin(an)),rot=(0,s*90,0),padre=g,ang=20)
    torno([(.42,-.56),(.5,-.5),(.62,-.28),(.66,0),(.62,.28),(.5,.5),(.42,.56)],t,rot=E,padre=g,suave=.05)
    torno([(.3,.5),(.3,.85),(.46,.86),(.46,.98),(.28,.99),(.24,1.1),(.14,1.2),(.1,1.5),(0,1.5)],t,padre=g,suave=.02); torno([(0,1.2),(.045,1.2),(.045,1.95),(0,1.97)],a,padre=g)
    for k in range(6): an=math.radians(k*60); torno([(0,0),(.05,0),(.05,.05),(0,.05)],a,seg=6,loc=(.38*math.cos(an),.38*math.sin(an),.98),padre=g,ang=20)
    v=grupo((0,0,1.78),(0,0,0),1,g); tubo([(.68*math.cos(i*math.pi/24),.68*math.sin(i*math.pi/24),0) for i in range(48)],.055,r,True,12,v); torno([(0,-.06),(.12,-.06),(.12,.07),(0,.07)],r,padre=v,suave=.02)
    for k in range(5): an=math.radians(72*k+10); tubo([(.08*math.cos(an),.08*math.sin(an),0),(.66*math.cos(an),.66*math.sin(an),0)],.034,r,padre=v,liso=False)
    for x in(-1.05,1.05): caja(.3,.8,.62,hierro(),.02,(x,0,.3))
    escena('OBJETO_GASODUCTO_01',dist=14,alt=15,giro=-28,lleno=.95)
def MAPA_PAPEL():
    g=grupo((0,0,0),(0,0,-6)); m=papel('#ffffff',img=T+'p_mapa.png',edad=.35)
    def f(u,v): a=abs((u*4)%2-1); b=abs((v*2)%2-1); return ((u-.5)*3.9*.985,(v-.5)*2.7,.12*a+.045*b+.01*math.sin(u*9+v*5))
    rejilla(160,100,f,m,.006,padre=g); ro=pintura('#7c0f1c',rug=.25,desgaste=0,suc=0,metalbajo=False); ac=acero(patina=.05,rug=.15)
    pts=[(-1.05,-.35),(.18,.28),(1.2,-.1)]
    for x,y in pts: z=f(x/3.84+.5,y/2.7+.5)[2]; q=grupo((x,y,z-.215),(9,14,0),1,g); torno([(0,0),(.012,.03),(.012,.3),(0,.3)],ac,padre=q); torno([(0,.24),(.06,.25),(.07,.27),(.045,.3),(.035,.42),(.055,.46),(.075,.48),(.075,.5),(.05,.53),(0,.54)],ro,padre=q,suave=.01)
    hi=plastico('#7c0f1c',rug=.9)
    for a,b in zip(pts,pts[1:]): tubo([(a[0]+.03,a[1],f(a[0]/3.84+.5,a[1]/2.7+.5)[2]+.05),((a[0]+b[0])/2,(a[1]+b[1])/2,.19),(b[0]+.03,b[1],f(b[0]/3.84+.5,b[1]/2.7+.5)[2]+.05)],.009,hi,padre=g,res=4)
    apoya(g); escena('OBJETO_MAPA_PAPEL_01',dist=12,alt=46,giro=-8,lleno=.86)
def PASAPORTE_ABIERTO():
    g=grupo((0,0,0),(0,0,9)); W,H=1.75,2.45; c=cuero('#3d0c18',gasto='#8a4a50',esc=1.6)
    for s in(-1,1):
        placa([(0,-H/2-.04),(s*(W+.05),-H/2-.04),(s*(W+.05),H/2+.04),(0,H/2+.04)][::s],.04,c,.012,(0,0,0),padre=g)
        for k in range(5):
            def f(u,v,s=s,k=k): q=u if s>0 else 1-u; return (s*q*(W-.008*k),(v-.5)*H,.03+(.16-.022*k)*math.sin(min(1,q*1.35)*math.pi*.72)*(1-.45*q)+.006*(4-k))
            rejilla(40,14,f,papel('#f1eadb',edad=.15,img=(T+('p_vis.png' if s>0 else 'p_dat.png')) if k==0 else None),.005,padre=g)
    apoya(g); escena('OBJETO_PASAPORTE_ABIERTO_01',dist=12,alt=52,giro=-10,lleno=.93)
def ACTIVOS():
    h=N('hielo'); g1=h.noise(2.2,7,.62,dist=1.); gr=h.ramp(h.noise(3.1,10,.8,dist=2.2),(.60,0.),(.635,1.)); es=h.borde(.05,5)
    hielo=h.fin(Base_Color='#eef7fb',Transmission_Weight=1.,IOR=1.31,Roughness=h.math('MAXIMUM',h.rango(g1,.0,.10,(.45,.75)),h.math('MULTIPLY',es,.45)),Normal=h.bump(h.noise(1.4,5,.55),.35,.10,h.bump(h.noise(9,6,.6),.10,.03)))
    b=caja(2.9,2.2,2.3,hielo,.13,(0,0,1.15),s=6); m=b.modifiers.new('sub','SUBSURF'); m.subdivision_type='SIMPLE'; m.levels=m.render_levels=5
    t=D.textures.new('ruido','CLOUDS'); t.noise_scale=.55; d=b.modifiers.new('d','DISPLACE'); d.texture=t; d.strength=.09; d.mid_level=.5
    o=metal('#d9a441','#8a5a1c',rug=.24,patina=.3); bi=papel('#ffffff',img=T+'p_bill.png',edad=.15); lat=cantos('#cfd6c6')
    def li(loc,rot):
        g=grupo(loc,rot); a,b_,c=.62,.27,.2; v=[(-a,-b_,0),(a,-b_,0),(a,b_,0),(-a,b_,0),(-a*.9,-b_*.74,c),(a*.9,-b_*.74,c),(a*.9,b_*.74,c),(-a*.9,b_*.74,c)]; q=objeto('l',v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],o); bisel(q,.022,4); q.parent=g
    def fa(loc,rot):
        g=grupo(loc,rot); caja(1.62,.78,.26,lat,.01,(0,0,.13),padre=g); rejilla(30,20,lambda u,v:((u-.5)*1.63,(v-.5)*.79,.265),bi,.004,padre=g); caja(.24,.80,.272,papel('#e6ddc8',edad=.3),.006,(0,0,.136),padre=g)
    fa((-.25,.15,1.25),(18,-12,14)); fa((.2,.1,1.62),(-8,14,-22)); li((-.45,-.35,.62),(12,8,18)); li((.5,-.3,.55),(-6,-10,-14)); li((.05,-.45,.9),(20,4,40))
    for i in range(70): bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=R.uniform(.006,.022),location=(R.uniform(-1.2,1.2),R.uniform(-.9,.9),R.uniform(.25,2.1))); C.object.data.materials.append(cristal('#ffffff',ior=.76,suc=0.)); C.object.data.shade_smooth()
    a=cristal('#f4fafc',ior=1.33,suc=.0)
    for i in range(16):
        x,y,r=R.uniform(-1.9,1.9),R.uniform(-1.75,-1.2),R.uniform(.04,.16); torno([(0,0),(r,0),(r*.95,r*.10),(r*.6,r*.2),(0,r*.24)],a,loc=(x,y,.0),suave=.01,seg=32)
    escena('OBJETO_ACTIVOS_CONGELADOS_01',dist=13,alt=14,giro=-26,lleno=.88,clave=1.1)
if __name__=='__main__':
    for n in sys.argv[1:]:
        limpia()
        try: globals()[n](); saca()
        except Exception as e: import traceback; traceback.print_exc()
