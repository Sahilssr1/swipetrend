from split2 import *
import random
random.seed(4)
split=lambda W,H,D,fin='white',open_=34,digits='24': split2(W,H,D,fin,open_,digits)
finishes=fin2
def M(n,c,r=.6,**k): return mat(n,c,r,**k)
def bump(m,scale,strength,detail=6):
    nt=m.node_tree; n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail
    b=nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=strength; b.inputs['Distance'].default_value=.01
    c=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(c.outputs['Object'],n.inputs['Vector'])
    nt.links.new(n.outputs[0],b.inputs['Height']); nt.links.new(b.outputs[0],nt.nodes['Principled BSDF'].inputs['Normal']); return m
def wood(n,c1,c2,rough=.45,sc=(1,14,14)):
    m=mat(n,c1,rough); nt=m.node_tree
    if len(nt.nodes)>3: return m
    c=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=sc
    t=nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=2.2; t.inputs['Detail'].default_value=8; t.inputs['Distortion'].default_value=.6
    r=nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=(*c1,1); r.color_ramp.elements[1].color=(*c2,1); r.color_ramp.elements[0].position=.32; r.color_ramp.elements[1].position=.7
    nt.links.new(c.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],t.inputs['Vector']); nt.links.new(t.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color']); return m
def sun(rot,e,color,angle=.6):
    l=bpy.data.lights.new('s','SUN'); l.energy=e; l.color=color; l.angle=math.radians(angle)
    o=bpy.data.objects.new('s',l); bpy.context.collection.objects.link(o); o.rotation_euler=[math.radians(a) for a in rot]; return o
def room(wallc,floorm,w=9,d=7,h=3,ceil=True):
    wm=bump(M('plaster',wallc,.85),9,.10)
    box('wall',-w/2,w/2,-.2,0,-.1,h+(0 if ceil else 1.5),wm,None,0); box('floor',-w/2,w/2,0,d,-.1,0,floorm,None,0)
    box('skirt',-w/2,w/2,0,.014,0,.07,M('skirt',tuple(min(1,c*1.05) for c in wallc),.5),None,.002)
    if ceil: box('ceil',-w/2,w/2,0,d,h,h+.1,M('ceil',(.8,.8,.79),.9),None,0)
def curtain(x0,x1,d,z0,z1,m,waves=13,amp=.045):
    bm=bmesh.new(); n=waves*14; rows=[]
    for j in range(13):
        z=z0+(z1-z0)*j/12; rows.append([bm.verts.new((x0+(x1-x0)*i/n,-d-amp*(1+.25*math.sin(j*.5+i*.05))*math.sin(2*math.pi*waves*i/n+.25*math.sin(j*.4)),z)) for i in range(n+1)])
    for j in range(12):
        for i in range(n): bm.faces.new((rows[j][i],rows[j][i+1],rows[j+1][i+1],rows[j+1][i]))
    return add('curtain',bm,m)
def lathe(name,prof,x,d,z,m,seg=64):
    bm=bmesh.new(); rs=[[bm.verts.new((r*math.cos(2*math.pi*s/seg),r*math.sin(2*math.pi*s/seg),h)) for s in range(seg)] for r,h in prof]
    for a,b in zip(rs,rs[1:]):
        for s in range(seg): bm.faces.new((a[s],a[(s+1)%seg],b[(s+1)%seg],b[s]))
    o=add(name,bm,m); o.location=(x,-d,z); return o
def cushion(x,d,z,w,h,t,m,rot=(0,0,0)):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.subdivide_edges(bm,edges=bm.edges,cuts=9,use_grid_fill=True)
    for v in bm.verts:
        u,k=v.co.x*2,v.co.z*2; e=(1-u**4*.75)*(1-k**4*.75); v.co=(v.co.x*w*(1-.06*(1-k*k)*u*u),v.co.y*t*(e**.6+.08),v.co.z*h*(1-.06*(1-u*u)*k*k))
    o=add('cush',bm,m); o.location=(x,-d,z); o.rotation_euler=[math.radians(a) for a in rot]; return o
def tube(pts,r,m):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=3
    s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for b,p in zip(s.bezier_points,pts): b.co=p; b.handle_left_type=b.handle_right_type='AUTO'
    o=bpy.data.objects.new('tube',c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def branches(x,d,z,m,leaf,n=7,H=.9):
    for i in range(n):
        a=random.uniform(0,6.28); l=random.uniform(.6,1)*H; sp=random.uniform(.12,.38)
        p=[(x,-d,z),(x+sp*.3*math.cos(a),-d+sp*.3*math.sin(a),z+l*.45),(x+sp*math.cos(a),-d+sp*math.sin(a),z+l)]
        tube(p,.003,m)
        for k in range(12):
            t=random.uniform(.4,1); q=[p[1][j]+(p[2][j]-p[1][j])*(t*2-1) if t>.5 else p[0][j]+(p[1][j]-p[0][j])*t*2 for j in range(3)]
            bm=bmesh.new(); L=random.uniform(.05,.085); W=L*.32
            vs=[bm.verts.new(c) for c in ((0,0,0),(L*.4,W,.006),(L,0,-.004),(L*.4,-W,.006))]; bm.faces.new(vs)
            o=add('leaf',bm,leaf); o.location=q; o.rotation_euler=(random.uniform(-1,1),random.uniform(-1.1,.3),random.uniform(0,6.28))
def sofa(x,d,w,m,z=.0):
    box('sb',x-w/2,x+w/2,d,d+.95,.12,.40,m,None,.05,6); box('sk',x-w/2,x+w/2,d,d+.24,.3,.80,m,None,.08,6)
    for s in (-1,1): box('sa',x+s*(w/2-.08)-.11,x+s*(w/2-.08)+.11,d-.01,d+.965,.11,.60,m,None,.07,6)
    n=2
    for i in range(n):
        a=x-w/2+.22+(w-.44)*i/n; box('sc',a+.005,a+(w-.44)/n-.005,d+.22,d+.97,.38,.54,m,None,.05,6)
def gobo(x,y,z,w,h,n,m,rx=0,rz=0):
    r=bpy.data.objects.new('g',None); bpy.context.collection.objects.link(r)
    for i in range(n):
        o=box('gb',-w/2,w/2,-h/n*.27,h/n*.27,-.002,.002,m,r,0); o.location=(0,0,-h/2+h*(i+.5)/n); o.rotation_euler=(math.radians(25),0,0)
    r.location=(x,y,z); r.rotation_euler=(math.radians(rx),0,math.radians(rz)); return r
def place(o,x,z,d=0): o.location=(x,-d,z)

def day():
    room((.66,.60,.52),wood('oak',(.33,.21,.12),(.50,.35,.21)),ceil=False)
    place(split(1050,294,250,'white'),.35,2.12)
    f=bump(M('linen',(.62,.58,.52),.95),220,.35); sofa(-.2,.12,2.5,f)
    cushion(-1.0,.50,.74,.52,.50,.17,bump(M('rust',(.42,.10,.05),.95),220,.3),(-14,0,6)); cushion(.72,.50,.74,.5,.48,.16,bump(M('cream',(.76,.71,.62),.95),220,.3),(-14,0,-5))
    curtain(-3.6,-2.1,.16,0.02,3.9,M('voile',(.82,.78,.70),.9))
    lathe('vase',[(0,0),(.07,0),(.12,.09),(.125,.18),(.07,.30),(.045,.36),(.055,.40),(.045,.395),(.035,.36)],1.72,.42,.45,bump(M('clay',(.55,.42,.32),.8),40,.2))
    box('side',1.42,2.06,.14,.70,.40,.45,wood('wal',(.12,.06,.03),(.22,.12,.06)),None,.006); [box('l',a,a+.03,b,b+.03,0,.40,wood('wal',(.12,.06,.03),(.22,.12,.06)),None,.003) for a in (1.46,1.99) for b in (.18,.63)]
    branches(1.72,.42,.83,M('twig',(.20,.13,.07),.8),M('leaf',(.20,.23,.11),.6))
    sun((58,0,-46),9,(1,.72,.43),.5); gobo(-2.6,-2.75,3.55,5,3.2,17,M('go',(0,0,0)),rx=0,rz=-46)
    world((.75,.85,1),.42); area((3,-4,2.6),(0,0,1.4),2.4,40,(.85,.92,1))
    camera((.75,-5.6,1.55),(.12,0,1.62),46)
def night():
    room((.050,.054,.060),wood('smoke',(.045,.030,.022),(.09,.06,.042)))
    for i in range(19): box('rib',-4.5+i*.5,-4.5+i*.5+.485,0,.022,.0,2.9,bump(M('panel',(.060,.064,.071),.55),30,.05),None,.004)
    place(split(1050,294,250,'grey',34),0.1,2.12,.022)
    f=bump(M('duvet',(.32,.33,.35),.95),120,.35); 
    box('head',-1.3,1.5,.03,.14,.15,1.12,bump(M('leather',(.10,.075,.06),.5),160,.2),None,.04,6)
    box('bed',-1.15,1.35,.14,2.4,.12,.42,M('base',(.05,.045,.04),.8),None,.03); box('mat',-1.1,1.3,.15,2.35,.42,.62,f,None,.08,8); box('duv',-1.17,1.37,.85,2.42,.36,.70,f,None,.09,8)
    for x in (-.55,.75): cushion(x,.42,.88,.72,.46,.20,bump(M('pil',(.70,.69,.66),.95),160,.25),(-24,0,0))
    cushion(.1,.62,.84,.5,.36,.15,bump(M('rust',(.36,.06,.035),.95),220,.3),(-26,0,0))
    box('ns',1.62,2.12,.03,.48,.30,.52,wood('wal',(.09,.05,.03),(.16,.09,.05)),None,.006)
    lathe('lampb',[(0,0),(.07,0),(.07,.012),(.012,.02),(.012,.26)],1.87,.26,.52,M('brass',(.55,.40,.20),.25,metal=1)); lathe('shade',[(.13,0),(.085,.20)],1.87,.26,.76,M('shade',(.9,.8,.65),.9,emit=(1,.62,.30),es=5))
    l=bpy.data.lights.new('p','POINT'); l.energy=16; l.color=(1,.58,.28); l.shadow_soft_size=.06; o=bpy.data.objects.new('p',l); bpy.context.collection.objects.link(o); o.location=(1.87,-.26,.88)
    area((-3.6,-2.2,2.3),(0,0,1.9),1.6,75,(.55,.72,1)); area((0,-1.6,2.95),(0,0,2.1),1.8,14,(.7,.82,1),sy=.2); world((.25,.38,.6),.22)
    camera((-.95,-4.9,1.55),(.25,0,1.62),46)
def marble():
    room((.72,.71,.68),bump(M('terr',(.55,.53,.49),.25),30,.02),ceil=False)
    place(split(1050,294,250,'marble',26),-.1,2.10)
    w=wood('ash',(.42,.29,.17),(.58,.43,.28)); box('cons',-1.3,1.1,.02,.45,.62,.70,w,None,.008); box('cons2',-1.3,1.1,.02,.43,.36,.62,w,None,.004)
    for i in range(3): box('gap',-1.3+.8*i+.797,-1.3+.8*i+.803,.42,.436,.37,.61,M('k',(.02,.02,.02)),None,0)
    lathe('bowl',[(0,0),(.05,0),(.16,.06),(.19,.11),(.18,.11),(.05,.02)],-.75,.24,.70,bump(M('stone',(.16,.16,.16),.6),40,.2))
    lathe('vase',[(0,0),(.06,0),(.09,.12),(.06,.28),(.035,.34),(.045,.37),(.035,.36)],.62,.22,.70,M('porc',(.82,.82,.80),.2,coat=.6)); branches(.62,.22,1.03,M('twig',(.20,.13,.07),.8),M('leafg',(.10,.17,.08),.5),6,.62)
    for i,(a,c) in enumerate(((.05,(.55,.07,.05)),(.04,(.75,.73,.68)),(.055,(.12,.13,.14)))): box('bk',-.25+i*.01,.10-i*.02,.12,.38,.70+[0,.05,.09][i],.70+[0,.05,.09][i]+a*.9,M('bk%d'%i,c,.7),None,.003)
    curtain(1.9,3.4,.16,.02,3.9,M('voile',(.86,.85,.82),.9))
    sun((52,0,38),5.0,(1,.90,.78),1.2); gobo(3.0,-3.0,3.3,1.0,4,1,M('go',(0,0,0)),0,38); world((.80,.88,1),.48)
    camera((.95,-4.4,1.60),(.0,0,1.66),46)
def office():
    room((.60,.61,.60),bump(M('conc',(.30,.30,.30),.35),6,.05),12,10,2.9)
    bpy.data.objects['ceil'].data.materials.clear(); bpy.data.objects['ceil'].data.materials.append(M('ceil2',(.78,.78,.77),.9))
    for x,d in ((-1.7,2.6),(1.7,2.6),(-1.7,5.4),(1.7,5.4)):
        c=cassette(); c.rotation_euler=(math.radians(90),0,0); c.location=(x,-d,2.9+.290)
    w=wood('ash',(.42,.29,.17),(.58,.43,.28)); box('table',-1.9,1.9,2.7,3.9,.72,.76,w,None,.01)
    for a in (-1.5,1.42): box('leg',a,a+.08,2.9,3.7,0,.72,M('k',(.03,.03,.03),.4),None,.004)
    for x in (-1.3,-.45,.4,1.25):
        for d,s in ((2.35,1),(4.25,-1)):
            box('seat',x-.23,x+.23,d-.22,d+.22,.43,.47,M('rust',(.45,.05,.03),.7),None,.02); box('bk',x-.23,x+.23,d-.22*s-.02,d-.22*s+.02,.5,.86,M('rust',(.45,.05,.03),.7),None,.018)
            for a in (-.2,.18): box('cl',x+a,x+a+.02,d-.2,d+.2,0,.43,M('k',(.03,.03,.03),.4),None,0)
    for x in np.arange(-5.6,5.6,1.4):
        box('win',x,x+1.32,-.01,.012,.25,2.6,M('sky',(1,1,1),1,emit=(.78,.89,1),es=2.0),None,0)
    area((0,-5,2.8),(0,-4,0),3,60); world((.8,.88,1),.55)
    camera((-2.5,-8.0,1.30),(.25,-3.3,1.98),32)
def roof():
    bump(M('conc',(.42,.40,.38),.9),4,.15); box('floor',-14,14,-3,14,-.1,0,M('conc',(0,0,0)),None,0); box('par',-14,14,-3.2,-3.0,0,1.0,bump(M('par',(.55,.50,.46),.9),4,.1),None,.01)
    for i in range(4): r=outdoor(1050,1650,420,2); r.location=(-1.8+i*1.14,0,.12); box('plinth',-2.35+i*1.14,-1.25+i*1.14,-.03,.46,0,.11,M('pl',(.2,.2,.2),.9),None,.01)
    for i,(x,w,h) in enumerate(((-11,3,3.2),(-7.2,2.6,2.0),(-4,1.8,4.1),(-1,3,2.5),(3.2,2.4,3.6),(7,3.4,1.9),(11,2.6,4.6))):
        box('city',x-w/2,x+w/2,-24,-20,0-1,h+1,M('city',(.20,.17,.19),.9),None,0)
    nt=bpy.context.scene.world.node_tree; g=nt.nodes.new('ShaderNodeValToRGB'); t=nt.nodes.new('ShaderNodeTexCoord'); s=nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(t.outputs['Generated'],s.inputs[0]); nt.links.new(s.outputs[2],g.inputs[0]); nt.links.new(g.outputs[0],nt.nodes['Background'].inputs[0])
    e=g.color_ramp.elements; e[0].position=.0; e[0].color=(1,.42,.20,1); e[1].position=.5; e[1].color=(.10,.18,.36,1); n=e.new(.14); n.color=(.85,.46,.38,1)
    nt.nodes['Background'].inputs[1].default_value=.9
    sun((72,0,-52),3.2,(1,.60,.34),1); area((4,-6,3),(0,0,1),3,120,(.7,.82,1))
    camera((-3.6,-6.4,1.15),(.15,0,1.0),36)
def heat():
    box('wall',-6,6,-.2,0,-.1,5,bump(M('stucco',(.72,.36,.18),.95),26,.45),None,0); box('floor',-6,6,0,6,-.1,0,bump(M('fl',(.55,.40,.28),.9),5,.1),None,0)
    r=outdoor(800,640,298); r.location=(-.15,-.16,.62); 
    for s in (-1,1): box('br',-.15+s*.27-.02,-.15+s*.27+.02,0,.50,.56,.60,M('k',(.05,.05,.05),.5),None,.003); box('br2',-.15+s*.27-.02,-.15+s*.27+.02,0,.03,.25,.60,M('k',(.05,.05,.05),.5),None,.003)
    tube([(.24,-.25,.78),(.40,-.235,.775),(.50,-.10,.86),(.52,-.04,1.05),(.52,-.035,1.3),(.52,-.035,1.7),(.52,-.035,2.5),(.52,-.035,3.5)],.020,M('ins',(.80,.78,.74),.8)); tube([(.24,-.25,.72),(.43,-.235,.715),(.555,-.10,.82),(.575,-.04,1.05),(.575,-.035,1.3),(.575,-.035,1.7),(.575,-.035,2.5),(.575,-.035,3.5)],.012,M('ins',(.80,.78,.74),.8))
    sun((38,0,-40),10,(1,.84,.62),.4); world((.55,.72,1),.55)
    camera((.9,-4.3,1.25),(.1,0,1.05),45)
def windowac():
    m=(.60,.62,.56); H=3; wm=bump(M('plaster',m,.85),9,.10)
    box('wl',-4,-.9,-.2,0,-.1,H,wm,None,0); box('wr',.9,4,-.2,0,-.1,H,wm,None,0); box('wb',-.9,.9,-.2,0,-.1,.95,wm,None,0); box('wt',-.9,.9,-.2,0,2.45,H,wm,None,0); box('floor',-4,4,0,6,-.1,0,wood('oak',(.33,.21,.12),(.50,.35,.21)),None,0)
    fr=wood('teak',(.17,.08,.035),(.30,.15,.07)); 
    for q,a in enumerate(((-.9,-.84,.95,2.45),(.84,.9,.95,2.45),(-.9,.9,.95,1.01),(-.9,.9,2.39,2.45),(-.9,.9,1.45,1.50),(-.36,-.33,.95,1.5),(.33,.36,.95,1.5),(-.02,.02,1.5,2.42))): box('fr',a[0]+q*.0007,a[1]+q*.0007,-.09-q*.0011,.03+q*.0011,a[2]+q*.0006,a[3]+q*.0006,fr,None,.004)
    w=window_unit(); w.location=(0,.30,1.012)
    box('sky',-8,8,-6.1,-6,-2,8,M('sky',(1,1,1),1,emit=(.70,.84,1),es=2.2),None,0)
    tm=[bump(M('tree%d'%k,c,.9),30,1) for k,c in enumerate(((.05,.10,.035),(.09,.16,.05),(.14,.20,.07),(.22,.26,.10)))]; bl=[]
    for k in range(4):
        bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=.16); bl.append(add('bl%d'%k,bm,tm[k])); bl[-1].location=(0,9,0)
    for q in range(900):
        x=random.uniform(-4,4); top=1.75+.55*math.sin(x*1.7)+.3*math.sin(x*4+1); z=random.uniform(-.6,top); o=bpy.data.objects.new('b',random.choice(bl).data); bpy.context.collection.objects.link(o); o.location=(x,3.6+random.random()*1.4,z); f=random.uniform(.5,1.5); o.scale=(f,f,f*.8)
    w2=wood('wal',(.12,.06,.03),(.22,.12,.06)); box('desk',-1.2,1.2,.10,.72,.70,.74,w2,None,.006)
    for a in (-1.12,1.07): box('dl',a,a+.05,.14,.68,0,.70,w2,None,.004)
    lathe('cup',[(0,0),(.035,0),(.042,.09),(.038,.09),(.03,.01)],-.55,.42,.74,M('porc',(.82,.82,.80),.2)); [box('bk',-.98+i*.01,-.70-i*.01,.30,.52,.74+i*.03,.768+i*.03,M('bk%d'%i,c,.7),None,.002) for i,c in enumerate(((.45,.05,.03),(.7,.68,.6)))]
    sun((48,0,150),4,(1,.88,.70),.8); area((-2.5,-4,2.8),(0,0,1.3),2.4,95,(1,.95,.88)); world((.8,.9,1),.5)
    c=camera((-1.0,-3.7,1.66),(.05,0,1.42),46); c.data.dof.use_dof=True; c.data.dof.focus_distance=3.4; c.data.dof.aperture_fstop=.35

def coil(state):
    """macro of evaporator fins: dust / frost / clean"""
    alu=mat('alu',(.70,.73,.76),.32,.92); cu=mat('cu',(.72,.30,.15),.28,1)
    random.seed(9)
    n=74; p=.0021
    if state=='dust':
        nt=alu.node_tree; 
    for i in range(n):
        x=(i-n/2)*p; box('fin',x-.00009,x+.00009,0,.022,0,.10,alu,None,0)
    for k in range(3):
        for j in range(4):
            o=cyl('pipe',.0032,0,.006+.012*(k%2),.012+.026*j+(k%2)*.0,.20,cu,None,'x',32)
    if state=='frost':
        for mm in (alu,cu):
            b=mm.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.86,.92,.97,1); b.inputs['Metallic'].default_value=.0; b.inputs['Roughness'].default_value=.55
        ice=mat('ice',(.93,.97,1),.28,trans=.55); snow=mat('snow',(.95,.975,1),.6)
        for q in range(42000):
            i=random.randrange(n); z=random.random()*.10; x=(i-n/2)*p+random.uniform(-.0004,.0004); dn=noise.noise(Vector((x*40,z*40,0))); s=random.uniform(.00012,.00036)*(1.15+.8*dn)
            bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=1,radius=max(s,.0002)); 
            for v in bm.verts: v.co*=random.uniform(.55,1.6)
            me=bpy.data.meshes.get('ic%d'%(q%60))
            if not me or q<60:
                me=bpy.data.meshes.new('ic%d'%q); bm.to_mesh(me); me.materials.append(ice if q%3==0 else snow)
            bm.free(); o=bpy.data.objects.new('i',me); bpy.context.collection.objects.link(o); o.location=(x,-.0222+random.betavariate(1,3)*.010-random.random()*.0007*(1+dn),z); o.rotation_euler=(random.random()*6,random.random()*6,random.random()*6); s2=random.uniform(.6,1.4); o.scale=(s2,s2,s2*random.uniform(1,2.8))
    if state=='dust':
        du=mat('dust',(.20,.165,.125),.95); 
        for q in range(5200):
            x=random.uniform(-.078,.078); z=random.random()*.10
            if noise.noise(Vector((x*45,z*45,3)))<-.12: continue
            if q<50 or not bpy.data.meshes.get('du%d'%(q%50)):
                c=bpy.data.curves.new('du','CURVE'); c.dimensions='3D'; c.bevel_depth=.00007; s=c.splines.new('BEZIER'); s.bezier_points.add(4)
                for b in s.bezier_points: b.co=[random.uniform(-.0024,.0024) for _ in range(3)]; b.handle_left_type=b.handle_right_type='AUTO'
                t=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(t); me=bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.name='du%d'%(q%50); me.materials.append(du); bpy.data.objects.remove(t)
            o=bpy.data.objects.new('d',bpy.data.meshes['du%d'%(q%50)]); bpy.context.collection.objects.link(o); o.location=(x,-.0222,z); o.rotation_euler=(random.random()*6,random.random()*6,random.random()*6); f=random.uniform(.4,1.3); o.scale=(f,f,f)
    if state=='wash':
        wt=mat('water',(.96,.985,1),.02,trans=1.0)
        for q in range(420):
            i=random.randrange(n); r=random.uniform(.0005,.0017); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=24,v_segments=14,radius=r)
            for v in bm.verts:
                v.co.z*=1.15
                if v.co.z>0: v.co.x*=1-.35*v.co.z/r; 
            o=add('w',bm,wt); o.location=((i-n/2)*p+random.uniform(-.0006,.0006),-.0224,random.random()*.1)
    world((.70,.85,1) if state!='dust' else (.95,.86,.74),.45)
    area((-.16,-.16,.16),(0,-.02,.05),.10,.55,(1,.97,.92) if state!='dust' else (1,.86,.68)); area((.18,-.10,.03),(0,-.02,.05),.06,.22,(.7,.86,1)); area((0,-.25,.2),(0,0,.05),.2,.35)
    c=camera((.030,-.150,.078),(.004,-.02,.050),62); c.data.dof.use_dof=True; c.data.dof.focus_distance=.128; c.data.dof.aperture_fstop=5.6
