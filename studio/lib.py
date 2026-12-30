import bpy, bmesh, math, os
from mathutils import Vector, noise
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__))

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'; s.cycles.device='CPU'
    s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'
    s.cycles.max_bounces=7; s.cycles.caustics_reflective=False; s.cycles.caustics_refractive=False
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'
    s.world=bpy.data.worlds.new('w'); s.world.use_nodes=True
    return s

def bez(a,b,c,d,n=14):
    r=[]
    for i in range(n+1):
        t=i/n;u=1-t
        r.append(tuple(u**3*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t**3*d[k] for k in (0,1)))
    return r

def mat(name,color=(.8,.8,.8),rough=.4,metal=0,coat=0,emit=None,es=0,**k):
    m=bpy.data.materials.get(name)
    if m: return m
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rough
    b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.08
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
    if 'aniso' in k: b.inputs['Anisotropic'].default_value=k['aniso']
    if 'trans' in k: b.inputs['Transmission Weight'].default_value=k['trans']; b.inputs['IOR'].default_value=1.31
    return m

def img_mat(name,path,rough=.2,metal=0,coat=.6):
    m=mat(name,rough=rough,metal=metal,coat=coat)
    nt=m.node_tree
    if not any(n.type=='TEX_IMAGE' for n in nt.nodes):
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(path)
        nt.links.new(t.outputs['Color'],nt.nodes['Principled BSDF'].inputs['Base Color'])
    return m

def finish(ob,bevel=0,seg=3,ang=35):
    me=ob.data
    if bevel:
        md=ob.modifiers.new('b','BEVEL'); md.width=bevel; md.segments=seg; md.limit_method='ANGLE'; md.angle_limit=math.radians(ang)
        md.harden_normals=False
        dg=bpy.context.evaluated_depsgraph_get(); new=bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
        ob.modifiers.clear(); ob.data=new; me=new
    me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(38))
    return ob

def add(name,bm,m,parent=None,bevel=0,seg=3):
    me=bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    ob=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(ob)
    me.materials.append(m); 
    if parent: ob.parent=parent
    return finish(ob,bevel,seg)

def extrude(name,pts,x0,x1,m,parent=None,bevel=.002,seg=3):
    """pts are (depth,z); extruded over x. depth goes to -y"""
    bm=bmesh.new()
    a=[bm.verts.new((x0,-d,z)) for d,z in pts]; b=[bm.verts.new((x1,-d,z)) for d,z in pts]
    bm.faces.new(a); bm.faces.new(b[::-1]); n=len(pts)
    for i in range(n): bm.faces.new((a[i],b[i],b[(i+1)%n],a[(i+1)%n]))
    return add(name,bm,m,parent,bevel,seg)

def offset(pts,t):
    r=[]
    for i,p in enumerate(pts):
        a=Vector(pts[max(i-1,0)]);b=Vector(pts[min(i+1,len(pts)-1)]); d=(b-a).normalized(); nrm=Vector((d.y,-d.x))
        r.append((p[0]+nrm.x*t,p[1]+nrm.y*t))
    return r

def panel(name,pts,x0,x1,t,m,parent=None,bevel=.0015,uvw=1.0):
    """curved strip with thickness and planar-by-arclength uvs"""
    ob=extrude(name,pts+offset(pts,t)[::-1],x0,x1,m,parent,bevel,3)
    uv=ob.data.uv_layers.new(name='UVMap')
    for l in ob.data.loops:
        v=ob.data.vertices[l.vertex_index].co
        uv.data[l.index].uv=((v.x-x0)/uvw,(v.z-v.y*.6)/uvw)
    return ob

def box(name,x0,x1,d0,d1,z0,z1,m,parent=None,bevel=.002,seg=3):
    return extrude(name,[(d0,z0),(d0,z1),(d1,z1),(d1,z0)],x0,x1,m,parent,bevel,seg)

def cyl(name,r,x,d,z,h,m,parent=None,axis='y',seg=64,bevel=0):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r,depth=h)
    ob=add(name,bm,m,parent,bevel)
    if axis=='y': ob.rotation_euler=(math.pi/2,0,0)
    if axis=='x': ob.rotation_euler=(0,math.pi/2,0)
    ob.location=(x,-d,z); return ob

def rounded_rect(w,h,r,n=8):
    p=[]
    for cx,cz,a0 in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1):
            a=math.radians(a0+90*i/n); p.append((cx+r*math.cos(a),cz+r*math.sin(a)))
    return p

