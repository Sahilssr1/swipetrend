"""Turns the client's folder of Hitachi product photos into src/media/hiphoto-*.webp and src/media/photos.ts.
Usage: python photos.py <folder unpacked from Hitachi_India_Product_Images.zip>
cut = product on white (background evened out, trimmed); room = full photograph; plan = drawing with sizes.
The zip holds 143 files. The client asked for only the useful ones: one clear product shot, plus one in a room or in use."""
import os, sys, numpy as np
from PIL import Image
SRC = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'src', 'media')
W, H, C, N, X = 'Wall Mounted Inverter AC', 'Hot and Cold AC', 'Cassette AC', 'Commercial IoT Systems and Controllers', 'Window AC'
V, S, Q, A = 'VRF Systems', 'Commercial Split Systems', 'Indoor Air Quality Solutions', 'AC Apps and Controllers'
# id: folder, [(number, kind, alt, optional crop as fractions)]
P = {
 'signature': (W+'/Signature Series', [(3,'cut','Signature Series in a textured grey finish'),(2,'cut','Signature Series in marble, close up')]),
 'sumo': (W+'/Sumo', [(1,'cut','Sumo from the front, with its rose band')]),
 'yoshi': (W+'/Yoshi', [(1,'cut','Yoshi from the right, with its silver band'),(4,'room','Yoshi on the wall of a playroom')]),
 'izen': (W+'/iZen', [(2,'cut','iZen from the right, with its warm metallic band'),(4,'room','iZen above a grey sofa with two sleeping dogs')]),
 'izen-hotcold': (H+'/iZen - Hot and Cold AC', [(1,'cut','iZen Hot & Cold from the right')]),
 'toushi-plus': (W+'/Toushi Plus', [(1,'cut','Toushi+ from the front'),(4,'room','Toushi+ in a dark living room with plants')]),
 'shizen': (H+'/Shizen', [(1,'room','Shizen above a family on a sofa')]),
 'senpai': ('Wall Mounted Non Inverter AC/Senpai', [(2,'cut','Senpai from the left'),(3,'room','Senpai in a green bedroom')]),
 'shizuka': (X+'/Shizuka', [(2,'cut','Shizuka window AC from the left'),(3,'room','Shizuka in the window of a wood-panelled living room')]),
 'kaze-plus': (X+'/Kaze Plus', [(3,'cut','Kaze Plus window AC from the left'),(4,'room','Kaze Plus in the window of a cream living room')]),
 'cassette-inverter': (C+'/Cassette AC - Inverter Series', [(2,'room','Inverter cassette seen from below'),(3,'room','Inverter cassette in the ceiling of a garden living room')]),
 'cassette-1way': (C+'/1-Way Cassette Air Conditioner', [(3,'cut','1-way cassette panel, face on'),(2,'cut','1-way cassette with its slim body'),(1,'room','1-way cassette cooling a bright living room')]),
 'cassette-fixed': (C+'/Cassette AC - Fixed Speed Series', [(3,'room','Fixed-speed cassette with its body above the panel'),(1,'room','Fixed-speed cassette in a glass-walled meeting room')]),
 'ikasu': (W+'/iKasu', [(1,'cut','iKasu from the front'),(2,'room','iKasu above a grey sofa',(0.36,0,1,1))]),
 'toushi-pro': (S+'/Toushi Pro', [(1,'cut','Toushi Pro indoor and outdoor units'),(2,'room','Living room cooled by a hidden Toushi Pro')]),
 'concealed-split': (S+'/HAT Concealed Splits', [(1,'cut','Concealed split indoor unit with its remote')]),
 'flexi-split': (S+'/Flexi Split Air Conditioner', [(1,'room','One Flexi Split outdoor unit joined to a cassette, a wall unit and a hidden unit')]),
 'air365-max': (V+'/air365 Max', [(2,'cut','air365 Max, middle size'),(1,'cut','air365 Max, small size with one fan'),(3,'cut','air365 Max, large size'),(4,'cut','Inside the air365 Max'),(5,'room','Rows of air365 Max units on a rooftop')]),
 'sidesmart': (V+'/air365 SideSmart', [(1,'cut','air365 SideSmart outdoor unit'),(2,'cut','air365 SideSmart outdoor unit, wider size')]),
 'set-free-sigma': (V+'/Setfree Sigma Plus', [(1,'cut','Three Set Free Sigma+ outdoor units side by side')]),
 'set-free-mini-hnskq': (V+'/Side Flow VRF SET FREE mini RAS-HNSKQ', [(1,'cut','Set Free mini RAS-HNSKQ with one fan'),(3,'cut','Set Free mini RAS-HNSKQ with two fans')]),
 'set-free-mini-hnbrmq2': (V+'/Side Flow VRF SET FREE mini RAS--HNBRMQ2', [(1,'cut','Set Free mini RAS-HNBRMQ2 with two fans')]),
 'air-cooled-screw-chiller': ('Chillers/New Air Cooled Screw Chiller', [(1,'cut','Air-cooled screw chiller')]),
 'water-cooled-screw-chiller': ('Chillers/New water cooled screw chiller', [(1,'cut','Water-cooled screw chiller')]),
 'centrifugal-chiller': ('Chillers/New Direct Drive Centrifugal Chiller', [(1,'cut','Direct-drive centrifugal chiller')]),
 'cassette-4way': (V+'/4-way Cassette DC', [(1,'cut','4-way cassette')]),
 'cassette-compact': (V+'/4-way Compact Cassette DC', [(1,'cut','4-way compact cassette')]),
 'cassette-2way': (V+'/2-way Cassette DC', [(1,'cut','2-way cassette')]),
 'cassette-1way-vrf': (V+'/1-way Cassette DC', [(1,'cut','1-way cassette')]),
 'ceiling-slim': (V+'/Ducted Compact RPIZ-HNATN1Q', [(1,'cut','Slim in-the-ceiling unit')]),
 'ceiling-low': (V+'/In the Ceiling Type Low-height', [(1,'cut','In-the-ceiling unit, low-height type')]),
 'ceiling-air': (V+'/In-the-ceiling Type High Air Quantity', [(1,'cut','In-the-ceiling units, high air quantity type')]),
 'floor-concealed': (V+'/Floor Concealed AC', [(1,'cut','Floor concealed units, front and back')]),
 'floor-ceiling': (V+'/Floor-Ceiling Convertible unit', [(1,'cut','Floor/ceiling convertible unit')]),
 'hi-wall': (V+'/Wall Mounted DC', [(1,'cut','Two Hi wall units',(0,0,1,.56))]),
 'ducted-rpi-fsr': (V+'/RPI-FSR Ducted High Pressure DC', [(1,'cut','RPI-FSR high-pressure ducted unit')]),
 'ducted-rpi-fsnq': (V+'/Ducted High-Pressure AC - RPI-FSNQ', [(1,'cut','RPI-FSNQ high-pressure ducted unit')]),
 'ducted-rpi-hndusq': (V+'/Ducted High Pressure DC - RPI-HNDUSQ', [(1,'cut','RPI-HNDUSQ high-pressure ducted unit')]),
 'ducted-rpih-hnaun1q': (V+'/Ducted High Pressure AC - RPIH-HNAUN1Q', [(1,'cut','RPIH-HNAUN1Q high-pressure ducted unit')]),
 'fresh-air': (Q+'/All Fresh Air Unit', [(1,'cut','All fresh air unit with its side open')]),
 'heat-exchanger': (Q+'/Total Heat Exchanger', [(1,'cut','Total heat exchanger, slim size'),(2,'cut','Total heat exchanger with square openings'),(3,'cut','Total heat exchanger with round openings')]),
 'dx-kit': (Q+'/DX-Kit', [(3,'room','DX-Kit control box and expansion valve box')]),
 'station-ex': (N+'/Central Station EX', [(2,'room','A hand using the Central Station EX touchscreen')]),
 'central-stations': (N+'/Central stations', [(1,'cut','Central Station touchscreen with every zone on one screen')]),
 'station-ez': (N+'/Central Station EZ', [(1,'room','Central Station EZ from the front')]),
 'station-mini': (N+'/Central Station Mini', [(1,'room','Central Station mini from the front')]),
 'aircloud-pro': (N+'/airCloud Pro', [(5,'room','A restaurant, with airCloud Pro on a phone')]),
 'aircloud-pro-adapter': (N+'/airCloud Pro Adapter', [(1,'room','airCloud Pro adapter')]),
 'aircloud-select': (N+'/airCloud Select', [(3,'room','Two engineers planning a system on a screen'),(4,'room','airCloud Select: units placed on a floor plan')]),
 'aircloud-tap': (N+'/airCloud Tap', [(2,'room','A phone held against a controller, with airCloud Tap open')]),
 'airpoint-room-700': (N+'/airPoint Room 700', [(4,'cut','airPoint Room 700 controller'),(2,'room','airPoint Room 700 with a phone running airCloud Tap')]),
 'eco-compact': (N+'/Eco Compact Controller PC-ARC', [(6,'room','Eco-Compact controller on a wall next to a kitchen')]),
 'remote-controllers': (N+'/Remote Controllers', [(1,'cut','A Hitachi wired controller with a dial pad')]),
 'aircloud-go-adapter': (A+'/airCloud Go Adapter', [(6,'room','airCloud Go on a phone, with an AC on the wall'),(1,'cut','airCloud Go adapter'),(2,'room','airCloud Go adapter with its cable')]),
}
def load(folder, n, crop):
    d = os.path.join(SRC, folder); f = next(x for x in os.listdir(d) if x.rsplit('.', 1)[0].endswith(f' {n}')); i = Image.open(os.path.join(d, f)).convert('RGBA'); b = Image.new('RGBA', i.size, 'white'); b.alpha_composite(i); i = b.convert('RGB')
    return i.crop((int(crop[0]*i.width), int(crop[1]*i.height), int(crop[2]*i.width), int(crop[3]*i.height))) if crop else i
