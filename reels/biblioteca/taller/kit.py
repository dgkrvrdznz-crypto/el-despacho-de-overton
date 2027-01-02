import os; W=os.environ.get('TALLER','/home/user/w')  # carpeta de trabajo, fuera del repo
# Taller 3D de la biblioteca real: materiales físicos, luz común y cámara común (Blender/Cycles).
import bpy, math, os, sys, random
from mathutils import Vector, Matrix
AQ=os.path.dirname(os.path.abspath(__file__)); SAL=os.environ.get('SAL',W+'/sal')
C=bpy.context; D=bpy.data
def lin(h):
    h=h.lstrip('#'); v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in v)+(1,)
def limpia():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global C,D; C=bpy.context; D=bpy.data; _M.clear()
_M={}
# ---------- nodos ----------
class N:
    def __init__(s,nom):
        s.m=D.materials.new(nom); s.m.use_nodes=True; s.t=s.m.node_tree; s.t.nodes.clear()
        s.out=s.t.nodes.new('ShaderNodeOutputMaterial'); s.co=s.t.nodes.new('ShaderNodeTexCoord')
    def n(s,tipo,at={},**k):
        x=s.t.nodes.new('ShaderNode'+tipo)
        for a,v in at.items(): setattr(x,a,v)
        for a,v in k.items(): s.pon(x,a.replace('_',' '),v)
        return x
    def pon(s,x,a,v):
        i=x.inputs[int(a[1:])] if a[0]=='i' and a[1:].isdigit() else x.inputs[a]
        if hasattr(v,'bl_idname') and not hasattr(v,'is_output'): v=sal(v)
        if hasattr(v,'is_output'): s.t.links.new(v,i)
        else: i.default_value=v
    def ramp(s,f,*p):
        x=s.n('ValToRGB'); s.pon(x,'i0',f); e=x.color_ramp.elements
        while len(e)<len(p): e.new(.5)
        for q,(a,c) in zip(e,p): q.position=a; q.color=lin(c) if isinstance(c,str) else (c,c,c,1)
        return x.outputs['Color']
    def noise(s,esc,det=6,rug=.55,v=None,dist=0,w=None):
        x=s.n('TexNoise',Scale=esc,Detail=det,Roughness=rug,Distortion=dist)
        s.pon(x,'Vector',v or s.co.outputs['Object']); return x.outputs[0]
    def map(s,esc=(1,1,1),rot=(0,0,0),loc=(0,0,0),src='Object'):
        x=s.n('Mapping'); s.pon(x,'Vector',s.co.outputs[src]); x.inputs['Scale'].default_value=esc; x.inputs['Rotation'].default_value=rot; x.inputs['Location'].default_value=loc
        return x.outputs[0]
    def mix(s,f,a,b,modo='MIX'):
        x=s.n('Mix',{'data_type':'RGBA','blend_type':modo}); s.pon(x,'i0',f)
        for i,v in ((6,a),(7,b)):
            if isinstance(v,str): v=lin(v)
            elif isinstance(v,(int,float)): v=(v,v,v,1)
            s.pon(x,f'i{i}',v)
        return x.outputs[2]
    def math(s,op,a,b=0,c=0):
        x=s.n('Math',{'operation':op}); s.pon(x,'i0',a); s.pon(x,'i1',b); 
        if op=='MULTIPLY_ADD': s.pon(x,'i2',c)
        return x.outputs[0]
    def rango(s,v,a,b,de=(0.3,.7)):
        x=s.n('MapRange'); s.pon(x,'i0',v)
        for i,q in zip((1,2,3,4),(de[0],de[1],a,b)): x.inputs[i].default_value=q
        return x.outputs[0]
    def bump(s,h,f=.2,d=.01,norm=None):
        x=s.n('Bump',Strength=f,Distance=d); s.pon(x,'Height',h)
        if norm is not None: s.pon(x,'Normal',norm)
        return x.outputs[0]
    def borde(s,r=.02,k=6):
        """Máscara de aristas gastadas: donde la normal biselada se separa de la real."""
        b=s.n('Bevel',{'samples':4},Radius=r); g=s.n('NewGeometry')
        d=s.n('VectorMath',{'operation':'DOT_PRODUCT'}); s.pon(d,'i0',b); s.pon(d,'i1',g.outputs['Normal'])
        x=s.math('MULTIPLY',s.math('SUBTRACT',1,d.outputs['Value']),k)
        return s.rango(s.math('MULTIPLY',x,s.noise(18,8,.7)),0,1,(.08,.5))
    def fin(s,**k):
        p=s.n('BsdfPrincipled')
        for a,v in k.items():
            if isinstance(v,str): v=lin(v)
            s.pon(p,a.replace('_',' '),v)
        s.t.links.new(p.outputs[0],s.out.inputs[0]); s.p=p; return s.m
