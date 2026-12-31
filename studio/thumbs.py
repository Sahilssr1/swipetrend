"""Small square menu pictures: public/menu/<id>.webp, from the photos in src/media (run photos.py first)."""
import os
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); M = os.path.join(R, 'src/media/'); O = os.path.join(R, 'public/menu/'); os.makedirs(O, exist_ok=True)
own = {'shizen': 'body-shizen-997', 'silent-iconic': 'body-silent', 'ceiling-high-static': 'body-duct-ivory-2040', 'multi-cassette': 'body-cass1', 'signature': 'card-signature-marble', 'station-ex': 'ctl-station-ex', 'station-ez': 'ctl-station-ez', 'station-mini': 'ctl-station-mini', 'eco-compact': 'ctl-eco-compact', 'aircloud-go': '../../public/clips/aircloud-go'}
ids = sorted({f[8:-7] for f in os.listdir(M) if f.startswith('hiphoto-') and f.endswith('-1.webp')} | set(own))
for i in ids:
    p = Image.open(f"{M}{own.get(i, f'hiphoto-{i}-1')}.webp").convert('RGBA'); room = i not in own and p.width > 600 and p.getpixel((2, 2))[:3] < (250, 250, 250)
    if i in own: p = p.crop(p.getbbox())
    b = Image.new('RGBA', (144, 112), 'white')
    if room: r = max(144 / p.width, 112 / p.height); p = p.resize((round(p.width * r), round(p.height * r)), Image.LANCZOS); p = p.crop(((p.width - 144) // 2, (p.height - 112) // 2, (p.width - 144) // 2 + 144, (p.height - 112) // 2 + 112))
    else: p.thumbnail((132, 98), Image.LANCZOS)
    b.alpha_composite(p, ((144 - p.width) // 2, (112 - p.height) // 2)); b.convert('RGB').save(f'{O}{i}.webp', quality=82)
print(len(ids), 'thumbs')