def explode():
    W,H,D=.95,.294,.23; r=split(950,294,230,'white',0,None)
    move={'front':(-.0,-.62,.0),'accent':(0,-.62,0),'sensor':(0,-.62,0),'flap':(0,-.30,-.13),'vane':(0,0,0)}
    for o in list(r.children):
        k=o.name.split('.')[0]
        if k in move: o.location=Vector(o.location)+Vector(move[k])
        if k in('slat','inner','vane'): o.hide_render=True
    fm=mat('mesh',(.16,.18,.19),.6)
    for i in range(72): x=-.44+.88*i/71; extrude('fm',[(.33,.05),(.33,.255),(.3314,.255),(.3314,.05)],x-.0008,x+.0008,fm,r,0)
    for i in range(18): z=.05+.205*i/17; box('fh',-.44,.44,.33,.3316,z-.0008,z+.0008,fm,r,0)
    for a in ((-.446,.446,.045,.052),(-.446,.446,.252,.259)): box('ff',a[0],a[1],.327,.334,a[2],a[3],fm,r,.001)
    for x in (-.446,-.15,.15,.440): box('ff',x,x+.006,.327,.334,.045,.259,fm,r,.001)
    alu=mat('alu',(.70,.73,.76),.32,.92); cu=mat('cu',(.72,.30,.15),.28,1)
    for i in range(230): x=-.42+.84*i/229; box('fin',x-.0005,x+.0005,.20,.232,.045,.265,alu,r,0)
    for j in range(8):
        for q in (0,1): cyl('p',.0042,0,.208+.016*q,.062+.027*j,.87,cu,r,'x',24)
    for s in (-1,1):
        for j in range(4):
            zz=.062+.054*j; o=tube([(s*.435,-.208,zz),(s*.452,-.212,zz+.0135),(s*.435,-.216,zz+.027)],.0042,cu); o.parent=r
    k=mat('fan',(.10,.105,.11),.5)
    for i in range(30):
        a=2*math.pi*i/30; bm=bmesh.new(); pts=[(.034,0),(.044,.004),(.052,.013)]
        q=[(.095+p*math.cos(a)-w*math.sin(a),.125+p*math.sin(a)+w*math.cos(a)) for p,w in pts]
        rr=[[bm.verts.new((x,-d,z)) for d,z in q] for x in (-.40,.40)]
        for t in (0,1): bm.faces.new((rr[0][t],rr[0][t+1],rr[1][t+1],rr[1][t]))
        add('fb',bm,k,r)
    for i in range(9): cyl('fd',.053,-.40+.1*i,.095,.125,.003,k,r,'x',48)
    r.children[0]
    for o in r.children:
        if o.name.split('.')[0] in('body','cap','liner','plate'): o.location=(0,.34,0)
    world((.9,.95,1),.4); area((-1.8,-2.0,2.0),(0,-.1,.15),1.6,95); area((2,-1.4,.4),(0,-.1,.1),1,22); area((0,.6,1.6),(0,0,.2),1.2,20)
    camera((-2.35,-2.75,1.45),(.03,-.13,.10),62)
SC=dict(day=day,night=night,marble=marble,office=office,roof=roof,heat=heat,windowac=windowac,explode=explode)
if __name__=='__main__':
    n,w,h,sm=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
    reset(); finishes()
    if n.startswith('coil-'): coil(n[5:]); render(n,w,h,sm)
    else: SC[n](); render(n,w,h,sm,n=='explode')
    print('DONE',n)