def sal(n): return n.outputs[0]
def memo(f):
    def g(*a,**k):
        q=(f.__name__,a,tuple(sorted(k.items())))
        if q not in _M: _M[q]=f(*a,**k)
        return _M[q]
    return g
# ---------- materiales ----------
@memo
def madera(osc='#1d0d06',cla='#5b2e15',eje='Z',esc=1.,barniz=.34,rug=.32):
    n=N('madera'); s={'X':(.09,1,1),'Y':(1,.09,1),'Z':(1,1,.09)}[eje]; s=tuple(x*esc for x in s)
    v=n.map(s,rot=(.05,.08,0)); v2=n.map(tuple(x*(1 if x>.5*esc else .35) for x in s))
    an=n.n('TexWave',{'wave_type':'RINGS','rings_direction':eje,'wave_profile':'SIN'},Scale=3.1,Distortion=5.5,Detail=4,Detail_Scale=1.1,Detail_Roughness=.6); n.pon(an,'Vector',v)
    fib=n.noise(38,8,.72,v2); por=n.noise(150,3,.6,v2)
    c=n.ramp(sal(an),(0,cla),(.5,cla),(.95,osc)); c=n.mix(n.ramp(fib,(.35,0.),(.68,.85)),c,osc)
    c=n.mix(n.ramp(por,(.58,0.),(.66,.8)),c,'#0d0603'); gr=n.noise(1.6,3,.5); c=n.mix(.45,c,n.ramp(gr,(.3,.35),(.7,.75)),'OVERLAY')
    w=n.borde(.018,7); c=n.mix(n.math('MULTIPLY',w,.45),c,cla)
    r=n.rango(n.noise(7,8,.65),rug*.7,rug*1.5)
    return n.fin(Base_Color=c,Roughness=n.math('ADD',r,.16),Specular_IOR_Level=.3,Coat_Weight=barniz,Coat_Roughness=n.rango(n.noise(5,9,.7),.05,.2),Normal=n.bump(por,.18,.004,n.bump(fib,.12,.006)))
@memo
def metal(c='#c79a4b',osc='#5a3a14',rug=.24,patina=.5,cepillo=0,gasto=1.,pulido=0.):
    n=N('metal'); m1=n.noise(3.2,8,.68); m2=n.noise(26,8,.7); ray=n.noise(60,4,.7,n.map((1,1,.04) if cepillo!=2 else (.04,1,1)))
    p=n.math('MULTIPLY',n.ramp(m1,(.38,0.),(.85,.8)),patina); ao=n.n('AmbientOcclusion',{'samples':4},Distance=.12)
    hue=n.ramp(ao.outputs['AO'],(.35,1.),(.85,0.)); p=n.math('MAXIMUM',p,n.math('MULTIPLY',hue,min(1,patina*1.1)))
    col=n.mix(p,c,osc); w=n.borde(.012,8*gasto); col=n.mix(n.math('MULTIPLY',w,.5),col,n.mix(.35,c,'#ffffff'))
    r=n.math('ADD',n.rango(m2,rug*(.65+.25*pulido),rug*(1.55-.4*pulido)),n.math('MULTIPLY',p,.22)); 
    return n.fin(Base_Color=col,Metallic=1.,Roughness=r,Normal=n.bump(ray if cepillo else n.noise(90,5,.65),.10 if cepillo else .05*(1-.8*pulido),.003,n.bump(m1,.04*(1-.9*pulido),.02)))
