from split2 import *
import random
mode,dev,W,H,sm=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
random.seed(3); s=reset(); fin2(); s.view_settings.look='AgX - Medium High Contrast'
split2(950,294,230,'white',36)
# limewashed plaster: trowel sweeps, pits and slow colour drift
m=mat('lime',(.52,.47,.41),.93); nt=m.node_tree; b=nt.nodes['Principled BSDF']; L=nt.links.new; N=nt.nodes.new
co=N('ShaderNodeTexCoord'); mp=N('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,.5,0); mp.inputs['Scale'].default_value=(1,1,2.6); L(co.outputs['Object'],mp.inputs[0])
def noi(sc,det,src,dist=0): n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=sc; n.inputs['Detail'].default_value=det; n.inputs['Distortion'].default_value=dist; L(src,n.inputs['Vector']); return n.outputs[0]
sweep=noi(3.2,7,mp.outputs[0],.45); fine=noi(46,6,co.outputs['Object']); pit=noi(210,3,co.outputs['Object']); slow=noi(.9,3,co.outputs['Object'])
rp=N('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position=.30; rp.color_ramp.elements[1].position=.72; rp.color_ramp.elements[0].color=(.47,.425,.375,1); rp.color_ramp.elements[1].color=(.565,.52,.465,1); L(sweep,rp.inputs[0]); L(rp.outputs[0],b.inputs['Base Color'])
prev=None
for src,st,ds in ((slow,.5,.02),(sweep,.38,.007),(fine,.35,.0035),(pit,.25,.0012)):
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=ds; L(src,bp.inputs['Height']); 
    if prev: L(prev,bp.inputs['Normal'])
    prev=bp.outputs[0]
L(prev,b.inputs['Normal'])
box('wall',-6,6,-.3,0,-4,4,m,None,0)
# room behind the camera so the plastic has something to reflect
r=mat('room',(.55,.52,.48),.9); box('floor',-6,6,.0,7,-2.3,-2.2,mat('fl',(.24,.16,.10),.4),None,0); box('back',-6,6,6.5,6.6,-2.3,2,r,None,0); box('side',5.0,5.1,0,7,-2.3,2,r,None,0)
g=mat('gobo',(.05,.05,.05)); 
def sun(az,el,e,c,ang):
    l=bpy.data.lights.new('s','SUN'); l.energy=e; l.color=c; l.angle=math.radians(ang); o=bpy.data.objects.new('s',l); bpy.context.collection.objects.link(o)
    d=Vector((math.sin(math.radians(az))*math.cos(math.radians(el)),math.cos(math.radians(az))*math.cos(math.radians(el)),-math.sin(math.radians(el)))); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); return d
if mode=='hot':
    d=sun(52,27,7.6,(1,.69,.40),.7); C=Vector((-.55 if dev=='d' else 0,0,-.25 if dev=='d' else -.55))-d*3.0
    x=d.cross(Vector((0,0,1))).normalized(); z=x.cross(d).normalized()
    root=bpy.data.objects.new('gr',None); bpy.context.collection.objects.link(root); root.matrix_world=__import__('mathutils').Matrix((( x.x,-d.x,z.x,C.x),(x.y,-d.y,z.y,C.y),(x.z,-d.z,z.z,C.z),(0,0,0,1)))
    # louvred blind, a few slats hanging slightly off
    for i in range(34):
        o=box('sl',-1.6,1.6,-.022,.022,-.0012,.0012,g,root,0); o.location=(0,0,-1.6+i*.097); o.rotation_euler=(math.radians(31+random.uniform(-2.5,2.5)),random.uniform(-.004,.004),0)
    for a in (-1.68,1.62): box('jm',a,a+.06,-.03,.03,-1.8,1.8,g,root,0)
    box('mid',-.03,.03,-.03,.03,-1.8,1.8,g,root,0)
    # leaves outside the window
    for q in range(230):
        cx=random.gauss(-1.0,.42); cz=random.gauss(-.75,.42); bm=bmesh.new(); Ls=random.uniform(.10,.20); w=Ls*.2
        bm.faces.new([bm.verts.new(p) for p in ((0,0,0),(Ls*.35,0,w),(Ls*.7,0,w*.8),(Ls,0,0),(Ls*.7,0,-w*.8),(Ls*.35,0,-w))]); o=add('lf',bm,g,root); o.location=(cx,.5+random.random()*.7,cz); o.rotation_euler=(random.uniform(-.7,.7),random.uniform(-2.2,-.6),random.uniform(-.6,.6))
    world((.52,.66,1),.62); area((3.6,-3.2,.6),(0,0,0),2.4,34,(1,.80,.62))
else:
    world((.46,.66,.92),.17); area((-2.5,-1.55,1.75),(.25,0,.05),1.1,122,(.72,.88,1),sy=1.7); area((3.8,-3.6,-.2),(0,0,0),2.6,16,(.50,.74,1))
if dev=="d": cx,cz,dist,vw=-.583,-.219,3.2,2.65
else: cx,cz,dist,vw=0,-.478,3.0,1.12
c=camera((cx,-dist,cz),(cx,0,cz),50); c.data.sensor_fit='HORIZONTAL'; c.data.sensor_width=36; c.data.lens=36*dist/vw
s.view_settings.exposure=.02 if mode=='hot' else .42
render(f'plate-{mode}-{dev}',W,H,sm); print('DONE',mode,dev)
