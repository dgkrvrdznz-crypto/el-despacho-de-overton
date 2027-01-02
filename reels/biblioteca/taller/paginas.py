import os; W=os.environ.get('TALLER','/home/user/w')  # carpeta de trabajo, fuera del repo
# Hojas impresas con texto real (Declaración Universal de Derechos Humanos y Carta de la ONU), sin titulares inventados.
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import random,math
T=W+'/tex/'
D="""Considerando que la libertad, la justicia y la paz en el mundo tienen por base el reconocimiento de la dignidad intrínseca y de los derechos iguales e inalienables de todos los miembros de la familia humana;|Considerando que el desconocimiento y el menosprecio de los derechos humanos han originado actos de barbarie ultrajantes para la conciencia de la humanidad;|Considerando esencial que los derechos humanos sean protegidos por un régimen de Derecho, a fin de que el hombre no se vea compelido al supremo recurso de la rebelión contra la tiranía y la opresión;|Todos los seres humanos nacen libres e iguales en dignidad y derechos y, dotados como están de razón y conciencia, deben comportarse fraternalmente los unos con los otros.|Todo individuo tiene derecho a la vida, a la libertad y a la seguridad de su persona.|Nadie estará sometido a esclavitud ni a servidumbre; la esclavitud y la trata de esclavos están prohibidas en todas sus formas.|Nadie será sometido a torturas ni a penas o tratos crueles, inhumanos o degradantes.|Todo ser humano tiene derecho, en todas partes, al reconocimiento de su personalidad jurídica.|Todos son iguales ante la ley y tienen, sin distinción, derecho a igual protección de la ley.|Toda persona tiene derecho a un recurso efectivo, ante los tribunales nacionales competentes, que la ampare contra actos que violen sus derechos fundamentales reconocidos por la constitución o por la ley.|Nadie podrá ser arbitrariamente detenido, preso ni desterrado.|Toda persona tiene derecho, en condiciones de plena igualdad, a ser oída públicamente y con justicia por un tribunal independiente e imparcial.|En caso de persecución, toda persona tiene derecho a buscar asilo, y a disfrutar de él, en cualquier país.""".split('|')
O="""Nosotros los pueblos de las Naciones Unidas, resueltos a preservar a las generaciones venideras del flagelo de la guerra, que dos veces durante nuestra vida ha infligido a la Humanidad sufrimientos indecibles;|a reafirmar la fe en los derechos fundamentales del hombre, en la dignidad y el valor de la persona humana, en la igualdad de derechos de hombres y mujeres y de las naciones grandes y pequeñas;|a crear condiciones bajo las cuales puedan mantenerse la justicia y el respeto a las obligaciones emanadas de los tratados y de otras fuentes del derecho internacional;|a promover el progreso social y a elevar el nivel de vida dentro de un concepto más amplio de la libertad;|a practicar la tolerancia y a convivir en paz como buenos vecinos;|a unir nuestras fuerzas para el mantenimiento de la paz y la seguridad internacionales;|a asegurar, mediante la aceptación de principios y la adopción de métodos, que no se usará la fuerza armada sino en servicio del interés común;|La Organización está basada en el principio de la igualdad soberana de todos sus Miembros.""".split('|')
def F(n,t): return ImageFont.truetype(T+n+'.ttf',t)
def parte(d,t,f,w):
    l='';r=[]
    for p in t.split():
        if d.textlength(l+' '+p,font=f)<w: l=(l+' '+p).strip()
        else: r.append(l); l=p
    return r+[l]
def justo(d,x,y,l,f,w,c,ult):
    ps=l.split()
    if ult or len(ps)<2: d.text((x,y),l,font=f,fill=c); return
    e=(w-sum(d.textlength(p,font=f) for p in ps))/(len(ps)-1)
    for p in ps: d.text((x,y),p,font=f,fill=c); x+=d.textlength(p,font=f)+e
def col(d,ts,x,y,w,y1,t=36,c=(34,31,28),num=False,n='g',lh=1.28,ini=1,rep=False):
    f=F(n,t);i=ini
    while y<y1:
        for q in ts:
            L=parte(d,q,f,w)
            if y+len(L)*t*lh>y1+t: return y
            if num: d.text((x-t*1.7,y),f'{i}.',font=f,fill=c); i+=1
            for k,l in enumerate(L):
                if y>y1: return y
                justo(d,x,y,l,f,w,c,k==len(L)-1); y+=t*lh
            y+=t*.55
        if not rep: break
    return y
def meridianos(d,x,y,r,c,g=5):
    d.ellipse((x-r,y-r,x+r,y+r),outline=c,width=g); d.ellipse((x-r*.45,y-r,x+r*.45,y+r),outline=c,width=g); d.line((x-r,y,x+r,y),fill=c,width=g); d.line((x,y-r,x,y+r),fill=c,width=g)
    h=r*.5;k=(r*r-h*h)**.5
    for s in(-1,1): d.line((x-k,y+s*h,x+k,y+s*h),fill=c,width=g)