def laton(**k): return metal('#cfa35a','#8a5f2a',**k)
def oro(**k): return metal('#dcb060','#946a2c',**{'rug':.2,'patina':.35,**k})
def acero(**k): return metal('#a9adb1','#3a3d41',**{'rug':.28,'patina':.4,**k})
def hierro(**k): return metal('#4a4c50','#1b1a1a',**{'rug':.42,'patina':.6,**k})
@memo
def papel(c='#efe8d6',mancha='#c9b48a',edad=.35,img=None,uv='UV',rug=.85):
    n=N('papel'); f=n.noise(14,8,.7); g=n.noise(220,3,.6); col=n.mix(n.math('MULTIPLY',n.ramp(n.noise(2.2,7,.6),(.4,0.),(.75,1.)),edad),c,mancha)
    if img:
        t=n.n('TexImage',{'image':D.images.load(img)}); n.pon(t,'Vector',n.co.outputs[uv]); col=n.mix(.96,col,t.outputs['Color'],'MULTIPLY')
    col=n.mix(.10,col,n.ramp(g,(.3,.55),(.7,1.)),'MULTIPLY')
    return n.fin(Base_Color=col,Roughness=rug,Specular_IOR_Level=.25,Sheen_Weight=.08,Subsurface_Weight=.06,Subsurface_Radius=(.02,.015,.01),Normal=n.bump(g,.10,.002,n.bump(f,.16,.012)))
@memo
def cantos(c='#e6dcc2'):
    """Canto de un bloque de hojas: líneas finísimas e irregulares."""
    n=N('cantos'); l=n.noise(90,3,.6,n.map((.15,.15,6))); col=n.mix(n.ramp(l,(.38,1.),(.6,0.)),c,'#7d6a48'); col=n.mix(n.ramp(n.noise(3,5),(.5,0.),(.8,.5)),col,'#a98d5c')
    return n.fin(Base_Color=col,Roughness=.9,Normal=n.bump(l,.5,.006))
@memo
def cuero(c='#3a1a12',osc=None,esc=1.,rug=.42,gasto='#8a5a3a'):
    n=N('cuero'); osc=osc or '#120806'
    v=n.n('TexVoronoi',{'feature':'DISTANCE_TO_EDGE'},Scale=70*esc); n.pon(v,'Vector',n.mix(.035,n.co.outputs['Object'],n.n('TexNoise',Scale=30*esc,Detail=4).outputs['Color'],'ADD'))
    h=n.ramp(v.outputs[0],(0,0.),(.16,1.)); ar=n.noise(5,9,.68,dist=.6); 
    col=n.mix(n.ramp(n.noise(1.7,4,.5),(.3,0.),(.8,.38)),c,osc); col=n.mix(n.math('MULTIPLY',n.math('SUBTRACT',1,h),.5),col,osc)
    w=n.borde(.03,7); col=n.mix(n.math('MULTIPLY',w,.75),col,gasto)
    return n.fin(Base_Color=col,Roughness=n.rango(n.noise(9,8,.7),rug*.75,rug*1.45),Specular_IOR_Level=.3,Normal=n.bump(h,.28,.006,n.bump(ar,.25,.03)))
@memo
def lacre(c='#8a1712'):
    n=N('lacre'); return n.fin(Base_Color=n.mix(n.ramp(n.noise(4,7),(.35,0.),(.7,.6)),c,'#4c0907'),Roughness=n.rango(n.noise(14,8,.7),.22,.45),Subsurface_Weight=.25,Subsurface_Radius=(.06,.01,.008),Coat_Weight=.25,Coat_Roughness=.2,Normal=n.bump(n.noise(7,6,.6),.18,.03,n.bump(n.noise(60,5,.6),.06,.006)))
