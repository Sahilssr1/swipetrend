import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(7)
def fbm(h,w,octs=6,base=3):
    o=np.zeros((h,w));a=1
    for i in range(octs):
        n=base*2**i; g=rng.random((n+1,2*n+1)); o+=a*np.asarray(Image.fromarray((g*255).astype('uint8')).resize((w,h),3),float)/255; a*=.5
    return (o-o.min())/(o.max()-o.min())
h,w=1024,2048
y,x=np.mgrid[0:h,0:w]/h
n1,n2,n3=fbm(h,w,4,2),fbm(h,w,4,3),fbm(h,w,5,2)
def vein(n,s,p): return np.clip(1-np.abs(np.sin((x*.9+y*.55+n*1.5)*s+p)),0,1)
d=(fbm(h,w,6,12)-.5)*.05
v=vein(n1+d,3.6,0)**60*.42+vein(n1+d,3.6,0)**9*.13+vein(n2+d,5.3,1.3)**90*.28+vein(n1*.7+n2*.5,2.6,2.2)**6*.12
v*=.35+.9*n3
b=.93-.10*n3-v*1.05
rgb=np.stack([b+.006,b+.002,b-.012],-1)
Image.fromarray((np.clip(rgb,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)).save('marble.png')
r=np.asarray(Image.fromarray((rng.random((h,w))*255).astype('uint8')).filter(ImageFilter.BoxBlur(0)),float)/255
from numpy.lib.stride_tricks import sliding_window_view
k=701; pad=np.pad(r,((0,0),(k//2,k//2)),'wrap'); br=np.cumsum(pad,1); br=(br[:,k-1:]-np.pad(br,((0,0),(1,0)))[:,:w])/k
br=(br-br.mean())/br.std()
b=.70+br*.022
Image.fromarray((np.clip(np.stack([b,b+.004,b+.012],-1),0,1)*255).astype('uint8')).save('silver.png')
