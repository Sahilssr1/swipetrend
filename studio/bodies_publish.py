"""Cards to src/media/body-*.webp plus the import map; web models to public/ac3d."""
import os,re,sys,glob
from PIL import Image
B=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(B,'..',''); os.makedirs(R+'public/ac3d',exist_ok=True)
s=open(B+'/bodies.py').read(); s=s[s.index('BODY={'):s.index("WALL=(")]; N=re.findall(r"'([a-z0-9-]+)':(?:lambda|I\(|odu_multi)",s); miss=[]
for n in N:
    f=f'{B}/out/card-{n}.png'; t=R+f'src/media/body-{n}.webp'
    if os.path.exists(f):
        if not os.path.exists(t) or os.path.getmtime(f)>os.path.getmtime(t):
            i=Image.open(f).convert('RGBA'); b=i.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox(); p=12; i=i.crop((max(0,b[0]-p),max(0,b[1]-p),min(i.width,b[2]+p),min(i.height,b[3]+p))); i.thumbnail((1400,1100),Image.LANCZOS); i.save(t,quality=86,method=6)
    else: miss.append(n)
    a=f'{B}/web/{n}.png'; w=R+f'public/ac3d/{n}.webp'
    if os.path.exists(a) and (not os.path.exists(w) or os.path.getmtime(a)>os.path.getmtime(w)): Image.open(a).convert('RGB').resize((1024,1024)).save(w,quality=78,method=6)
have=[n for n in N if os.path.exists(R+f'src/media/body-{n}.webp')]; v=lambda n:'b'+re.sub(r'\W','_',n)
stand={'hiwall':'clean-950','cass':'cass4','silent':'cass4'}
open(R+'src/media/bodies.ts','w').write("import type { StaticImageData } from 'next/image';\n"+''.join(f"import {v(n)} from './body-{n}.webp';\n" for n in have)+"\n/** One picture per 3D model, rendered by studio/bodies.py. */\nexport const bodyCard: Record<string, StaticImageData> = {\n"+''.join(f"  '{n}': {v(n)},\n" for n in have)+"};\n")
print('cards',len(have),'missing',len(miss),miss[:80])
