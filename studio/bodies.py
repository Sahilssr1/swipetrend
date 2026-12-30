"""Every indoor and outdoor unit in the 2026 Hitachi India catalogues, modelled at its published width, height and depth (mm)."""
import sys,os; SRC=os.path.dirname(os.path.abspath(__file__))
for p in (os.path.join(SRC,'..','v2'),os.path.join(SRC,'..')): sys.path.insert(0,p)
import split2 as S2, lib
from split2 import *
from mathutils import Matrix
def quick(ob,bevel=0,seg=3,ang=35):
    me=ob.data
    if bevel:
        bm=bmesh.new(); bm.from_mesh(me); a=math.radians(ang); es=[e for e in bm.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>a]
        if es: bmesh.ops.bevel(bm,geom=es,offset=bevel,offset_type='OFFSET',segments=min(seg,2),profile=.5,affect='EDGES',clamp_overlap=True)
        bm.to_mesh(me); bm.free()
    me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(38)); return ob
lib.finish=quick
SPEC=dict(white=((.80,.805,.795),.36,0,.22),chin=((.47,.48,.485),.40,0,.1),sheet=((.60,.61,.62),.40,.75,0),panel=((.78,.785,.78),.45,0,.05),ivory=((.72,.70,.60),.46,0,.08),dark=((.018,.019,.020),.55,0,0),black=((.022,.023,.025),.42,0,.1),blade=((.055,.057,.06),.45,0,0),bladel=((.50,.50,.47),.45,0,0),guard=((.10,.105,.11),.4,.3,0),guardw=((.72,.72,.70),.4,0,0),slat=((.62,.63,.63),.38,.5,0),fin=((.17,.18,.19),.4,.6,0),coil=((.06,.24,.45),.45,.35,0),copper=((.72,.33,.18),.25,1,0),brass=((.72,.52,.18),.28,1,0),gold=((.66,.44,.10),.28,.8,.2),red=((.62,.012,.03),.35,0,0),logo=((.09,.09,.095),.45,0,0),digits=((.42,.47,.50),.5,0,0),foam=((.045,.045,.048),.92,0,0),steel=((.30,.36,.40),.38,.6,0),label=((.70,.72,.74),.5,0,0),
 band_izen=((.44,.30,.17),.30,.85,.3),band_yoshi=((.36,.37,.385),.26,.9,.3),band_sumo=((.50,.27,.23),.28,.85,.3))
ENDS=dict(band_izen=(.07,.028,.025),band_yoshi=(.012,.013,.014),band_sumo=(.16,.06,.05))
def mm(n):
    if bpy.data.materials.get(n): return bpy.data.materials[n]
    c,r,me,co=SPEC[n]; m=mat(n,c,r,me,co)
    if n in ENDS:
        nt=m.node_tree; b=nt.nodes['Principled BSDF']; u=nt.nodes.new('ShaderNodeTexCoord'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); cr=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(u.outputs['UV'],sx.inputs[0]); nt.links.new(sx.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],b.inputs['Base Color'])
        e=cr.color_ramp.elements; e[0].color=(*ENDS[n],1); e[1].color=(*ENDS[n],1); 
        for q in (.16,.84): x=e.new(q); x.color=(*c,1)
    elif n in('white','chin','panel','ivory'): tactile(m)
    return m
def root(n='body'): o=bpy.data.objects.new(n,None); bpy.context.collection.objects.link(o); return o
FT=[None]
def logo(s,size,x,d,z,par,m='logo',rz=0,ry=0,align='CENTER'):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.align_x=align; c.align_y='CENTER'; c.extrude=.0002; c.resolution_u=2
    c.font=bpy.data.fonts.load(os.path.join(SRC,'hit.ttf'),check_existing=True); c.materials.append(mm(m)); o=bpy.data.objects.new('logo',c); bpy.context.collection.objects.link(o); o.parent=par
    o.matrix_local=Matrix.Translation((x,-d,z))@Matrix.Rotation(rz,4,'Z')@Matrix.Rotation(-ry,4,'Y')@Matrix.Rotation(math.pi/2,4,'X'); return o
def many(name,L,m,par):
    """lots of small plain boxes as one mesh: (x0,x1,d0,d1,z0,z1)"""
    bm=bmesh.new()
    for k,(x0,x1,d0,d1,z0,z1) in enumerate(L):
        e=(k%24)*.00004 if len(L)<40 else 0; x0,x1,d0,d1,z0,z1=x0+e,x1-e,d0+e,d1-e,z0+e,z1-e   # touching pieces never share a plane
        v=[bm.verts.new((x,-d,z)) for x in (x0,x1) for d in (d0,d1) for z in (z0,z1)]
        for f in ((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)): bm.faces.new([v[i] for i in f])
    return add(name,bm,mm(m),par)
def B(par,m,x0,x1,d0,d1,z0,z1,b=.002): return box('b',x0,x1,d0,d1,z0,z1,mm(m),par,b,2)
def tube(par,pts,r,m,seg=12):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1); c.bevel_depth=r; c.bevel_resolution=2; c.resolution_u=5; c.use_fill_caps=True
    for p,q in zip(s.bezier_points,pts): p.co=(q[0],-q[1],q[2]); p.handle_left_type=p.handle_right_type='AUTO'
    c.materials.append(mm(m)); o=bpy.data.objects.new('tube',c); bpy.context.collection.objects.link(o); o.parent=par; return o
def C(par,m,r,x,d,z,h,axis='y',seg=32,b=0): return cyl('c',r,x,d,z,h,mm(m),par,axis,seg,b)
def screws(par,L,m='sheet'): 
    for x,d,z in L: C(par,m,.0045,x,d,z,.003,'y',10)
