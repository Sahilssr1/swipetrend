import os,sys,math
import numpy as np
from PIL import Image
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','src','media',''); S=os.path.dirname(os.path.abspath(__file__))
UNTURNED=()
AT=dict(entrance=(1.35,-1.35),wall=(.05,-1.95),signature=(-2.35,-1.6),reception=(1.55,1.05),commercial=(.15,2.55))
for n in ('entrance','wall','signature','reception','commercial'):
    f=f'{S}/out/p-{n}.png'; ok=os.path.exists(f)
    if not ok:
        if os.path.exists(D+f'pano-{n}.webp'): continue
        f=f'{S}/test/p-{n}.png'; f=f if os.path.exists(f) else f'{S}/test/p-entrance.png'
    im=Image.open(f).convert('RGB')
    if ok and n not in UNTURNED:
        x,y=AT[n]; a=math.atan2(4.25-x,-4.05-y)-math.pi; im=Image.fromarray(np.roll(np.array(im),round(a/(2*math.pi)*im.width),axis=1))
    for s,w,q in (('',6144,80),('-m',4096,76),('-s',1024,60)): im.resize((w,w//2),Image.LANCZOS).save(D+f'pano-{n}{s}.webp',quality=q,method=5)
    print(n,'final' if ok else 'test',[os.path.getsize(D+f'pano-{n}{s}.webp')//1024 for s in('','-m','-s')])