def prism(name,poly,d0,d1,m,parent=None,bevel=.002,cz=0,seg=3):
    """poly (x,z) extruded in depth"""
    bm=bmesh.new(); a=[bm.verts.new((x,-d0,z+cz)) for x,z in poly]; b=[bm.verts.new((x,-d1,z+cz)) for x,z in poly]
    bm.faces.new(a); bm.faces.new(b[::-1]); n=len(poly)
    for i in range(n): bm.faces.new((a[i],b[i],b[(i+1)%n],a[(i+1)%n]))
    return add(name,bm,m,parent,bevel,seg)

def text(s,size,x,d,z,m,parent=None,align='CENTER',tilt=0):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.align_x=align; c.extrude=.0001
    fp=os.path.join(HERE,'font.ttf')
    if os.path.exists(fp): c.font=bpy.data.fonts.load(fp,check_existing=True)
    ob=bpy.data.objects.new('display',c); bpy.context.collection.objects.link(ob)
    ob.rotation_euler=(math.pi/2+tilt,0,0); ob.location=(x,-d,z); c.materials.append(m)
    if parent: ob.parent=parent
    return ob

FIN={}
def finishes():
    FIN['white']=mat('shell_white',(.86,.87,.87),.24,0,.5)
    FIN['grey']=mat('shell_grey',(.085,.089,.096),.34,.55,.35)
    FIN['silver']=img_mat('shell_silver',HERE+'/silver.png',.34,.85,.1)
    FIN['marble']=img_mat('shell_marble',HERE+'/marble.png',.14,0,.9)
    return FIN

def split(W,H,D,fin='white',open_=30,digits='24'):
    W,H,D=W/1e3,H/1e3,D/1e3; f=FIN[fin]
    dark=mat('cavity',(.012,.013,.014),.6); vane=mat('vane',(.05,.05,.055),.5)
    base=f if fin=='white' else mat('base_'+fin,{'grey':(.075,.078,.084),'silver':(.42,.43,.44),'marble':(.8,.8,.79)}[fin],.35,.4 if fin!='marble' else 0,.2)
    trim=mat('trim',(.75,.76,.78),.18,1)
    root=bpy.data.objects.new('split',None); bpy.context.collection.objects.link(root)
    top=bez((.50*D,H),(.84*D,H),(.985*D,.95*H),(.985*D,.70*H)); fr=bez((.985*D,.70*H),(.99*D,.55*H),(.975*D,.40*H),(.925*D,.275*H))[1:]
    skin=top+fr; low=bez((.918*D,.258*H),(.85*D,.10*H),(.66*D,.0),(.42*D,.0))
    ins=offset(skin,.0075)
    x0,x1=-W/2,W/2; e=.03
    body=[(0,0),(0,H-.002),(.48*D,H-.002)]+ins[1:]+[(.60*D,.36*H),(.34*D,.13*H),(.38*D,.0)]
    extrude('body',body,x0+.003,x1-.003,base,root,.0015)
    cap=[(0,0),(0,H-.003),(.48*D,H-.003)]+ins[1:]+offset(low,.004)
    for a,b in ((x0+.002,x0+e),(x1-e,x1-.002)): extrude('cap',cap,a,b,base,root,.003)
    # cavity liner
    lin=[(.905*D,.268*H),(.60*D,.355*H),(.345*D,.13*H),(.385*D,.004)]
    panel('liner',lin,x0+e,x1-e,.001,dark,root,0)
    panel('front',skin,x0,x1,.0055,f,root,.0022,uvw=1.05)
    # accent line under the panel
    q=fr[-1]; extrude('accent',[(q[0]-.007,q[1]-.0005),(q[0]+.0004,q[1]-.0005),(q[0]-.0008,q[1]-.0042),(q[0]-.008,q[1]-.0042)],x0+.002,x1-.002,trim,root,.0006)
    # vertical vanes
    n=int(W/.055)
    for i in range(n):
        x=x0+e+.02+(W-2*e-.04)*i/(n-1)
        ob=extrude('vane',[(.72*D,.22*H),(.58*D,.27*H),(.44*D,.14*H),(.52*D,.11*H)],x-.0008,x+.0008,vane,root,0)
    # inner louvre
    # outer flap, pivoting at its rear edge
    pv=(.50*D,.03*H); flap=panel('flap',[(d-pv[0],z-pv[1]) for d,z in low],x0+e+.002,x1-e-.002,.0045,f,root,.0016,uvw=1.05)
    flap.location=(0,-pv[0],pv[1]); flap.rotation_euler=(math.radians(open_),0,0)
    if open_>5:
        inner=bez((.80*D,.21*H),(.74*D,.12*H),(.60*D,.07*H),(.48*D,.07*H))
        ip=panel('inner',inner,x0+e+.004,x1-e-.004,.003,base,root,.001)
    if digits:
        g=mat('digits',(1,1,1),.5,emit=(.80,.93,1),es=5.0 if fin!='white' else 3.0)
        i=len(top)-1; text(digits,.030,x1-.10,skin[i][0]+.0006,.60*H,g if fin!='white' else mat('digits_w',(.35,.42,.46),.5,emit=(.3,.5,.6),es=.35),root)
    # top intake slats
    for i in range(9):
        d=.10*D+i*.04*D; box('slat',x0+.04,x1-.04,d,d+.012*D,H-.002,H+.0006,dark,root,0)
    return root