# ---- wall units
def wall(W,H,D,kind,display=True,inv=True):
    F=lib.FIN; F['white']=mm('white'); w,h,d=W/1e3,H/1e3,D/1e3; r=split2(W,H,D,'white',0,None); x0,x1=-w/2,w/2; chin=mm('chin') if kind=='clean' else mm('white')
    top=bez((.46*d,h),(.82*d,h),(.985*d,.965*h),(.99*d,.72*h),22); fr=bez((.99*d,.72*h),(.995*d,.56*h),(.98*d,.41*h),(.93*d,.285*h),16)[1:]
    def at(z):
        for p,q in zip(fr,fr[1:]):
            if q[1]<=z*h<=p[1]: t=(z*h-q[1])/(p[1]-q[1]); return q[0]+t*(p[0]-q[0])
        return .99*d
    for o in list(r.children):
        n=o.name.split('.')[0]
        if n=='accent': o.data.materials[0]=mm('gold' if kind=='shizen' else 'slat'); 
        elif n in('vane','liner','plate'): o.data.materials[0]=mm('dark')
        elif n=='inner': o.data.materials[0]=mm('slat')
        elif n in('body','cap','slat','front'): o.data.materials[0]=mm('white')
        elif n=='sensor': o.data.materials[0]=mm('black')
        elif n=='flap': o.data.materials[0]=chin
        for c in o.children: c.data.materials[0]=chin
    # wide cheeks either side of the louvre
    low=bez((.921*d,.266*h),(.855*d,.105*h),(.67*d,.004),(.43*d,.002),20); ck=.062*w
    lw=offset(low,-.0022); [bpy.data.objects.remove(o) for o in list(r.children) if o.name.startswith('sensor')]
    for a,b in ((x0+.0015,x0+ck),(x1-ck,x1-.0015)): extrude('cheek',lw+[(.43*d,.05*h),(.60*d,.09*h),(.78*d,.17*h),(.86*d,.272*h)],a,b,chin,r,.003,3)
    if kind in SPEC or kind=='shizen':
        m=kind if kind in SPEC else 'gold'; za,zb=(.385,.292) if kind in SPEC else (.335,.292)
        pts=[(at(za+(zb-za)*i/8),(za+(zb-za)*i/8)*h) for i in range(9)]; o=panel('band',offset(pts,-.0008),x0+.006,x1-.006,.0012,mm(m),r,.0005,uvw=1); uv=o.data.uv_layers.active
        for l in o.data.loops: v=o.data.vertices[l.vertex_index].co; uv.data[l.index].uv=((v.x-x0)/w,.5)
    ly=.43 if kind in SPEC else .36; logo('HITACHI',.0155,0,at(ly)+.0004,ly*h,r)
    if inv and kind!='plain': logo('DC INVERTER',.0062,x1-.055,at(ly)+.0004,(ly-.005)*h,r)
    if display and kind!='shizen': logo('24',.030,0,.99*d+.0002,.66*h,r,'digits')
    C(r,'label',.006,x1-.028,.80*d,.10*h,.001) if False else None
    return r
# ---- window units
def window(kind,W=660,H=430,D=660):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); x0,x1=-w/2,w/2
    B(r,'sheet',x0+.018,x1-.018,0,d-.075,.014,h-.014,.004); 
    for s in (x0+.0175,x1-.0195): many('v',[(s,s+.002,.10+i*.03,.115+i*.03,.10,h-.10) for i in range(10)],'dark',r)
    prism('bez',rounded_rect(w,h,.018),d-.085,d-.02,mm('white'),r,.007,cz=h/2); split=x0+.70*w
    many('dk',[(x0+.026,split-.012,d-.0205,d-.019,.030,h-.026),(split+.012,x1-.024,d-.0205,d-.019,h*.36,h-.026)],'dark',r)
    n=30; many('gr',[(x0+.024,split-.010,d-.0195,d-.004,z-.0024,z+.0030) for z in [.034+(h-.066)*i/(n-1) for i in range(n)]],'white',r)
    many('gv',[(x-.0012,x+.0012,d-.0195,d-.007,.030,h-.026) for x in [x0+.024+(split-x0-.034)*i/8 for i in range(9)]],'white',r)
    B(r,'white',split-.012,split+.010,d-.022,d-.0014,.0304,h-.0274,.002); many('fr',[(x0+.012,x1-.012,d-.022,d-.001,.012,.030),(x0+.012,x1-.012,d-.022,d-.001,h-.027,h-.012),(x0+.012,x0+.026,d-.022,d-.0012,.0302,h-.0272),(x1-.026,x1-.012,d-.022,d-.0012,.0302,h-.0272)],'white',r)
    a,b=split+.012,x1-.024
    many('hl',[(a,b,d-.017,d-.003,z-.0035,z+.0035) for z in [h*.40+(h*.52)*i/7 for i in range(8)]],'white' if kind=='kaze' else 'slat',r); many('vl',[(x-.0016,x+.0016,d-.019,d-.012,h*.36,h-.026) for x in [a+(b-a)*i/6 for i in range(7)]],'blade' if kind=='kaze' else 'slat',r)
    B(r,'white',a,b,d-.022,d-.006,.030,h*.355,.003); B(r,'label' if kind=='kaze' else 'panel',a+.012,b-.012,d-.007,d-.0045,h*.15,h*.31,.002); B(r,'black',a+.024,a+.064,d-.005,d-.0040,h*.235,h*.285,.001); logo('24',.017,a+.044,d-.0036,h*.26,r,'digits')
    for i in range(4): C(r,'panel' if kind=='kaze' else 'slat',.0055,a+.026+i*(b-a-.052)/3,d-.0035,h*.19,.003,'y',20,.0008)
    logo('HITACHI',.0125,(x0+split)/2,d-.0006,.0205,r); return r
# ---- cassettes, built face down
def down(): r=root('hold'); q=root('in'); q.parent=r; q.rotation_euler=(math.pi/2,0,0); return r,q
def box_up(q,W,D,HB,m='sheet',cut=.05):
    pl=[(-W/2+cut,-D/2),(W/2-cut,-D/2),(W/2,-D/2+cut),(W/2,D/2-cut),(W/2-cut,D/2),(-W/2+cut,D/2),(-W/2,D/2-cut),(-W/2,-D/2+cut)]
    prism('bx',pl,0,HB,mm(m),q,.003)
    for s in (-1,1):
        for t in (-1,1): B(q,'sheet',s*(W/2+.012)-.018,s*(W/2+.012)+.018,HB*.45,HB*.45+.003,t*D*.30-.022,t*D*.30+.022,.001); C(q,'foam',.012,s*(W/2+.014),HB*.45-.005,t*D*.30,.008,'y',16)
    many('sv',[(-W*.28,-W*.05,-.0012,.0,-D*.1,D*.12),(W*.05,W*.28,-.0012,.0,-D*.1,D*.12)],'panel',q)
    B(q,'panel',W/2-.002,W/2+.075,HB*.25,HB*.75,-D*.20,D*.06,.003)
    for k,(rr,z) in enumerate(((.010,.16),(.007,.21),(.014,.27))): tube(q,[(W/2-.01,HB*.55,z*D/.6),(W/2+.055,HB*.55,z*D/.6)],rr,'copper' if k<2 else 'panel')
