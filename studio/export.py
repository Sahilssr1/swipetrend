import os,glob
import numpy as np
from PIL import Image
V=os.path.dirname(os.path.abspath(__file__))+'/out/'; D=V+'../../src/media/'
def smooth(x): return x*x*(3-2*x)
for m in('hot','cool'):
    for d,sz in(('d',(2400,1350)),('m',(1080,2400))):
        f=V+f'plate-{m}-{d}.png'; im=Image.open(f).convert('RGB')
        if im.size!=sz: print('wait',m,d,im.size); continue
        a=np.asarray(im).astype('f4')/255
        if m=='cool':   # lift the shade and steer it to a clean blue
            a=np.clip(a*np.array([1.10,1.185,1.235]),0,None); pk=a.max(-1,keepdims=True); a=a*np.where(pk>.78,(.78+.2*np.tanh((pk-.78)/.2))/np.maximum(pk,1e-4),1)   # roll off by peak so hue holds
        else: a=np.clip(a*np.array([1.05,1.02,.985]),0,1)
        Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1')).save(D+f'plate-{m}-{d}.webp',quality=88,method=5); print('plate',m,d)
for f in sorted(glob.glob(V+'*.png')):
    n=os.path.basename(f)[:-4]
    if not(n.startswith(('card-','front-')) or n in ("day","night","marble","explode","office","roof","heat","windowac","coil-dust","coil-frost","coil-wash")): continue
    im=Image.open(f)
    if im.mode=='RGBA':
        b=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
        if not n.startswith('front-'): b=(max(0,b[0]-6),max(0,b[1]-6),min(im.width,b[2]+6),min(im.height,b[3]+6))
        im=im.crop(b)
    im.save(D+n+'.webp',quality=90,method=5); print(n,im.size)