def window_unit(W=660,H=430,D=660):
    W,H,D=W/1e3,H/1e3,D/1e3; f=FIN['white']; dark=mat('cavity',(.012,.013,.014),.6); metal=mat('sheet',(.62,.63,.63),.42,.6)
    root=bpy.data.objects.new('window',None); bpy.context.collection.objects.link(root)
    box('case',-W/2+.012,W/2-.012,0,D*.86,.012,H-.012,metal,root,.004)
    prism('bezel',rounded_rect(W,H,.03),D*.84,D*.93,f,root,.006,cz=H/2,seg=4)
    prism('lip',rounded_rect(W-.016,H-.016,.026),D*.93,D*.95,f,root,.004,cz=H/2)
    # intake grille (lower) and outlet (upper)
    box('hole1',-W/2+.035,W/2-.035,D*.94,D*.9512,.045,H*.60,dark,root,0)
    n=16
    for i in range(n):
        z=.050+(H*.60-.058)*i/(n-1); box('gr',-W/2+.033,W/2-.033,D*.951,D*.966,z-.0028,z+.0042,f,root,.0015)
    box('hole2',-W/2+.035,W/2-.20,D*.94,D*.9512,H*.67,H*.92,dark,root,0)
    for i in range(5):
        z=H*.695+(H*.2)*i/4; ob=box('lv',-W/2+.037,W/2-.202,-.013,.013,-.0016,.0016,f,root,.0012); ob.location=(0,-D*.956,z); ob.rotation_euler=(math.radians(-32),0,0)
    for i in range(9):
        x=-W/2+.06+(W-.28)*i/8; box('vv',x-.001,x+.001,D*.945,D*.953,H*.675,H*.915,f,root,0)
    box('ctrl',W/2-.185,W/2-.035,D*.945,D*.957,H*.67,H*.92,mat('gloss',(.02,.022,.024),.12,0,1),root,.003)
    text('24',.044,W/2-.11,D*.9575,H*.775,mat('digits',(1,1,1),.5,emit=(.8,.93,1),es=5),root)
    return root

def cassette(P=950,B=845,HB=290):
    """hangs from ceiling: panel face pointing to -z, built facing -y then rotated"""
    P,B,HB=P/1e3,B/1e3,HB/1e3; f=FIN['white']; dark=mat('cavity',(.012,.013,.014),.6); metal=mat('sheet',(.62,.63,.63),.42,.6)
    root=bpy.data.objects.new('cassette',None); bpy.context.collection.objects.link(root)
    prism('box',rounded_rect(B,B,.02),0,HB,metal,root,.004)
    prism('panel',rounded_rect(P,P,.045),HB,HB+.040,f,root,.010,seg=5)
    d=HB+.0400; I=.55
    prism('gwell',rounded_rect(I,I,.03),d-.01,d+.0006,dark,root,0)
    for i in range(25):
        x=-I/2+.012+(I-.024)*i/24
        box('g',x-.0055,x+.0055,d-.006,d+.004,-I/2+.004,I/2-.004,f,root,.0015)
    for i in range(1,4):
        z=-I/2+I*i/4; box('gh',-I/2+.004,I/2-.004,d-.006,d+.0035,z-.004,z+.004,f,root,.0015)
    for k in range(4):
        e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e); e.parent=root; e.rotation_euler=(0,math.pi/2*k,0)
        prism('slot',rounded_rect(.56,.066,.03),d-.02,d+.0008,dark,e,0,cz=.375)
        o=prism('lou',rounded_rect(.55,.058,.026),-.0025,.0025,f,e,.0015); o.location=(0,-d-.012,.368); o.rotation_euler=(math.radians(-32),0,0)
    return root

