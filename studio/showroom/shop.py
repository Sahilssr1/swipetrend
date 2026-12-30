"""The Swipetrend store in Patna, rebuilt from its own photographs. Metres; +y is away from the AC wall, +x is the glass front."""
import sys,os; SHOP=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(SHOP,'..'))
import split2 as S2
from split2 import *
from scenes_outdoor import aged, cushion, tube, lathe, leaves, soft, sky, fixings, paint_unit
import lib, random
random.seed(8); M=mat
def fast_finish(ob,bevel=0,seg=3,ang=35):
    # same look as lib.finish, without re-evaluating the whole scene for every part
    me=ob.data
    if bevel:
        bm=bmesh.new(); bm.from_mesh(me); a=math.radians(ang); es=[e for e in bm.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>a]
        if es: bmesh.ops.bevel(bm,geom=es,offset=bevel,offset_type='OFFSET',segments=min(seg,2) if bevel<.004 else seg,profile=.5,affect='EDGES',clamp_overlap=True)
        bm.to_mesh(me); bm.free()
    me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(38)); return ob
lib.finish=fast_finish
W0,E0,S0,N0,HT=-4.3,4.3,-4.2,4.8,2.85
def grp(n,loc,rz=0,par=None):
    o=bpy.data.objects.new(n,None); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(0,0,math.radians(rz)); o.parent=par; return o
FN={}
def txt(s,size,x,d,z,m,par,font='hit',rot=0,ext=.0006,align='CENTER',tilt=0):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.align_x=align; c.align_y='CENTER'; c.extrude=ext; c.font=FN.setdefault(font,bpy.data.fonts.load(f'{SHOP}/{font}.ttf')); c.materials.append(m)
    o=bpy.data.objects.new('txt',c); bpy.context.collection.objects.link(o); o.parent=par; o.location=(x,-d,z); o.rotation_euler=(math.pi/2+tilt,0,0)
    if rot: o.rotation_mode='QUATERNION'; o.rotation_quaternion=(Matrix.Rotation(-math.radians(rot),4,'Y')@Matrix.Rotation(math.pi/2,4,'X')).to_quaternion()
    return o
from mathutils import Matrix
def pic(name,rough=.35,emit=0,coat=.0):
    k='pic_'+name+('_l' if emit else ''); m=bpy.data.materials.get(k)
    if m: return m
    m=img_mat(k,f'{SHOP}/tex/{name}.webp',rough,0,coat)
    if emit:
        nt=m.node_tree; t=[n for n in nt.nodes if n.type=='TEX_IMAGE'][0]; b=nt.nodes['Principled BSDF']; nt.links.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    return m
def quad(m,x,z,w,h,d,par,tilt=0):
    bm=bmesh.new(); v=[bm.verts.new(p) for p in ((-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2))]; f=bm.faces.new(v); uv=bm.loops.layers.uv.new('UVMap')
    for l,c in zip(f.loops,((0,0),(1,0),(1,1),(0,1))): l[uv].uv=c
    me=bpy.data.meshes.new('q'); bm.to_mesh(me); bm.free(); me.materials.append(m); o=bpy.data.objects.new('q',me); bpy.context.collection.objects.link(o); o.parent=par; o.location=(x,-d,z); o.rotation_euler=(tilt,0,0); return o
def board(name,x,z,w,h,d,par,emit=0,pins=True,t=.008):
    box('bd',x-w/2,x+w/2,d,d+t,z-h/2,z+h/2,M('bdedge',(.75,.75,.75),.3),par,.001); quad(pic(name,.28,emit,.3),x,z,w,h,d+t+.0006,par)
    if pins:
        for a in (-1,1):
            for b in (-1,1): cyl('pin',.008,x+a*(w/2-.022),d+t+.004,z+b*(h/2-.022),.008,M('chrome',(.75,.75,.76),.15,1),par,'y',16)
def ac(par,x,z,w=950,fin='white',strip=None,top=False,wave=False,throw=False,sumo=False,d0=.012):
    h,dp=(280,222) if w==780 else (294,250 if w==1050 else 230); r=S2.split2(w,h,dp,fin,0 if fin=='white' else 8,None); r.parent=par; r.location=(x,-d0,z-h/2000)
    gold=M('goldtrim',(.56,.40,.17),.28,.9)
    if fin=='white':
        for o in r.children:
            if o.name.startswith('accent'): o.data.materials[0]=gold
    D=dp/1e3+d0; H=h/1e3; W=w/1e3; f=D+.0022
    quad(pic('bee',.4),x+W/2-.10,z+.012,.066,.128,f,par)
    if strip: quad(pic(strip,.3),x-.02,z+.045,.46,.112,f,par)
    if wave: quad(pic('wave',.35),x-W/2+.038,z+.02,.055,.16,f,par)
    if sumo: quad(pic('sumo',.35),x-W/2+.09,z+.02,.16,.17,f+.001,par)
    txt('HITACHI',.014,x+.03,f,z-.055,M('logoink',(.20,.20,.21),.4),par,ext=.0001)
    quad(pic('tag',.35),x+W/2+.045,z-.01,.085,.16,D*.75,par)
    if top: box('tp',x-W/2+.12,x+W/2-.16,D*.35,D*.35+.004,z+H/2,z+H/2+.075,M('card',(.8,.8,.8),.5),par,0); quad(pic('topper',.4),x-.02,z+H/2+.0375,W-.28,.075,D*.35+.0046,par)
    if throw: quad(pic('throw',.4),x,z-H/2-.022,W*.72,.055,D*.72,par)
    HOT.append(par.matrix_world@Vector((x,-D,z)) if False else (par,x,D,z)); return r
HOT=[]
def lit(n,c,e): return mat(n,(1,1,1),1,emit=c,es=e)

