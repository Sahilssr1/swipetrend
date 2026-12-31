"""3D plates for the home and airCloud Go demo: the wall with a Toushi+ (flap shut and open), a remote, and a phone.
Usage: python demo.py <off|on|remote|remote-wide|phone> <width px> <samples>.  Follows the cinematic-3d-realism passes: plaster noise and relief,
varied roughness, contact shadows, low window light with soft gobo shadows, filmic tone mapping. Needs hit.ttf beside it (see bodies.py)."""
import sys,os; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
import bodies as BD
from bodies import *
import scenes as sc
from bpy_extras.object_utils import world_to_camera_view as wcv
def pos(cam,p): v=wcv(bpy.context.scene,cam,Vector(p)); return round(v.x,4),round(1-v.y,4)
def room(open_):
    pl=sc.M('plaster2',(.83,.81,.785),.9); box('wall',-3,3,-.05,0,-1,4,sc.bump(pl,9,.10),None,0)
    r=BD.wall(1050,294,235,'clean',display=False); r.location=(0,0,2.12)
    if open_:
        for o in r.children:
            n=o.name.split('.')[0]
            if n=='flap': o.rotation_euler=(math.radians(34),0,0)
    sc.sun((50,0,-40),4.4,(1,.88,.74),3.4); sc.gobo(-1.9,-2.1,3.35,3.6,2.8,8,sc.M('go',(0,0,0)),rx=0,rz=-38)
    world((.95,.94,.93),.78); area((1.7,-2.6,2.2),(0,0,1.9),2.2,26,(.93,.96,1)); area((0,-1.5,.9),(0,0,2.1),1.6,5,(1,1,1))
    c=camera((0,-3.6,1.86),(0,0,1.86),36*3.36/1.27); bpy.context.view_layer.update()
    print('AC box',pos(c,(-.525,-.235,2.414)),pos(c,(.525,-.235,2.12)),'slot y',pos(c,(0,-.2,2.15)))
def soft(back=(.93,.95,1)):
    world((.80,.82,.85),.55); area((-.30,-.35,.42),(0,0,0),.34,2.6,back,sy=.5); area((.36,-.30,.10),(0,0,0),.22,.9,(1,.97,.93)); area((0,-.6,-.5),(0,0,0),.5,.5)
def pill(name,cx,cz,w,h,r,d0,d1,m,b=.0009): return prism(name,[(x+cx,z+cz) for x,z in rounded_rect(w,h,r,10)],d0,d1,m,None,b,0,4)
MM=.001
def remote(W,HH,cells,lcd):
    """cells: (x,y,w,h,red) in mm from the top left"""
    body=tactile2('rbody',(.86,.86,.855),.36); edge=tactile2('redge',(.62,.62,.615),.42); btn=tactile2('rbtn',(.93,.93,.925),.30); red=tactile2('rred',(.42,.006,.018),.30); glass=mat('rlcd',(.44,.49,.43),.18,0,.7); rim=mat('rrim',(.05,.05,.05),.35,0,.4)
    q=lambda x,y,w,h: ((x+w/2-W/2)*MM,(HH/2-y-h/2)*MM,w*MM,h*MM)
    pill('b0',0,0,W*MM,HH*MM,min(W,HH)*.23*MM,0,.013,edge,.003); pill('b1',0,0,(W-1.4)*MM,(HH-1.4)*MM,min(W,HH)*.21*MM,.012,.0165,body,.0024)
    a=q(*lcd); pill('l0',a[0],a[1],a[2]+.0016,a[3]+.0016,.0046,.0160,.01668,rim,.0003); pill('l1',*a,.004,.0162,.01690,glass,.0002)
    for c in cells:
        a=q(*c[:4]); r=min(a[2],a[3])*.30; pill('w',a[0],a[1],a[2]+.0012,a[3]+.0012,r+.0006,.0160,.01662,rim,.0002); pill('k',*a,r,.0162,.0188,red if c[4] else btn,.0011)
def tactile2(n,c,r): m=mat(n,c,r,0,.18); tactile(m); return m
def phone(W=74,HH=152):
    fr=mat('pf',(.16,.16,.165),.26,1,.2); gl=mat('pg',(.004,.004,.0045),.05,0,1); scr=mat('ps',(.02,.02,.02),.4)
    pill('f',0,0,W*MM,HH*MM,.0125,0,.0082,fr,.0026); pill('g',0,0,(W-1.6)*MM,(HH-1.6)*MM,.0118,.0079,.0085,gl,.0004)
    for z,h in ((.036,.012),(.018,.019),(-.002,.0)): 
        if h: box('btn',-W/2*MM-.0009,-W/2*MM+.001,.0026,.0056,z-h/2,z+h/2,fr,None,.0006)
    box('btn',W/2*MM-.001,W/2*MM+.0009,.0026,.0056,.012,.038,fr,None,.0006)
CELLS=[(7,46,42,17,1),(7,67,19.5,17,0),(29.5,67,19.5,17,0),(7,88,19.5,17,0),(29.5,88,19.5,17,0)]; LCD=(7,8,42,33); RW,RH=56,113
WIDE=[(44+k*22.6,5,20,22,1 if k==0 else 0) for k in range(5)]; LCDW=(6,5,34.5,22); WW,WH=160,32
if __name__=='__main__':
    n,w,sm=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); reset(); BD.mm('steel'); lib.HERE=os.environ.get('OUT',H)
    if n in('on','off'): room(n=='on'); render('demo-'+n,w,w,sm)
    else:
        if n=='phone': phone(); ww,hh=78,156
        elif n=='remote': remote(RW,RH,CELLS,LCD); ww,hh=60,117
        else: remote(WW,WH,WIDE,LCDW); ww,hh=164,36
        soft(); c=camera((0,-.9,0),(0,0,0),50,ortho=max(ww,hh)*MM); render('demo-'+n,w,round(w*hh/ww),sm,True)
    print('DONE',n)
