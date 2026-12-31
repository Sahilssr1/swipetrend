/* Written by studio/photos.py. Hitachi's own product photos, supplied by the client. Edit the script, not this file. */
import type { StaticImageData } from 'next/image';
import p1 from './hiphoto-signature-1.webp';
import p2 from './hiphoto-signature-2.webp';
import p3 from './hiphoto-sumo-1.webp';
import p4 from './hiphoto-yoshi-1.webp';
import p5 from './hiphoto-yoshi-2.webp';
import p6 from './hiphoto-izen-1.webp';
import p7 from './hiphoto-izen-2.webp';
import p8 from './hiphoto-izen-hotcold-1.webp';
import p9 from './hiphoto-toushi-plus-1.webp';
import p10 from './hiphoto-toushi-plus-2.webp';
import p11 from './hiphoto-shizen-1.webp';
import p12 from './hiphoto-senpai-1.webp';
import p13 from './hiphoto-senpai-2.webp';
import p14 from './hiphoto-shizuka-1.webp';
import p15 from './hiphoto-shizuka-2.webp';
import p16 from './hiphoto-kaze-plus-1.webp';
import p17 from './hiphoto-kaze-plus-2.webp';
import p18 from './hiphoto-cassette-inverter-1.webp';
import p19 from './hiphoto-cassette-inverter-2.webp';
import p20 from './hiphoto-cassette-1way-1.webp';
import p21 from './hiphoto-cassette-1way-2.webp';
import p22 from './hiphoto-cassette-1way-3.webp';
import p23 from './hiphoto-cassette-fixed-1.webp';
import p24 from './hiphoto-cassette-fixed-2.webp';
import p25 from './hiphoto-ikasu-1.webp';
import p26 from './hiphoto-ikasu-2.webp';
import p27 from './hiphoto-toushi-pro-1.webp';
import p28 from './hiphoto-toushi-pro-2.webp';
import p29 from './hiphoto-concealed-split-1.webp';
import p30 from './hiphoto-flexi-split-1.webp';
import p31 from './hiphoto-air365-max-1.webp';
import p32 from './hiphoto-air365-max-2.webp';
import p33 from './hiphoto-air365-max-3.webp';
import p34 from './hiphoto-air365-max-4.webp';
import p35 from './hiphoto-air365-max-5.webp';
import p36 from './hiphoto-sidesmart-1.webp';
import p37 from './hiphoto-sidesmart-2.webp';
import p38 from './hiphoto-set-free-sigma-1.webp';
import p39 from './hiphoto-set-free-mini-hnskq-1.webp';
import p40 from './hiphoto-set-free-mini-hnskq-2.webp';
import p41 from './hiphoto-set-free-mini-hnbrmq2-1.webp';
import p42 from './hiphoto-air-cooled-screw-chiller-1.webp';
import p43 from './hiphoto-water-cooled-screw-chiller-1.webp';
import p44 from './hiphoto-centrifugal-chiller-1.webp';
import p45 from './hiphoto-cassette-4way-1.webp';
import p46 from './hiphoto-cassette-compact-1.webp';
import p47 from './hiphoto-cassette-2way-1.webp';
import p48 from './hiphoto-cassette-1way-vrf-1.webp';
import p49 from './hiphoto-ceiling-slim-1.webp';
import p50 from './hiphoto-ceiling-low-1.webp';
import p51 from './hiphoto-ceiling-air-1.webp';
import p52 from './hiphoto-floor-concealed-1.webp';
import p53 from './hiphoto-floor-ceiling-1.webp';
import p54 from './hiphoto-hi-wall-1.webp';
import p55 from './hiphoto-ducted-rpi-fsr-1.webp';
import p56 from './hiphoto-ducted-rpi-fsnq-1.webp';
import p57 from './hiphoto-ducted-rpi-hndusq-1.webp';
import p58 from './hiphoto-ducted-rpih-hnaun1q-1.webp';
import p59 from './hiphoto-fresh-air-1.webp';
import p60 from './hiphoto-heat-exchanger-1.webp';
import p61 from './hiphoto-heat-exchanger-2.webp';
import p62 from './hiphoto-heat-exchanger-3.webp';
import p63 from './hiphoto-dx-kit-1.webp';
import p64 from './hiphoto-station-ex-1.webp';
import p65 from './hiphoto-central-stations-1.webp';
import p66 from './hiphoto-station-ez-1.webp';
import p67 from './hiphoto-station-mini-1.webp';
import p68 from './hiphoto-aircloud-pro-1.webp';
import p69 from './hiphoto-aircloud-pro-adapter-1.webp';
import p70 from './hiphoto-aircloud-select-1.webp';
import p71 from './hiphoto-aircloud-select-2.webp';
import p72 from './hiphoto-aircloud-tap-1.webp';
import p73 from './hiphoto-airpoint-room-700-1.webp';
import p74 from './hiphoto-airpoint-room-700-2.webp';
import p75 from './hiphoto-eco-compact-1.webp';
import p76 from './hiphoto-remote-controllers-1.webp';
import p77 from './hiphoto-aircloud-go-adapter-1.webp';
import p78 from './hiphoto-aircloud-go-adapter-2.webp';
import p79 from './hiphoto-aircloud-go-adapter-3.webp';
export interface Photo { img: StaticImageData; kind: 'cut' | 'room' | 'plan'; alt: string }
export const photos: Record<string, Photo[]> = {
  'signature': [{ img: p1, kind: 'cut', alt: 'Signature Series in a textured grey finish' }, { img: p2, kind: 'cut', alt: 'Signature Series in marble, close up' }],
  'sumo': [{ img: p3, kind: 'cut', alt: 'Sumo from the front, with its rose band' }],
  'yoshi': [{ img: p4, kind: 'cut', alt: 'Yoshi from the right, with its silver band' }, { img: p5, kind: 'room', alt: 'Yoshi on the wall of a playroom' }],
  'izen': [{ img: p6, kind: 'cut', alt: 'iZen from the right, with its warm metallic band' }, { img: p7, kind: 'room', alt: 'iZen above a grey sofa with two sleeping dogs' }],
  'izen-hotcold': [{ img: p8, kind: 'cut', alt: 'iZen Hot & Cold from the right' }],
  'toushi-plus': [{ img: p9, kind: 'cut', alt: 'Toushi+ from the front' }, { img: p10, kind: 'room', alt: 'Toushi+ in a dark living room with plants' }],
  'shizen': [{ img: p11, kind: 'room', alt: 'Shizen above a family on a sofa' }],
  'senpai': [{ img: p12, kind: 'cut', alt: 'Senpai from the left' }, { img: p13, kind: 'room', alt: 'Senpai in a green bedroom' }],
  'shizuka': [{ img: p14, kind: 'cut', alt: 'Shizuka window AC from the left' }, { img: p15, kind: 'room', alt: 'Shizuka in the window of a wood-panelled living room' }],
  'kaze-plus': [{ img: p16, kind: 'cut', alt: 'Kaze Plus window AC from the left' }, { img: p17, kind: 'room', alt: 'Kaze Plus in the window of a cream living room' }],
  'cassette-inverter': [{ img: p18, kind: 'room', alt: 'Inverter cassette seen from below' }, { img: p19, kind: 'room', alt: 'Inverter cassette in the ceiling of a garden living room' }],
  'cassette-1way': [{ img: p20, kind: 'cut', alt: '1-way cassette panel, face on' }, { img: p21, kind: 'cut', alt: '1-way cassette with its slim body' }, { img: p22, kind: 'room', alt: '1-way cassette cooling a bright living room' }],
  'cassette-fixed': [{ img: p23, kind: 'room', alt: 'Fixed-speed cassette with its body above the panel' }, { img: p24, kind: 'room', alt: 'Fixed-speed cassette in a glass-walled meeting room' }],
  'ikasu': [{ img: p25, kind: 'cut', alt: 'iKasu from the front' }, { img: p26, kind: 'room', alt: 'iKasu above a grey sofa' }],
  'toushi-pro': [{ img: p27, kind: 'cut', alt: 'Toushi Pro indoor and outdoor units' }, { img: p28, kind: 'room', alt: 'Living room cooled by a hidden Toushi Pro' }],
  'concealed-split': [{ img: p29, kind: 'cut', alt: 'Concealed split indoor unit with its remote' }],
  'flexi-split': [{ img: p30, kind: 'room', alt: 'One Flexi Split outdoor unit joined to a cassette, a wall unit and a hidden unit' }],
  'air365-max': [{ img: p31, kind: 'cut', alt: 'air365 Max, middle size' }, { img: p32, kind: 'cut', alt: 'air365 Max, small size with one fan' }, { img: p33, kind: 'cut', alt: 'air365 Max, large size' }, { img: p34, kind: 'cut', alt: 'Inside the air365 Max' }, { img: p35, kind: 'room', alt: 'Rows of air365 Max units on a rooftop' }],
  'sidesmart': [{ img: p36, kind: 'cut', alt: 'air365 SideSmart outdoor unit' }, { img: p37, kind: 'cut', alt: 'air365 SideSmart outdoor unit, wider size' }],
  'set-free-sigma': [{ img: p38, kind: 'cut', alt: 'Three Set Free Sigma+ outdoor units side by side' }],
  'set-free-mini-hnskq': [{ img: p39, kind: 'cut', alt: 'Set Free mini RAS-HNSKQ with one fan' }, { img: p40, kind: 'cut', alt: 'Set Free mini RAS-HNSKQ with two fans' }],
  'set-free-mini-hnbrmq2': [{ img: p41, kind: 'cut', alt: 'Set Free mini RAS-HNBRMQ2 with two fans' }],
  'air-cooled-screw-chiller': [{ img: p42, kind: 'cut', alt: 'Air-cooled screw chiller' }],
  'water-cooled-screw-chiller': [{ img: p43, kind: 'cut', alt: 'Water-cooled screw chiller' }],
  'centrifugal-chiller': [{ img: p44, kind: 'cut', alt: 'Direct-drive centrifugal chiller' }],
  'cassette-4way': [{ img: p45, kind: 'cut', alt: '4-way cassette' }],
  'cassette-compact': [{ img: p46, kind: 'cut', alt: '4-way compact cassette' }],
  'cassette-2way': [{ img: p47, kind: 'cut', alt: '2-way cassette' }],
  'cassette-1way-vrf': [{ img: p48, kind: 'cut', alt: '1-way cassette' }],
  'ceiling-slim': [{ img: p49, kind: 'cut', alt: 'Slim in-the-ceiling unit' }],
  'ceiling-low': [{ img: p50, kind: 'cut', alt: 'In-the-ceiling unit, low-height type' }],
  'ceiling-air': [{ img: p51, kind: 'cut', alt: 'In-the-ceiling units, high air quantity type' }],
  'floor-concealed': [{ img: p52, kind: 'cut', alt: 'Floor concealed units, front and back' }],
  'floor-ceiling': [{ img: p53, kind: 'cut', alt: 'Floor/ceiling convertible unit' }],
  'hi-wall': [{ img: p54, kind: 'cut', alt: 'Two Hi wall units' }],
  'ducted-rpi-fsr': [{ img: p55, kind: 'cut', alt: 'RPI-FSR high-pressure ducted unit' }],
  'ducted-rpi-fsnq': [{ img: p56, kind: 'cut', alt: 'RPI-FSNQ high-pressure ducted unit' }],
  'ducted-rpi-hndusq': [{ img: p57, kind: 'cut', alt: 'RPI-HNDUSQ high-pressure ducted unit' }],
  'ducted-rpih-hnaun1q': [{ img: p58, kind: 'cut', alt: 'RPIH-HNAUN1Q high-pressure ducted unit' }],
  'fresh-air': [{ img: p59, kind: 'cut', alt: 'All fresh air unit with its side open' }],
  'heat-exchanger': [{ img: p60, kind: 'cut', alt: 'Total heat exchanger, slim size' }, { img: p61, kind: 'cut', alt: 'Total heat exchanger with square openings' }, { img: p62, kind: 'cut', alt: 'Total heat exchanger with round openings' }],
  'dx-kit': [{ img: p63, kind: 'room', alt: 'DX-Kit control box and expansion valve box' }],
  'station-ex': [{ img: p64, kind: 'room', alt: 'A hand using the Central Station EX touchscreen' }],
  'central-stations': [{ img: p65, kind: 'cut', alt: 'Central Station touchscreen with every zone on one screen' }],
  'station-ez': [{ img: p66, kind: 'room', alt: 'Central Station EZ from the front' }],
  'station-mini': [{ img: p67, kind: 'room', alt: 'Central Station mini from the front' }],
  'aircloud-pro': [{ img: p68, kind: 'room', alt: 'A restaurant, with airCloud Pro on a phone' }],
  'aircloud-pro-adapter': [{ img: p69, kind: 'room', alt: 'airCloud Pro adapter' }],
  'aircloud-select': [{ img: p70, kind: 'room', alt: 'Two engineers planning a system on a screen' }, { img: p71, kind: 'room', alt: 'airCloud Select: units placed on a floor plan' }],
  'aircloud-tap': [{ img: p72, kind: 'room', alt: 'A phone held against a controller, with airCloud Tap open' }],
  'airpoint-room-700': [{ img: p73, kind: 'cut', alt: 'airPoint Room 700 controller' }, { img: p74, kind: 'room', alt: 'airPoint Room 700 with a phone running airCloud Tap' }],
  'eco-compact': [{ img: p75, kind: 'room', alt: 'Eco-Compact controller on a wall next to a kitchen' }],
  'remote-controllers': [{ img: p76, kind: 'cut', alt: 'A Hitachi wired controller with a dial pad' }],
  'aircloud-go-adapter': [{ img: p77, kind: 'room', alt: 'airCloud Go on a phone, with an AC on the wall' }, { img: p78, kind: 'cut', alt: 'airCloud Go adapter' }, { img: p79, kind: 'room', alt: 'airCloud Go adapter with its cable' }],
};