def cass4(P=950,B0=845,HB=245,PH=52,silent=False,compact=False):
    r,q=down(); p,b,hb,ph=P/1e3,B0/1e3,HB/1e3,PH/1e3; box_up(q,b,b,hb); prism('pan',rounded_rect(p,p,.012 if silent else .045),hb,hb+ph*.75,mm('white'),q,.008,seg=4); f=hb+ph*.75
    if silent:
        I=p*.83; prism('well',rounded_rect(I,I,.004),f-.012,f+.0008,mm('black'),q,0); n=25; J=I*.80
        for i in range(n): z=-J/2+J*i/(n-1); o=B(q,'slat',-J/2,J/2,-.0095,.0035,-.0011,.0011,.0006); o.location=(0,-f-.010,z); o.rotation_euler=(math.radians(-24),0,0)
        many('fr',[(-J/2-.006,-J/2-.002,f,f+.020,-J/2-.006,J/2+.006),(J/2+.002,J/2+.006,f,f+.020,-J/2-.006,J/2+.006),(-.003,.003,f+.002,f+.012,-J/2,J/2)],'black',q)
        for k in range(4): e=root('e'); e.parent=q; e.rotation_euler=(0,math.pi/2*k,0); B(e,'black',-J/2,J/2,f+.001,f+.006,J/2+.012,I/2-.004,.0015)
        for s in (-1,1): many('ln',[(s*I/2*1.0-.0008,s*I/2+.0008,f-.001,f+.0004,I/2,p/2-.004)],'slat',q)
        return r
    I=p*(.60 if not compact else .56); prism('gf',rounded_rect(I+.05,I+.05,.018),f-.004,f+.008,mm('white'),q,.004); prism('gd',rounded_rect(I,I,.006),f-.002,f+.0085,mm('dark'),q,0)
    n=int(I/.0165); hz=[(-I/2,I/2,f+.004,f+.0105,z-.0016,z+.0016) for z in [-I/2+I*i/n for i in range(n+1)]]
    if not compact:
        pit=.052
        for i in range(n):
            z=-I/2+I*i/n; k=0; x=-I/2+(pit/2 if i%2 else 0)
            while x<I/2: hz.append((x-.0014,x+.0014,f+.004,f+.0100,z,z+I/n)); x+=pit
    else: hz+= [(x-.002,x+.002,f+.004,f+.0100,-I/2,I/2) for x in [-I/2+I*i/4 for i in range(5)]]
    many('brk',hz,'white' if not compact else 'slat',q)
    for k in range(4):
        e=root('e'); e.parent=q; e.rotation_euler=(0,math.pi/2*k,0); L=I*.98; z0,z1=I/2+.032,p/2-.040
        B(e,'dark',-L/2,L/2,f-.010,f+.0006,z0,z1,0); o=B(e,'white',-L/2+.004,L/2-.004,-.003,.003,-(z1-z0)/2+.004,(z1-z0)/2-.001,.0025); o.location=(0,-f-.0015,(z0+z1)/2+.002); o.rotation_euler=(math.radians(-9),0,0)
        B(e,'white',-L*.30,L*.30,f-.002,f+.0025,p/2-.034,p/2-.012,.002)
        if not compact:
            R0,R1=.040,.056; cx=cz=p/2-.092; pts=[(cx+R1*math.cos(a),cz+R1*math.sin(a)) for a in np.linspace(.12,math.pi/2-.12,12)]+[(cx+R0*math.cos(a),cz+R0*math.sin(a)) for a in np.linspace(math.pi/2-.12,.12,12)]; prism('arc',pts,f-.004,f+.0006,mm('blade'),e,0)
            many('jn',[(L/2+.012,L/2+.0132,f-.001,f+.0005,I/2+.03,p/2-.004)],'chin',e)
    logo('HITACHI',.018 if not compact else .012,0,f+.0086,I/2+.0135,q); logo('AUTO  TIMER  RUN  FILTER',.006,0,f+.0086,-I/2-.0135,q); return r
def cassL(PW,PD,PH,BW,BD,HB,ways):
    """one and two-way cassettes"""
    r,q=down(); w,p,ph=PW/1e3,PD/1e3,PH/1e3; hb=HB/1e3; box_up(q,BW/1e3,BD/1e3,hb,'sheet',.004); prism('pan',rounded_rect(w,p,.03),hb,hb+ph*.6,mm('white'),q,.008,seg=4); f=hb+ph*.6; L=w*.80
    for s in ((-1,1) if ways==2 else (1,)):
        z=s*(p*.375 if ways==2 else p*.30); t=.030 if ways==2 else .036
        prism('sl',[(x,y+z) for x,y in rounded_rect(L,t*2,.012)],f-.012,f+.0006,mm('dark'),q,0); many('vn',[(x-.001,x+.001,f-.010,f-.001,z-t*.8,z+t*.8) for x in [-L/2+.03+(L-.06)*i/20 for i in range(21)]],'blade',q)
        o=B(q,'white',-L/2+.006,L/2-.006,-.0025,.0025,-t*.62,t*.62,.002); o.location=(0,-f-.004,z-s*t*.12); o.rotation_euler=(math.radians(-30*s),0,0)
    if ways==2: many('sg',[(-L/2,L/2,f-.001,f+.0004,z-.0008,z+.0008) for z in (-p*.27,p*.27)]+[(x-.0008,x+.0008,f-.001,f+.0004,-p*.27,p*.27) for x in (-L/2,0,L/2)],'chin',q)
    else:
        a,b=-p*.40,p*.10; many('sg',[(-L/2,L/2,f-.001,f+.0004,z-.0008,z+.0008) for z in (a,b)],'chin',q)
    zz=[-p*.24+p*.48*i/16 for i in range(17)] if ways==2 else [-p*.38+p*.20*i/9 for i in range(10)]
    many('mg',[(-L/2+.02,L/2-.02,f-.001,f+.0005,z-.0016,z+.0016) for z in zz],'blade' if ways==1 else 'chin',q)
    logo('HITACHI',.016,0 if ways==2 else L*.34,f+.0005,p*.31 if False else (p*.255 if ways==2 else p*.14),q); return r
# ---- ducted and concealed indoor units
def hangers(r,w,d,h,z=.62):
    for s in (-1,1):
        for y in (.12*d,.86*d): B(r,'sheet',s*w/2+(0 if s>0 else -.003),s*w/2+(.003 if s>0 else 0),y-.016,y+.016,h*z-.055,h*z+.01,.0005); B(r,'sheet',min(s*w/2,s*(w/2+.055)),max(s*w/2,s*(w/2+.055)),y-.014,y+.014,h*z+.006,h*z+.009,.0005); C(r,'foam',.015,s*(w/2+.034),y,h*z+.017,.014,'z',20,.002)
