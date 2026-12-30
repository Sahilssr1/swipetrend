from split2 import *
reset(); fin2(); r=split2(950,294,230,'white',0,None)
def base(o): return o.name.split('.')[0]
bpy.context.view_layer.update()
for o in list(bpy.data.objects):
    if o.type=='MESH' and not o.data.uv_layers.get('UVMap'): o.data.uv_layers.new(name='UVMap')
groups={'front':[],'flap':[],'accent':[],'body':[],'dark':[],'inner':[]}
for o in list(bpy.data.objects):
    if o.type!='MESH': continue
    b=base(o); mn=o.data.materials[0].name
    k='flap' if b in('flap','flaprib') else b if b in('front','accent','inner') else 'dark' if mn in('cavity','vane','gloss') else 'body'
    groups[k].append(o)
objs=[]
for k,l in groups.items():
    bpy.ops.object.select_all(action='DESELECT'); l.sort(key=lambda o:base(o)!=k)
    for o in l: o.select_set(True)
    bpy.context.view_layer.objects.active=l[0]
    if len(l)>1: bpy.ops.object.join()
    a=bpy.context.view_layer.objects.active; a.name=k; a.data.materials.clear(); a.data.materials.append(bpy.data.materials.new('m_'+k)); objs.append(a)
flap=bpy.data.objects['flap']
print('VERTS',{o.name:len(o.data.vertices) for o in objs})
# second UV set for baked occlusion, louvre open as it is on screen
for o in objs: u=o.data.uv_layers.new(name='AO'); o.data.uv_layers.active=u
bpy.ops.object.select_all(action='DESELECT')
for o in objs: o.select_set(True)
bpy.context.view_layer.objects.active=objs[0]
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
img=bpy.data.images.new('ao',1024,1024,alpha=False)
for o in objs:
    m=o.data.materials[0]; m.use_nodes=True; t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=img; m.node_tree.nodes.active=t
flap.rotation_euler.x=math.radians(36)
w=box('wall',-2,2,-.05,0,-1.5,1.5,mat('w',(.6,.6,.6)),None,0); w.select_set(False)
bpy.context.view_layer.objects.active=objs[0]
s=bpy.context.scene; s.cycles.samples=160; s.world.light_settings.distance=.22; s.render.bake.margin=6
bpy.ops.object.bake(type='AO')
img.filepath_raw=HERE+'/out/ao.png'; img.file_format='PNG'; img.save()
bpy.data.objects.remove(w); flap.rotation_euler.x=0
for o in objs:
    n=o.data.materials[0].node_tree.nodes; n.remove(n.active)
    for l in list(o.data.uv_layers):
        if l.name not in('UVMap','AO'): o.data.uv_layers.remove(l)
bpy.ops.export_scene.gltf(filepath=HERE+'/out/ac.glb',export_format='GLB',export_yup=True,export_apply=True,export_lights=False,export_cameras=False); print('DONE glb')