def cutout(m,x,z,w,h,d,par):
    # festival tag: scalloped card, not a rectangle
    pts=[(-.5,0),(-.40,.13),(-.40,.36),(-.27,.42),(-.16,.5),(.16,.5),(.27,.42),(.40,.36),(.40,.13),(.5,0),(.40,-.13),(.40,-.36),(.27,-.42),(.16,-.5),(-.16,-.5),(-.27,-.42),(-.40,-.36),(-.40,-.13)]
    bm=bmesh.new(); vs=[bm.verts.new((a*w,0,b*h)) for a,b in pts]; f=bm.faces.new(vs[::-1]); uv=bm.loops.layers.uv.new('UVMap')
    for l in f.loops: l[uv].uv=(l.vert.co.x/w+.5,l.vert.co.z/h+.5)
    bm.normal_update()
    if f.normal.y>0: f.normal_flip()
    me=bpy.data.meshes.new('c'); bm.to_mesh(me); bm.free(); me.materials.append(m); o=bpy.data.objects.new('c',me); bpy.context.collection.objects.link(o); o.parent=par; o.location=(x,-d,z); return o
def bucket(par,m):
    # one-piece upholstered shell with six buttons
    prof=[(.25,.425,.235),(.20,.452,.250),(.06,.446,.255),(-.08,.440,.252),(-.165,.462,.248),(-.205,.530,.246),(-.228,.62,.252),(-.252,.72,.250),(-.276,.81,.228),(-.296,.875,.185),(-.300,.905,.13)]
    P=[]; n=len(prof); 
    for i in range(41):
        t=i/40*(n-1); k=min(int(t),n-2); f=t-k; q0,q1,q2,q3=(prof[max(0,min(n-1,k+e))] for e in (-1,0,1,2)); P.append(tuple(.5*(2*q1[q]+(q2[q]-q0[q])*f+(2*q0[q]-5*q1[q]+4*q2[q]-q3[q])*f*f+(3*q1[q]-q0[q]-3*q2[q]+q3[q])*f**3) for q in range(3)))
    btn=[(-.45,28),(.45,28),(0,28),(-.42,33.5),(.42,33.5),(0,33.5),(-.4,9),(.4,9),(0,9)]
    def surf(off):
        rows=[]
        for i,(y,z,w) in enumerate(P):
            a=P[max(i-1,0)];b=P[min(i+1,40)]; ty,tz=b[0]-a[0],b[1]-a[1]; L=math.hypot(ty,tz) or 1; ny,nz=-tz/L,ty/L
            if nz<0 and i<16: ny,nz=-ny,-nz
            if i>=16 and ny<0: ny,nz=-ny,-nz
            row=[]
            for j in range(25):
                u=j/12-1; e=.030*(1-abs(u)**5)*(1-(abs(i-20)/20)**8); puff=e+.052*u*u
                dim=sum(.020*math.exp(-(((u-bu)*w/.026)**2+((i-bi)*.030/.026)**2)) for bu,bi in btn); wr=.0025*noise.noise(Vector((u*4,i*.35,3)))
                o=(puff-dim+wr) if off>0 else (.052*u*u-.030); row.append((u*w,y+ny*o,z+nz*o))
            rows.append(row)
        return rows
    bm=bmesh.new(); A=[[bm.verts.new(p) for p in r] for r in surf(1)]; B=[[bm.verts.new(p) for p in r] for r in surf(-1)]
    for i in range(40):
        for j in range(24): bm.faces.new((A[i][j],A[i][j+1],A[i+1][j+1],A[i+1][j])); bm.faces.new((B[i][j],B[i+1][j],B[i+1][j+1],B[i][j+1]))
    for i in range(40): bm.faces.new((A[i][0],A[i+1][0],B[i+1][0],B[i][0])); bm.faces.new((A[i][24],B[i][24],B[i+1][24],A[i+1][24]))
    for j in range(24): bm.faces.new((A[0][j],B[0][j],B[0][j+1],A[0][j+1])); bm.faces.new((A[40][j],A[40][j+1],B[40][j+1],B[40][j]))
    o=add('bucket',bm,m,par); o.data.shade_smooth(); o.data.set_sharp_from_angle(angle=math.radians(180)); sb=o.modifiers.new('s','SUBSURF'); sb.levels=sb.render_levels=2; return o