@memo
def pintura(c='#1b3aa0',rug=.3,gasto='#6d7075',desgaste=.6,suc=.4,coat=.5,metalbajo=True):
    """Metal pintado: capa de pintura, piel de naranja, suciedad en huecos y canto saltado."""
    n=N('pintura'); w=n.math('MULTIPLY',n.ramp(n.borde(.02,9),(.35,0.),(.5,1.)),desgaste)
    ray=n.ramp(n.noise(11,10,.82,dist=1.2),(.69,0.),(.71,1.)); w=n.math('MAXIMUM',w,n.math('MULTIPLY',ray,desgaste*.7))
    ao=n.n('AmbientOcclusion',{'samples':4},Distance=.15); s=n.math('MULTIPLY',n.math('ADD',n.ramp(ao.outputs['AO'],(.3,1.),(.9,0.)),n.ramp(n.noise(2.1,9,.7),(.5,0.),(.75,.7))),suc)
    col=n.mix(n.ramp(n.noise(1.3,4),(.3,.0),(.8,.22)),c,'#ffffff','SOFT_LIGHT'); ch=n.math('MULTIPLY',n.ramp(n.noise(5,9,.75,n.map((1.6,1.6,.16))),(.5,0.),(.72,1.)),min(1,suc*1.1)); col=n.mix(s,col,'#2a241d'); col=n.mix(n.math('MULTIPLY',ch,.6),col,'#3b2c20'); ox=n.ramp(n.noise(4.5,10,.8,dist=.8),(.62,0.),(.68,1.)); col=n.mix(w,col,n.mix(ox,gasto,'#5b2f18'))
    return n.fin(Base_Color=col,Metallic=n.math('MULTIPLY',w,.9 if metalbajo else 0.),Roughness=n.math('ADD',n.rango(n.noise(8,9,.7),rug*.7,rug*1.5),n.math('MULTIPLY',s,.35)),Coat_Weight=n.math('MULTIPLY',n.math('SUBTRACT',1,n.math('MAXIMUM',w,s)),coat),Coat_Roughness=.12,Normal=n.bump(n.noise(55,3,.5),.025,.01,n.bump(n.math('SUBTRACT',1,w),.3,.004)))
@memo
def plastico(c='#15171a',rug=.42,grano=180):
    n=N('plastico'); return n.fin(Base_Color=n.mix(n.ramp(n.noise(3,7,.7),(.45,0.),(.8,.25)),c,'#8b8579'),Roughness=n.rango(n.noise(6,9,.7),rug*.75,rug*1.4),Specular_IOR_Level=.45,Normal=n.bump(n.noise(grano,2,.5),.12,.003))
@memo
def cristal(c='#f4faf8',rug=.0,ior=1.5,suc=.08):
    n=N('cristal'); return n.fin(Base_Color=c,Transmission_Weight=1.,IOR=ior,Roughness=n.rango(n.noise(4,9,.72),rug,rug+suc,(.5,.8)),Normal=n.bump(n.noise(1.5,2,.5),.02,.03))
@memo
def tela(c='#16307f',esc=1.,rug=.8,img=None,sheen=.35,trans=0.):
    """Tejido: trama y urdimbre reales en relieve, con hilo irregular."""
    n=N('tela'); u=n.co.outputs['UV']
    def onda(d): 
        w=n.n('TexWave',{'bands_direction':d,'wave_profile':'SIN'},Scale=95*esc,Distortion=.35,Detail=2); n.pon(w,'Vector',u); return sal(w)
    h=n.math('MAXIMUM',n.math('MULTIPLY',onda('X'),n.ramp(onda('Y'),(.3,.55),(.7,1.))),n.math('MULTIPLY',onda('Y'),n.ramp(onda('X'),(.3,1.),(.7,.55))))
    if img:
        t=n.n('TexImage',{'image':D.images.load(img),'extension':'EXTEND'}); n.pon(t,'Vector',u); col=t.outputs['Color']
    else: col=lin(c)
    col=n.mix(.30,col,n.ramp(h,(.1,.25),(.9,1.)),'MULTIPLY'); col=n.mix(.22,col,n.ramp(n.noise(3,8,.7),(.3,.6),(.7,1.)),'MULTIPLY')
    m=n.fin(Base_Color=col,Roughness=rug,Specular_IOR_Level=.2,Sheen_Weight=sheen,Sheen_Roughness=.4,Normal=n.bump(h,.22,.003))
    if trans:
        tr=n.n('BsdfTranslucent'); n.pon(tr,'Color',col); mx=n.n('MixShader'); mx.inputs[0].default_value=trans
        n.t.links.new(n.p.outputs[0],mx.inputs[1]); n.t.links.new(tr.outputs[0],mx.inputs[2]); n.t.links.new(mx.outputs[0],n.out.inputs[0])
    return m
# ---------- geometría ----------
def objeto(nom,vs,fs,mat=None,liso=False,uv=None):
    me=D.meshes.new(nom); me.from_pydata(vs,[],fs); me.validate(); me.update(); o=D.objects.new(nom,me); C.scene.collection.objects.link(o)
    if mat: me.materials.append(mat)
    if liso: me.shade_smooth()
    return o
def pone(o,loc=None,rot=None,esc=None,padre=None):
    if loc: o.location=loc
    if rot: o.rotation_euler=[math.radians(a) for a in rot]
    if esc: o.scale=esc if hasattr(esc,'__len__') else (esc,)*3
    if padre: o.parent=padre
    return o
