"""Turns the PNG plates from demo.py into src/media/demo-*.webp. Usage: python demo_publish.py <folder with the PNGs>"""
import sys,os
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','media','demo-')
for n,w in (('off',1400),('on',1400),('remote',560),('remote-wide',1100),('phone',760)):
    i=Image.open(os.path.join(sys.argv[1],f'demo-{n}.png')); i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS); i.save(O+n+'.webp',quality=86,method=6); print(n,i.size,os.path.getsize(O+n+'.webp')//1024,'KB')