def pipes(r,x,y,z,k=1): tube(r,[(x-.01,y,z),(x+.045*k,y,z),(x+.085*k,y,z-.03)],.009,'copper'); tube(r,[(x-.01,y,z-.07),(x+.05*k,y,z-.07),(x+.11*k,y,z-.07)],.014,'copper'); C(r,'foam',.022,x+.075*k,y,z-.07,.05,'x',20,.003); C(r,'black',.017,x+.015,y+.07,.03,.03,'x',20)
def duct(W,H,D,m='white',outs=2):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); B(r,m,-w/2,w/2,0,d,0,h,.004); many('lid',[(-w/2-.001,w/2+.001,-.001,d+.001,h-.022,h-.0205)],'chin' if m=='white' else 'slat',r)
    ow=min(.30,w*.25); oh=h*.60; span=w*.42
    for i in range(outs):
        cx=-w*.04+span*(i-(outs-1)/2); z0=h*.30; z1=z0+oh
        B(r,'dark',cx-ow/2,cx+ow/2,d-.002,d+.0012,z0,z1,0)
        for a in ((cx-ow/2-.004,cx-ow/2,z0-.004,z1+.004),(cx+ow/2,cx+ow/2+.004,z0-.004,z1+.004),(cx-ow/2,cx+ow/2,z1,z1+.004),(cx-ow/2,cx+ow/2,z0-.004,z0)): B(r,'sheet' if m!='ivory' else 'ivory',a[0],a[1],d,d+.055,a[2],a[3],.0006)
        extrude('scr',[(d+.002,z0+oh*.38),(d+.030,z0+oh*.30),(d+.046,z0+.004),(d+.002,z0+.004)],cx-ow/2+.004,cx+ow/2-.004,mm('panel'),r,.003); C(r,'sheet',.009,cx,d+.008,z0+oh*.66,ow-.01,'x',16)
    screws(r,[(x*w,d+.001,z*h) for x in (-.47,-.02,.02,.47) for z in (.14,.86)]); B(r,'panel' if m!='ivory' else 'ivory',w/2,w/2+.10,d*.42,d*.86,h*.16,h*.82,.003); hangers(r,w,d,h,.84); pipes(r,w/2,d*.22,h*.50)
    many('flt',[(-w/2+.05,w/2-.05,-.0015,0,.04,h-.05)],'fin',r); many('flg',[(x-.001,x+.001,-.004,0,.04,h-.05) for x in [-w/2+.05+(w-.1)*i/40 for i in range(41)]],'slat',r)
    logo('HITACHI',h*.10,w*.33,d+.0005,h*.13,r); return r
def concealed(W,H,D,slim=False,m='panel'):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); z0,z1=(.10*h,.90*h) if not slim else (.30*h,.86*h); a,b=-w/2+(.05 if not slim else .045),w/2-(.05 if not slim else .13)
    many('shell',[(-w/2,w/2,0,d,h-.004,h),(-w/2,w/2,0,d,0,.004),(-w/2,-w/2+.004,0,d,0,h),(w/2-.004,w/2,0,d,0,h),(-w/2,w/2,0,.004,0,h),(-w/2,a,d-.004,d,0,h),(b,w/2,d-.004,d,0,h),(-w/2,w/2,d-.004,d,z1,h),(-w/2,w/2,d-.004,d,0,z0)],m,r)
    many('bk',[(a,b,d-.20,d-.196,z0,z1)],'dark',r); n=max(6,int((z1-z0)/.0125))
    for i in range(n): z=z0+(z1-z0)*(i+.5)/n; o=many('fn',[(a+.004,b-.004,-.006,.006,-.0006,.0006)],'fin',r); o.location=(0,-(d-.05-.10*(i/n)),z); o.rotation_euler=(math.radians(28),0,0)
    many('cf',[(x-.0008,x+.0008,d-.17,d-.05,z0,z1) for x in [a+(b-a)*i/5 for i in range(6)]],'fin',r)
    many('fl',[(a-.004,a,d,d+.030,z0-.004,z1+.004),(b,b+.004,d,d+.030,z0-.004,z1+.004),(a,b,d,d+.030,z1,z1+.004),(a,b,d,d+.030,z0-.004,z0)],'panel',r)
    screws(r,[(x*w,d+.001,h-.009) for x in (-.48,-.24,0,.24,.48)]+[(x*w,d+.001,.008) for x in (-.46,.46)]); hangers(r,w,d,h,.55)
    C(r,'black',.017,-w/2-.004,d-.05,h*.72,.012,'x',24,.002); C(r,'black',.022,-w/2-.006,d-.05,.045,.03,'x',24,.003); C(r,'panel',.010,-w/2-.022,d-.05,.045,.012,'x',6)
    e=root('side'); e.parent=r; e.matrix_local=Matrix.Translation((-w/2,-d*.55,0))@Matrix.Rotation(-math.pi/2,4,'Z'); logo('HITACHI',h*.14 if not slim else h*.16,0,.0006,h*.66,e); pipes(r,w/2,d*.35,h*.62,.8)
    if slim: B(r,'panel',b+.012,w/2-.004,d,d+.012,.012,h-.012,.002); logo('HITACHI',.013,(a+b)/2-.0,d+.0006,h*.16,r); [C(r,'black',.012,w/2-.03,d+.013,h*q,.004,'y',20) for q in (.3,.7)]
    return r
def floorc(W,H=620,D=202):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); B(r,'panel',-w/2+.05,w/2-.05,0,d,.05,h,.003); B(r,'sheet',-w/2,-w/2+.05,.02,d-.01,.05,h-.03,.002); B(r,'sheet',w/2-.05,w/2,.02,d-.01,.05,h-.03,.002)
    many('sl',[(-w/2+.08,w/2-.08,.035,.115,h-.001,h+.0008)],'dark',r); many('sv',[(x-.001,x+.001,.035,.115,h-.002,h+.004) for x in [-w/2+.08+(w-.16)*i/24 for i in range(25)]],'slat',r); many('sf',[(-w/2+.074,w/2-.074,.029,.035,h,h+.018),(-w/2+.074,w/2-.074,.115,.121,h,h+.018),(-w/2+.074,-w/2+.080,.029,.121,h,h+.018),(w/2-.080,w/2-.074,.029,.121,h,h+.018)],'sheet',r)
    many('in',[(-w/2+.08,w/2-.08,.03,d-.03,.048,.05)],'dark',r); many('jn',[(-w/2+.05,w/2-.05,d-.001,d+.0006,h*.5-.001,h*.5+.001)],'chin',r); screws(r,[(-w/2+.07+(w-.14)*i/6,d+.001,z) for i in range(7) for z in (.075,h*.47,h*.53,h-.02)])
    for s in (-1,1): B(r,'sheet',s*(w/2-.03)-.012,s*(w/2-.03)+.012,.05,.075,0,.10,.001); B(r,'sheet',s*(w/2-.03)-.022,s*(w/2-.03)+.022,.03,.10,0,.004,.001)
    for z,rr in ((h*.72,.009),(h*.60,.014)): tube(r,[(w/2-.01,.09,z),(w/2+.03,.09,z),(w/2+.05,.09,z-.03)],rr,'copper'); C(r,'brass',rr+.006,w/2+.012,.09,z,.022,'x',6)
    C(r,'black',.018,w/2+.008,.13,h*.25,.03,'x',20); return r