def shell():
    tl=M('tile',(.80,.80,.785),.07,0,.6); nt=tl.node_tree; b=nt.nodes['Principled BSDF']; N=nt.nodes.new; L=nt.links.new
    co=N('ShaderNodeTexCoord'); br=N('ShaderNodeTexBrick'); br.offset=0; br.inputs['Scale'].default_value=1; br.inputs['Brick Width'].default_value=.8; br.inputs['Row Height'].default_value=.8; br.inputs['Mortar Size'].default_value=.0022; br.inputs['Color1'].default_value=(.80,.80,.785,1); br.inputs['Color2'].default_value=(.77,.77,.755,1); br.inputs['Mortar'].default_value=(.42,.41,.39,1); L(co.outputs['Object'],br.inputs['Vector']); L(br.outputs['Color'],b.inputs['Base Color'])
    n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.3; mr=N('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.035; mr.inputs['To Max'].default_value=.13; L(co.outputs['Object'],n.inputs['Vector']); L(n.outputs[0],mr.inputs['Value']); L(mr.outputs[0],b.inputs['Roughness'])
    box('floor',W0,E0,-N0,-S0,-.1,0,tl,None,0)
    wm=aged('wallw',(.74,.735,.72),(.79,.785,.77),.85,((40,.15,.002),),1.2,None,0,.05); cm=aged('ceilw',(.76,.76,.755),(.80,.80,.795),.92,((30,.12,.002),),.8,None,0,.03)
    box('ceil',W0,E0,-N0,-S0,HT,HT+.1,cm,None,0); box('wN',W0,E0,-N0-.1,-N0,0,HT,wm,None,0); box('wS',W0,E0,-S0,-S0+.1,0,HT,wm,None,0); box('wW',W0-.1,W0,-N0,-S0,0,HT,wm,None,0)
    sk=M('skirtg',(.55,.54,.52),.3); box('sk',W0,E0,-S0-.012,-S0,0,.09,sk,None,.002); box('sk',W0,W0+.012,-N0,-S0,0,.09,sk,None,.002)
    ring=M('ringw',(.85,.85,.85),.35); em=lit('led',(1,.985,.95),14)
    for i,x in enumerate((-3.5,-1.9,-.3,1.3,2.9)):
        for j,y in enumerate((-3.4,-1.9,-.4,1.1,2.6,4.1)):
            if (abs(x+.3)<.1 and y==1.1) or (y>4 and x<-1): continue
            cyl('ring',.095,x,-y,HT-.004,.010,ring,None,'z',40); cyl('led',.080,x,-y,HT-.011,.004,em,None,'z',40)
            l=bpy.data.lights.new('dl','AREA'); l.shape='DISK'; l.size=.16; l.energy=6.6; l.color=(1,.975,.93); l.spread=math.radians(150); o=bpy.data.objects.new('dl',l); bpy.context.collection.objects.link(o); o.location=(x,y,HT-.016); o.visible_camera=False; o.visible_glossy=False
    # ceiling cassette, speaker, camera
    c=cassette(); c.rotation_euler=(math.radians(90),0,0); c.location=(.5,1.9,HT+.283); HOT.append(('w',.5,1.9,HT-.05,'cassette'))
    cyl('spk',.11,-2.7,1.6,HT-.004,.008,M('spk',(.6,.6,.6),.7),None,'z',32)
    # glass front on the east side
    fr=M('alum',(.30,.30,.31),.35,.8); gl=M('glassp',(.97,.99,.98),.0,0); nt=gl.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value=1; b.inputs['IOR'].default_value=1.02; b.inputs['Alpha'].default_value=.12; b.inputs['Specular IOR Level'].default_value=1
    rd=M('redfas',(.42,.015,.03),.4); gE=grp('E',(E0,0,0),-90)
    box('g',-3.6,4.2,.0,.006,.42,2.5,gl,gE,0); box('kick',-4.8,4.2,-.02,.05,0,.42,M('redkick',(.38,.02,.035),.35,0,.3),gE,.003); box('fas',-4.8,4.2,-.02,.05,2.5,HT,rd,gE,0)
    for x in (-3.6,-1.7,.25,2.2,4.17): box('fr',x-.022,x+.022,-.015,.04,.42,2.5,fr,gE,.002)
    for z in (.42,2.47): box('fr',-3.6,4.2,-.015,.04,z,z+.035,fr,gE,.002)
    box('pier',-4.8,-3.6,-.1,.06,0,HT,bpy.data.materials['wallw'],gE,0)
    # outside: pavement, road, hedge, sky
    box('pave',4.45,30,-20,20,-.15,-.05,aged('pave',(.40,.38,.35),(.52,.50,.46),.95,((6,.4,.02),),.8),None,0); hedge=[M('lf%d'%k,c,.6) for k,c in enumerate(((.07,.14,.03),(.12,.20,.05),(.05,.10,.03)))]
    bark=aged('barks',(.10,.07,.05),(.17,.13,.10),.95,((14,.6,.02),),5)
    for y,xx in ((-3.4,8.2),(.2,9.0),(3.6,8.0)):
        tube([(xx,y,-.1),(xx+.05,y+.05,1.2),(xx-.08,y,2.4)],.09,bark); leaves(hedge,(xx,y,2.7),(.75,.95,.55),2600,.26,int(y*3)+31)
    for y in (-2,2,5): leaves(hedge,(7.2,y,.25),(.18,1.1,.14),900,.16,int(y)+77)
    box('road',10.5,16,-20,20,-.149,-.045,aged('road',(.10,.10,.105),(.16,.16,.165),.9,((30,.4,.01),),1),None,0)
    for k,(y0,c,h) in enumerate(((-13,(.62,.50,.36),5.2),(-7.6,(.52,.56,.55),6.4),(-2.2,(.66,.36,.24),4.6),(3.2,(.60,.57,.50),6.0),(8.6,(.42,.48,.54),5.0))):
        box('bld',17,20,y0,y0+5.2,-.1,h,aged('bldw%d'%k,tuple(q*.85 for q in c),c,.9,((9,.3,.02),),.5),None,0); box('shut',16.96,17,y0+.5,y0+4.7,0,2.3,aged('shut%d'%k,(.20,.24,.28),(.30,.34,.38),.5,((60,.4,.004),),1,None,.4),None,0); box('sgn',16.85,17,y0+.3,y0+4.9,2.45,3.15,M('sgn%d'%k,((.55,.05,.05),(.05,.15,.40),(.60,.45,.05),(.05,.30,.18),(.45,.08,.20))[k],.5),None,.01)
        for z in np.arange(3.6,h-.5,1.3):
            for q in (.8,2.4,4.0): box('wn',16.97,17,y0+q,y0+q+.8,z,z+.8,M('wng',(.05,.07,.09),.15),None,0)
    sky((.42,.60,.92),(.93,.95,.98),1.5); dl_=soft((4.6,0,1.9),(0,0,.8),5.5,80,(.95,.98,1),2.0); dl_.visible_transmission=False; dl_.visible_glossy=False

BLK=lambda: aged('blkp',(.016,.0165,.018),(.022,.0225,.024),.36,((300,.04,.0004),),1.5,None,0,.08,.15)
def acwall():
    g=grp('S',(0,S0,0),180); bk=BLK(); wt=M('txtw',(.86,.86,.85),.4); dw=M('dimw',(.55,.55,.55),.5); red=M('hred',(.62,.012,.03),.35)
    P=((-3.0,-1.75),(-1.75,-.55),(-.55,.63),(.63,1.85),(1.85,2.9)); z0,z1=.30,2.45
    for i,(a,b) in enumerate(P):
        m=bk if i!=2 else M('nightb',(.018,.022,.115),.4,0,.2); box('pn',a+.002,b-.002,0,.05,z0 if i else .10,z1,m,g,.0015)
    box('sidep',2.9,2.95,0,.62,.0,z1,bk,g,.002)
    F=.0508
    # air technology panel
    txt('HITACHI',.085,-2.02,F,2.33,wt,g); txt('air',.115,-2.90,F,2.163,wt,g,'air',align='LEFT'); txt('Technology',.092,-2.765,F,2.155,wt,g,'air',align='LEFT'); box('dash',-2.90,-2.86,F-.001,F,2.27,2.276,red,g,0); quad(pic('pent',.35),-2.43,1.73,.74,.70,F,g); txt('Cooling & Heating',.036,-1.83,F,1.75,wt,g,'body',90)
    quad(pic('girl',.35,.55),-2.375,.735,1.24,1.26,F,g)
    # x series
    txt('X SERIES',.058,-1.50,F,2.36,wt,g,'air'); quad(pic('chairs',.4),-1.15,.47,1.19,.33,F,g)
    ac(g,-1.15,2.04,1050,strip='strip_a',top=True,d0=.052); ac(g,-1.18,1.655,780,strip='strip_a',top=True,throw=True,d0=.052); ac(g,-1.13,1.27,950,strip='strip_c',wave=True,d0=.052); ac(g,-1.13,.905,950,wave=True,throw=True,d0=.052)
    # room air conditioner
    txt('ROOM AIR CONDITIONER',.052,-.10,F,2.36,wt,g,'air'); ac(g,.02,2.04,1050,strip='strip_b',top=True,sumo=True,d0=.052)
    quad(pic('umb',.4),.42,.72,.40,.80,F,g); box('fr',-.42,.50,.05,.085,1.16,1.72,M('blkf',(.02,.02,.02),.3),g,.003); quad(pic('living',.3,1.5),.04,1.44,.885,.53,.0856,g); box('shelf',-.44,.52,.05,.19,1.115,1.135,M('shelfw',(.8,.8,.78),.3),g,.002)
    # right panel
    txt('HITACHI',.095,1.45,F,2.33,wt,g); ac(g,1.22,1.985,1050,d0=.052); box('fr',.76,1.72,.05,.080,1.225,1.775,M('blkf',(.02,.02,.02),.3),g,.003); quad(pic('cloud',.3,1.7),1.24,1.50,.935,.535,.0806,g); ac(g,1.21,1.03,1050,wave=True,throw=True,d0=.052)
    # plinth with glass top and warm strip
    pw=M('plinw',(.60,.61,.62),.35,0,.2); gt=M('gtop',(.60,.70,.72),.03,0,1); 
    for a,b in ((-1.75,-.55),(-.55,.63),(.63,2.9)): box('pl',a+.002,b-.002,.0,.58,.10,.285,pw,g,.002); box('gt',a+.004,b-.004,.0,.60,.286,.296,gt,g,.002)
    box('ledw',-1.72,2.88,.50,.515,.085,.095,lit('warm',(1,.52,.18),16),g,0); l=soft((0,S0+.50,.075),(0,S0+.6,0),4.5,11,(1,.55,.22),.05)
    txt('Cooling & Heating',.040,-1.52,.5808,.20,M('txtg',(.25,.25,.26),.5),g,'body')
    txt('air',.235,-.72,.46,.375,M('red3',(.55,.012,.028),.25,0,.4),g,'air',ext=.022); box('ab',-.90,-.53,.42,.51,.296,.312,M('red3',(.55,.012,.028),.25,0,.4),g,.002)
    txt('air',.10,2.70,.5808,.20,M('txtk',(.03,.03,.03),.5),g,'air')
    for k,x in enumerate((-.22,.22)):
        for j in range(3): w=.165-j*.003; r=random.uniform(-.02,.02); box('sb',x-w,x+w,.20,.44,.296+j*.186,.296+j*.186+.184,M('sbx',(.02,.035,.20),.45),g,.003); quad(pic('stab',.45),x,.296+j*.186+.092,.328-j*.006,.182,.4406,g)
        for j in range(4 if k else 3): c=(.60,.015,.03) if (j%2==0 and not k) else (.02,.02,.022) if (j%2) else (.78,.78,.78); zz=.857+j*.058; box('hb',x-.115,x+.115,.22,.42,zz,zz+.056,M('hb%d%d'%(k,j%2),c,.4),g,.002); txt('HITACHI',.034,x,.4206,zz+.028,wt if (j%2 or not k) else M('txtk',(.03,.03,.03),.5),g)
    # tilted product screen
    t=grp('tilt',(1.27,-.36,.50),0,g); t.rotation_euler=(math.radians(-32),0,0); box('ts',-.47,.47,-.02,.02,-.20,.23,M('blkf',(.02,.02,.02),.3),t,.004); quad(pic('port',.25,1.5),0,.015,.88,.385,.0206,t); prism('tw',[(-.44,0),(.44,0),(.44,.12),(-.44,.12)],.05,.42,M('blkf',(.02,.02,.02),.3),g,.003,cz=.297).location=(1.27,0,0)
    # leaflet stand
    s=grp('stand',(-2.62,-1.0,0),6,g); cr=M('crim',(.30,.012,.03),.3,0,.35); prism('sp',rounded_rect(.44,1.36,.06),0,.035,cr,s,.006,cz=.80); box('sf',-.36,.36,-.16,.24,0,.10,M('marbf',(.55,.54,.51),.35),s,.012); txt('HITACHI',.075,0,.0356,1.40,wt,s); txt('Cooling & Heating',.036,0,.0356,.20,wt,s,'body')
    for z in (1.02,.60): box('lf',-.145,.145,.036,.062,z-.17,z+.17,M('leaflet',(.10,.10,.11),.3),s,.002); box('lw',-.11,.11,.0622,.0626,z+.03,z+.10,M('shelfw',(.8,.8,.78),.3),s,0); txt('air',.07,.07,.063,z-.10,M('hred',(.62,.012,.03),.35),s,'air')

def signature():
    g=grp('W',(W0,0,0),90); T=-1.55; bk=BLK(); mt=aged('blkm',(.020,.021,.023),(.027,.028,.030),.5,((250,.05,.0004),),2,None,0,.06); wt=M('txtw',(.86,.86,.85),.4)
    box('bk',T-.62,T+.62,0,.12,.30,2.52,mt,g,.003); box('hd',T-.64,T+.64,0,.34,2.24,2.54,mt,g,.004); box('hd2',T-.62,T+.62,0,.26,2.02,2.24,mt,g,.003)
    for s in (-1,1): box('jm',T+s*.595-.027,T+s*.595+.027,.12,.26,.62,2.02,mt,g,.003)
    # arched inner frame
    pts=rounded_rect(1.13,1.38,.13); inn=rounded_rect(1.06,1.34,.10)
    bm=bmesh.new(); a=[bm.verts.new((x,-.262,z)) for x,z in pts]; b=[bm.verts.new((x,-.262,z)) for x,z in inn]; n=len(a)
    for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    o=add('arch',bm,mt,g); o.location=(T,0,1.325)
    txt('HITACHI',.145,T,.3408,2.39,wt,g); txt('Signature Series',.115,T,.2608,2.125,wt,g,'script')
    ac(g,T,1.70,1050,'silver',d0=.122); ac(g,T+.02,1.24,1050,'silver',top=True,d0=.122); box('mp',T-.30,T+.30,.12,.15,.80,.90,M('mp',(.03,.03,.032),.45),g,.004); box('mp2',T-.24,T-.05,.15,.153,.86,.875,M('mpd',(.008,.008,.008),.6),g,0); box('mp2',T+.05,T+.24,.15,.153,.86,.875,M('mpd',(.008,.008,.008),.6),g,0)
    d=grp('desk',(T,-.52,.50),0,g); d.rotation_euler=(math.radians(-52),0,0); box('dk',-.64,.64,-.03,.02,-.29,.30,mt,d,.004); quad(pic('sigdesk',.14,.9,.6),0,.02,1.18,.47,.0206,d); extrude('dkb',[(0,0),(0,.62),(.30,.62),(.74,.30),(.74,0)],T-.63,T+.63,mt,g,.004); box('wd',T-.63,T+.63,.735,.745,.05,.22,wood2(),g,.002); txt('air',.12,T+.48,.7455,.135,M('txtk',(.03,.03,.03),.5),g,'air')
    c=T+1.02; box('col',c-.22,c+.22,0,.10,.16,2.50,bk,g,.003); txt('HITACHI',.20,c,.1008,1.62,wt,g,rot=90); txt('Cooling & Heating',.085,c+.02,.1008,.72,wt,g,'body',90)
    hd=box('strip',-4.15,T-.66,0,.10,2.28,2.52,bk,g,.002); box('ledt',-4.1,T-.68,.02,.035,2.262,2.272,lit('warm2',(1,.62,.28),10),g,0)
    for n,x,z,w,h in (('p_hair',-2.63,1.94,.62,.58),('p_leaf',-3.23,1.94,.50,.58),('p_amb',-2.52,1.29,.36,.62),('p_leaf',-3.02,1.29,.50,.62),('p_port',-2.63,.66,.58,.56),('p_lake',-3.25,.66,.56,.56),('p_x',-3.72,.66,.28,.56),('p_smile',-3.62,1.29,.52,.56),('p_port',-3.80,1.94,.52,.56)): board(n,x,z,w,h,.012,g)
    box('strip',.35,3.9,0,.10,2.28,2.52,bk,g,.002)
    for n,x,z,w,h in (('p_xperts',.95,1.12,1.02,.52),('p_xpand',.95,1.92,1.02,.52),('p_choose',2.02,1.12,.78,.52),('p_odu',1.86,1.92,.52,.56),('p_smile',2.46,1.92,.54,.56),('p_lake',2.76,1.12,.54,.52)): board(n,x,z,w,h,.012,g)
    HOT.append((g,T,.40,1.47,'signature'))
def wood2():
    from scenes_outdoor import wood
    return wood('honey',(.42,.24,.10),(.58,.36,.17),.4,(1,14,14))

def north():
    g=grp('N',(0,N0,0),0); bk=BLK(); wt=M('txtw',(.86,.86,.85),.4); red=aged('redwall',(.34,.012,.032),(.40,.016,.040),.5,((60,.1,.001),),1.2,None,0,.05); wm=bpy.data.materials['wallw']
    box('jut',W0,-3.02,0,.55,0,HT,wm,g,.002); board('balance',-3.66,1.42,.66,1.80,.552,g)
    box('rb',-3.02,-1.72,.0,.12,.0,2.42,bk,g,.002); box('rs',-1.72,-1.66,0,.55,0,2.42,bk,g,.002); txt('HITACHI',.15,-2.82,.1208,1.62,wt,g,rot=90); txt('Cooling & Heating',.066,-2.80,.1208,.82,wt,g,'body',90); board('p_reco',-2.23,1.22,.62,.48,.122,g)
    box('gr',-3.02,-1.66,0,.42,2.44,2.66,wm,g,.003); 
    for i in range(7): box('sl',-2.98,-1.70,.42,.428,2.465+i*.026,2.474+i*.026,M('alw',(.75,.75,.74),.35,.3),g,0)
    box('p1',-3.0,-1.68,.12,1.0,.10,.30,M('plinw',(.60,.61,.62),.35,0,.2),g,.003); box('p1g',-3.0,-1.68,.12,1.02,.301,.312,M('gtop',(.60,.70,.72),.03,0,1),g,.002); box('ledn',-2.96,-1.72,.90,.915,.085,.095,lit('warm',(1,.52,.18),16),g,0)
    for x,d in ((-2.55,.62),(-2.02,.55)): plant(g,x,d,.312,.75)
    # charcoal brick strip and stair rail
    bm=M('brickg',(.11,.115,.12),.85); nt=bm.node_tree; b=nt.nodes['Principled BSDF']; co=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(math.pi/2,0,0); br=nt.nodes.new('ShaderNodeTexBrick'); br.inputs['Scale'].default_value=1; br.inputs['Brick Width'].default_value=.26; br.inputs['Row Height'].default_value=.085; br.inputs['Mortar Size'].default_value=.006; br.inputs['Color1'].default_value=(.12,.125,.13,1); br.inputs['Color2'].default_value=(.085,.09,.095,1); br.inputs['Mortar'].default_value=(.022,.022,.022,1); nt.links.new(co.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],br.inputs['Vector']); nt.links.new(br.outputs['Color'],b.inputs['Base Color']); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Distance'].default_value=.008; bp.invert=True; nt.links.new(br.outputs['Fac'],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    box('bw',-1.0,.18,0,.10,0,2.62,bm,g,0); rl=M('rail',(.02,.02,.02),.35,.6)
    for x in (-.55,-.15,.12): tube([(x,-.62,0),(x,-.62,.98)],.014,rl).parent=g
    for z in (.98,.74,.50,.26): tube([(-.75,-.62,z),(.14,-.62,z)],.011,rl).parent=g
    box('stp',-.95,.16,.10,.60,0,.12,M('blkf',(.02,.02,.02),.3),g,.004); board('p_reco',-.42,1.65,.44,.62,.102,g,1.2,False,.02)
    # Set Free mini
    box('sfp',.24,1.40,.0,.045,.14,2.52,bk,g,.002); quad(pic('sf',.3,0,.25),.82,1.33,1.15,2.36,.0456,g); txt('HITACHI',.105,1.12,.0466,2.39,wt,g); HOT.append((g,.82,.06,1.05,'sidesmart'))
    # red wall over fluted white, floating shelves
    box('rw',1.46,E0,0,.04,1.42,2.62,red,g,.002); fl=M('flute',(.78,.775,.75),.55); 
    for i in range(47): cyl('fl',.0305,1.49+i*.0605,.012,.71,1.42,fl,g,'z',18)
    box('ledr',1.46,E0,.045,.058,1.405,1.415,lit('coolw',(.80,.88,1),16),g,0); soft((2.9,N0-.10,1.40),(2.9,N0-.14,0),2.6,9,(.82,.9,1),.05)
    wh=M('shwhite',(.80,.80,.785),.35,0,.15)
    def fr(x,z,w,h,t=.035,dp=.20):
        for a in ((x-w/2,x+w/2,z+h/2-t,z+h/2),(x-w/2,x+w/2,z-h/2,z-h/2+t)): box('sh',a[0],a[1],.04,.04+dp,a[2],a[3],wh,g,.002)
        for a in ((x-w/2,x-w/2+t),(x+w/2-t,x+w/2)): box('sh',a[0],a[1],.04,.04+dp,z-h/2+t,z+h/2-t,wh,g,.002)
    fr(1.86,2.28,.40,.42); fr(1.86,1.76,.40,.42); fr(2.86,2.12,.58,.42); fr(2.95,1.69,.72,.40); board('redair',2.34,2.30,.42,.40,.042,g,0,False)
    for x,z,s in ((1.80,1.585,.8),(2.72,1.945,.6),(2.75,2.33,.62),(2.76,1.525,.55),(3.12,1.525,.62),(1.80,2.105,.5)): plant(g,x,.14,z,s)
    lathe('idol',[(0,0),(.03,0),(.036,.04),(.018,.07),(.024,.10),(0,.13)],1.95,0,0,M('bronze',(.10,.07,.05),.4,.6)).parent=g; bpy.data.objects['idol'].location=(1.95,-.14,2.105); board('p_x',2.30,1.72,.20,.27,.042,g,0,False,.002)
    # wooden temple in the corner
    wd=wood2(); t=grp('temple',(3.98,-.28,1.72),0,g); box('tb',-.17,.17,-.12,.14,0,.04,wd,t,.004); box('tb',-.15,.15,-.12,.0,.04,.40,wd,t,.004)
    for x in (-.14,.14): cyl('tp',.014,x,.12,.22,.36,wd,t,'z',16)
    box('tb',-.18,.18,-.13,.16,.40,.44,wd,t,.004); lathe('dome',[(.12,0),(.13,.03),(.09,.10),(.03,.16),(.012,.22),(0,.24)],0,0,0,wd).parent=t; bpy.data.objects['dome'].location=(0,-.01,.44)
    # reception desk
    k=grp('rec',(2.95,2.75,0),0); w=M('dskw',(.80,.80,.80),.2,0,.5); box('df',-.95,1.10,0,.06,.04,.94,w,k,.004); box('ds',-.95,-.90,-.66,.0,.04,.94,M('dskside',(.66,.10,.12),.3),k,.004); box('dt',-.97,1.12,-.70,.08,.94,.955,M('gtop',(.60,.70,.72),.03,0,1),k,.003); box('db',-.94,1.09,-.62,-.04,.72,.76,w,k,.003); box('ledd',-.90,1.06,.061,.066,.90,.908,lit('coolw',(.80,.88,1),16),k,0)
    txt('air',.40,.33,.0608,.42,red,k,'air'); box('rb',.66,1.10,.060,.0615,.22,.74,red,k,0); txt('Cooling & Heating',.040,-.62,.0608,.13,M('txtg',(.25,.25,.26),.5),k,'body')
    pc=M('pcb',(.02,.02,.022),.35)
    for x,r in ((.42,-.25),(.78,.2)): e=grp('mon',(x,.28,.955),math.degrees(r)+180,k); prism('sc',rounded_rect(.52,.32,.012),-.012,.012,pc,e,.004,cz=.30); box('st',-.03,.03,-.03,.0,0,.18,pc,e,.004); box('ft',-.11,.11,-.09,.07,0,.012,pc,e,.003)
    box('qr',.10,.20,-.10,-.095,.96,1.12,M('qr',(.62,.60,.60),.4),k,.002); box('qrb',.115,.185,-.0948,-.094,1.0,1.08,pc,k,0); box('pap',-.52,-.22,-.35,-.14,.956,.972,M('paper',(.78,.78,.76),.9),k,.001); box('spkr',.96,1.06,-.42,-.32,.955,1.13,pc,k,.006)
    ch=grp('rch',(-.35,.75,0),0,k); mr=M('maroon',(.22,.012,.03),.45); o=cushion(0,0,.48,.50,.48,.10,mr,(90,0,0)); o.parent=ch; o=cushion(0,-.24,.86,.50,.62,.09,mr,(-6,0,0)); o.parent=ch; cyl('gs',.025,0,0,.26,.38,M('chrome',(.75,.75,.76),.15,1),ch,'z',20)
    for a in range(5): q=tube([(0,0,.09),(.27*math.cos(a*1.257),.27*math.sin(a*1.257),.05)],.014,pc); q.parent=ch