def white(i):
    a = np.asarray(i).astype(float); e = np.concatenate([a[:5].reshape(-1, 3), a[-5:].reshape(-1, 3)]); c = np.median(e, 0)
    a = np.clip(a * (255 / np.maximum(c - 1.5, 200)), 0, 255); m = (255 - a).max(2) > 9; ys, xs = np.where(m); p = int(max(np.ptp(xs), np.ptp(ys)) * .04) + 4
    return Image.fromarray(a.astype('uint8')).crop((max(xs.min()-p, 0), max(ys.min()-p, 0), min(xs.max()+p, i.width), min(ys.max()+p, i.height)))
imports, rows, k = [], [], 0
for f in os.listdir(OUT):
    if f.startswith('hiphoto-'): os.remove(os.path.join(OUT, f))
for id_, (folder, shots) in P.items():
    r = []
    for j, s in enumerate(shots, 1):
        i = load(folder, s[0], s[3] if len(s) > 3 else None); i = i if s[1] == 'room' else white(i); name = f'hiphoto-{id_}-{j}.webp'; i.save(os.path.join(OUT, name), quality=86, method=6)
        k += 1; imports.append(f"import p{k} from './{name}';"); r.append(f"{{ img: p{k}, kind: '{s[1]}', alt: {s[2]!r} }}")
    rows.append(f"  '{id_}': [{', '.join(r)}],")
open(os.path.join(OUT, 'photos.ts'), 'w').write("/* Written by studio/photos.py. Hitachi's own product photos, supplied by the client. Edit the script, not this file. */\nimport type { StaticImageData } from 'next/image';\n" + '\n'.join(imports) + "\nexport interface Photo { img: StaticImageData; kind: 'cut' | 'room' | 'plan'; alt: string }\nexport const photos: Record<string, Photo[]> = {\n" + '\n'.join(rows) + '\n};\n')
print(k, 'photos')
