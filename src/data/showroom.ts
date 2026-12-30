import type { StaticImageData } from 'next/image';
import type { Finish } from '@/data/catalog';
import e6 from '@/media/pano-entrance.webp'; import e4 from '@/media/pano-entrance-m.webp'; import e1 from '@/media/pano-entrance-s.webp';
import w6 from '@/media/pano-wall.webp'; import w4 from '@/media/pano-wall-m.webp'; import w1 from '@/media/pano-wall-s.webp';
import s6 from '@/media/pano-signature.webp'; import s4 from '@/media/pano-signature-m.webp'; import s1 from '@/media/pano-signature-s.webp';
import r6 from '@/media/pano-reception.webp'; import r4 from '@/media/pano-reception-m.webp'; import r1 from '@/media/pano-reception-s.webp';
import c6 from '@/media/pano-commercial.webp'; import c4 from '@/media/pano-commercial-m.webp'; import c1 from '@/media/pano-commercial-s.webp';

/** Coordinates are metres in studio/showroom/shop.py: +y towards reception, +x towards the glass front. */
type V3 = [number, number, number];
export interface Spot { id: string; at: V3; label: string; title: string; body: string; links: [string, string][]; view?: { finish: Finish | 'white'; width: number } }
const white = (id: string, at: V3, width: number, label: string): Spot => ({
  id, at, label, title: label, view: { finish: 'white', width },
  body: 'A white inverter split from our display wall. Models on the floor change with the season, so ask us which one is up and what it costs today.',
  links: [['See inverter splits', '/air-conditioners?type=inverter'], ['Find your size', '/size-finder']],
});
export const spots: Spot[] = [
  white('x1', [1.15, -3.898, 2.04], 1050, 'X Series, wide'), white('x2', [1.18, -3.926, 1.655], 780, 'X Series, compact'), white('x3', [1.13, -3.918, 1.27], 950, 'X Series, Iconic Wave'), white('x4', [1.13, -3.918, 0.905], 950, 'Iconic Wave with long throw'),
  white('r1', [-0.02, -3.898, 2.04], 1050, 'Room air conditioner'), white('r2', [-1.22, -3.898, 1.985], 1050, 'Wide split'), white('r3', [-1.21, -3.898, 1.03], 1050, 'Iconic Wave, wide'),
  { id: 's1', at: [-3.928, -1.55, 1.7], label: 'Signature Series', title: 'Signature Series', view: { finish: 'silver', width: 1050 }, body: 'The silver finish, on its own black tower. It also comes in Magnum Grey and Marble, each as a 3-star or 5-star inverter with Wi-Fi built in.', links: [['See Signature Series', '/air-conditioners/signature?model=x518pcdicm'], ['Compare it', '/compare?models=x518pcdicm,x318pcd3cm']] },
  { id: 's2', at: [-3.928, -1.53, 1.24], label: 'Signature Series', title: 'Signature Series, second unit', view: { finish: 'silver', width: 1050 }, body: 'Two units, one above the other, so you can compare them by eye.', links: [['See Signature Series', '/air-conditioners/signature?model=x518pcdicm']] },
  { id: 'cassette', at: [0.5, 1.9, 2.78], label: 'Ceiling cassette', title: 'Ceiling cassette', body: 'This one cools the shop itself. Only the panel shows; the rest sits above the ceiling. Available from 1.5 to 4 tons.', links: [['See cassettes', '/air-conditioners?type=cassette'], ['For business', '/business']] },
  { id: 'vrf', at: [0.82, 4.74, 1.15], label: 'Set Free mini VRF', title: 'Set Free mini VRF', body: 'One outdoor unit for many rooms. We plan VRF systems for hotels, banks, hospitals and large homes.', links: [['See air365 Max VRF', '/business/air365-max'], ['Discuss a building', '/contact?topic=business']] },
  { id: 'choose', at: [-1.32, 1.22, 1.45], label: 'The art of choosing', title: 'Which type suits you?', body: 'Split, cassette, ducted or window: this column shows the whole family. Our size finder gets you to the right one in a minute.', links: [['Open the size finder', '/size-finder'], ['All models', '/air-conditioners']] },
  { id: 'desk', at: [2.35, 2.8, 1.02], label: 'Front desk', title: 'Sit down with us', body: 'Bring your room sizes or a floor plan. We help you choose, prepare a quotation and arrange the installation.', links: [['Get a quote', '/contact'], ['Call +91 98357 43417', 'tel:+919835743417']] },
  { id: 'table', at: [-0.95, -0.55, 0.78], label: 'Planning table', title: 'Planning table', body: 'Where most rooms get planned. Tell us the size, how many people use it and which way it faces.', links: [['How we work', '/services']] },
];
export interface Stop { id: string; name: string; at: V3; yaw: number; pitch: number; /** opening field of view, radians */ fov?: number; hi: StaticImageData; mid: StaticImageData; low: StaticImageData; spots: string[]; go: string[] }
/** Places whose final picture is rendered. The others stay out of the menu, the floor rings and the links until theirs is. */
const ready = ['entrance', 'wall', 'signature', 'reception', 'commercial'];
const all: Stop[] = [
  { id: 'entrance', name: 'Entrance', at: [1.35, -1.35, 1.5], yaw: -0.42, pitch: -0.05, hi: e6, mid: e4, low: e1, spots: ['desk', 'vrf', 'cassette', 'choose', 'table', 'r1', 'x1', 's1'], go: ['wall', 'signature', 'reception', 'commercial'] },
  { id: 'wall', name: 'AC wall', at: [0.05, -1.95, 1.46], yaw: Math.PI, pitch: -0.02, hi: w6, mid: w4, low: w1, spots: ['x1', 'x2', 'x3', 'x4', 'r1', 'r2', 'r3', 's1', 'desk'], go: ['entrance', 'signature', 'reception'] },
  { id: 'signature', name: 'Signature Series', at: [-2.35, -1.6, 1.45], yaw: -Math.PI / 2, pitch: 0.05, fov: 1.42, hi: s6, mid: s4, low: s1, spots: ['s1', 's2', 'table', 'r3', 'choose'], go: ['wall', 'entrance'] },
  { id: 'reception', name: 'Front desk', at: [1.55, 1.05, 1.48], yaw: 0.62, pitch: -0.06, hi: r6, mid: r4, low: r1, spots: ['desk', 'vrf', 'cassette', 'choose', 'r1'], go: ['commercial', 'entrance', 'wall'] },
  { id: 'commercial', name: 'VRF corner', at: [0.15, 2.55, 1.46], yaw: 0.3, pitch: -0.03, hi: c6, mid: c4, low: c1, spots: ['vrf', 'desk', 'cassette'], go: ['reception', 'entrance'] },
];
export const stops: Stop[] = all.filter(s => ready.includes(s.id)).map(s => ({ ...s, go: s.go.filter(g => ready.includes(g)) }));
export const spotById = (id: string) => spots.find(s => s.id === id)!;
export const stopById = (id: string) => stops.find(s => s.id === id)!;
