import sys; from lib import *
def light(k=1):
    world((.9,.95,1),.42); area((-1.6*k,-1.9*k,1.7*k),(0,0,.15),1.5*k,62*k*k); area((1.8*k,-1.2*k,.3*k),(0,0,.15),.9*k,12*k*k); area((0,-.6*k,1.6*k),(0,-.1,.2),1.2*k,18*k*k,sy=.3)
P={ # name:(builder, k, loc, target, lens, w,h)
 'signature-grey':lambda:split(1050,294,255,'grey'),'signature-silver':lambda:split(1050,294,250,'silver'),'signature-marble':lambda:split(1050,294,250,'marble'),
 'toushi':lambda:split(950,294,230,'white'),'senpai':lambda:split(1050,294,250,'white',40,None)}
n=sys.argv[1]; sm=int(sys.argv[2]); reset(); finishes()
if n.startswith('front-'):   # true scale orthographic, 1.5 px per mm
    k=n[6:]; dims={'780':(780,280,222),'950':(950,294,230),'1050':(1050,294,250)}
    if k in dims: split(*dims[k],'white',8); wh=dims[k][:2]
    elif k=='window': window_unit(); wh=(660,430)
    elif k=='cassette': c=cassette(); [setattr(o,'location',(0,0,.475)) for o in [c]]; wh=(950,950)
    elif k=='odu': outdoor(800,640,298); wh=(800,640)
    elif k=='vrf': outdoor(1050,1650,420,2); wh=(1050,1650)
    world((.9,.95,1),.5); area((-1.5,-2.4,2.6),(0,0,.2),1.8,110); area((1.8,-2,.4),(0,0,.2),1,16)
    pad=20; w,h=wh[0]+2*pad,wh[1]+2*pad; camera((0,-6,wh[1]/2000),(0,0,wh[1]/2000),50,ortho=max(w,h)/1000)
    render(n,int(w*1.5),int(h*1.5),sm,True)
elif n in P:
    P[n](); light(); camera((-.95,-2.45,-.04),(0,-.1,.145),64); render('card-'+n,1600,760,sm,True)
elif n=='kaze': window_unit(); light(1.4); camera((-1.25,-3.0,.62),(0,-.36,.205),92); render('card-kaze',1600,1100,sm,True)
elif n=='cassette': c=cassette(); c.rotation_euler=(math.radians(62),0,0); light(1.5); area((0,-1.6,-1.6),(0,0,0),1.4,50); camera((-1.2,-3.6,-.35),(0,-.20,-.16),82); render('card-cassette',1600,1100,sm,True)
elif n=='sidesmart': outdoor(1050,1650,420,2); light(2.8); camera((-2.2,-5.6,1.35),(0,-.2,.82),92); render('card-sidesmart',1100,1400,sm,True)
elif n=='glb':
    r=split(950,294,230,'white',0,None)
    # merge everything but the front, flap and accent
    keep=('front','flap','accent'); rest=[o for o in r.children if o.name.split('.')[0] not in keep]
    bpy.ops.object.select_all(action='DESELECT')
    for o in rest: o.select_set(True)
    bpy.context.view_layer.objects.active=rest[0]; bpy.ops.object.join(); rest[0].name='body'
    bpy.ops.export_scene.gltf(filepath=HERE+'/out/ac.glb',export_format='GLB',export_yup=True,export_apply=True,export_lights=False,export_cameras=False)
print('DONE',n)