def plant(par,x,d,z,s=1):
    p=grp('pl',(x,-d,z),0,par); lathe('pot',[(0,0),(.034*s,0),(.045*s,.075*s),(.041*s,.075*s),(.036*s,.06*s),(0,.06*s)],0,0,0,M('potw',(.80,.80,.78),.35)).parent=p
    gm=[M('pg%d'%k,c,.5) for k,c in enumerate(((.05,.13,.025),(.10,.22,.04)))]; from scenes_outdoor import leaf_mesh
    global LM
    try: LM
    except NameError: LM=[leaf_mesh(m,.045) for m in gm]
    for i in range(70):
        o=bpy.data.objects.new('lf',random.choice(LM)); bpy.context.collection.objects.link(o); o.parent=p; a,b=random.uniform(0,6.28),random.uniform(.1,1.4); r=.055*s*random.random()**.5; o.location=(r*math.cos(a),r*math.sin(a),.075*s+.09*s*random.random()); o.rotation_euler=(random.uniform(-.8,.8),random.uniform(-1.2,.2),a); f=s*random.uniform(.7,1.3); o.scale=(f,f,f)
def middle():
    bk=BLK(); wt=M('txtw',(.86,.86,.85),.4); c=grp('col',(-1.32,1.25,0),0); box('cb',-.40,.40,-.62,0,.10,2.62,bk,c,.003); box('ct',-.40,.40,-.62,0,2.62,HT,bpy.data.materials['wallw'],c,0); box('cf',-.41,.41,-.63,.01,0,.10,M('skirtg',(.55,.54,.52),.3),c,.002)
    quad(pic('column',.3,0,.2),0,1.36,.80,2.50,.0012,c); txt('HITACHI',.105,.12,.0022,2.40,wt,c); txt('The art of choosing',.058,-.02,.0022,2.16,wt,c,'air')
    r=grp('cr',(.4005,.31,0),90,c); txt('HITACHI',.19,0,.0012,1.75,wt,r,rot=90); txt('Cooling & Heating',.075,0,.0012,.72,wt,r,'body',90); l=grp('cl',(-.4005,.31,0),-90,c); txt('HITACHI',.19,0,.0012,1.6,wt,l,rot=90); HOT.append((c,0,.02,1.35,'choose'))
    # wall fan clipped to the column
    fg=grp('fan',(.20,-.10,2.20),-12,c); wf=M('fanw',(.74,.74,.70),.4); lib.fan(fg,0,0,.10,.215,M('fanb',(.40,.41,.40),.6),wf,wf); bl=M('fanblue',(.14,.34,.55),.35)
    for o in list(fg.children):
        if o.name.startswith('well'): o.hide_render=True
        if o.name.startswith('hub'): o.data.materials[0]=wf
        if o.name.startswith('blade'): o.data.materials[0]=M('blade2',(.62,.64,.62),.35)
    cyl('fm',.062,0,.04,0,.13,wf,fg,'y',40,.01); box('fa',-.03,.03,-.10,.0,-.05,.02,wf,fg,.006); cyl('fs',.045,.02,.06,-.27,.05,bl,fg,'y',40,.006); box('fsb',-.03,.07,.0,.07,-.34,-.20,bl,fg,.02)
    for q,x in enumerate((-.03,.03)): tube([(x,-.10,-.33),(x+.01,-.10,-.75-q*.12)],.0018,wf).parent=fg
    tube([(0,.06,-.05),(.10,.10,-.35),(.30,.0,-.55),(.33,.06,.10),(.26,.10,.28)],.004,wf).parent=fg
    # table
    t=grp('tbl',(-.95,-.55,0)); gg=M('tglass',(.55,.74,.70),.0,0); b=gg.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value=.94; b.inputs['IOR'].default_value=1.45; cyl('tg',.56,0,0,.745,.012,gg,t,'z',96,.002); ss=M('steelb',(.55,.55,.56),.24,1); cyl('tl',.038,0,0,.36,.72,ss,t,'z',40)
    for a in (35,125): o=box('tx',-.30,.30,-.02,.02,.70,.735,ss,t,.002); o.rotation_euler=(0,0,math.radians(a))
    cyl('tb',.22,0,0,.008,.016,ss,t,'z',64,.003)
    lt=tactile(M('leath',(.018,.018,.020),.38,0,.12),260,.25,.10); lg=M('legb',(.02,.02,.02),.4); br=M('brass2',(.50,.30,.14),.3,.9)
    for ang,ds,rz in ((205,.98,-62),(100,.98,172),(-38,1.0,48)):
        a=math.radians(ang); h=grp('ch',(-.95+ds*math.cos(a),-.55+ds*math.sin(a),0),rz)
        bucket(h,lt)
        for sx in (-1,1):
            for sy in (-1,1): q=tube([(sx*.13,sy*.13-.0,.41),(sx*.23,sy*.23-.02,.07)],.013,lg); q.parent=h; q=tube([(sx*.23,sy*.23-.02,.07),(sx*.243,sy*.243-.02,0)],.0125,br); q.parent=h
    # standee on its plinth
    s=grp('feel',(3.55,.35,0),-38); box('fp',-.42,.42,-.22,.22,0,.34,bpy.data.materials['wallw'],s,.004); box('fb',-.29,.29,-.03,.03,.34,1.96,M('shwhite',(.80,.80,.785),.35,0,.15),s,.004); quad(pic('feel',.3,.35),0,1.15,.56,1.60,.0306,s); quad(pic('feel',.3,.35),0,1.15,.56,1.60,.0306,grp('fe2',(0,0,0),180,s))
    # festival danglers
    ln=M('line',(.8,.8,.8),.5)
    for x,y,n,w,h,z in ((-1.0,-1.9,'hang',.34,.44,2.16),(-.35,.15,'tagred',.32,.27,2.20),(1.15,2.15,'tagred',.30,.25,2.22),(-3.0,-1.05,'tagred',.30,.25,2.26)):
        p=grp('dg',(x,y,0),random.uniform(-25,25)); tube([(0,0,z+h/2),(0,0,HT)],.0012,ln).parent=p; Q=quad if n=='hang' else cutout; Q(pic(n,.35),0,z,w,h,.001,p); Q(pic(n,.35),0,z,w,h,.001,grp('dgb',(0,0,0),180,p)); cyl('dr',.055,0,0,z+h/2+.11,.002,M('hred',(.62,.012,.03),.35),p,'y',32)