def convert(W,H=680,D=230):
    """floor/ceiling unit, standing on the floor"""
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); pr=[(0,0),(0,h*.985),(.35*d,h)]+bez((.35*d,h),(.78*d,h),(.95*d,h*.93),(d,h*.72),10)[1:]+bez((d,h*.72),(d*1.01,h*.40),(d*.97,h*.10),(d*.86,0),10)[1:]
    extrude('bd',pr,-w/2+.045,w/2-.045,mm('white'),r,.002); 
    for a,b in ((-w/2,-w/2+.047),(w/2-.047,w/2)): extrude('cap',offset(pr,-.004) if False else pr,a,b,mm('white'),r,.010,3)
    o=B(r,'dark',-w/2+.075,w/2-.075,0,.002,-.042,.042,.0); o.location=(0,-d*.80,h*.957); o.rotation_euler=(math.radians(-52),0,0)
    o=B(r,'white',-w/2+.080,w/2-.080,-.002,.004,-.034,.026,.002); o.location=(0,-d*.805,h*.965); o.rotation_euler=(math.radians(-38),0,0)
    many('gd',[(-w/2+.055,w/2-.055,d*.955,d*.993,h*.055,h*.33)],'blade',r); n=int((w-.12)/.0105); many('gv',[(x-.0026,x+.0026,d*.96,d*1.008,h*.05,h*.335) for x in [-w/2+.06+(w-.12)*i/n for i in range(n+1)]],'white',r); many('gh',[(-w/2+.055,w/2-.055,d*.96,d*1.010,z-.002,z+.002) for z in (h*.05,h*.145,h*.24,h*.335)],'white',r)
    logo('HITACHI',.022,0,d*1.004,h*.56,r); B(r,'label',w*.22,w*.32,d*.99,d*1.006,h*.60,h*.645,.003); B(r,'black',w*.255,w*.285,d*1.0,d*1.0075,h*.608,h*.637,.002); return r
# ---- outdoor units
def fanblades(r,x,z,d,R,m,n=3,depth=.05):
    for i in range(n):
        bm=bmesh.new(); k=9; rows=[]
        for j in range(k+1):
            t=j/k; rr=R*(.17+.78*t); a0=2*math.pi*i/n+.35*t; wd=(2*math.pi/n)*(.62+.10*math.sin(t*math.pi)); rows.append([bm.verts.new((x+rr*math.cos(a0+wd*u/6),-(d-depth*(u/6)*(1-.35*t)),z+rr*math.sin(a0+wd*u/6))) for u in range(7)])
        for j in range(k):
            for u in range(6): bm.faces.new((rows[j][u],rows[j+1][u],rows[j+1][u+1],rows[j][u+1]))
        add('bl',bm,mm(m),r)
def ringset(r,x,z,d,radii,wire,m,dome=0,S=56):
    bm=bmesh.new(); R=max(radii)
    for q in radii:
        dd=d+dome*(1-(q/R)**2); L=[]
        for s in range(S):
            a=2*math.pi*s/S; L.append([bm.verts.new((x+(q+wire*math.cos(t))*math.cos(a),-(dd+wire*math.sin(t)),z+(q+wire*math.cos(t))*math.sin(a))) for t in (0,2.1,4.2)])
        for s in range(S):
            for t in range(3): bm.faces.new((L[s][t],L[(s+1)%S][t],L[(s+1)%S][(t+1)%3],L[s][(t+1)%3]))
    add('rg',bm,mm(m),r)
def spokes(r,x,z,d,R,n,wire,m,dome=0):
    for i in range(n):
        a=2*math.pi*i/n; tube(r,[(x+q*R*math.cos(a),d+dome*(1-q*q),z+q*R*math.sin(a)) for q in (.12,.5,.8,1.0)],wire,m,6)
def shroud(r,x,z,d,R,depth=.09):
    bm=bmesh.new(); S=56; a=[bm.verts.new((x+R*math.cos(6.2832*s/S),-d,z+R*math.sin(6.2832*s/S))) for s in range(S)]; b=[bm.verts.new((x+R*.97*math.cos(6.2832*s/S),-(d-depth),z+R*.97*math.sin(6.2832*s/S))) for s in range(S)]; bm.faces.new(b)
    for s in range(S): bm.faces.new((a[s],a[(s+1)%S],b[(s+1)%S],b[s]))
    o=add('sh',bm,mm('dark'),r); o.data.flip_normals(); return o
def holed(r,x0,x1,z0,z1,d,cx,cz,R,m,t=.004):
    """front plate with a round fan opening"""
    bm=bmesh.new(); S=56; ang=[2*math.pi*s/S for s in range(S)]
    def edge(a):
        c,s=math.cos(a),math.sin(a); k=min([v for v in ((x1-cx)/c if c>1e-6 else 9,(x0-cx)/c if c<-1e-6 else 9,(z1-cz)/s if s>1e-6 else 9,(z0-cz)/s if s<-1e-6 else 9)]); return cx+c*k,cz+s*k
    for co in ((x1,z1),(x0,z1),(x0,z0),(x1,z0)): 
        a=math.atan2(co[1]-cz,co[0]-cx)%(2*math.pi); ang[min(range(S),key=lambda i:abs((ang[i]-a+math.pi)%(2*math.pi)-math.pi))]=a
    I=[bm.verts.new((cx+R*math.cos(a),-d,cz+R*math.sin(a))) for a in ang]; I2=[bm.verts.new((cx+R*math.cos(a),-(d-.02),cz+R*math.sin(a))) for a in ang]; O=[bm.verts.new((edge(a)[0],-d,edge(a)[1])) for a in ang]
    for s in range(S): q=(s+1)%S; bm.faces.new((I[s],O[s],O[q],I[q])); bm.faces.new((I2[s],I[s],I[q],I2[q]))
    me=bpy.data.meshes.new('hp'); bm.normal_update(); bm.to_mesh(me); bm.free(); me.materials.append(mm(m)); o=bpy.data.objects.new('hp',me); bpy.context.collection.objects.link(o); o.parent=r; me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(30)); return o
def valves(r,x,y,z,gap=.075):
    B(r,'sheet',x,x+.004,y-.04,y+.04,z-.05,z+gap+.05,.001)
    for k,rr in ((0,.013),(1,.010)): C(r,'brass',rr,x+.022,y,z+k*gap,.038,'x',16,.002); C(r,'brass',rr+.004,x+.045,y,z+k*gap,.016,'x',6,.001); C(r,'brass',rr*.75,x+.022,y+.014,z+k*gap,.03,'y',12)
def feet(r,w,d,base=.02):
    for s in (-1,1): B(r,'sheet',s*w*.32-.028,s*w*.32+.028,-.025,d+.025,0,base+.002,.002)
def shell(r,m,w,h,d,base=.02):
    many('bk',[(-w/2,w/2,0,.004,base,h),(-w/2,-w/2+.004,0,d-.0004,base,h),(w/2-.004,w/2,0,d-.0004,base,h),(-w/2+.001,w/2-.001,0,d-.0006,base,base+.004)],m,r); B(r,m,-w/2-.004,w/2+.004,-.004,d+.004,h-.03,h,.005)
    many('coil',[(-w/2+.05,w/2-.05,-.001,0,base+.05,h-.05)],'fin',r); many('cg',[(x-.0008,x+.0008,-.006,0,base+.05,h-.05) for x in [-w/2+.05+(w-.1)*i/44 for i in range(45)]],'guard',r)
