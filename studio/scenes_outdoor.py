"""Second pass on the outdoor, rooftop, window and office scenes: weathering, real fixings, sky-matched light."""
from scenes import *
from mathutils import Matrix
FX=dict(noise=True,bump=True,rough=True,sky=True,leaves=True,puddles=True,haze=True,grade=True)
def aged(name,c1,c2,rough,bumps=(),scale=1.6,dirt=None,metal=0,rvar=.12,coat=0,stretch=(1,1,1)):
    """layered noise in colour, relief and roughness; dirt=(colour,z_low,z_high,amount) gathers towards the ground"""
    m=bpy.data.materials.get(name)
    if m: return m
    m=mat(name,c1,rough,metal,coat); nt=m.node_tree; b=nt.nodes['Principled BSDF']; N=nt.nodes.new; L=nt.links.new
    co=N('ShaderNodeTexCoord'); mp=N('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch; L(co.outputs['Object'],mp.inputs[0])
    def noi(s,d=6,dist=0): n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=s; n.inputs['Detail'].default_value=d; n.inputs['Distortion'].default_value=dist; L(mp.outputs[0],n.inputs['Vector']); return n.outputs[0]
    big=noi(scale,8,.4)
    r=N('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.34; r.color_ramp.elements[1].position=.68; r.color_ramp.elements[0].color=(*c1,1); r.color_ramp.elements[1].color=(*c2,1); L(big,r.inputs[0]); col=r.outputs[0]
    if dirt:
        dc,z0,z1,amt=dirt; sp=N('ShaderNodeSeparateXYZ'); L(co.outputs['Object'],sp.inputs[0]); mr=N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=z1; mr.inputs['From Max'].default_value=z0; L(sp.outputs[2],mr.inputs['Value'])
        st=N('ShaderNodeTexNoise'); mp2=N('ShaderNodeMapping'); mp2.inputs['Scale'].default_value=(16,16,1.4); L(co.outputs['Object'],mp2.inputs[0]); L(mp2.outputs[0],st.inputs['Vector']); st.inputs['Detail'].default_value=6
        mu=N('ShaderNodeMath'); mu.operation='MULTIPLY'; L(mr.outputs[0],mu.inputs[0]); L(st.outputs[0],mu.inputs[1]); m2=N('ShaderNodeMath'); m2.operation='MULTIPLY'; m2.inputs[1].default_value=amt*2; m2.use_clamp=True; L(mu.outputs[0],m2.inputs[0])
        mx=N('ShaderNodeMix'); mx.data_type='RGBA'; L(m2.outputs[0],mx.inputs['Factor']); 
        rg=[i for i in mx.inputs if i.type=='RGBA']; L(col,rg[0]); rg[1].default_value=(*dc,1); col=[o for o in mx.outputs if o.type=='RGBA'][0]
    if FX['noise']: L(col,b.inputs['Base Color'])
    if FX['rough']:
        mr=N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.3; mr.inputs['From Max'].default_value=.7; mr.inputs['To Min'].default_value=max(.03,rough-rvar); mr.inputs['To Max'].default_value=min(1,rough+rvar); L(noi(scale*5),mr.inputs['Value']); L(mr.outputs[0],b.inputs['Roughness'])
    prev=None
    for s,st,ds in (bumps if FX['bump'] else ()):
        bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=ds; L(noi(s),bp.inputs['Height'])
        if prev: L(prev,bp.inputs['Normal'])
        prev=bp.outputs[0]
    if prev: L(prev,b.inputs['Normal'])
    return m
def paint_unit(h):
    aged('odu',(.70,.70,.665),(.77,.77,.74),.42,((900,.05,.0004),(3,.12,.0015)),2.2,((.36,.29,.21),0,h*.62,.62),0,.10,.12)
    aged('blade',(.075,.078,.08),(.13,.125,.115),.5,((400,.05,.0004),),14)
def fixings(root,W,H,D,twin=False):
    """bolts, rating plate, side handle and service cover"""
    st=aged('steel',(.42,.42,.42),(.58,.57,.55),.36,(),30,None,.9); W,H,D=W/1e3,H/1e3,D/1e3
    zs=(.055,H-.065) if not twin else (.06,H*.485,H*.515,H-.07)
    for z in zs:
        for x in (-W/2+.022,W/2-.022):
            cyl('bolt',.0062,x,D+.0012,z,.0035,st,root,'y',6,.0006); cyl('wash',.0098,x,D+.0002,z,.0016,st,root,'y',24)
    lab=mat('label',(.72,.73,.73),.4); ink=mat('ink',(.05,.05,.06),.6)
    lx,lz=(W/2-.085,H-.15) if not twin else (-W/2+.11,H-.045)
    box('plate',lx-.045,lx+.045,D,D+.0008,lz-.028,lz+.028,lab,root,0)
    for i in range(5): box('pl',lx-.038,lx+random.uniform(.0,.036),D+.0008,D+.0011,lz+.016-i*.0085,lz+.0185-i*.0085,ink,root,0)
    dark=mat('cavity',(.018,.019,.020),.55)
    o=prism('handle',rounded_rect(.13,.045,.02),0,.0012,dark,root,0); o.rotation_euler=(0,0,-math.pi/2); o.location=(-W/2-.0004,-D*.5,H*.70)
def sunbeam(az,el,e,c,ang):
    l=bpy.data.lights.new('s','SUN'); l.energy=e; l.color=c; l.angle=math.radians(ang); o=bpy.data.objects.new('s',l); bpy.context.collection.objects.link(o)
    a,b=math.radians(az),math.radians(el); d=Vector((math.sin(a)*math.cos(b),math.cos(a)*math.cos(b),-math.sin(b))); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); return d
def leaf_mesh(m,L=.12):
    bm=bmesh.new(); w=L*.24
    bm.faces.new([bm.verts.new(p) for p in ((0,0,0),(L*.3,w,.004),(L*.65,w*.85,.002),(L,0,-.012),(L*.65,-w*.85,.002),(L*.3,-w,.004))]); o=add('leafm',bm,m); o.location=(0,60,-20); return o.data
def leaves(m,centre,spread,n,L=.12,seed=5):
    """foliage; as an off-screen branch it dapples the sun"""
    rnd=random.Random(seed); ms=[leaf_mesh(x,L) for x in (m if isinstance(m,list) else [m])]
    hubs=[Vector([centre[k]+rnd.gauss(0,spread[k]) for k in range(3)]) for _ in range(max(6,n//26))]
    for i in range(n):
        h=rnd.choice(hubs); o=bpy.data.objects.new('lf',rnd.choice(ms)); bpy.context.collection.objects.link(o); o.location=h+Vector([rnd.gauss(0,L*1.7) for _ in range(3)]); o.rotation_euler=[rnd.uniform(-1.2,1.2),rnd.uniform(-1.2,1.2),rnd.uniform(0,6.28)]; f=rnd.uniform(.6,1.35); o.scale=(f,f,f)
def sky(zen,hor,strength,low=None):
    nt=bpy.context.scene.world.node_tree; N=nt.nodes.new; g=N('ShaderNodeValToRGB'); t=N('ShaderNodeTexCoord'); s=N('ShaderNodeSeparateXYZ'); nt.links.new(t.outputs['Generated'],s.inputs[0]); nt.links.new(s.outputs[2],g.inputs[0]); nt.links.new(g.outputs[0],nt.nodes['Background'].inputs[0])
    e=g.color_ramp.elements; e[0].position=0; e[0].color=(*(low or hor),1); e[1].position=.62; e[1].color=(*zen,1); n=e.new(.10); n.color=(*hor,1); nt.nodes['Background'].inputs[1].default_value=strength
def soft(loc,tgt,size,p,c=(1,1,1),sy=None): o=area(loc,tgt,size,p,c,sy); o.visible_camera=False; return o

def heat3():
    random.seed(2); paint_unit(.64)
    w=aged('stucco',(.60,.285,.135),(.74,.385,.20),.95,((1.3,.35,.02),(22,.55,.007),(95,.45,.003),(330,.3,.001)),1.1,((.36,.17,.09),-.1,.75,.55),0,.05)
    box('wall',-6,6,-.2,0,-.1,5,w,None,0); box('floor',-6,6,0,6,-.1,0,aged('ground',(.42,.33,.25),(.58,.47,.37),.93,((4,.4,.02),(60,.5,.006)),1.4),None,0); box('kerb',-6,6,0,.045,0,.12,aged('kerb',(.44,.36,.30),(.56,.47,.40),.9,((40,.4,.004),)),None,.008)
    r=outdoor(800,640,298); r.location=(-.15,-.16,.62); fixings(r,800,640,298)
    br=aged('bracket',(.055,.055,.055),(.16,.10,.065),.55,((60,.3,.002),),18,None,.4); st=bpy.data.materials['steel']
    for s in (-1,1):
        x=-.15+s*.27; box('br',x-.02,x+.02,.004,.50,.572,.602,br,None,.003); box('br2',x-.02,x+.02,.0,.006,.20,.602,br,None,.002); tube([(x,-.012,.26),(x,-.20,.41),(x,-.40,.572)],.010,br)
        for z in (.24,.50): cyl('b',.011,x,.0095,z,.009,st,None,'y',6,.001)
        for d in (.20,.42): cyl('b',.010,x,d,.608,.012,st,None,'z',6,.001)
        for d in (.20,.42): box('rub',x-.026,x+.026,d-.03,d+.03,.602,.622,mat('rubber',(.02,.02,.02),.9),None,.004)
    ins=aged('ins',(.62,.60,.55),(.76,.74,.69),.86,((55,.5,.004),(9,.4,.006)),9)
    tube([(.245,-.25,.80),(.36,-.245,.795),(.475,-.16,.84),(.512,-.055,.99),(.515,-.037,1.2),(.513,-.036,1.7),(.516,-.036,2.5),(.514,-.036,3.6)],.021,ins); tube([(.245,-.25,.735),(.38,-.245,.725),(.53,-.15,.79),(.572,-.045,.99),(.574,-.028,1.2),(.572,-.027,1.7),(.575,-.027,2.5),(.573,-.027,3.6)],.0125,ins)
    tube([(.245,-.22,.70),(.42,-.20,.665),(.60,-.07,.72),(.617,-.015,.95),(.616,-.012,1.5),(.617,-.012,3.6)],.0052,mat('cable',(.02,.02,.022),.5))
    for z in (1.18,1.72,2.26): box('clip',.482,.632,.004,.062,z,z+.02,st,None,.003); 
    for z in (.98,1.45,1.9): cyl('tape',.0225,.5145,.037,z,.05,mat('tape',(.80,.79,.76),.35),None,'z',32)
    d=sunbeam(40,46,8.6,(1,.80,.55),.95); sky((.20,.40,.86),(.74,.80,.88),.62)
    if FX['leaves']: leaves(mat('shade',(.03,.05,.02),.8),Vector((1.75,0,2.25))-d*3.6,(.50,.45,.34),250,.17,8)
    bpy.context.scene.view_settings.exposure=-.12; camera((.9,-4.3,1.25),(.1,0,1.05),45)

def roof3():
    random.seed(6); paint_unit(1.65)
    fl=aged('slab',(.25,.24,.235),(.40,.385,.37),.86,((.9,.25,.02),(16,.4,.005),(120,.4,.0016)),.55,None,0,.08)
    if FX['puddles']:   # shallow standing water: dark, flat and mirror-smooth where the slab dips
        nt=fl.node_tree; b=nt.nodes['Principled BSDF']; N=nt.nodes.new; L=nt.links.new; c=N('ShaderNodeTexCoord'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.42; n.inputs['Detail'].default_value=5; mp=N('ShaderNodeMapping'); mp.inputs['Location'].default_value=(4.6,2.2,0); L(c.outputs['Object'],mp.inputs[0]); L(mp.outputs[0],n.inputs['Vector'])
        k=N('ShaderNodeMapRange'); k.inputs['From Min'].default_value=.535; k.inputs['From Max'].default_value=.585; L(n.outputs[0],k.inputs['Value'])
        def mixv(sock,val,isc):
            src=b.inputs[sock].links[0].from_socket; m=N('ShaderNodeMix'); m.data_type='RGBA' if isc else 'FLOAT'; L(k.outputs[0],m.inputs['Factor']); t='RGBA' if isc else 'VALUE'; i=[q for q in m.inputs if q.type==t and q.name!='Factor']; L(src,i[0]); i[1].default_value=val; L([o for o in m.outputs if o.type==t][0],b.inputs[sock])
        mixv('Base Color',(.055,.052,.052,1),True); mixv('Roughness',.035,False)
        nrm=b.inputs['Normal'].links[0].from_socket; geo=N('ShaderNodeNewGeometry'); mv=N('ShaderNodeMix'); mv.data_type='VECTOR'; L(k.outputs[0],mv.inputs['Factor']); i=[q for q in mv.inputs if q.type=='VECTOR' and q.name in('A','B')]; L(nrm,i[0]); L(geo.outputs['Normal'],i[1]); L([o for o in mv.outputs if o.type=='VECTOR'][0],b.inputs['Normal'])
    box('floor',-16,16,-3,16,-.1,0,fl,None,0); jt=mat('joint',(.05,.048,.045),.8)
    for x in np.arange(-9,10,3.0): box('jt',x-.007,x+.007,-3,16,-.001,.0012,jt,None,0)
    for y in (-1.6,1.4,4.4): box('jt',-16,16,y-.007,y+.007,-.001,.0014,jt,None,0)
    pw=aged('parapet',(.43,.38,.345),(.56,.505,.46),.93,((2,.3,.015),(30,.5,.005),(140,.4,.0018)),1.3,((.20,.17,.15),.0,.75,.6)); box('par',-16,16,-3.2,-3.0,0,.98,pw,None,.006); box('cope',-16,16,-3.27,-2.94,.98,1.05,aged('cope',(.50,.46,.43),(.62,.58,.54),.85,((30,.4,.004),),2),None,.012)
    pl=aged('plinth',(.20,.195,.19),(.31,.30,.29),.9,((12,.5,.006),(90,.4,.002)),3)
    for i in range(4):
        x=-1.8+i*1.14; r=outdoor(1050,1650,420,2); r.location=(x,0,.15); fixings(r,1050,1650,420,True)
        for s in (-1,1): box('plinth',x+s*.35-.09,x+s*.35+.09,-.10,.53,0,.105,pl,None,.012); box('pad',x+s*.35-.07,x+s*.35+.07,-.05,.48,.105,.13,mat('rubber',(.02,.02,.02),.9),None,.005)
    ins=aged('lag',(.30,.31,.32),(.42,.43,.44),.42,((7,.3,.004),),6,None,.75); st=bpy.data.materials['steel']
    for k in range(3): cyl('pipe',[.038,.028,.028][k],4.9,.22+k*.095,.34,5.2,ins,None,'x',40)
    for x in (2.7,4.0,5.4,6.8): box('sup',x-.02,x+.02,.12,.50,.0,.305,st,None,.003); box('sup2',x-.03,x+.03,.10,.52,.29,.305,st,None,.002)
    for k in range(3): tube([(2.02,-.22-k*.095,.62-k*.06),(2.16,-.22-k*.095,.60-k*.06),(2.22,-.22-k*.095,.45),(2.32,-.22-k*.095,.34)],[.038,.028,.028][k],ins)
    hz=(.74,.47,.40)
    rnd=random.Random(11); wl=mat('lit',(1,.7,.4),1,emit=(1,.62,.30),es=1.15)
    for lay,(y,n,base,f) in enumerate(((22,9,2.2,.30),(38,13,4.6,.55),(64,18,8.0,.76))):
        if not FX['haze']: f=0
        bc=tuple((.13,.115,.13)[k]*(1-f)+hz[k]*f*.62 for k in range(3)); cm=aged('city%d'%lay,tuple(c*.88 for c in bc),bc,.95,(),.3)
        for i in range(n):
            w=rnd.uniform(1.8,4.2)*(1+lay*.35); x=(-1+2*i/(n-1))*y*.62+rnd.uniform(-1,1); h=rnd.uniform(.5,1.35)*base; y0=y; y=y+(i%5)*.31+rnd.uniform(0,.2); box('city',x-w/2,x+w/2,-y-3,-y,-6,h,cm,None,0)
            if rnd.random()<.5: box('tank',x-.4,x+.3,-y-1.6,-y-.8,h,h+.7,cm,None,0)
            if lay<2:
                for zz in np.arange(-.5,h-.4,.62):
                    for xx in np.arange(x-w/2+.25,x+w/2-.3,.55):
                        q=rnd.random()
                        if q<.10: box('w',xx,xx+.26,-y,-y+.01,zz,zz+.34,wl,None,0)
                        elif q<.75: box('w',xx,xx+.26,-y,-y+.01,zz,zz+.34,aged('pane%d'%lay,tuple(c*.62 for c in bc),tuple(c*.8 for c in bc),.3,(),1),None,0)
            y=y0
    sky((.085,.15,.34),(.86,.44,.33),1.0,(1,.47,.22)); sunbeam(58,13,4.2,(1,.56,.27),.9); soft((-5,-5.5,3.4),(0,0,.9),3,95,(.52,.68,1))
    bpy.context.scene.view_settings.exposure=.10; camera((-3.6,-6.4,1.15),(.15,0,1.0),36)

def window3():
    random.seed(4); H=3
    wm=aged('wallpaint',(.47,.50,.44),(.53,.56,.50),.88,((1.1,.25,.012),(38,.30,.003),(260,.35,.0012)),1.0,((.36,.36,.31),-.1,1.1,.22),0,.06)
    for a in ((-4,-.9,-.1,H),(.9,4,-.1,H),(-.9,.9,-.1,.95),(-.9,.9,2.45,H)): box('wl',a[0],a[1],-.2,0,a[2],a[3],wm,None,0)
    box('floor',-4,4,0,7,-.1,0,wood('oak',(.33,.21,.12),(.50,.35,.21)),None,0)
    box('back',-4,4,7,7.1,0,H,mat('b',(.5,.48,.44),.9),None,0); box('ceil',-4,4,-.2,7,H,H+.1,mat('c',(.7,.7,.68),.9),None,0)
    fr=wood('teak',(.13,.058,.026),(.27,.13,.06),.38,(12,12,1.2)); fh=wood('teakh',(.13,.058,.026),(.27,.13,.06),.38,(1.2,12,12))
    for m in (fr,fh): 
        nt=m.node_tree; b=nt.nodes['Principled BSDF']; n=[x for x in nt.nodes if x.type=='TEX_NOISE'][0]; bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.0012; nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal']); b.inputs['Coat Weight'].default_value=.25
    for q,(a,m) in enumerate((((-.9,-.84,.95,2.45),fr),((.84,.9,.95,2.45),fr),((-.9,.9,.95,1.01),fh),((-.9,.9,2.39,2.45),fh),((-.9,.9,1.45,1.50),fh),((-.36,-.33,.95,1.5),fr),((.33,.36,.95,1.5),fr),((-.02,.02,1.5,2.42),fr))): box('fr',a[0]+q*.0007,a[1]+q*.0007,-.09-q*.0011,.03+q*.0011,a[2]+q*.0006,a[3]+q*.0006,m,None,.004)
    box('sill',-.98,.98,.0,.085,.915,.952,fh,None,.006)
    w=window_unit(); w.location=(0,.30,1.012); gk=mat('gasket',(.03,.03,.03),.9)
    for a in ((-.332,.332,1.444,1.452),(-.334,-.327,1.01,1.45),(.327,.334,1.01,1.45)): box('gk',a[0],a[1],-.02,.034,a[2],a[3],gk,None,.001)
    # supply cable to a switched socket, the way these units are actually wired
    cb=mat('cable',(.045,.045,.05),.45); tube([(.30,-.06,1.03),(.36,-.095,.985),(.50,-.055,.93),(.80,-.022,.90),(1.06,-.02,.985),(1.17,-.05,1.12)],.0058,cb)
    sw=mat('socket',(.80,.79,.74),.35,0,.2); prism('sock',rounded_rect(.15,.09,.008),0,.012,sw,None,.003).location=(1.17,0,1.16); prism('plug',rounded_rect(.045,.048,.010),.012,.050,mat('plug',(.06,.06,.065),.45),None,.004).location=(1.145,0,1.155); prism('rk',rounded_rect(.02,.032,.003),.012,.017,sw,None,.001).location=(1.215,0,1.16)
    gl=[mat('leaf%d'%k,c,.45) for k,c in enumerate(((.06,.13,.03),(.12,.21,.045),(.20,.29,.06),(.05,.10,.035)))]
    for m in gl: b=m.node_tree.nodes['Principled BSDF']; b.inputs['Subsurface Weight'].default_value=.0; b.inputs['Transmission Weight'].default_value=.0; b.inputs['Emission Color'].default_value=(.30,.45,.08,1); b.inputs['Emission Strength'].default_value=.10
    bark=aged('bark',(.10,.07,.05),(.17,.13,.10),.95,((14,.6,.02),),5)
    for x,y,s in ((-1.9,3.6,1),(1.7,4.4,1.1),(.3,7,1.3)): 
        tube([(x,y,-3),(x+.08,y,0),(x-.05,y+.1,1.6),(x+.25,y,2.8)],.085*s,bark); leaves(gl,(x+.1,y,1.9),(.95*s,.6,.75*s),1500,.17*s,int(x*10)+40)
    leaves(gl,(0,5.6,.15),(2.6,.7,.30),1700,.18,77); box('far',-14,14,-24,-23,-4,2.0,aged('farwall',(.52,.50,.47),(.62,.60,.56),.95,(),.4),None,0); box('lawn',-20,20,-26,-.3,-3.1,-3,mat('lawn',(.10,.17,.05),.95),None,0)
    w2=wood('wal',(.10,.052,.026),(.22,.125,.065),.36,(1.2,13,13)); w2.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.2; box('desk',-1.2,1.2,.10,.72,.70,.74,w2,None,.005)
    for a in (-1.12,1.07): box('dl',a,a+.05,.14,.68,0,.70,w2,None,.004)
    pc=tactile(mat('porc',(.74,.73,.69),.22,0,.4),600,.05,.04); o=lathe('cup',[(0,0),(.034,0),(.040,.012),(.042,.09),(.040,.093),(.037,.09),(.034,.014),(0,.012)],-.55,.42,.74,pc); tube([(-.51,-.42,.815),(-.478,-.42,.812),(-.472,-.42,.785),(-.512,-.42,.765)],.0048,pc)
    for i,c in enumerate(((.38,.05,.03),(.62,.60,.53),(.10,.15,.19))):
        z=.74+i*.028; box('bk',-.99+i*.012,-.70-i*.014,.29+i*.01,.51,z,z+.027,tactile(mat('bk%d'%i,c,.6),500,.12,.05),None,.0015); box('pg',-.985+i*.012,-.6985-i*.014,.292+i*.01,.5115,z+.003,z+.024,mat('pages',(.74,.70,.60),.9),None,0)
    box('nb',.18,.42,.34,.53,.74,.750,tactile(mat('nb',(.055,.06,.065),.6),700,.1,.05),None,.002); cyl('pen',.0042,.50,.44,.7445,.14,mat('pen',(.45,.05,.03),.25,0,.5),None,'x',20).rotation_euler=(0,math.pi/2,.5)
    sky((.30,.52,.92),(.86,.92,1),1.15); sunbeam(148,40,5.2,(1,.83,.60),.7); soft((0,1.2,1.75),(0,-3,1.0),1.7,46,(.86,.94,1),1.4); soft((-2.8,-4.2,2.4),(.1,0,1.2),2.2,52,(1,.93,.84))
    bpy.context.scene.view_settings.exposure=.18
    c=camera((-1.0,-3.7,1.66),(.05,0,1.42),46); c.data.dof.use_dof=True; c.data.dof.focus_distance=3.42; c.data.dof.aperture_fstop=.55

def office3():
    random.seed(5); W,D,H=6.0,10,2.9
    cp=aged('carpet',(.115,.125,.135),(.165,.175,.185),.97,((260,.9,.004),(40,.4,.004)),2.4,None,0,.02); box('floor',-W,W,0,D,-.1,0,cp,None,0); jt=mat('cjoint',(.07,.075,.08),1)
    for x in np.arange(-6,6.1,.5): box('cj',x-.0015,x+.0015,0,D,-.001,.0008,jt,None,0)
    for y in np.arange(0,10,.5): box('cj',-W,W,y-.0015,y+.0015,-.001,.0009,jt,None,0)
    side=aged('sidewall',(.55,.56,.555),(.62,.63,.62),.9,((1.2,.2,.01),(60,.3,.002),(300,.3,.001)),1); box('wr',W,W+.1,0,D,0,H,side,None,0); box('wl',-W-.1,-W,0,D,0,H,side,None,0); box('wb',-W,W,D,D+.1,0,H,side,None,0)
    ti=aged('tile',(.70,.70,.685),(.76,.76,.745),.95,((190,.7,.0022),(30,.25,.002)),3,None,0,.03); bar=mat('tbar',(.66,.67,.67),.45); box('ceil',-W,W,0,D,H,H+.05,ti,None,0)
    for x in np.arange(-6.0,6.1,.6): box('tb',x-.012,x+.012,0,D,H-.006,H+.002,bar,None,.001)
    for y in np.arange(.2,10,.6): box('tb',-W,W,y-.012,y+.012,H-.0062,H+.002,bar,None,.001)
    for x,d in ((-1.8,2.6),(1.8,2.6),(-1.8,5.6),(1.8,5.6)): c=cassette(); c.rotation_euler=(math.radians(90),0,0); c.location=(x,-d,H+.287)
    lp=mat('panel_l',(1,1,1),1,emit=(1,.93,.84),es=7)
    for x in (0,-3.6,3.6):
        for d in (2.6,5.6): box('lp',x-.28,x+.28,d-.28,d+.28,H-.008,H-.004,lp,None,0)
    for x,d in ((0,4.1),(3.6,4.1)): cyl('spr',.018,x,d,H-.02,.035,bpy.data.materials.get('steel') or aged('steel',(.42,.42,.42),(.58,.57,.55),.36,(),30,None,.9),None,'z',20)
    # window wall: sill, mullions, reveals, and an actual view
    mu=aged('mull',(.10,.105,.11),(.14,.145,.15),.42,((300,.05,.0005),),8,None,.3); box('sill',-W,W,-.18,.02,0,.42,side,None,0); box('sillt',-W,W,-.18,.05,.42,.445,mat('sillt',(.62,.62,.60),.35),None,.004); box('head',-W,W,-.18,.02,2.62,H,side,None,0)
    for x in np.arange(-6,6.1,1.5): box('mu',x-.03,x+.03,-.12,-.03,.44,2.63,mu,None,.004)
    for z in (.44,2.60): box('mu',-W,W,-.12,-.03,z,z+.05,mu,None,.004)
    rnd=random.Random(3)
    for lay,(y,n,base,f) in enumerate(((26,8,1.9,.60),(44,12,4.4,.76),(74,15,8.5,.88))):
        hz=(.72,.80,.88); bc=tuple((.30,.32,.34)[k]*(1-f)+hz[k]*f for k in range(3)); cm=aged('bld%d'%lay,tuple(c*.92 for c in bc),bc,.9,(),.3); pn=mat('bpn%d'%lay,tuple(c*.86 for c in bc),.5)
        for i in range(n):
            w=rnd.uniform(2.2,4.4)*(1+lay*.4); x=(-1+2*i/(n-1))*y*.8+rnd.uniform(-1,1); h=rnd.uniform(.35,1.2)*base; y0=y; y=y+(i%5)*.43+rnd.uniform(0,.3); box('b',x-w/2,x+w/2,-y-4,-y,-12,h,cm,None,0)
            for zz in np.arange(-4,h-.4,.75+lay*.3): box('bw',x-w/2+.15,x+w/2-.15,-y,-y+.01,zz,zz+.38+lay*.15,pn,None,0)
            y=y0
    ash=wood('ash',(.36,.24,.14),(.54,.40,.26),.34,(1.0,13,13)); ash.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.18; prism('table',[(x,y) for x,y in rounded_rect(3.8,1.2,.10)],-.018,.018,ash,None,.004).rotation_euler=(math.pi/2,0,0); bpy.data.objects['table'].location=(0,-3.3,.745)
    blk=aged('blk',(.022,.022,.024),(.04,.04,.042),.42,((300,.05,.0005),),9,None,.5)
    for x in (-1.45,1.45): 
        box('lg',x-.03,x+.03,2.85,3.75,0,.03,blk,None,.004); box('lg',x-.03,x+.03,2.85,3.75,.70,.727,blk,None,.004)
        for d in (2.88,3.72): box('lg',x-.03,x+.03,d-.03,d+.03,.03,.70,blk,None,.004)
    fb=aged('seatfab',(.33,.040,.024),(.44,.062,.036),.95,((420,.9,.0012),(60,.2,.002)),5,None,0,.03)
    for x in (-1.3,-.45,.4,1.25):
        for d,s in ((2.32,1),(4.28,-1)):
            x+=random.uniform(-.03,.03); q=bpy.data.objects.new('ch',None); bpy.context.collection.objects.link(q); q.location=(x,-d,0); q.rotation_euler=(0,0,random.uniform(-.10,.10)+(0 if s==1 else math.pi))
            o=cushion(0,.02,.455,.46,.46,.075,fb,(90,0,0)); o.parent=q; o=cushion(0,-.215,.70,.44,.36,.06,fb,(-9,0,0)); o.parent=q
            for a in (-.19,.19):
                for t in (tube([(a,.17,.43),(a*1.12,.235,0)],.0095,blk),tube([(a,-.18,.43),(a*1.12,-.21,0)],.0095,blk),tube([(a*.8,.15,.43),(a*.8,.225,.52),(a*.8,.245,.66)],.0095,blk)): t.parent=q
    al=mat('alu2',(.55,.56,.57),.32,.9)
    for x,d,rz in ((-1.28,2.92,.06),(.42,2.95,-.09),(-.42,3.66,3.2)):
        e=bpy.data.objects.new('lt',None); bpy.context.collection.objects.link(e); e.location=(x,-d,.764); e.rotation_euler=(0,0,rz+math.pi)
        box('kb',-.155,.155,-.11,.11,0,.012,al,e,.004); s=box('sc',-.155,.155,-.004,.004,0,.215,al,e,.003); s.location=(0,.11,.010); s.rotation_euler=(math.radians(-16),0,0)
    for x,d in ((-.85,3.05),(.95,3.5),(.05,3.0)): lathe('glass',[(0,.004),(.030,.004),(.034,.11),(.036,.11),(.031,0),(0,0)],x,d,.764,mat('glassm',(.95,.98,1),.03,trans=1.0))
    for x,d,r in ((1.35,3.05,.1),(-.75,3.5,-.2),(1.30,3.08,.22)): o=box('pp',-.105,.105,-.148,.148,0,.0015,mat('paper',(.78,.78,.76),.9),None,0); o.location=(x,-d,.7645+r*.002); o.rotation_euler=(0,0,r)
    sky((.36,.56,.90),(.88,.93,.98),1.5); soft((0,.25,1.55),(0,-6,.9),11.5,300,(.90,.95,1),2.0); soft((0,-7.5,1.2),(0,-4,2.9),6,130,(1,.95,.88)); sunbeam(152,34,3.4,(1,.86,.66),.8)
    bpy.context.scene.view_settings.exposure=.12; camera((-2.5,-8.0,1.30),(.25,-3.3,1.98),32)
S3=dict(heat=heat3,roof=roof3,windowac=window3,office=office3)
if __name__=='__main__':
    n,w,h,sm=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); reset(); finishes(); S3[n](); render(n if w>1000 else 't3-'+n,w,h,sm); print('DONE',n)
