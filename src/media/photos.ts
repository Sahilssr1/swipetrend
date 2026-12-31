/* Written by studio/photos.py. Hitachi's own product photos, supplied by the client. Edit the script, not this file. */
import type { StaticImageData } from 'next/image';
import p1 from './hiphoto-signature-1.webp';
import p2 from './hiphoto-signature-2.webp';
import p3 from './hiphoto-signature-3.webp';
import p4 from './hiphoto-sumo-1.webp';
import p5 from './hiphoto-yoshi-1.webp';
import p6 from './hiphoto-yoshi-2.webp';
import p7 from './hiphoto-yoshi-3.webp';
import p8 from './hiphoto-yoshi-4.webp';
import p9 from './hiphoto-izen-1.webp';
import p10 from './hiphoto-izen-2.webp';
import p11 from './hiphoto-izen-3.webp';
import p12 from './hiphoto-izen-4.webp';
import p13 from './hiphoto-izen-hotcold-1.webp';
import p14 from './hiphoto-izen-hotcold-2.webp';
import p15 from './hiphoto-izen-hotcold-3.webp';
import p16 from './hiphoto-izen-hotcold-4.webp';
import p17 from './hiphoto-toushi-plus-1.webp';
import p18 from './hiphoto-toushi-plus-2.webp';
import p19 from './hiphoto-toushi-plus-3.webp';
import p20 from './hiphoto-toushi-plus-4.webp';
import p21 from './hiphoto-shizen-1.webp';
import p22 from './hiphoto-senpai-1.webp';
import p23 from './hiphoto-senpai-2.webp';
import p24 from './hiphoto-senpai-3.webp';
import p25 from './hiphoto-shizuka-1.webp';
import p26 from './hiphoto-shizuka-2.webp';
import p27 from './hiphoto-shizuka-3.webp';
import p28 from './hiphoto-kaze-plus-1.webp';
import p29 from './hiphoto-kaze-plus-2.webp';
import p30 from './hiphoto-kaze-plus-3.webp';
import p31 from './hiphoto-kaze-plus-4.webp';
import p32 from './hiphoto-cassette-inverter-1.webp';
import p33 from './hiphoto-cassette-inverter-2.webp';
import p34 from './hiphoto-cassette-inverter-3.webp';
import p35 from './hiphoto-cassette-1way-1.webp';
import p36 from './hiphoto-cassette-1way-2.webp';
import p37 from './hiphoto-cassette-1way-3.webp';
import p38 from './hiphoto-cassette-fixed-1.webp';
import p39 from './hiphoto-cassette-fixed-2.webp';
import p40 from './hiphoto-cassette-fixed-3.webp';
import p41 from './hiphoto-cassette-fixed-4.webp';
import p42 from './hiphoto-ikasu-1.webp';
import p43 from './hiphoto-ikasu-2.webp';
import p44 from './hiphoto-toushi-pro-1.webp';
import p45 from './hiphoto-toushi-pro-2.webp';
import p46 from './hiphoto-toushi-pro-3.webp';
import p47 from './hiphoto-concealed-split-1.webp';
import p48 from './hiphoto-flexi-split-1.webp';
import p49 from './hiphoto-air365-max-1.webp';
import p50 from './hiphoto-air365-max-2.webp';
import p51 from './hiphoto-air365-max-3.webp';
import p52 from './hiphoto-air365-max-4.webp';
import p53 from './hiphoto-air365-max-5.webp';
import p54 from './hiphoto-sidesmart-1.webp';
import p55 from './hiphoto-sidesmart-2.webp';
import p56 from './hiphoto-set-free-sigma-1.webp';
import p57 from './hiphoto-set-free-mini-hnskq-1.webp';
import p58 from './hiphoto-set-free-mini-hnskq-2.webp';
import p59 from './hiphoto-set-free-mini-hnskq-3.webp';
import p60 from './hiphoto-set-free-mini-hnbrmq2-1.webp';
import p61 from './hiphoto-set-free-mini-hnbrmq2-2.webp';
import p62 from './hiphoto-air-cooled-screw-chiller-1.webp';
import p63 from './hiphoto-water-cooled-screw-chiller-1.webp';
import p64 from './hiphoto-centrifugal-chiller-1.webp';
import p65 from './hiphoto-cassette-4way-1.webp';
import p66 from './hiphoto-cassette-compact-1.webp';
import p67 from './hiphoto-cassette-2way-1.webp';
import p68 from './hiphoto-cassette-2way-2.webp';
import p69 from './hiphoto-cassette-1way-vrf-1.webp';
import p70 from './hiphoto-cassette-1way-vrf-2.webp';
import p71 from './hiphoto-ceiling-slim-1.webp';
import p72 from './hiphoto-ceiling-slim-2.webp';
import p73 from './hiphoto-ceiling-low-1.webp';
import p74 from './hiphoto-ceiling-air-1.webp';
import p75 from './hiphoto-floor-concealed-1.webp';
import p76 from './hiphoto-floor-ceiling-1.webp';
import p77 from './hiphoto-hi-wall-1.webp';
import p78 from './hiphoto-ducted-rpi-fsr-1.webp';
import p79 from './hiphoto-ducted-rpi-fsnq-1.webp';
import p80 from './hiphoto-ducted-rpi-hndusq-1.webp';
import p81 from './hiphoto-ducted-rpih-hnaun1q-1.webp';
import p82 from './hiphoto-fresh-air-1.webp';
import p83 from './hiphoto-fresh-air-2.webp';
import p84 from './hiphoto-fresh-air-3.webp';
import p85 from './hiphoto-heat-exchanger-1.webp';
import p86 from './hiphoto-heat-exchanger-2.webp';
import p87 from './hiphoto-heat-exchanger-3.webp';
import p88 from './hiphoto-dx-kit-1.webp';
import p89 from './hiphoto-dx-kit-2.webp';
import p90 from './hiphoto-dx-kit-3.webp';
import p91 from './hiphoto-station-ex-1.webp';
import p92 from './hiphoto-station-ex-2.webp';
import p93 from './hiphoto-station-ex-3.webp';
import p94 from './hiphoto-station-ex-4.webp';
import p95 from './hiphoto-central-stations-1.webp';
import p96 from './hiphoto-station-ez-1.webp';
import p97 from './hiphoto-station-ez-2.webp';
import p98 from './hiphoto-station-ez-3.webp';
import p99 from './hiphoto-station-mini-1.webp';
import p100 from './hiphoto-station-mini-2.webp';
import p101 from './hiphoto-station-mini-3.webp';
import p102 from './hiphoto-aircloud-pro-1.webp';
import p103 from './hiphoto-aircloud-pro-2.webp';
import p104 from './hiphoto-aircloud-pro-3.webp';
import p105 from './hiphoto-aircloud-pro-4.webp';
import p106 from './hiphoto-aircloud-pro-5.webp';
import p107 from './hiphoto-aircloud-pro-adapter-1.webp';
import p108 from './hiphoto-aircloud-select-1.webp';
import p109 from './hiphoto-aircloud-select-2.webp';
import p110 from './hiphoto-aircloud-select-3.webp';
import p111 from './hiphoto-aircloud-select-4.webp';
import p112 from './hiphoto-aircloud-select-5.webp';
import p113 from './hiphoto-aircloud-tap-1.webp';
import p114 from './hiphoto-aircloud-tap-2.webp';
import p115 from './hiphoto-aircloud-tap-3.webp';
import p116 from './hiphoto-aircloud-tap-4.webp';
import p117 from './hiphoto-airpoint-room-700-1.webp';
import p118 from './hiphoto-airpoint-room-700-2.webp';
import p119 from './hiphoto-airpoint-room-700-3.webp';
import p120 from './hiphoto-airpoint-room-700-4.webp';
import p121 from './hiphoto-airpoint-room-700-5.webp';
import p122 from './hiphoto-airpoint-room-700-6.webp';
import p123 from './hiphoto-eco-compact-1.webp';
import p124 from './hiphoto-eco-compact-2.webp';
import p125 from './hiphoto-eco-compact-3.webp';
import p126 from './hiphoto-eco-compact-4.webp';
import p127 from './hiphoto-remote-controllers-1.webp';
import p128 from './hiphoto-aircloud-go-adapter-1.webp';
import p129 from './hiphoto-aircloud-go-adapter-2.webp';
import p130 from './hiphoto-aircloud-go-adapter-3.webp';
import p131 from './hiphoto-aircloud-go-adapter-4.webp';
import p132 from './hiphoto-aircloud-go-adapter-5.webp';
import p133 from './hiphoto-aircloud-go-adapter-6.webp';
export interface Photo { img: StaticImageData; kind: 'cut' | 'room' | 'plan'; alt: string }
export const photos: Record<string, Photo[]> = {
  'signature': [{ img: p1, kind: 'cut', alt: 'Signature Series in a textured grey finish' }, { img: p2, kind: 'cut', alt: 'Signature Series in marble, close up' }, { img: p3, kind: 'cut', alt: 'Signature Series in smooth grey, close up' }],
  'sumo': [{ img: p4, kind: 'cut', alt: 'Sumo from the front, with its rose band' }],
  'yoshi': [{ img: p5, kind: 'cut', alt: 'Yoshi from the right, with its silver band' }, { img: p6, kind: 'cut', alt: 'Yoshi from the left' }, { img: p7, kind: 'cut', alt: 'Yoshi band and display, close up' }, { img: p8, kind: 'room', alt: 'Yoshi on the wall of a playroom' }],
  'izen': [{ img: p9, kind: 'cut', alt: 'iZen from the right, with its warm metallic band' }, { img: p10, kind: 'cut', alt: 'iZen from the front' }, { img: p11, kind: 'cut', alt: 'iZen display and band, close up' }, { img: p12, kind: 'room', alt: 'iZen above a grey sofa with two sleeping dogs' }],
  'izen-hotcold': [{ img: p13, kind: 'cut', alt: 'iZen Hot & Cold from the right' }, { img: p14, kind: 'cut', alt: 'iZen Hot & Cold from the left' }, { img: p15, kind: 'room', alt: 'iZen Hot & Cold above a window that shows winter and summer' }, { img: p16, kind: 'room', alt: 'iZen Hot & Cold in a bright family room' }],
  'toushi-plus': [{ img: p17, kind: 'cut', alt: 'Toushi+ from the front' }, { img: p18, kind: 'cut', alt: 'Toushi+ display and louvre, close up' }, { img: p19, kind: 'cut', alt: 'Toushi+ from the side' }, { img: p20, kind: 'room', alt: 'Toushi+ in a dark living room with plants' }],
  'shizen': [{ img: p21, kind: 'room', alt: 'Shizen above a family on a sofa' }],
  'senpai': [{ img: p22, kind: 'cut', alt: 'Senpai from the left' }, { img: p23, kind: 'cut', alt: 'Senpai from the front' }, { img: p24, kind: 'room', alt: 'Senpai in a green bedroom' }],
  'shizuka': [{ img: p25, kind: 'cut', alt: 'Shizuka window AC from the left' }, { img: p26, kind: 'cut', alt: 'Shizuka window AC from the front' }, { img: p27, kind: 'room', alt: 'Shizuka in the window of a wood-panelled living room' }],
  'kaze-plus': [{ img: p28, kind: 'cut', alt: 'Kaze Plus window AC from the left' }, { img: p29, kind: 'cut', alt: 'Kaze Plus window AC from the front' }, { img: p30, kind: 'cut', alt: 'Kaze Plus window AC from the right' }, { img: p31, kind: 'room', alt: 'Kaze Plus in the window of a cream living room' }],
  'cassette-inverter': [{ img: p32, kind: 'room', alt: 'Inverter cassette seen from below' }, { img: p33, kind: 'room', alt: 'Inverter cassette panel, face on' }, { img: p34, kind: 'room', alt: 'Inverter cassette in the ceiling of a garden living room' }],
  'cassette-1way': [{ img: p35, kind: 'cut', alt: '1-way cassette panel, face on' }, { img: p36, kind: 'cut', alt: '1-way cassette with its slim body' }, { img: p37, kind: 'room', alt: '1-way cassette cooling a bright living room' }],
  'cassette-fixed': [{ img: p38, kind: 'room', alt: 'Fixed-speed cassette with its body above the panel' }, { img: p39, kind: 'room', alt: 'Fixed-speed cassette seen from below' }, { img: p40, kind: 'room', alt: 'Fixed-speed cassette panel, face on' }, { img: p41, kind: 'room', alt: 'Fixed-speed cassette in a glass-walled meeting room' }],
  'ikasu': [{ img: p42, kind: 'cut', alt: 'iKasu from the front' }, { img: p43, kind: 'room', alt: 'iKasu above a grey sofa' }],
  'toushi-pro': [{ img: p44, kind: 'cut', alt: 'Toushi Pro indoor and outdoor units' }, { img: p45, kind: 'room', alt: 'Living room cooled by a hidden Toushi Pro' }, { img: p46, kind: 'room', alt: 'Living room with a Toushi Pro grille in the ceiling edge' }],
  'concealed-split': [{ img: p47, kind: 'cut', alt: 'Concealed split indoor unit with its remote' }],
  'flexi-split': [{ img: p48, kind: 'room', alt: 'One Flexi Split outdoor unit joined to a cassette, a wall unit and a hidden unit' }],
  'air365-max': [{ img: p49, kind: 'cut', alt: 'air365 Max, middle size' }, { img: p50, kind: 'cut', alt: 'air365 Max, small size with one fan' }, { img: p51, kind: 'cut', alt: 'air365 Max, large size' }, { img: p52, kind: 'cut', alt: 'Inside the air365 Max' }, { img: p53, kind: 'room', alt: 'Rows of air365 Max units on a rooftop' }],
  'sidesmart': [{ img: p54, kind: 'cut', alt: 'air365 SideSmart outdoor unit' }, { img: p55, kind: 'cut', alt: 'air365 SideSmart outdoor unit, wider size' }],
  'set-free-sigma': [{ img: p56, kind: 'cut', alt: 'Three Set Free Sigma+ outdoor units side by side' }],
  'set-free-mini-hnskq': [{ img: p57, kind: 'cut', alt: 'Set Free mini RAS-HNSKQ with one fan' }, { img: p58, kind: 'cut', alt: 'Set Free mini RAS-HNSKQ, taller single-fan size' }, { img: p59, kind: 'cut', alt: 'Set Free mini RAS-HNSKQ with two fans' }],
  'set-free-mini-hnbrmq2': [{ img: p60, kind: 'cut', alt: 'Set Free mini RAS-HNBRMQ2 with two fans' }, { img: p61, kind: 'cut', alt: 'Set Free mini RAS-HNBRMQ2, second size' }],
  'air-cooled-screw-chiller': [{ img: p62, kind: 'cut', alt: 'Air-cooled screw chiller' }],
  'water-cooled-screw-chiller': [{ img: p63, kind: 'cut', alt: 'Water-cooled screw chiller' }],
  'centrifugal-chiller': [{ img: p64, kind: 'cut', alt: 'Direct-drive centrifugal chiller' }],
  'cassette-4way': [{ img: p65, kind: 'cut', alt: '4-way cassette' }],
  'cassette-compact': [{ img: p66, kind: 'cut', alt: '4-way compact cassette' }],
  'cassette-2way': [{ img: p67, kind: 'cut', alt: '2-way cassette' }, { img: p68, kind: 'cut', alt: '2-way cassette, longer size' }],
  'cassette-1way-vrf': [{ img: p69, kind: 'cut', alt: '1-way cassette' }, { img: p70, kind: 'cut', alt: '1-way cassette, longer size' }],
  'ceiling-slim': [{ img: p71, kind: 'cut', alt: 'Slim in-the-ceiling unit' }, { img: p72, kind: 'cut', alt: 'Slim in-the-ceiling unit, wider size' }],
  'ceiling-low': [{ img: p73, kind: 'cut', alt: 'In-the-ceiling unit, low-height type' }],
  'ceiling-air': [{ img: p74, kind: 'cut', alt: 'In-the-ceiling units, high air quantity type' }],
  'floor-concealed': [{ img: p75, kind: 'cut', alt: 'Floor concealed units, front and back' }],
  'floor-ceiling': [{ img: p76, kind: 'cut', alt: 'Floor/ceiling convertible unit' }],
  'hi-wall': [{ img: p77, kind: 'cut', alt: 'Two Hi wall units' }],
  'ducted-rpi-fsr': [{ img: p78, kind: 'cut', alt: 'RPI-FSR high-pressure ducted unit' }],
  'ducted-rpi-fsnq': [{ img: p79, kind: 'cut', alt: 'RPI-FSNQ high-pressure ducted unit' }],
  'ducted-rpi-hndusq': [{ img: p80, kind: 'cut', alt: 'RPI-HNDUSQ high-pressure ducted unit' }],
  'ducted-rpih-hnaun1q': [{ img: p81, kind: 'cut', alt: 'RPIH-HNAUN1Q high-pressure ducted unit' }],
  'fresh-air': [{ img: p82, kind: 'cut', alt: 'All fresh air unit with its side open' }, { img: p83, kind: 'plan', alt: 'Drawing: ducts from a rooftop unit' }, { img: p84, kind: 'plan', alt: 'Drawing: ducts through an outside wall' }],
  'heat-exchanger': [{ img: p85, kind: 'cut', alt: 'Total heat exchanger, slim size' }, { img: p86, kind: 'cut', alt: 'Total heat exchanger with square openings' }, { img: p87, kind: 'cut', alt: 'Total heat exchanger with round openings' }],
  'dx-kit': [{ img: p88, kind: 'room', alt: 'DX-Kit control box and expansion valve box' }, { img: p89, kind: 'room', alt: 'DX-Kit control box' }, { img: p90, kind: 'room', alt: 'DX-Kit expansion valve box with its cable' }],
  'station-ex': [{ img: p91, kind: 'room', alt: 'A hand using the Central Station EX touchscreen' }, { img: p92, kind: 'room', alt: 'Central Station EX from the front' }, { img: p93, kind: 'plan', alt: 'Drawing: Central Station EX, 372 by 227.2 mm' }, { img: p94, kind: 'plan', alt: 'Drawing: Central Station EX from the side' }],
  'central-stations': [{ img: p95, kind: 'cut', alt: 'Central Station touchscreen with every zone on one screen' }],
  'station-ez': [{ img: p96, kind: 'room', alt: 'Central Station EZ from the front' }, { img: p97, kind: 'plan', alt: 'Drawing: Central Station EZ, 250 by 170 mm' }, { img: p98, kind: 'plan', alt: 'Drawing: Central Station EZ from the side' }],
  'station-mini': [{ img: p99, kind: 'room', alt: 'Central Station mini from the front' }, { img: p100, kind: 'plan', alt: 'Drawing: Central Station mini, 140 by 120 mm' }, { img: p101, kind: 'plan', alt: 'Drawing: Central Station mini from the side' }],
  'aircloud-pro': [{ img: p102, kind: 'room', alt: 'airCloud Pro on a laptop and a phone' }, { img: p103, kind: 'room', alt: 'airCloud Pro on a phone in a hand' }, { img: p104, kind: 'room', alt: 'A facility manager using airCloud Pro at a desk' }, { img: p105, kind: 'room', alt: 'Outdoor units on a balcony, with airCloud Pro on a phone' }, { img: p106, kind: 'room', alt: 'A restaurant, with airCloud Pro on a phone' }],
  'aircloud-pro-adapter': [{ img: p107, kind: 'room', alt: 'airCloud Pro adapter' }],
  'aircloud-select': [{ img: p108, kind: 'room', alt: 'Two engineers planning a system on a screen' }, { img: p109, kind: 'room', alt: 'Two designers looking at a drawing on a monitor' }, { img: p110, kind: 'room', alt: 'airCloud Select: a VRF system with its units' }, { img: p111, kind: 'room', alt: 'airCloud Select: units placed on a floor plan' }, { img: p112, kind: 'room', alt: 'airCloud Select: the project list' }],
  'aircloud-tap': [{ img: p113, kind: 'room', alt: 'A phone held against a controller, with airCloud Tap open' }, { img: p114, kind: 'room', alt: 'airCloud Tap: starting a test run' }, { img: p115, kind: 'room', alt: 'airCloud Tap: service settings' }, { img: p116, kind: 'room', alt: 'airCloud Tap: date and time' }],
  'airpoint-room-700': [{ img: p117, kind: 'cut', alt: 'airPoint Room 700 controller' }, { img: p118, kind: 'cut', alt: 'airPoint Room 700 in heating mode' }, { img: p119, kind: 'cut', alt: 'airPoint Room 700 showing a schedule' }, { img: p120, kind: 'room', alt: 'airPoint Room 700 with a phone running airCloud Tap' }, { img: p121, kind: 'room', alt: 'An installer using airCloud Tap on a phone' }, { img: p122, kind: 'plan', alt: 'Drawing: airPoint Room 700 from the front and side' }],
  'eco-compact': [{ img: p123, kind: 'room', alt: 'Eco-Compact controller on a wall next to a kitchen' }, { img: p124, kind: 'room', alt: 'Eco-Compact controller with a phone' }, { img: p125, kind: 'room', alt: 'A phone with controller settings' }, { img: p126, kind: 'plan', alt: 'Drawing: Eco-Compact controller, 90 by 90 mm' }],
  'remote-controllers': [{ img: p127, kind: 'cut', alt: 'A Hitachi wired controller with a dial pad' }],
  'aircloud-go-adapter': [{ img: p128, kind: 'room', alt: 'airCloud Go on a phone, with an AC on the wall' }, { img: p129, kind: 'cut', alt: 'airCloud Go adapter' }, { img: p130, kind: 'room', alt: 'airCloud Go adapter with its cable' }, { img: p131, kind: 'room', alt: 'Adapter fitted under an AC' }, { img: p132, kind: 'cut', alt: 'Back of the airCloud Go adapter' }, { img: p133, kind: 'plan', alt: 'Drawing: the adapter is 80 by 40 mm' }],
};
