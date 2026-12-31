"""Live 3D parts for the technology page. Usage: python parts.py <explode|fan|coil|valve>  ->  web/<name>.glb (and .png shading for the single parts).
explode.glb holds one node per part (p_chassis, p_fan, p_coil, p_filter, p_panel, p_louvre) in their assembled places; the page moves them."""
import sys,os,math; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
import bodies as BD
from bodies import *
import scenes as sc
def fan(r,L=.80,cx=.095,cz=.125,N=22,S=7,n=8):
    R0,R1=.032,.0515; seg=L/S; bm=bmesh.new()
    for s in range(S):
        for i in range(N):
            a=2*math.pi*i/N+s*math.pi/N*.9; prev=None
            for q in range(n+1):
                x=(s-S/2)*seg+.003+(seg-.006)*q/n; w=.0030*math.sin(q/n*math.pi*4); row=[]
                for t in range(3): p=R0+(R1-R0)*t/2+w*t/2; b=a+.42*(t/2)**1.6; row.append(bm.verts.new((x,-cx-p*math.cos(b),cz+p*math.sin(b))))
                if prev: [bm.faces.new((prev[t],prev[t+1],row[t+1],row[t])) for t in range(2)]
                prev=row
    add('fan_b',bm,mm('blade'),r); [C(r,'black',R1+.0012,(s-S/2)*seg,cx,cz,.004,'x',40) for s in range(S+1)]; C(r,'steel',.006,-L/2-.02,cx,cz,.05,'x',16); C(r,'steel',.006,L/2+.02,cx,cz,.05,'x',16)
def coil(r,W=.84,n=118):
    many('coil_f',[(-W/2+W*i/(n-1)-.0007,-W/2+W*i/(n-1)+.0007,.186,.226,.045,.262) for i in range(n)],'slat',r)
    for j in range(8):
        for q in (0,1): C(r,'copper',.0042,0,.197+.018*q,.062+.026*j,W+.03,'x',12)
    for s in (-1,1):
        for q in (0,1):
            for j in range(4): z=.062+.052*j+(0 if s>0 else .026); 
            for j in range(4 if s>0 else 3): z=.062+.052*j+(0 if s>0 else .026); tube(r,[(s*(W/2+.012),.197+.018*q,z),(s*(W/2+.030),.197+.018*q,z+.013),(s*(W/2+.012),.197+.018*q,z+.026)],.0042,'copper',8)
def filt(r):
    many('filt_v',[(-.42+.84*i/62-.0007,-.42+.84*i/62+.0007,.243,.2446,.052,.255) for i in range(63)],'guard',r); many('filt_h',[(-.42,.42,.2432,.2444,.055+.2*i/15-.0007,.055+.2*i/15+.0007) for i in range(16)],'guard',r)
    for a in ((-.426,.426,.045,.053),(-.426,.426,.253,.261)): B(r,'panel',a[0],a[1],.240,.248,a[2],a[3],.0015)
    for x in (-.426,-.145,.139,.420): B(r,'panel',x,x+.006,.240,.248,.045,.261,.0015)
def valve(r):
    z=.11; c=lambda m,R,zz,h,sg=48,b=0: C(r,m,R,0,0,zz,h,'z',sg,b)
    c('brass',.0125,z,.040,48,.0012); c('brass',.0165,z+.017,.008,6,.0008); c('slat',.009,z+.034,.03,32,.0008); c('black',.0235,z+.052,.036,56,.0035); c('red',.0239,z+.052,.006,56,.0004); c('slat',.0095,z+.076,.014,32,.0035); B(r,'black',.018,.042,-.009,.009,z+.040,z+.062,.002)
    tube(r,[(.012,0,z-.004),(.05,0,z-.004),(.085,0,z-.012),(.10,0,z-.05),(.10,0,.0)],.0064,'copper',16); tube(r,[(0,0,z-.018),(0,0,z-.045),(-.012,0,z-.066),(-.05,0,z-.072),(-.13,0,z-.072)],.0064,'copper',16)
    C(r,'brass',.0095,.018,0,z-.004,.012,'x',6,.0006); c('brass',.0095,z-.024,.012,6,.0006)
    for i,m in enumerate(('red','panel','black','gold')): tube(r,[(.041,-.0045+i*.003,z+.05),(.075,-.006+i*.004,z+.046),(.11,-.01+i*.004,z+.066),(.135,-.012+i*.004,z+.07)],.0012,m,6)
def single(f): 
    def go(): r=root('part'); f(r); return r
    return go
def explode():
    r=BD.wall(950,294,235,'clean',display=False,inv=False); g={k:[] for k in('chassis','fan','coil','filter','panel','louvre')}
    for o in list(r.children):
        n=o.name.split('.')[0]; k='panel' if n in('front','accent','logo','band') else 'louvre' if n in('flap','inner') else None if n in('vane',) else 'chassis'; k and g[k].append(o); None if k else bpy.data.objects.remove(o)
    for k,f in (('fan',fan),('coil',coil),('filter',filt)): q=root(k); f(q); g[k]=list(q.children)
    for o in list(bpy.data.objects):
        if o.type in('FONT','CURVE'): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.convert(target='MESH')
    bpy.context.view_layer.update(); keep=[]
    for k,l in g.items():
        ms=[]
        for o in l: ms+=[x for x in [o,*o.children_recursive] if x.type=='MESH']
        M={}
        for o in ms:
            mw=o.matrix_world.copy(); o.parent=None; o.data=o.data.copy(); o.data.transform(mw); o.matrix_world=Matrix.Identity(4); [o.data.uv_layers.remove(u) for u in list(o.data.uv_layers)]; M.setdefault(o.data.materials[0].name,[]).append(o)
        e=bpy.data.objects.new('p_'+k,None); bpy.context.collection.objects.link(e); keep.append(e)
        for m,os_ in M.items():
            bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in os_]; bpy.context.view_layer.objects.active=os_[0]
            if len(os_)>1: bpy.ops.object.join()
            a=bpy.context.view_layer.objects.active; a.name=f'{k}_{m}'; a.data.materials.clear(); a.data.materials.append(bpy.data.materials.get('m_'+m) or bpy.data.materials.new('m_'+m)); a.parent=e; keep.append(a)
    for o in list(bpy.data.objects):
        if o not in keep: bpy.data.objects.remove(o)
    os.makedirs(H+'/web',exist_ok=True); bpy.ops.export_scene.gltf(filepath=H+'/web/explode.glb',export_format='GLB',export_yup=True,export_apply=True,export_lights=False,export_cameras=False); print('EXPLODE',[(o.name,len(o.data.vertices)) for o in keep if o.type=='MESH'])
if __name__=='__main__':
    n=sys.argv[1]; reset(); BD.mm('steel'); lib.HERE=H
    if n=='explode': explode()
    else: BODY['part-'+n]=single({'fan':fan,'coil':coil,'valve':valve}[n]); web('part-'+n)
    print('DONE',n)
