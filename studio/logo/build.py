"""Swipetrend 'Crossflow' logo: a 200-unit tile, radius 48, cut by two mirrored 15° air channels. Name in Outfit SemiBold with a cut dot."""
import math,os
from shapely.geometry import Polygon,box
from shapely.affinity import rotate,translate,scale
from shapely.ops import unary_union
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
NAVY='#06316e'; H=os.path.dirname(os.path.abspath(__file__)); f=lambda v:('%.2f'%v).rstrip('0').rstrip('.')
def path(g):
    o=''
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        for r in [p.exterior,*p.interiors]: o+='M'+'L'.join(f'{f(x)} {f(y)}' for x,y in list(r.simplify(.04).coords)[:-1])+'Z'
    return o
def rr(x0,y0,x1,y1,r): return box(x0+r,y0+r,x1-r,y1-r).buffer(r,quad_segs=20)
def channels(w0=20,w1=40,x=62,y=75,rad=9):
    a=math.tan(math.radians(15)); c=Polygon([(x,y),(290,y-(290-x)*a),(290,y-(290-x)*a+w0+(w1-w0)*(290-x)/198),(x,y+w0)]).buffer(-rad).buffer(rad,quad_segs=16); return unary_union([c,rotate(c,180,origin=(100,100))])
tile=rr(0,0,200,200,48)
mark=tile.difference(channels()); small=tile.difference(channels(27,50,56,70,10)); rev=tile.difference(channels(21.5,42,61,74.4,9.6))
def word(xh,x,base,tr):
    F=TTFont(H+'/outfit.ttf'); gs=F.getGlyphSet(); cm=F.getBestCmap(); b=BoundsPen(gs); gs[cm[ord('x')]].draw(b); k=xh/b.bounds[3]; pen=SVGPathPen(gs,f); ex='' ; mx=0
    def tb(n,t): q=BoundsPen(gs); gs[n].draw(TransformPen(q,t)); return q.bounds
    for c in 'Swipetrend':
        n='dotlessi' if c=='i' and 'dotlessi' in gs else cm[ord(c)]; t=(k,0,0,-k,x,base); gs[n].draw(TransformPen(pen,t)); q=tb(n,t); mx=max(mx,q[2])
        if c=='i':  # the dot is one slip of moving air, cut at the same 15 degrees as the mark
            w=q[2]-q[0]; h=w*.98; y1=q[1]-w*.52; s=math.tan(math.radians(15))*w; ex=path(Polygon([(q[0]-w*.06,y1),(q[0]-w*.06,y1-h+s*.5),(q[2]+w*.10,y1-h-s*.5),(q[2]+w*.10,y1-s)]))
        x+=F['hmtx'][cm[ord(c)]][0]*k+tr
    return pen.getCommands()+ex,mx
def svg(n,w,h,body,fill,bg=''): open(f'{H}/{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(w)} {f(h)}"><title>Swipetrend</title>{bg}<g fill="{fill}">{body}</g></svg>')
P=lambda g:f'<path fill-rule="evenodd" d="{path(g)}"/>'
wd,wx=word(104,246,158,-1.2); W=wx
for n,m,c in (('',mark,NAVY),('-white',rev,'#ffffff'),('-black',mark,'#000000')):
    svg('swipetrend-horizontal'+n,W,200,P(m)+f'<path d="{wd}"/>',c); svg('swipetrend-symbol'+n,200,200,P(m),c)
    sw,sx=word(46,0,0,-.6); svg('swipetrend-stacked'+n,sx,326,P(translate(m,sx/2-100,0))+f'<path transform="translate(0 304)" d="{sw}"/>',c)
svg('swipetrend-symbol-small',200,200,P(small),NAVY)
full=box(0,0,200,200); fc=channels(24,46,58,72,9.6)
svg('swipetrend-app-icon',200,200,P(fc.intersection(full)),'#ffffff',f'<rect width="200" height="200" fill="{NAVY}"/>')
open(H+'/Logo.tsx','w').write(f'''/** The Swipetrend logo (Crossflow) as vectors: a tile cut by two streams of air, which leave an S. Takes the text colour. Built by studio/logo/build.py. */
const mark = '{path(mark)}';
const word = '{wd}';
export function Logo() {{
  return <svg className="logo" viewBox="0 0 {f(W)} 200" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d={{mark}} /><path d={{word}} /></svg>;
}}
'''); print('W',W,'S',sx)