def grupo(loc=(0,0,0),rot=(0,0,0),esc=1,padre=None):
    o=D.objects.new('g',None); C.scene.collection.objects.link(o); return pone(o,loc,rot,esc,padre)
def bisel(o,r=.02,s=3,ang=35):
    m=o.modifiers.new('b','BEVEL'); m.width=r; m.segments=s; m.limit_method='ANGLE'; m.angle_limit=math.radians(ang); m.harden_normals=False
    o.data.shade_smooth(); w=o.modifiers.new('w','WEIGHTED_NORMAL'); w.keep_sharp=False; return o
def caja(x,y,z,mat,r=.02,loc=(0,0,0),rot=(0,0,0),padre=None,s=3):
    a,b,c=x/2,y/2,z/2; v=[(i*a,j*b,k*c) for i in(-1,1) for j in(-1,1) for k in(-1,1)]
    o=objeto('caja',v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],mat); bisel(o,r,s) if r else None; return pone(o,loc,rot,None,padre)
def _fuera(o):
    import bmesh; b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b,verts=b.verts,dist=3e-4); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(o.data); b.free()
def torno(pf,mat,seg=128,loc=(0,0,0),rot=(0,0,0),padre=None,ang=40,suave=0):
    """Revoluciona un perfil [(radio,z)]. suave>0 redondea los cantos de verdad."""
    if suave: pf=redondea(pf,suave)
    vs=[];fs=[];n=len(pf)
    for i in range(seg):
        a=2*math.pi*i/seg
        for r,z in pf: vs.append((max(r,1e-4)*math.cos(a),max(r,1e-4)*math.sin(a),z))
    for i in range(seg):
        for j in range(n-1): p=i*n+j;q=((i+1)%seg)*n+j; fs.append((p,q,q+1,p+1))
    o=objeto('torno',vs,fs,mat,True); _fuera(o); o.data.shade_smooth()
    m=o.modifiers.new('w','WELD'); m.merge_threshold=3e-4
    try: o.data.set_sharp_from_angle(angle=math.radians(ang))
    except Exception: pass
    return pone(o,loc,rot,None,padre)
def redondea(p,r,k=5):
    q=[p[0]]
    for a,b,c in zip(p,p[1:],p[2:]):
        a,b,c=Vector(a),Vector(b),Vector(c); u=a-b; v=c-b
        if u.length<1e-6 or v.length<1e-6: q.append(tuple(b)); continue
        d=min(r,u.length*.45,v.length*.45); A=b+u.normalized()*d; B=b+v.normalized()*d
        for i in range(k+1): t=i/k; q.append(tuple(A*(1-t)**2+b*2*t*(1-t)+B*t*t))
    q.append(p[-1]); return q
def tubo(ps,r,mat,cerrado=False,res=10,padre=None,liso=True,loc=(0,0,0),rot=(0,0,0),radios=None):
    cu=D.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=res; cu.resolution_u=16; cu.use_fill_caps=True
    s=cu.splines.new('BEZIER' if liso else 'POLY'); pts=s.bezier_points if liso else s.points; pts.add(len(ps)-1)
    for i,(q,p) in enumerate(zip(pts,ps)):
        q.co=p if liso else (*p,1)
        if liso: q.handle_left_type=q.handle_right_type='AUTO'
        if radios: q.radius=radios[i]
    s.use_cyclic_u=cerrado; o=D.objects.new('t',cu); cu.materials.append(mat); C.scene.collection.objects.link(o); return pone(o,loc,rot,None,padre)
