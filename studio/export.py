import os,glob
from PIL import Image
S=os.path.dirname(os.path.abspath(__file__))+'/'; ROOT=S+'../'; D=ROOT+'src/media/'
for f in sorted(glob.glob(S+'out/*.png')):
    n=os.path.basename(f)[:-4]
    if n in('s','sheet') or n.startswith('t_'): continue
    im=Image.open(f)
    if im.mode=='RGBA':
        b=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
        if not n.startswith('front-'): p=6; b=(max(0,b[0]-p),max(0,b[1]-p),min(im.width,b[2]+p),min(im.height,b[3]+p)); im=im.crop(b)
        else: im=im.crop(b)
    im.save(D+n+'.webp',quality=90,method=5); print(n,im.size,os.path.getsize(D+n+'.webp')//1024,'KB')
for t in('marble','silver'): Image.open(S+t+'.png').convert('RGB').save(ROOT+f'public/{t}.webp',quality=82)
