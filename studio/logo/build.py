"""The Swipetrend logo, "Happy AC": an air conditioner whose breeze is a smile. Chosen by the client on 31 Dec 2026.
Writes every file in this folder and src/components/ui/logo-paths.ts. Then run export.js for the PNG, PDF and site icons.
word.txt is "swipetrend" in Plus Jakarta Sans Bold (SIL OFL), outlined: x-height 100, baseline at y = 0."""
import math, os, re
H = os.path.dirname(os.path.abspath(__file__)); K, R, W = '#111111', '#b3142b', '#ffffff'; RL = '#e0384f'  # red for dark grounds
n = lambda v: ('%.2f' % v).rstrip('0').rstrip('.')
def pill(x, y, w, h, r, rev=False):
    if rev: return f'M{n(x+r)} {n(y)}A{r} {r} 0 0 0 {n(x+r)} {n(y+h)}H{n(x+w-r)}A{r} {r} 0 0 0 {n(x+w-r)} {n(y)}Z'
    return f'M{n(x+r)} {n(y)}H{n(x+w-r)}A{r} {r} 0 0 1 {n(x+w)} {n(y+r)}V{n(y+h-r)}A{r} {r} 0 0 1 {n(x+w-r)} {n(y+h)}H{n(x+r)}A{r} {r} 0 0 1 {n(x)} {n(y+h-r)}V{n(y+r)}A{r} {r} 0 0 1 {n(x+r)} {n(y)}Z'
def smile(cx, cy, r, w, a):
    p = lambda q, t: f'{n(cx+q*math.cos(math.radians(t)))} {n(cy+q*math.sin(math.radians(t)))}'; o, i, h = r+w/2, r-w/2, n(w/2)
    return f'M{p(o,a)}A{n(o)} {n(o)} 0 0 1 {p(o,180-a)}A{h} {h} 0 0 1 {p(i,180-a)}A{n(i)} {n(i)} 0 0 0 {p(i,a)}A{h} {h} 0 0 1 {p(o,a)}Z'
# drawn on 240 x 191; the small cut has a thicker slot and smile for 32 px and under
BODY, SMILE, SH = pill(0, 0, 240, 92, 30) + pill(37, 57, 166, 14, 7, True), smile(120, 72, 104, 30, 34), 191
BODY_S, SMILE_S, SH_S = pill(0, 0, 240, 100, 30) + pill(34, 56, 172, 22, 11, True), smile(120, 84, 100, 40, 36), 204
def move(d, dx, dy, k=1):
    """Move and scale an outline made of absolute M L H V Q C Z commands."""
    out = ''
    for c, a in re.findall(r'([MLHVQCZ])([^MLHVQCZ]*)', d):
        v = [float(x) for x in re.findall(r'-?\d*\.?\d+', a)]
        out += c + ' '.join(n(x*k + (dx if c == 'H' or (c not in 'HV' and i % 2 == 0) else dy)) for i, x in enumerate(v))
    return out
word = open(os.path.join(H, 'word.txt')).read(); xs = 1010.27
svg = lambda vb, body, t='Swipetrend': f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><title>{t}</title>{body}</svg>\n'
sym = lambda a, b, x=0, y=0, k=1, small=False: f'<g transform="translate({n(x)} {n(y)}) scale({n(k)})"><path fill="{a}" d="{BODY_S if small else BODY}"/><path fill="{b}" d="{SMILE_S if small else SMILE}"/></g>'
w_path = lambda c, x, y, k=1: f'<path fill="{c}" d="{move(word, x, y, k)}"/>'
WX, BASE, WW = 258, 140, 0
WW = float(open(os.path.join(H, 'word-width.txt')).read())
def horizontal(a, b, bg=''): return svg(f'0 0 {n(WX+WW)} 180', bg + sym(a, b, 0, 6, .88) + w_path(a, WX, BASE))
def stacked(a, b): return svg(f'0 0 {n(WW)} 494', sym(a, b, WW/2-165, 0, 1.375) + w_path(a, 0, 455))
def symbol(a, b): return svg('0 0 256 256', sym(a, b, 24, 45.2, .8667))
def tile(bg, a, b, r=0): return svg('0 0 512 512', f'<rect width="512" height="512" rx="{r}" fill="{bg}"/>' + sym(a, b, 96, 120, 1.3333, True))
F = {}
for name, fn in (('horizontal', horizontal), ('stacked', stacked), ('symbol', symbol)):
    F[f'{name}'] = fn(K, R); F[f'{name}-on-black'] = fn(W, RL); F[f'{name}-white'] = fn(W, W); F[f'{name}-black'] = fn(K, K)
F['app-icon'] = tile(R, W, W); F['app-icon-black'] = tile(K, W, RL); F['symbol-small'] = svg('0 0 256 256', sym(K, R, 24, 39.6, .8667, True))
for k, v in F.items(): open(os.path.join(H, f'swipetrend-{k}.svg'), 'w').write(v)
sc = lambda x: move(x, 0, 0)
open(os.path.join(H, '../../src/components/ui/logo-paths.ts'), 'w').write(f"/* Written by studio/logo/build.py. */\nexport const box = '0 0 {n(WX+WW)} 180';\nexport const body = '{BODY}';\nexport const smile = '{SMILE}';\nexport const word = '{move(word, WX, BASE)}';\n")
print(len(F), 'files')
