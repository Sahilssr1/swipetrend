from split2 import *
s=reset(); W=mat('wall',(.62,.61,.59),.9); 
R=3.2; box('fl',-R,R,-.2,6,-1.7,-1.6,mat('fl',(.20,.125,.075),.35),None,0); box('ce',-R,R,-.2,6,1.5,1.6,mat('ce',(.75,.75,.74),.9),None,0)
box('bk',-R,R,5.6,5.7,-1.7,1.6,W,None,0); box('wl',-R-.1,-R,-.2,6,-1.7,1.6,W,None,0); box('wr',R,R+.1,-.2,6,-1.7,1.6,W,None,0); box('fr',-R,R,-.3,-.2,-1.7,1.6,W,None,0)
sky=mat('sky',(1,1,1),1,emit=(.80,.90,1),es=17)
for i in range(3): box('win',-R+.001,-R+.012,1.1+i*1.15,2.1+i*1.15,-.5,1.25,sky,None,0)
box('door',R-.012,R-.001,2.2,3.1,-1.6,.6,mat('d',(1,.8,.6),1,emit=(1,.78,.52),es=1.6),None,0)
box('lamp',-.7,.7,2.4,2.55,1.46,1.49,mat('l',(1,1,1),1,emit=(1,.93,.82),es=9),None,0)
box('sofa',-1.2,1.2,3.8,4.8,-1.6,-.9,mat('so',(.10,.11,.12),.9),None,.05); world((.5,.6,.7),.05)
c=bpy.data.cameras.new('c'); c.type='PANO'
try: c.panorama_type='EQUIRECTANGULAR'
except Exception: c.cycles.panorama_type='EQUIRECTANGULAR'
o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=(0,-1.2,.1); o.rotation_euler=(math.pi/2,0,-math.pi/2); s.camera=o
s.render.resolution_x=512; s.render.resolution_y=256; s.cycles.samples=256; s.view_settings.view_transform='Raw'; s.render.image_settings.file_format='HDR'; s.render.filepath=HERE+'/out/room.hdr'; bpy.ops.render.render(write_still=True)
s.render.image_settings.file_format='PNG'; s.view_settings.view_transform='AgX'; s.render.filepath=HERE+'/out/room.png'; bpy.data.images['Render Result'].save_render(HERE+'/out/room.png'); print('DONE env')
