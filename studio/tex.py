import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(21); h,w=1024,2048
def fbm(octs,base,p=.5):
    o=np.zeros((h,w));a=1
    for i in range(octs):
        n=base*2**i; g=rng.random((n+3,2*n+3)).astype('f4'); im=Image.fromarray(g).resize((int(w*(2*n+3)/(2*n))+1,int(h*(n+3)/n)+1),Image.BICUBIC); o+=a*(np.asarray(im)[:h,:w]-.5); a*=p
    return o/np.abs(o).max()
v,u=np.mgrid[0:h,0:w]/h
w1,w2,w3=fbm(6,2,.52),fbm(6,3,.52),fbm(6,2,.5); m1,m2,m3=fbm(4,2),fbm(4,3),fbm(3,3)
def veins(ang,freq,warp,amt,width,mask):
    a=np.radians(ang); t=(u*np.cos(a)+v*np.sin(a))*freq+warp*amt; d=np.abs(((t+.5)%1)-.5)/freq
    wd=width*(.35+1.3*np.clip(mask+.5,0,1)); core=np.exp(-(d/wd)**1.35); halo=np.exp(-(d/(wd*9))**1.1)
    return core,halo
s=np.clip(m1*1.6+.42,0,1); s2=np.clip(m2*2.0+.15,0,1)
c1,h1=veins(33,1.15,w1,.85,.0042,m2); c2,h2=veins(52,2.6,w2,.95,.0016,m1); c3,h3=veins(12,4.3,w3+w1*.4,1.0,.0009,m3)
g=.115*np.clip(w3+.35,0,1)+ (.46*c1+.17*h1)*s + (.30*c2+.07*h2)*s2 + .16*c3*np.clip(m3*2,0,1)
b=.935-g
warm=np.clip((.46*c1+.10*h1)*s*np.clip(m2+.3,0,1),0,1)
rgb=np.stack([b+.010+warm*.05,b+.004+warm*.015,b-.010-warm*.05],-1)
Image.fromarray((np.clip(rgb,0,1)*255).astype('u1')).filter(ImageFilter.GaussianBlur(.6)).save('marble.png')