def odu_rac(W,H,D):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); feet(r,w,d); shell(r,'white',w,h,d); g=w*.70; cx=-w/2+g/2+.008; cz=(h+.02)/2; R=min(g*.44,h*.40)
    holed(r,-w/2,w/2,.022,h-.028,d,cx,cz,R,'white'); shroud(r,cx,cz,d,R); fanblades(r,cx,cz,d-.025,R,'blade'); C(r,'blade',R*.17,cx,d-.03,cz,.05,'y',28,.004)
    G=[]; a0,a1,b0,b1=cx-g/2+.014,cx+g/2-.012,.045,h-.05; n=int((b1-b0)/.0125)
    G+=[(a0,a1,d+.010,d+.0125,b0+(b1-b0)*i/n-.0008,b0+(b1-b0)*i/n+.0008) for i in range(n+1)]; k=int((a1-a0)/.042); G+=[(a0+(a1-a0)*i/k-.0012,a0+(a1-a0)*i/k+.0012,d+.0085,d+.0115,b0,b1) for i in range(k+1)]; many('msh',G,'guardw',r)
    many('mf',[(a0-.006,a0,d-.001,d+.014,b0-.006,b1+.006),(a1,a1+.006,d-.001,d+.014,b0-.006,b1+.006),(a0,a1,d-.001,d+.014,b1,b1+.006),(a0,a1,d-.001,d+.014,b0-.006,b0)],'white',r)
    x0,x1=cx+g/2+.018,w/2-.020; prism('pl',[(x+(x0+x1)/2,z) for x,z in rounded_rect(x1-x0,h*.74,.022)],d-.002,d+.012,mm('white'),r,.004,cz=h*.52); logo('HITACHI',(x1-x0)*.20,(x0+x1)/2,d+.0125,h*.80,r) 
    B(r,'white',w/2-.001,w/2+.030,d*.35,d*.75,h*.60,h*.82,.006); many('sv',[(w/2,w/2+.003,d*.30,d*.80,h*(.20+.05*i),h*(.20+.05*i)+.004) for i in range(6)],'chin',r); valves(r,w/2,d*.25,h*.14); return r
def odu_box(W,H,D,m='ivory',fan='mid'):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); feet(r,w,d); shell(r,m,w,h,d); cz=(h+.02)/2; R=h*.365; cx=0 if fan=='mid' else -w/2+R+.045
    holed(r,-w/2,w/2,.022,h-.028,d,cx,cz,R*.94,m); shroud(r,cx,cz,d,R*.94,.14); fanblades(r,cx,cz,d-.03,R*.90,'bladel' if m=='ivory' else 'blade',4 if m=='ivory' else 3,.07); C(r,'guardw',R*.19,cx,d+.026,cz,.006,'y',32,.002); C(r,'blade',R*.16,cx,d-.03,cz,.06,'y',28,.004)
    n=int(R/.0125); ringset(r,cx,cz,d+.006,[R*(.22+.78*i/n) for i in range(n+1)],.0011,'guard',.018); spokes(r,cx,cz,d+.0075,R,8,.0020,'guardw',.018)
    for i in range(8): a=math.pi/4*i+.0; B(r,'sheet',cx+R*1.03*math.cos(a)-.009,cx+R*1.03*math.cos(a)+.009,d,d+.009,cz+R*1.03*math.sin(a)-.009,cz+R*1.03*math.sin(a)+.009,.001)
    many('sm',[(w/2-.0005,w/2+.0012,.01,d-.01,h*.52,h*.522),(-w/2-.0012,-w/2+.0005,.01,d-.01,h*.52,h*.522)],'chin',r); logo('HITACHI',.034 if W<1000 else .040,w/2-.115,d+.0006,h-.075,r); screws(r,[(x*w,d+.001,z) for x in (-.48,-.16,.16,.48) for z in (.035,h-.045)]); valves(r,w/2,d*.3,h*.16,.085)
    if m=='ivory' and fan=='mid': 
        e=root('l'); e.parent=r; e.rotation_euler=(0,0,math.pi); e.location=(0,-d,0); valves(e,w/2,d*.7,h*.16,.085)
    return r
def odu_multi(W=980,H=770,D=360):
    w,h,d=W/1e3,H/1e3,D/1e3; r=odu_box(W,H,D,'white','left')
    for o in list(r.children):
        if o.name.startswith('logo'): bpy.data.objects.remove(o)
    x0,x1=w/2-.215,w/2-.022; many('cs',[(x0-.012,x0-.0108,d-.001,d+.0006,.03,h-.03),(x0-.011,w/2-.004,d-.001,d+.0006,h*.50-.0006,h*.50+.0006)],'chin',r)
    B(r,'white',x0,x1,d,d+.006,h*.53,h*.95,.004); B(r,'white',x0,x1,d,d+.006,h*.08,h*.47,.004); logo('HITACHI',.028,(x0+x1)/2,d+.0066,h*.87,r); logo('air365',.030,(x0+x1)/2,d+.0066,h*.20,r,'red'); B(r,'blade',(x0+x1)/2-.03,(x0+x1)/2+.03,d+.005,d+.0068,h*.60,h*.64,.002); return r
