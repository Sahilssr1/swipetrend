"""Turns the client's folder of Hitachi product photos into src/media/hiphoto-*.webp and src/media/photos.ts.
Usage: python photos.py <folder unpacked from Hitachi_India_Product_Images.zip>
cut = product on white (background evened out, trimmed); room = full photograph; plan = drawing with sizes."""
import os, sys, numpy as np
from PIL import Image
SRC = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'src', 'media')
W, H, C, N, X = 'Wall Mounted Inverter AC', 'Hot and Cold AC', 'Cassette AC', 'Commercial IoT Systems and Controllers', 'Window AC'
V, S, Q, A = 'VRF Systems', 'Commercial Split Systems', 'Indoor Air Quality Solutions', 'AC Apps and Controllers'
# id: folder, [(number, kind, alt, optional crop as fractions)]
P = {
 'signature': (W+'/Signature Series', [(3,'cut','Signature Series in a textured grey finish'),(2,'cut','Signature Series in marble, close up'),(1,'cut','Signature Series in smooth grey, close up')]),
 'sumo': (W+'/Sumo', [(1,'cut','Sumo from the front, with its rose band')]),
 'yoshi': (W+'/Yoshi', [(1,'cut','Yoshi from the right, with its silver band'),(3,'cut','Yoshi from the left'),(2,'cut','Yoshi band and display, close up'),(4,'room','Yoshi on the wall of a playroom')]),
 'izen': (W+'/iZen', [(2,'cut','iZen from the right, with its warm metallic band'),(1,'cut','iZen from the front'),(3,'cut','iZen display and band, close up'),(4,'room','iZen above a grey sofa with two sleeping dogs')]),
 'izen-hotcold': (H+'/iZen - Hot and Cold AC', [(1,'cut','iZen Hot & Cold from the right'),(2,'cut','iZen Hot & Cold from the left'),(3,'room','iZen Hot & Cold above a window that shows winter and summer'),(4,'room','iZen Hot & Cold in a bright family room')]),
 'toushi-plus': (W+'/Toushi Plus', [(1,'cut','Toushi+ from the front'),(2,'cut','Toushi+ display and louvre, close up'),(3,'cut','Toushi+ from the side'),(4,'room','Toushi+ in a dark living room with plants')]),
 'shizen': (H+'/Shizen', [(1,'room','Shizen above a family on a sofa')]),
 'senpai': ('Wall Mounted Non Inverter AC/Senpai', [(2,'cut','Senpai from the left'),(1,'cut','Senpai from the front'),(3,'room','Senpai in a green bedroom')]),
 'shizuka': (X+'/Shizuka', [(2,'cut','Shizuka window AC from the left'),(1,'cut','Shizuka window AC from the front'),(3,'room','Shizuka in the window of a wood-panelled living room')]),
 'kaze-plus': (X+'/Kaze Plus', [(3,'cut','Kaze Plus window AC from the left'),(1,'cut','Kaze Plus window AC from the front'),(2,'cut','Kaze Plus window AC from the right'),(4,'room','Kaze Plus in the window of a cream living room')]),
 'cassette-inverter': (C+'/Cassette AC - Inverter Series', [(2,'room','Inverter cassette seen from below'),(1,'room','Inverter cassette panel, face on'),(3,'room','Inverter cassette in the ceiling of a garden living room')]),
 'cassette-1way': (C+'/1-Way Cassette Air Conditioner', [(3,'cut','1-way cassette panel, face on'),(2,'cut','1-way cassette with its slim body'),(1,'room','1-way cassette cooling a bright living room')]),
 'cassette-fixed': (C+'/Cassette AC - Fixed Speed Series', [(3,'room','Fixed-speed cassette with its body above the panel'),(4,'room','Fixed-speed cassette seen from below'),(2,'room','Fixed-speed cassette panel, face on'),(1,'room','Fixed-speed cassette in a glass-walled meeting room')]),
 'ikasu': (W+'/iKasu', [(1,'cut','iKasu from the front'),(2,'room','iKasu above a grey sofa',(0.36,0,1,1))]),
 'toushi-pro': (S+'/Toushi Pro', [(1,'cut','Toushi Pro indoor and outdoor units'),(2,'room','Living room cooled by a hidden Toushi Pro'),(3,'room','Living room with a Toushi Pro grille in the ceiling edge')]),
 'concealed-split': (S+'/HAT Concealed Splits', [(1,'cut','Concealed split indoor unit with its remote')]),
 'flexi-split': (S+'/Flexi Split Air Conditioner', [(1,'room','One Flexi Split outdoor unit joined to a cassette, a wall unit and a hidden unit')]),
 'air365-max': (V+'/air365 Max', [(2,'cut','air365 Max, middle size'),(1,'cut','air365 Max, small size with one fan'),(3,'cut','air365 Max, large size'),(4,'cut','Inside the air365 Max'),(5,'room','Rows of air365 Max units on a rooftop')]),
 'sidesmart': (V+'/air365 SideSmart', [(1,'cut','air365 SideSmart outdoor unit'),(2,'cut','air365 SideSmart outdoor unit, wider size')]),
 'set-free-sigma': (V+'/Setfree Sigma Plus', [(1,'cut','Three Set Free Sigma+ outdoor units side by side')]),
 'set-free-mini-hnskq': (V+'/Side Flow VRF SET FREE mini RAS-HNSKQ', [(1,'cut','Set Free mini RAS-HNSKQ with one fan'),(2,'cut','Set Free mini RAS-HNSKQ, taller single-fan size'),(3,'cut','Set Free mini RAS-HNSKQ with two fans')]),
 'set-free-mini-hnbrmq2': (V+'/Side Flow VRF SET FREE mini RAS--HNBRMQ2', [(1,'cut','Set Free mini RAS-HNBRMQ2 with two fans'),(2,'cut','Set Free mini RAS-HNBRMQ2, second size')]),
 'air-cooled-screw-chiller': ('Chillers/New Air Cooled Screw Chiller', [(1,'cut','Air-cooled screw chiller')]),
 'water-cooled-screw-chiller': ('Chillers/New water cooled screw chiller', [(1,'cut','Water-cooled screw chiller')]),
 'centrifugal-chiller': ('Chillers/New Direct Drive Centrifugal Chiller', [(1,'cut','Direct-drive centrifugal chiller')]),
 'cassette-4way': (V+'/4-way Cassette DC', [(1,'cut','4-way cassette')]),
 'cassette-compact': (V+'/4-way Compact Cassette DC', [(1,'cut','4-way compact cassette')]),
 'cassette-2way': (V+'/2-way Cassette DC', [(1,'cut','2-way cassette'),(2,'cut','2-way cassette, longer size')]),
 'cassette-1way-vrf': (V+'/1-way Cassette DC', [(1,'cut','1-way cassette'),(2,'cut','1-way cassette, longer size')]),
 'ceiling-slim': (V+'/Ducted Compact RPIZ-HNATN1Q', [(1,'cut','Slim in-the-ceiling unit'),(2,'cut','Slim in-the-ceiling unit, wider size')]),
 'ceiling-low': (V+'/In the Ceiling Type Low-height', [(1,'cut','In-the-ceiling unit, low-height type')]),
 'ceiling-air': (V+'/In-the-ceiling Type High Air Quantity', [(1,'cut','In-the-ceiling units, high air quantity type')]),
 'floor-concealed': (V+'/Floor Concealed AC', [(1,'cut','Floor concealed units, front and back')]),
 'floor-ceiling': (V+'/Floor-Ceiling Convertible unit', [(1,'cut','Floor/ceiling convertible unit')]),
 'hi-wall': (V+'/Wall Mounted DC', [(1,'cut','Two Hi wall units',(0,0,1,.56))]),
 'ducted-rpi-fsr': (V+'/RPI-FSR Ducted High Pressure DC', [(1,'cut','RPI-FSR high-pressure ducted unit')]),
 'ducted-rpi-fsnq': (V+'/Ducted High-Pressure AC - RPI-FSNQ', [(1,'cut','RPI-FSNQ high-pressure ducted unit')]),
 'ducted-rpi-hndusq': (V+'/Ducted High Pressure DC - RPI-HNDUSQ', [(1,'cut','RPI-HNDUSQ high-pressure ducted unit')]),
 'ducted-rpih-hnaun1q': (V+'/Ducted High Pressure AC - RPIH-HNAUN1Q', [(1,'cut','RPIH-HNAUN1Q high-pressure ducted unit')]),
 'fresh-air': (Q+'/All Fresh Air Unit', [(1,'cut','All fresh air unit with its side open'),(2,'plan','Drawing: ducts from a rooftop unit'),(3,'plan','Drawing: ducts through an outside wall')]),
 'heat-exchanger': (Q+'/Total Heat Exchanger', [(1,'cut','Total heat exchanger, slim size'),(2,'cut','Total heat exchanger with square openings'),(3,'cut','Total heat exchanger with round openings')]),
 'dx-kit': (Q+'/DX-Kit', [(3,'room','DX-Kit control box and expansion valve box'),(1,'room','DX-Kit control box'),(2,'room','DX-Kit expansion valve box with its cable')]),
 'station-ex': (N+'/Central Station EX', [(2,'room','A hand using the Central Station EX touchscreen'),(1,'room','Central Station EX from the front'),(3,'plan','Drawing: Central Station EX, 372 by 227.2 mm'),(4,'plan','Drawing: Central Station EX from the side')]),
 'central-stations': (N+'/Central stations', [(1,'cut','Central Station touchscreen with every zone on one screen')]),
 'station-ez': (N+'/Central Station EZ', [(1,'room','Central Station EZ from the front'),(2,'plan','Drawing: Central Station EZ, 250 by 170 mm'),(3,'plan','Drawing: Central Station EZ from the side')]),
 'station-mini': (N+'/Central Station Mini', [(1,'room','Central Station mini from the front'),(2,'plan','Drawing: Central Station mini, 140 by 120 mm'),(3,'plan','Drawing: Central Station mini from the side')]),
 'aircloud-pro': (N+'/airCloud Pro', [(1,'room','airCloud Pro on a laptop and a phone'),(2,'room','airCloud Pro on a phone in a hand'),(3,'room','A facility manager using airCloud Pro at a desk'),(4,'room','Outdoor units on a balcony, with airCloud Pro on a phone'),(5,'room','A restaurant, with airCloud Pro on a phone')]),
 'aircloud-pro-adapter': (N+'/airCloud Pro Adapter', [(1,'room','airCloud Pro adapter')]),
 'aircloud-select': (N+'/airCloud Select', [(3,'room','Two engineers planning a system on a screen'),(2,'room','Two designers looking at a drawing on a monitor'),(1,'room','airCloud Select: a VRF system with its units'),(4,'room','airCloud Select: units placed on a floor plan'),(5,'room','airCloud Select: the project list')]),
 'aircloud-tap': (N+'/airCloud Tap', [(2,'room','A phone held against a controller, with airCloud Tap open'),(3,'room','airCloud Tap: starting a test run'),(4,'room','airCloud Tap: service settings'),(5,'room','airCloud Tap: date and time')]),
 'airpoint-room-700': (N+'/airPoint Room 700', [(4,'cut','airPoint Room 700 controller'),(3,'cut','airPoint Room 700 in heating mode'),(5,'cut','airPoint Room 700 showing a schedule'),(2,'room','airPoint Room 700 with a phone running airCloud Tap'),(6,'room','An installer using airCloud Tap on a phone'),(7,'plan','Drawing: airPoint Room 700 from the front and side')]),
 'eco-compact': (N+'/Eco Compact Controller PC-ARC', [(6,'room','Eco-Compact controller on a wall next to a kitchen'),(2,'room','Eco-Compact controller with a phone'),(5,'room','A phone with controller settings'),(4,'plan','Drawing: Eco-Compact controller, 90 by 90 mm')]),
 'remote-controllers': (N+'/Remote Controllers', [(1,'cut','A Hitachi wired controller with a dial pad')]),
 'aircloud-go-adapter': (A+'/airCloud Go Adapter', [(6,'room','airCloud Go on a phone, with an AC on the wall'),(1,'cut','airCloud Go adapter'),(2,'room','airCloud Go adapter with its cable'),(5,'room','Adapter fitted under an AC'),(3,'cut','Back of the airCloud Go adapter'),(4,'plan','Drawing: the adapter is 80 by 40 mm')]),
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