def firma(d,x,y,e=1,c=(22,34,92),s=3,g=7):
    """Rúbrica inventada: inicial grande, trazo cursivo que se aplana y remate. No imita la de nadie."""
    R=random.Random(s); n=R.choice((7,8,9)); am=[R.uniform(70,92)]+[R.choice((16,20,24,46,18)) for _ in range(n+1)]; p=[]
    for i in range(520):
        t=i/520*n; k=int(t); u=t-k; A=am[k]*(1-u)+am[k+1]*u; A*=1-.45*t/n; a=2*math.pi*t; X=430*(t/n)**.92-(.55 if k else .9)*A*math.sin(a)*.8; Y=-A*(1-math.cos(a))*.62+6*math.sin(t*1.3)+(24-28*t/n); Y-=X*.07; p.append((x+e*(X-.0*Y+.28*-Y),y+e*Y))
    u=p[-1]; p+=[(u[0]+e*(j*6.5),u[1]+e*(20*math.sin(j/9)-j*.9)) for j in range(1,26)]; v=p[-1]; p+=[(v[0]-e*j*9,v[1]+e*(34*math.sin(j/16)+j*.35)) for j in range(1,48)]
    for i,(q,r) in enumerate(zip(p,p[1:])):
        w=max(2,g*e*(.45+.55*min(1,max(0,(r[1]-q[1])/(3*e)+.35)))*(1 if i<len(p)-30 else (len(p)-i)/30)); d.line((q,r),fill=c,width=max(2,round(w))); d.ellipse((r[0]-w/2,r[1]-w/2,r[0]+w/2,r[1]+w/2),fill=c)
W,H=1600,2260
def hoja(): im=Image.new('RGB',(W,H),(255,255,255)); return im,ImageDraw.Draw(im)
def salva(im,n): im.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.5)).save(T+n+'.png')
im,d=hoja(); col(d,D,230,250,1180,2030,38); d.line((230,190,1410,190),fill=(40,36,32),width=3); firma(d,880,2120,.8,s=11,g=6); salva(im,'p_doc')
im,d=hoja(); col(d,D,300,520,1060,2060,37,num=True); meridianos(d,800,300,95,(28,52,136)); d.line((230,450,1410,450),fill=(28,52,136),width=4); salva(im,'p_sent')
im,d=hoja(); col(d,O,300,560,1060,1980,40,num=True); meridianos(d,800,310,120,(40,96,160)); firma(d,820,1960,.95,s=8,g=6); salva(im,'p_resol')
im,d=hoja(); col(d,O,250,330,1060,1500,42,c=(44,32,22)); firma(d,300,1860,.92,g=6); firma(d,870,1865,.8,s=8,c=(24,24,30),g=6); d.line((280,1910,740,1910),fill=(60,50,40),width=3); d.line((840,1910,1300,1910),fill=(60,50,40),width=3); salva(im,'p_trat')
im,d=hoja(); col(d,O,250,260,1100,1080,44); firma(d,420,1500,1.5,s=5); d.line((380,1640,1250,1640),fill=(60,50,40),width=4); salva(im,'p_firma')
# periódico: cabecera propia, columnas y fotografía
im,d=hoja(); f=F('is',150); t='El Despacho de Overton'; d.text((800-d.textlength(t,font=f)/2,70),t,font=f,fill=(20,18,18)); 
for y in(60,262,270): d.line((90,y,1510,y),fill=(20,18,18),width=4)
f=F('is',104); y=300
for l in parte(d,'Todos los seres humanos nacen libres e iguales en dignidad y derechos',f,1420): d.text((90,y),l,font=f,fill=(20,18,18)); y+=108
y+=24
try:
    b=Image.open(T+'foto_periodico.jpg').convert('L').resize((938,620)); im.paste(Image.merge('RGB',(b,)*3),(90,y))
except Exception: d.rectangle((90,y,1028,y+620),fill=(120,118,114))
for i in range(3):
    x=90+i*486; col(d,D[i*3:]+D[:i*3],x,y+(650 if i<2 else 0),450,2200,27,lh=1.16,rep=True)
    if i: d.line((x-18,y+(650 if i<2 else 0),x-18,2200),fill=(120,115,110),width=2)
salva(im,'p_peri')
# huella de tinta del sello
im=Image.new('RGB',(1500,1150),(255,255,255)); d=ImageDraw.Draw(im); c=(28,110,62); x,y=520,640
for r,g in((330,16),(300,5),(205,6)): d.ellipse((x-r,y-r,x+r,y+r),outline=c,width=g)
meridianos(d,x,y,120,c,8)
for i in range(28):
    a=i*math.pi*2/28; X,Y=x+252*math.cos(a),y+252*math.sin(a); s=18 if i%2 else 7; d.ellipse((X-s/2,Y-s/2,X+s/2,Y+s/2),fill=c)