def vrf(W,D=775,H=1805):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); m='ivory'; hood=.29
    B(r,m,-w/2+.004,w/2-.004,.01,d-.01,0,.095,.004); many('fk',[(x-.075,x+.075,d-.0105,d-.0085,.030,.062) for x in (-w*.27,w*.27)]+[(-w/2+.003,-w/2+.005,y-.06,y+.06,.03,.062) for y in (d*.3,d*.7)],'dark',r)
    B(r,m,-w/2,w/2,d-.06,d,.095,h-hood-.004,.006); 
    for s in (-1,1): B(r,m,min(s*w/2,s*(w/2-.05)),max(s*w/2,s*(w/2-.05)),0,.05,.095,h-hood-.004,.004)
    many('cl',[(-w/2+.012,-w/2+.014,.05,d-.06,.10,h-hood-.01),(w/2-.014,w/2-.012,.05,d-.06,.10,h-hood-.01),(-w/2+.05,w/2-.05,.010,.012,.10,h-hood-.01)],'coil',r)
    F=[(-w/2+.008,-w/2+.013,y-.0007,y+.0007,.10,h-hood-.01) for y in np.arange(.055,d-.06,.011)]+[(w/2-.013,w/2-.008,y-.0007,y+.0007,.10,h-hood-.01) for y in np.arange(.055,d-.06,.011)]+[(x-.0007,x+.0007,.006,.011,.10,h-hood-.01) for x in np.arange(-w/2+.055,w/2-.05,.013)]; many('fins',F,'steel',r)
    many('mid',[(-w/2+.05,w/2-.05,.10,d-.07,.10,h-hood-.02)],'dark',r); G=[]
    for z in np.arange(.16,h-hood,.10): G+=[(-w/2+.002,-w/2+.005,.05,d-.06,z-.0015,z+.0015),(w/2-.005,w/2-.002,.05,d-.06,z-.0015,z+.0015),(-w/2+.05,w/2-.05,.002,.005,z-.0015,z+.0015)]
    many('gw',G,'guardw',r)
    B(r,m,-w/2,w/2,0,d,h-hood,h-.012,.010); many('hs',[(-w/2+.003,w/2-.003,d-.001,d+.0008,h-hood-.004,h-hood)],'dark',r); 
    many('jl',[(-w/2+.004,w/2-.004,d-.0005,d+.0007,h*.43,h*.4315)]+([(w*.18,w*.1812,d-.0005,d+.0007,.10,h-hood-.004)] if W>1300 else []),'chin',r)
    # discharge fans on top
    n=2 if W>1300 else 1; R=min(.36,w/2/n-.035,d/2-.05)
    for i in range(n):
        t=root('top'); t.parent=r; cx=(i-(n-1)/2)*w/2; t.matrix_local=Matrix.Translation((cx,-d/2,h-.012))@Matrix.Rotation(-math.pi/2,4,'X')
        C(t,'dark',R,0,.0008,0,.0016,'y',56); fanblades(t,0,0,.010,R*.95,'blade',3,.008); C(t,'blade',R*.18,0,.012,0,.02,'y',28,.003); ringset(t,0,0,.014,[R*(.2+.8*k/11) for k in range(12)],.0022,'guardw',.012); spokes(t,0,0,.016,R*1.02,12,.0026,'guardw',.012); ringset(t,0,0,.008,[R*1.03],.008,m)
    screws(r,[(x*w,d+.001,z) for x in (-.47,.47) for z in (.12,h*.41,h*.45,h-hood-.03,h-hood+.03,h-.04)]); lx=0 if W<1300 else -w*.14; logo('HITACHI',.052,lx,d+.0006,h*.735,r); logo('air365',.040,lx,d+.0006,h*.695,r,'red'); return r
def fresh(W,H,D):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); B(r,'foam',-w/2,w/2,0,d,0,h,.012); ow=min(.62,w*.40); z0,z1=h*.34,h*.80; many('of',[(-ow/2-.02,ow/2+.02,d,d+.014,z0-.02,z1+.02)],'sheet',r); many('od',[(-ow/2,-.05,d+.013,d+.0148,z0,z1),(.05,ow/2,d+.013,d+.0148,z0,z1)],'dark',r); many('oh',[(a,b,d+.014,d+.016,z0+(z1-z0)*q-.002,z0+(z1-z0)*q+.002) for a,b in ((-ow/2,-.05),(.05,ow/2)) for q in (.33,.66)],'slat',r)
    B(r,'panel',w/2,w/2+.12,d*.30,d*.92,h*.10,h*.92,.004); [C(r,'black',.014,w/2+.121,d*.86,h*q,.006,'x',20) for q in (.3,.5,.7)]; hangers(r,w,d,h,.92); pipes(r,w/2,d*.18,h*.5); B(r,'label',w*.36,w*.44,d+.0002,d+.0012,h*.16,h*.34,0); many('in',[(-w*.36,w*.36,-.012,0,h*.2,h*.8)],'sheet',r); many('ind',[(-w*.34,w*.34,-.014,-.0119,h*.23,h*.77)],'dark',r); return r
def erv(W,D,H,flange):
    w,h,d=W/1e3,H/1e3,D/1e3; r=root(); B(r,'steel',-w/2,w/2,0,d,0,h,.004); B(r,'panel',-w*.20,w*.20,d,d+.018,h*.12,h*.88,.003); B(r,'sheet',w*.24,w*.40,d,d+.055,h*.18,h*.94,.003); many('ln',[(-w/2,w/2,d*.5-.001,d*.5+.001,-.0008,0)],'dark',r)
    for s in (-1,1):
        for y in (.25*d,.74*d):
            x=s*(w/2+.045)
            if flange: 
                q=flange/2e3; C(r,'sheet',q,x,y,h*.52,.09,'x',40,.002); C(r,'dark',q*.95,s*(w/2+.0903),y,h*.52,.001,'x',40)
            else: B(r,'sheet',min(x-.045,x+.045),max(x-.045,x+.045),y-.16,y+.16,h*.22,h*.78,.002); B(r,'dark',x+s*.0446-.0006,x+s*.0446+.0008,y-.152,y+.152,h*.235,h*.765,0)
    hangers(r,w,d,h,.9); return r
I=lambda W,k,H=294,D=None,**q:lambda:wall(W,H if W!=780 else 280,D or {780:227,950:235,1050:255}[W],k,**q)
BODY={
 'sumo-1050':I(1050,'band_sumo'),'izen-780':I(780,'band_izen',display=False),'izen-950':I(950,'band_izen'),'izen-1050':I(1050,'band_izen'),'yoshi-780':I(780,'band_yoshi'),'yoshi-1050':I(1050,'band_yoshi'),
 'clean-780':I(780,'clean',D=222,display=False),'clean-950':I(950,'clean',D=230),'clean-1050':I(1050,'clean',D=250),'senpai-780':I(780,'clean',D=222,display=False,inv=False),'senpai-1050':I(1050,'clean',D=250,display=False,inv=False),'shizen-997':lambda:wall(997,294,253,'shizen'),
 'hiwall-798':lambda:wall(798,295,245,'plain',False),'hiwall-997':lambda:wall(997,295,258,'plain',False),'hiwall-1100':lambda:wall(1100,300,260,'plain',False),
 'shizuka':lambda:window('shizuka'),'kaze':lambda:window('kaze'),
 'cass4':lambda:cass4(),'cass4-tall':lambda:cass4(HB=290),'silent':lambda:cass4(950,840,248,52,silent=True),'silent-tall':lambda:cass4(950,840,298,52,silent=True),'cass-compact':lambda:cass4(620,570,285,30,compact=True),
 'cass2':lambda:cassL(1100,710,30,860,630,298,2),'cass2-long':lambda:cassL(1660,710,30,1420,630,298,2),'cass1':lambda:cassL(1420,500,34,1180,450,132,1),'cass1-vrf':lambda:cassL(1100,550,55,910,470,192,1),'cass1-vrf-long':lambda:cassL(1370,550,55,1180,470,192,1),
 'duct-1190':lambda:duct(1190,385,675),'duct-1550':lambda:duct(1550,440,675),'duct-1690':lambda:duct(1690,480,750),'duct-2040':lambda:duct(2040,550,1085),'duct-ivory':lambda:duct(1190,385,675,'ivory'),'duct-ivory-1550':lambda:duct(1550,440,675,'ivory'),'duct-ivory-2040':lambda:duct(2040,550,1085,'ivory'),
 'concealed-1130':lambda:concealed(1130,280,535),'concealed-800':lambda:concealed(800,280,535),'slim-700':lambda:concealed(700,192,447,True),'slim-910':lambda:concealed(910,192,447,True),'slim-1180':lambda:concealed(1180,192,447,True),
 'floorc-900':lambda:floorc(900),'floorc-1170':lambda:floorc(1170),'convert-990':lambda:convert(990),'convert-1285':lambda:convert(1285),'convert-1580':lambda:convert(1580),
 'odu-750':lambda:odu_rac(750,550,290),'odu-800':lambda:odu_rac(800,640,298),'odu-930':lambda:odu_rac(930,680,335),'odu-950':lambda:odu_box(950,740,460),'odu-1110':lambda:odu_box(1110,905,395),'odu-1200':lambda:odu_box(1200,940,550),'odu-duct':lambda:odu_box(1110,905,395,'white','left'),'odu-multi':odu_multi,
 'vrf-975':lambda:vrf(975),'vrf-1235':lambda:vrf(1235),'vrf-1625':lambda:vrf(1625),
 'fresh-1320':lambda:fresh(1320,370,800),'fresh-1270':lambda:fresh(1270,486,1069),'fresh-1950':lambda:fresh(1950,635,805),'erv-962':lambda:erv(962,735,220,144),'erv-1112':lambda:erv(1112,735,270,194),'erv-1115':lambda:erv(1115,1135,390,242),'erv-1550':lambda:erv(1550,1400,540,None)}
