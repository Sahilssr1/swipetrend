"""Cleans up the director portrait: python director.py <folder with the original photos>. Tone, noise and sharpness only; the face is never redrawn."""
import sys
import cv2, numpy as np
B=sys.argv[1]+'/WhatsApp Image 2026-12-31 at 12.15.00 PM'
def make(n,box):
    i=cv2.imread(f'{B} ({n}).jpeg'); x0,y0,x1,y1=box; i=i[y0:y1,x0:x1]; r=i.copy()
    i=cv2.fastNlMeansDenoisingColored(i,None,2.5,6,5,15)            # WhatsApp blocks and colour noise only
    i=cv2.addWeighted(i,.55,r,.45,0); i=cv2.resize(i,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4)
    l,a,b=cv2.split(cv2.cvtColor(i,cv2.COLOR_BGR2LAB)); f=l.astype(np.float32)
    f=f+0.6*(f-cv2.GaussianBlur(f,(0,0),1.6))+0.22*(f-cv2.GaussianBlur(f,(0,0),14))   # detail, then local contrast
    f=255*np.power(np.clip(f,0,255)/255,0.88)                       # the photo is a little dark
    return cv2.cvtColor(cv2.merge([np.clip(f,0,255).astype(np.uint8),a,b]),cv2.COLOR_LAB2BGR)
A=make(15,(62,166,558,786)); cv2.imwrite('dirA.png',A); g=np.random.default_rng(4).normal(0,1.6,A.shape[:2])[...,None]; cv2.imwrite('dirA.png',np.clip(A+g,0,255).astype(np.uint8)); print(A.shape)