R=random.Random(3); n=Image.effect_noise((300,230),90).resize(im.size,Image.BICUBIC).point(lambda v:255 if v>172 else 0); im.paste((255,255,255),(0,0),n.filter(ImageFilter.GaussianBlur(1))); salva(im,'p_tinta')
im=Image.new('RGB',(2260,1600),(255,255,255)); d=ImageDraw.Draw(im); col(d,O,240,170,1780,640,50); firma(d,420,1130,2.0,s=5,g=5); d.line((380,1240,1500,1240),fill=(70,60,50),width=5); salva(im,'p_firma2')
g=Image.open(T+'ne.jpg').convert('RGB').resize((4096,2048)).point(lambda v:int(255*(v/255)**1.9)); d=ImageDraw.Draw(g)
for i in range(24): d.line((i*4096/24,0,i*4096/24,2048),fill=(120,110,90),width=2)
for i in range(1,12): d.line((0,i*2048/12,4096,i*2048/12),fill=(120,110,90),width=5 if i==6 else 2)
g.save(T+'globo.jpg',quality=93)
# orden: silueta sin rostro (nadie concreto), texto real
im,d=hoja(); d.rectangle((0,0,W,210),fill=(150,24,34)); d.rectangle((210,330,640,900),fill=(196,200,204)); d.ellipse((335,430,515,660),fill=(92,98,108)); d.pieslice((235,690,615,1130),180,360,fill=(92,98,108)); d.rectangle((210,900,640,1140),fill=(255,255,255)); d.rectangle((210,330,640,900),outline=(60,60,64),width=4); col(d,D[3:],700,330,690,880,36); col(d,D[9:],210,990,1180,1850,37,num=False); salva(im,'p_orden')
# billete genérico: guilloches, sin divisa, sin cifra y sin retrato (no imita ninguno real)
im=Image.new('RGB',(2000,960),(150,176,146)); d=ImageDraw.Draw(im)
for k in range(70):
    p=[(x,480+(60+k*6)*math.sin(x/170+k*.09)*math.cos(x/610)) for x in range(0,2001,10)]; d.line(p,fill=(92+k,130+k//2,100+k),width=2)
for k in range(44):
    p=[(1000+(150+5*k)*math.cos(a)*(1+.10*math.sin(12*a+k*.2)),480+(110+5*k)*math.sin(a)*(1+.10*math.sin(12*a+k*.2))) for a in [i*math.pi/180 for i in range(0,361,2)]]; d.line(p,fill=(40,86+k,66+k),width=2)
d.rectangle((40,40,1960,920),outline=(38,84,62),width=12); d.rectangle((70,70,1930,890),outline=(38,84,62),width=3); salva(im,'p_bill')
# mapa: recorte real de Europa (Natural Earth, dominio público)
g=Image.open(T+'ne.jpg').convert('RGB').resize((12000,6000),Image.LANCZOS).crop((5600,950,7500,2266)).resize((2600,1800),Image.LANCZOS).point(lambda v:int(255*(v/255)**1.55)); d=ImageDraw.Draw(g)
for i in range(1,8): d.line((i*325,0,i*325,1800),fill=(120,112,92),width=2)
for i in range(1,6): d.line((0,i*300,2600,i*300),fill=(120,112,92),width=2)
d.rectangle((30,30,2570,1770),outline=(70,60,45),width=7); salva(g,'p_mapa')
# pasaporte abierto
PW,PH=1400,1960
def fondo():
    im=Image.new('RGB',(PW,PH),(236,230,222)); d=ImageDraw.Draw(im)
    for k in range(90): d.line([(x,k*24-80+34*math.sin(x/120+k*.35)) for x in range(0,PW+1,14)],fill=(214,200,206) if k%2 else (202,212,222),width=3)
    return im,d
im,d=fondo(); d.rectangle((120,420,560,1000),fill=(206,210,214)); d.ellipse((245,520,435,760),fill=(104,110,120)); d.pieslice((145,800,535,1250),180,360,fill=(104,110,120)); d.rectangle((120,1000,560,1260),fill=(236,230,222)); d.rectangle((120,420,560,1000),outline=(70,70,76),width=4)
R=random.Random(9); f=F('g',44)
for i,y in enumerate(range(430,1000,110)): d.line((640,y+62,1260,y+62),fill=(120,110,112),width=2)
fm=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf',50)
for y in(1640,1730): d.text((70,y),'<'*42,font=fm,fill=(30,30,34))
salva(im,'p_dat')
im,d=fondo()
def visado(x,y,w,h,c,a):
    s=Image.new('L',(w+40,h+40),0); e=ImageDraw.Draw(s); e.rounded_rectangle((10,10,w,h),26,outline=255,width=10); e.rounded_rectangle((28,28,w-18,h-18),18,outline=255,width=4); e.ellipse((w*.36,h*.24,w*.64,h*.24+w*.28),outline=255,width=8); e.line((w*.14,h*.8,w*.86,h*.8),fill=255,width=8)
    n=Image.effect_noise((w//6,h//6),110).resize(s.size,Image.BICUBIC).point(lambda v:0 if v>190 else 255); s=Image.composite(s,Image.new('L',s.size,0),n).rotate(a,expand=True,resample=Image.BICUBIC).point(lambda v:int(v*.85)); im.paste(c,(x,y),s)
visado(160,260,560,400,(20,106,60),9); visado(620,720,580,420,(158,26,42),-11); visado(180,1230,560,420,(28,56,150),5); salva(im,'p_vis')