WALL=('senpai','sumo','izen','yoshi','clean','shizen','hiwall'); CEIL=('cass','silent')
def bounds():
    bpy.context.view_layer.update(); P=[]
    for o in bpy.data.objects:
        if o.type in('MESH','FONT','CURVE'): P+=[o.matrix_world@Vector(c) for c in o.bound_box]
    return Vector([min(p[i] for p in P) for i in range(3)]),Vector([max(p[i] for p in P) for i in range(3)])
def fit(cam,lo,hi,aspect,pad=1.10):
    """dolly the camera until the box just fills the frame"""
    bpy.context.view_layer.update(); c=(lo+hi)/2; d=(cam.location-c).normalized(); f=cam.data.lens; hw=18/f; hh=hw/aspect if aspect>1 else hw; hw=hw if aspect>1 else hw*aspect
    R=cam.matrix_world.to_3x3(); X,Y=R.col[0],R.col[1]; t=0
    for i in range(8):
        v=Vector([(lo,hi)[i>>k&1][k] for k in range(3)])-c; depth=v.dot(d); t=max(t,abs(v.dot(X))/hw+depth,abs(v.dot(Y))/hh+depth)
    cam.location=c+d*t*pad; return cam
def shot(n,w,h,sm):
    BODY[n](); k=n.split('-')[0]; lo,hi=bounds(); c=(lo+hi)/2; s=max(hi-lo); sc=bpy.context.scene; sc.view_settings.exposure=.30 if k in WALL else .12
    up=k.startswith('cass') or k=='silent'
    world((.62,.74,.92),.30)
    def L(p,sz,e,col=(1,1,1),sy=None): area([c[i]+p[i]*s for i in range(3)],c,sz*s,e*s*s,col,sy*s if sy else None)
    if up: L((-1.2,-1.6,-1.2),1.2,60,(1,.96,.90)); L((1.6,-1.0,-.9),.9,18,(.8,.9,1)); L((0,-.8,1.6),1.4,40); v=Vector((-.55,-1.55,-.80))
    else: L((-1.4,-1.5,1.7),1.1,78,(1,.96,.90)); L((1.9,-1.4,.2),.8,12,(.78,.88,1)); L((.2,-.4,1.7),1.5,15); v=Vector((-.62,-1.7,-.06)) if k in WALL else Vector((-.75,-1.6,.42)) if k not in('vrf',) else Vector((-.80,-1.75,.30))
    if k in('floorc','convert','odu','vrf','shizuka','kaze'): v.z=.30
    cam=camera(c+v*3,c,85); fit(cam,lo,hi,w/h); render('card-'+n,w,h,sm,True)
NOAO=('logo','digits','red','guard','guardw','slat','fin','label')
def web(n):
    BODY[n](); bpy.context.view_layer.update(); sc=bpy.context.scene
    for o in list(bpy.data.objects):
        if o.type in('FONT','CURVE'):
            bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.convert(target='MESH')
    G={}
    for o in [o for o in bpy.data.objects if o.type=='MESH']:
        mw=o.matrix_world.copy(); o.parent=None; o.matrix_world=mw; o.data=o.data.copy(); o.data.transform(mw); o.matrix_world=Matrix.Identity(4)
        if mw.to_3x3().determinant()<0: o.data.flip_normals()
        band=o.name.startswith('band')
        for l in list(o.data.uv_layers):
            if not band: o.data.uv_layers.remove(l)
        if band: o.data.uv_layers[0].name='UVMap'
        else: o.data.uv_layers.new(name='UVMap')
        G.setdefault(o.data.materials[0].name,[]).append(o)
    for o in [o for o in bpy.data.objects if o.type!='MESH']: bpy.data.objects.remove(o)
    J=[]
    for k,l in G.items():
        bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in l]; bpy.context.view_layer.objects.active=l[0]
        if len(l)>1: bpy.ops.object.join()
        a=bpy.context.view_layer.objects.active; a.name=k; a.data.materials.clear(); a.data.materials.append(bpy.data.materials.new('m_'+k)); J.append(a)
    A=[o for o in J if o.name not in NOAO and not o.name.startswith('band')]
    for o in A: o.data.uv_layers.active=o.data.uv_layers.new(name='AO')
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in A]; bpy.context.view_layer.objects.active=A[0]
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.003); bpy.ops.object.mode_set(mode='OBJECT')
    img=bpy.data.images.new('ao',1024,1024,alpha=False)
    for o in A: m=o.data.materials[0]; m.use_nodes=True; t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=img; m.node_tree.nodes.active=t
    sc.cycles.samples=48; sc.world.light_settings.distance=.16; sc.render.bake.margin=5; bpy.ops.object.bake(type='AO'); os.makedirs(SRC+'/web',exist_ok=True); img.filepath_raw=f'{SRC}/web/{n}.png'; img.file_format='PNG'; img.save()
    for o in A: q=o.data.materials[0].node_tree.nodes; q.remove(q.active)
    lo,hi=bounds(); bpy.ops.export_scene.gltf(filepath=f'{SRC}/web/{n}.glb',export_format='GLB',export_yup=True,export_apply=True,export_lights=False,export_cameras=False)
    print('SIZE',n,[round((hi[i]-lo[i])*1000) for i in range(3)],'verts',sum(len(o.data.vertices) for o in J))
if __name__=='__main__':
    what=sys.argv[1]; names=sys.argv[2].split(',') if sys.argv[2]!='all' else list(BODY); lib.HERE=SRC
    for n in names:
        reset()
        if what=='card': shot(n,int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]))
        if what=='web': web(n)
        print('DONE',n,flush=True)