STOPS=dict(entrance=(1.35,-1.35,1.50),wall=(.05,-1.95,1.46),signature=(-2.35,-1.60,1.45),reception=(1.55,1.05,1.48),commercial=(.15,2.55,1.46))
def centre(n):
    # turn the camera so the join of the 360 picture lands on the plain pier in the corner; publish.py turns it back
    x,y,_=STOPS[n]; a=math.atan2(4.25-x,-4.05-y)-math.pi; return a
def build():
    s=reset(); fin2(); 
    for n,c in (('steel',(.5,.5,.5)),): aged(n,(.42,.42,.42),(.58,.57,.55),.36,(),30,None,.9)
    shell(); acwall(); signature(); north(); middle(); s.view_settings.look='AgX - High Contrast'; s.view_settings.exposure=EXPO; s.cycles.max_bounces=8; s.cycles.glossy_bounces=4; s.cycles.transmission_bounces=8; s.cycles.sample_clamp_indirect=6; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.04; s.cycles.adaptive_min_samples=8; return s
EXPO=-.24
if __name__=='__main__':
    n,w,sm=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); s=build(); lib.HERE=SHOP
    if n=='save': bpy.ops.wm.save_as_mainfile(filepath=SHOP+'/shop.blend'); n='hot'
    if n=='hot':
        import json; bpy.context.view_layer.update(); out=[]
        for h in HOT:
            if h[0]=='w': out.append([h[4],round(h[1],3),round(h[2],3),round(h[3],3)])
            else: v=h[0].matrix_world@Vector((h[1],-h[2],h[3])); out.append([h[4] if len(h)>4 else 'ac',*[round(q,3) for q in v]])
        json.dump(out,open(SHOP+'/hot.json','w')); print(out); sys.exit()
    if n.startswith('p-'):
        c=bpy.data.cameras.new('c'); c.type='PANO'; c.clip_start=.02
        try: c.panorama_type='EQUIRECTANGULAR'
        except Exception: c.cycles.panorama_type='EQUIRECTANGULAR'
        o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=STOPS[n[2:]]; o.rotation_euler=(math.pi/2,0,-centre(n[2:])); s.camera=o; render(n,w,w//2,sm)
    else:
        v=dict(a=((.55,-3.3,1.5),(-.05,3,1.32),25),b=((-.1,-1.0,1.5),(-.1,-4,1.36),24),e=((1.35,-1.35,1.5),(-.6,-.75,.75),30),f=((2.3,-1.8,1.6),(2.4,-4,1.85),32),g=((.8,2.6,1.6),(.82,4.8,1.6),30),d=((1.2,.4,1.5),(4.3,.6,1.45),20),c=((-1.9,-1.5,1.5),(-4.3,-1.45,1.38),23))[n]; camera(*v); render('v-'+n,w,int(w*.75),sm)
    print('DONE',n)
