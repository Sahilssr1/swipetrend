"""Close-ups for the technology page. Usage: python tech.py <fan|valve|sensor|coil> <width> <samples>. Illustrations of the parts, not service drawings."""
import sys,os,math; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
import bodies as BD
from bodies import *
import scenes as sc
def dof(cam,dist,f=2.8): cam.data.dof.use_dof=True; cam.data.dof.focus_distance=dist; cam.data.dof.aperture_fstop=f
def ground(c=(.62,.61,.60)): 
    m=sc.bump(sc.M('ground',c,.75),60,.02); box('fl',-4,4,-4,4,-.02,0,m,None,0); box('bk',-4,4,-1.6,-1.55,0,4,m,None,0)
def fan():
    """a cross-flow fan with wavy blades, seen along its length"""
    k=mat('fanb',(.30,.31,.32),.34,0,.25); disc=mat('fand',(.22,.225,.23),.38,0,.2); N=34; L=7; seg=.11; R0,R1=.034,.0535
    for s in range(L):
        off=s*math.pi/N*.9
        for i in range(N):
            a=2*math.pi*i/N+off; bm=bmesh.new(); prev=None; n=22
            for q in range(n+1):
                x=(s-L/2)*seg+.003+(seg-.006)*q/n; w=.0032*math.sin(q/n*math.pi*4); row=[]
                for t in range(6):
                    p=R0+(R1-R0)*t/5+(w if t>3 else w*t/5); b=a+.42*(t/5)**1.6; row.append(bm.verts.new((x,-p*math.cos(b),p*math.sin(b))))
                if prev: [bm.faces.new((prev[t],prev[t+1],row[t+1],row[t])) for t in range(5)]
                prev=row
            o=add('blade',bm,k); md=o.modifiers.new('s','SOLIDIFY'); md.thickness=.0009
    for s in range(L+1): cyl('d',R1+.0012,(s-L/2)*seg,0,0,.004,disc,None,'x',72,.0006)
    cyl('sh',.007,-L/2*seg-.03,0,0,.08,mat('steel2',(.7,.7,.7),.25,1),None,'x',32)
    for o in list(bpy.data.objects):
        if o.type=='MESH': o.location.z+=.0
    world((.92,.93,.95),.45); area((-.5,-.6,.7),(0,0,0),.5,16); area((.6,-.3,.25),(.1,0,0),.3,4,(1,.93,.86)); area((0,.5,.5),(0,0,0),.5,10,(.85,.92,1))
    m=sc.M('bg',(.55,.545,.54),.9); box('bk',-2,2,-.9,-.88,-2,2,m,None,0); box('fl',-2,2,-2,2,-.12,-.1,m,None,0)
    c=camera((-.43,-.36,.20),(-.10,0,.0),62); dof(c,.42,5.6)
def valve():
    """an electronic expansion valve: brass body, black stepper coil, copper lines"""
    br=mat('brass',(.72,.50,.20),.26,1); cu=mat('cu2',(.76,.33,.17),.24,1); bl=mat('coilb',(.035,.035,.038),.42,0,.25); rd=mat('red2',(.42,.006,.018),.32,0,.3); st=mat('st',(.72,.72,.72),.2,1); wh=mat('lab',(.86,.86,.85),.5)
    ground(); z=.11
    cyl('b0',.0125,0,0,z,.040,br,None,'z',64,.0012); cyl('b1',.0165,0,0,z+.017,.008,br,None,'z',6,.0008); cyl('b2',.009,0,0,z+.034,.03,st,None,'z',48,.0008)
    cyl('c',.0235,0,0,z+.052,.036,bl,None,'z',72,.0035); cyl('c2',.0238,0,0,z+.052,.006,rd,None,'z',72,.0004); cyl('c3',.0095,0,0,z+.076,.014,st,None,'z',48,.0035)
    box('plug',.018,.042,-.009,.009,z+.040,z+.062,bl,None,.002)
    def t(p,r,m): q=sc.tube(p,r,m); return q
    t([(.012,0,z-.004),(.05,0,z-.004),(.085,0,z-.012),(.10,.0,z-.05),(.10,0,-.02)],.0064,cu); t([(0,0,z-.018),(0,0,z-.045),(-.012,0,z-.066),(-.05,0,z-.072),(-.24,0,z-.072)],.0064,cu)
    cyl('n1',.0095,.018,0,z-.004,.012,br,None,'x',6,.0006); cyl('n2',.0095,0,0,z-.024,.012,br,None,'z',6,.0006)
    for i,c in enumerate(((.4,.01,.01),(.75,.75,.74),(.03,.03,.03),(.55,.35,.02))): t([(.041,-.0045+i*.003,z+.05),(.075,-.006+i*.004,z+.046),(.13,-.01+i*.004,z+.075),(.24,-.012+i*.004,z+.07)],.0011,mat('w%d'%i,c,.45))
    world((.92,.93,.95),.5); area((-.35,-.45,.5),(0,0,z),.35,7); area((.4,-.25,.18),(0,0,z),.2,1.6,(1,.92,.84)); area((.1,.5,.45),(0,0,z),.35,4,(.85,.92,1))
    c=camera((-.16,-.40,.215),(.006,0,.115),70); dof(c,.42,4)
def sensor():
    """the display end of a Toushi+"""
    pl=sc.M('plaster2',(.70,.69,.68),.9); box('wall',-3,3,-.05,0,-1,4,sc.bump(pl,9,.10),None,0)
    r=BD.wall(1050,294,235,'clean',display=False,inv=False); r.location=(0,0,0); g=mat('led',(1,1,1),.5,emit=(1,1,1),es=2.2); rd=mat('ledr',(1,.1,.1),.5,emit=(1,.03,.06),es=5)
    sp=sc.M('sens',(.02,.02,.022),.12,coat=.8); cyl('eye',.013,.455,.229,.105,.010,sp,None,'y',48,.003); cyl('eye2',.0045,.455,.236,.105,.004,mat('gl',(.10,.012,.018),.06,0,1),None,'y',32,.001)
    for i in range(4): cyl('l',.0019,.40+.009*i-.0135+.055,.2335,.142,.002,g if i<3 else rd,None,'y',20)
    world((.9,.92,.95),.6); area((-.4,-1.0,.7),(.35,-.2,.15),.7,16); area((1.1,-.6,.2),(.4,-.2,.1),.4,4,(1,.92,.84))
    c=camera((.70,-.78,.20),(.40,-.20,.135),62); dof(c,.66,4)
if __name__=='__main__':
    n,w,sm=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); reset(); BD.mm('steel'); lib.HERE=os.environ.get('OUT',H); {'fan':fan,'valve':valve,'sensor':sensor,'coil':lambda: sc.coil('clean')}[n](); render('tech-'+n,w,w*3//4,sm); print('DONE',n)