def fan(root,x,z,d,R,dark,f,metal):
    cyl('well',R,x,d-.002,z,.006,dark,root)
    for i in range(3):
        bm=bmesh.new(); n=14; rows=[]
        for j in range(n+1):
            r=.18*R+(.93-.18)*R*j/n; a0=math.radians(120*i+22*(j/n)); w=math.radians(62-14*(j/n))
            rows.append([bm.verts.new((x+r*math.cos(a0+w*t/6),-(d+.003+.016*(1-t/6)),z+r*math.sin(a0+w*t/6))) for t in range(7)])
        for j in range(n):
            for t in range(6): bm.faces.new((rows[j][t],rows[j+1][t],rows[j+1][t+1],rows[j][t+1]))
        add('blade',bm,mat('blade',(.10,.105,.11),.45),root)
    cyl('hub',.17*R,x,d+.012,z,.03,mat('blade',(.10,.105,.11),.45),root,bevel=.004)
    n=int(R/.0125)
    for i in range(3,n+1):
        bm=bmesh.new(); r=R*i/n*1.02; S=72
        ring=[]
        for s in range(S):
            a=2*math.pi*s/S
            ring.append([bm.verts.new((x+(r+.0016*math.cos(q))*math.cos(a),-(d+.026+.0016*math.sin(q)),z+(r+.0016*math.cos(q))*math.sin(a))) for q in (0,1.57,3.14,4.71)])
        for s in range(S):
            for q in range(4): bm.faces.new((ring[s][q],ring[(s+1)%S][q],ring[(s+1)%S][(q+1)%4],ring[s][(q+1)%4]))
        add('ring',bm,f,root)
    for i in range(8):
        a=math.pi*i/8; o=box('sp',-R*1.02,R*1.02,-.0015,.0015,-.002,.002,f,root,0); o.location=(x,-(d+.024),z); o.rotation_euler=(0,a,0)

def outdoor(W=800,H=640,D=298,fans=1):
    W,H,D=W/1e3,H/1e3,D/1e3; f=mat('odu',(.80,.80,.78),.42,0,.15); dark=mat('cavity',(.012,.013,.014),.6); metal=mat('sheet',(.62,.63,.63),.42,.6)
    root=bpy.data.objects.new('odu',None); bpy.context.collection.objects.link(root)
    box('case',-W/2,W/2,0,D,.02,H,f,root,.008,4); box('lid',-W/2-.003,W/2+.003,-.003,D+.003,H-.03,H+.003,f,root,.005)
    for s in (-1,1): box('foot',s*W*.33-.025,s*W*.33+.025,-.02,D+.02,0,.022,metal,root,.002)
    if fans==1: 
        R=min(H*.40,W*.33); fan(root,-W*.10,H*.51,D,R,dark,f,metal)
        for i in range(12): box('vent',W*.32,W*.46,D-.001,D+.002,H*.16+i*.016,H*.16+i*.016+.006,dark,root,0)
        box('seam',W*.285,W*.2866,D-.001,D+.0008,.03,H-.035,dark,root,0)
    else:
        R=min(H*.215,W*.40)
        for k in (0,1): fan(root,0,H*(.27+.46*k),D,R,dark,f,metal)
        box('seam',-W/2+.004,W/2-.004,D-.001,D+.0008,H*.499,H*.501,dark,root,0)
    return root

# ---- lighting / camera
def area(loc,target,size,power,color=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=color
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def camera(loc,target,lens=70,ortho=None):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.clip_start=.01
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o; return o
def world(color,strength):
    b=bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value=(*color,1); b.inputs[1].default_value=strength
def render(name,w,h,samples=64,alpha=False):
    s=bpy.context.scene; s.render.resolution_x=w; s.render.resolution_y=h; s.cycles.samples=samples; s.render.film_transparent=alpha
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA' if alpha else 'RGB'
    s.render.filepath=os.path.join(HERE,'out',name+'.png'); bpy.ops.render.render(write_still=True)