def placa(pts,g,mat,r=.01,loc=(0,0,0),rot=(0,0,0),padre=None,agujeros=(),seg=3):
    """Contorno 2D extruido con canto biselado."""
    cu=D.curves.new('p','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=max(0,g/2-r); cu.bevel_depth=r; cu.bevel_resolution=seg; cu.offset=-r
    for P in (pts,*agujeros):
        s=cu.splines.new('POLY'); s.points.add(len(P)-1); s.use_cyclic_u=True
        for q,p in zip(s.points,P): q.co=(p[0],p[1],0,1)
    o=D.objects.new('p',cu); cu.materials.append(mat); C.scene.collection.objects.link(o); return pone(o,loc,rot,None,padre)
def circ(r,n=64,cx=0,cy=0,a0=0,a1=360): return [(cx+r*math.cos(math.radians(a0+(a1-a0)*i/n)),cy+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+(0 if a1-a0==360 else 1))]
def rejilla(nx,ny,f,mat,grosor=0,loc=(0,0,0),rot=(0,0,0),padre=None,sub=0):
    """Superficie paramétrica f(u,v)->xyz con UV."""
    vs=[f(i/nx,j/ny) for j in range(ny+1) for i in range(nx+1)]; fs=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]
    o=objeto('r',vs,fs,mat,True); uv=o.data.uv_layers.new(name='UVMap'); 
    for l in o.data.loops: i=l.vertex_index; uv.data[l.index].uv=((i%(nx+1))/nx,(i//(nx+1))/ny)
    if grosor: m=o.modifiers.new('s','SOLIDIFY'); m.thickness=grosor; m.offset=0
    if sub: m=o.modifiers.new('ss','SUBSURF'); m.levels=m.render_levels=sub
    return pone(o,loc,rot,None,padre)
def texto(t,tam,mat,g=.01,loc=(0,0,0),rot=(0,0,0),padre=None,fuente=None,r=.002):
    cu=D.curves.new('tx','FONT'); cu.body=t; cu.size=tam; cu.extrude=g; cu.bevel_depth=r; cu.align_x='CENTER'; cu.align_y='CENTER'
    if fuente: cu.font=D.fonts.load(fuente)
    o=D.objects.new('tx',cu); cu.materials.append(mat); C.scene.collection.objects.link(o); return pone(o,loc,rot,None,padre)
def apoya(g,z=0):
    """Baja un grupo hasta que su punto más bajo toca z: nada flota."""
    C.view_layer.update(); dg=C.evaluated_depsgraph_get(); m=1e9
    for o in g.children_recursive:
        if o.type in('MESH','CURVE','FONT'):
            e=o.evaluated_get(dg); me=e.to_mesh(); m=min([m]+[(e.matrix_world@v.co).z for v in me.vertices]); e.to_mesh_clear()
    g.location.z+=z-m; C.view_layer.update(); return g
# ---------- luz, cámara y salida ----------
def luz(loc,obj,pot,tam,col=(1,1,1),forma='RECTANGLE',tam2=None):
    l=D.lights.new('l','AREA'); l.energy=pot; l.shape=forma; l.size=tam; l.size_y=tam2 or tam; l.color=col; o=D.objects.new('l',l); o.location=loc
    o.rotation_euler=(Vector(obj)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); C.scene.collection.objects.link(o); return o
def encuadra(co,m,a,g,dist,lleno):
    """Centra la pieza y la acerca hasta que ocupa `lleno` del lienzo."""
    from bpy_extras.object_utils import world_to_camera_view as w2c
    C.view_layer.update(); dg=C.evaluated_depsgraph_get(); P=[]
    for o in C.scene.objects:
        if o.type in('MESH','CURVE','FONT') and not o.is_shadow_catcher and not o.get('fuera'):
            e=o.evaluated_get(dg); me=e.to_mesh(); k=max(1,len(me.vertices)//400); P+=[e.matrix_world@v.co for v in list(me.vertices)[::k]]; e.to_mesh_clear()
    d=dist; c=Vector(m); dr=Vector((math.sin(g)*math.cos(a),-math.cos(g)*math.cos(a),math.sin(a)))
    for _ in range(12):
        co.location=c+dr*d; co.rotation_euler=(-dr).to_track_quat('-Z','Y').to_euler(); C.view_layer.update()
        q=[w2c(C.scene,co,p) for p in P]; x0,x1=min(p.x for p in q),max(p.x for p in q); y0,y1=min(p.y for p in q),max(p.y for p in q)
        W=2*d*18/co.data.lens; R=co.matrix_world.to_3x3(); asp=C.scene.render.resolution_y/C.scene.render.resolution_x
        W=W if asp<=1 else W/asp; c+=R@Vector((((x0+x1)/2-.5)*W,((y0+y1)/2-.5)*W*asp,0)); d*=max(x1-x0,y1-y0)/min(lleno,.92)
    co['d']=d
def escena(nom,dist=9,alt=18,giro=-22,mira=(0,0,.9),foco=85,ancho=1200,alto=1200,hdri='studio',amb=.45,giroh=40,mues=128,suelo=True,f=5.6,clave=1.,contra=1.,esc=None,enfoque=None,fondo=False,lleno=.86,exp=-.38):
    """Luz común: ventana grande y cálida arriba a la izquierda, contra fría a la derecha, ambiente real (HDRI) bajo."""
    S=C.scene; S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=int(os.environ.get('MUES',mues)); S.cycles.use_adaptive_sampling=True; S.cycles.adaptive_threshold=.02
    S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.max_bounces=10; S.cycles.transmission_bounces=10; S.cycles.transparent_max_bounces=16; S.cycles.sample_clamp_indirect=8; S.cycles.caustics_reflective=False
    k=float(os.environ.get('ESC',esc or 1)); S.render.resolution_x=int(ancho*k); S.render.resolution_y=int(alto*k); S.render.film_transparent=not fondo
    S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=exp; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.threads_mode='FIXED'; S.render.threads=int(os.environ.get('HILOS',4))
    w=D.worlds.new('w'); S.world=w; w.use_nodes=True; t=w.node_tree; t.nodes.clear(); e=t.nodes.new('ShaderNodeTexEnvironment'); e.image=D.images.load(f'{AQ}/{hdri}.exr'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value[2]=math.radians(giroh); tc=t.nodes.new('ShaderNodeTexCoord'); b=t.nodes.new('ShaderNodeBackground'); b.inputs[1].default_value=amb; o=t.nodes.new('ShaderNodeOutputWorld')
    for a,c in ((tc.outputs[0],mp.inputs[0]),(mp.outputs[0],e.inputs[0]),(e.outputs[0],b.inputs[0]),(b.outputs[0],o.inputs[0])): t.links.new(a,c)
    m=Vector(mira); u=dist/9
    # en picado, la clave baja y entra rasante: saca la textura y no lava el color
    q=min(1,max(0,(alt-30)/25)); pos=Vector((-3.0,-2.6,6.4)).lerp(Vector((-5.6,1.6,3.3)),q)
    luz(m+pos*u,m,640*clave*u*u*(1-.30*q),3.4*u*(1-.35*q),(1,.93,.84)); luz(m+Vector((4.6,2.6,3.0))*u,m,300*contra*u*u*(1-.85*q),1.0*u,(.80,.89,1),tam2=3.2*u); luz(m+Vector((2.5,-5.5,.8))*u,m,45*u*u,3*u,(1,.97,.93))
    ca=D.cameras.new('c'); ca.lens=foco; ca.sensor_width=36; co=D.objects.new('c',ca); C.scene.collection.objects.link(co); S.camera=co
    a,g=math.radians(alt),math.radians(giro); co.location=m+Vector((math.sin(g)*math.cos(a),-math.cos(g)*math.cos(a),math.sin(a)))*dist; co.rotation_euler=(m-co.location).to_track_quat('-Z','Y').to_euler()
    encuadra(co,m,a,g,dist,lleno)
    dist=(m-co.location).length if 0 else co['d']
    if f: ca.dof.use_dof=True; ca.dof.focus_distance=(Vector(enfoque)-co.location).length if enfoque else dist; ca.dof.aperture_fstop=f*.62
    if suelo:
        p=objeto('suelo',[(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[(0,1,2,3)],None); p.is_shadow_catcher=True
    S.render.filepath=f'{SAL}/{nom}.png'
def difumina(f):
    import numpy as np; i=D.images.load(f,check_existing=False); w,h=i.size; p=np.empty(w*h*4,np.float32); i.pixels.foreach_get(p); p=p.reshape(h,w,4)
    y,x=np.mgrid[0:h,0:w]; d=np.minimum(np.minimum(x,w-1-x)/w,np.minimum(y,h-1-y)/h); k=np.clip(d/.07,0,1); k=k*k*(3-2*k); p[...,3]*=np.where(p[...,3]>.96,1,k); p[...,3]=np.clip((p[...,3]-.02)/.98,0,1)
    i.pixels.foreach_set(p.ravel()); i.file_format='PNG'; i.filepath_raw=f; i.save()
def saca():
    import time; t=time.time(); bpy.ops.render.render(write_still=True); (C.scene.render.film_transparent and difumina(C.scene.render.filepath)); print('OK',C.scene.render.filepath,round(time.time()-t),'s',flush=True)
