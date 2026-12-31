"""PNG close-ups from tech.py (and a capture of the hero's air, air.png) to src/media/tech-*.webp. Usage: python tech_publish.py <folder>"""
import sys,os
from PIL import Image
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','media','tech-')
for n in ('fan','valve','sensor','coil','air'):
    f=os.path.join(sys.argv[1],('' if n=='air' else 'tech-')+n+'.png')
    if os.path.exists(f): i=Image.open(f).convert('RGB'); i.thumbnail((1100,900)); i.save(O+n+'.webp',quality=84,method=6); print(n,i.size)
