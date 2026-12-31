import type { StaticImageData } from 'next/image';
import inverter from '@/media/hiphoto-izen-1.webp';
import fixed from '@/media/hiphoto-senpai-1.webp';
import hotcold from '@/media/hiphoto-izen-hotcold-1.webp';
import windowAc from '@/media/hiphoto-shizuka-1.webp';
import cassette from '@/media/hiphoto-cassette-inverter-1.webp';
import ducted from '@/media/hiphoto-toushi-pro-1.webp';
import vrf from '@/media/hiphoto-air365-max-1.webp';
import indoor from '@/media/hiphoto-cassette-4way-1.webp';
import station from '@/media/ctl-station-ex.webp';
import chiller from '@/media/hiphoto-air-cooled-screw-chiller-1.webp';
import apps from '@/media/hiphoto-aircloud-go-adapter-2.webp';
import fresh from '@/media/hiphoto-heat-exchanger-3.webp';

/** Product categories, grouped the way Hitachi India groups them: residential and commercial. */
export interface Category { id: string; title: string; line: string; href: string; img: StaticImageData; /** An entry without a link is a sub-heading. Thumbs are public/menu/<id>.webp (studio/thumbs.py). */ items: [name: string, href?: string, thumb?: string, tag?: string][] }
const ac = '/air-conditioners', b = '/business';
export const residential: Category[] = [
  { id: 'inverter', title: 'Inverter split ACs', line: 'For rooms you cool every day', href: `${ac}?type=inverter`, img: inverter, items: [['Signature Series', `${ac}/signature`, 'signature'], ['Sumo', `${ac}/sumo`, 'sumo'], ['Yoshi', `${ac}/yoshi`, 'yoshi'], ['iZen', `${ac}/izen`, 'izen'], ['Toushi+', `${ac}/toushi-plus`, 'toushi-plus'], ['iKasu', '/more/ikasu', 'ikasu']] },
  { id: 'fixed', title: 'Non-inverter split ACs', line: 'For rooms you cool now and then', href: `${ac}?type=fixed`, img: fixed, items: [['Senpai', `${ac}/senpai`, 'senpai']] },
  { id: 'hotcold', title: 'Hot & cold ACs', line: 'Cool in summer, warm in winter', href: `${ac}?has=hotcold`, img: hotcold, items: [['iZen Hot & Cold', `${ac}/izen?model=g418phdist`, 'izen-hotcold'], ['Shizen', `${ac}/shizen`, 'shizen']] },
  { id: 'window', title: 'Window ACs', line: 'No outdoor unit to place', href: `${ac}?type=window`, img: windowAc, items: [['Shizuka inverter', `${ac}/shizuka`, 'shizuka'], ['Kaze Plus', `${ac}/kaze-plus`, 'kaze-plus']] },
  { id: 'cassette', title: 'Cassette ACs', line: 'Hidden in the ceiling', href: `${ac}?type=cassette`, img: cassette, items: [['Inverter series', `${ac}/cassette-inverter`, 'cassette-inverter'], ['Fixed-speed series', `${ac}/cassette-fixed`, 'cassette-fixed'], ['1-way cassette', `${ac}/cassette-1way`, 'cassette-1way']] },
  { id: 'apps', title: 'Apps and controllers', line: 'Run your AC from your phone', href: '/aircloud-go', img: apps, items: [['airCloud Go app', '/aircloud-go', 'aircloud-go'], ['airCloud Go adapter', '/more/aircloud-go-adapter', 'aircloud-go-adapter']] },
];
export const commercial: Category[] = [
  { id: 'split', title: 'Commercial split systems', line: 'For shops, showrooms and halls', href: `${b}#split`, img: ducted, items: [['Toushi Pro ducted', `${b}/toushi-pro`, 'toushi-pro'], ['HAT concealed split', `${b}/concealed-split`, 'concealed-split'], ['Flexi Split', `${b}/flexi-split`, 'flexi-split'], ['Multi one-way cassette', `${b}/multi-cassette`, 'multi-cassette']] },
  { id: 'vrf', title: 'VRF systems', line: 'One system for the whole building', href: `${b}#vrf`, img: vrf, items: [['Top flow VRF'], ['Set Free Sigma+', '/more/set-free-sigma', 'set-free-sigma'], ['air365 Max', `${b}/air365-max`, 'air365-max', 'New'], ['Side flow VRF'], ['Set Free mini RAS-HNBRMQ2', '/more/set-free-mini-hnbrmq2', 'set-free-mini-hnbrmq2'], ['air365 SideSmart', `${b}#sidesmart`, 'sidesmart'], ['Set Free mini RAS-HNSKQ', '/more/set-free-mini-hnskq', 'set-free-mini-hnskq']] },
  { id: 'indoor', title: 'VRF indoor units', line: 'Ceiling, wall, floor and ducted', href: `${b}#indoor`, img: indoor, items: [['Silent-Iconic cassette', `${b}/silent-iconic`, 'silent-iconic'], ['4-way cassette', `${b}/cassette-4way`, 'cassette-4way'], ['4-way compact cassette', `${b}/cassette-compact`, 'cassette-compact'], ['2-way cassette', `${b}/cassette-2way`, 'cassette-2way'], ['1-way cassette', `${b}/cassette-1way-vrf`, 'cassette-1way-vrf'], ['Wall mounted', `${b}/hi-wall`, 'hi-wall'], ['Floor/ceiling convertible', `${b}/floor-ceiling`, 'floor-ceiling'], ['Floor concealed', `${b}/floor-concealed`, 'floor-concealed'], ['Ducted compact RPIZ-HNATN1Q', `${b}/ceiling-slim`, 'ceiling-slim'], ['In-the-ceiling, low height', `${b}/ceiling-duct`, 'ceiling-low'], ['In-the-ceiling, high air quantity', `${b}/ceiling-duct#photos`, 'ceiling-air'], ['High-static ducted', `${b}/ceiling-high-static`, 'ceiling-high-static'], ['High pressure RPI-FSR', '/more/ducted-rpi-fsr', 'ducted-rpi-fsr'], ['High pressure RPI-FSNQ', '/more/ducted-rpi-fsnq', 'ducted-rpi-fsnq'], ['High pressure RPI-HNDUSQ', '/more/ducted-rpi-hndusq', 'ducted-rpi-hndusq'], ['High pressure RPIH-HNAUN1Q', '/more/ducted-rpih-hnaun1q', 'ducted-rpih-hnaun1q']] },
  { id: 'controllers', title: 'Controllers', line: 'Run every unit from one place', href: `${b}/controllers`, img: station, items: [['airCloud Pro', `${b}/controllers#aircloud-pro`, 'aircloud-pro'], ['airCloud Pro adapter', '/more/aircloud-pro-adapter', 'aircloud-pro-adapter'], ['airCloud Tap', `${b}/controllers#tap`, 'aircloud-tap'], ['airCloud Select', '/more/aircloud-select', 'aircloud-select'], ['Central Station EX', `${b}/controllers#station-ex`, 'station-ex'], ['Central Station EZ', `${b}/controllers#station-ez`, 'station-ez'], ['Central Station mini', `${b}/controllers#station-mini`, 'station-mini'], ['All central stations', `${b}/controllers#central`, 'central-stations'], ['airPoint Room 700', '/more/airpoint-room-700', 'airpoint-room-700'], ['Eco-Compact controller', `${b}/controllers#eco-compact`, 'eco-compact'], ['Remote controllers', `${b}/controllers#room`, 'remote-controllers']] },
  { id: 'air', title: 'Indoor air quality', line: 'Fresh air without losing the cool', href: `${b}#air`, img: fresh, items: [['All fresh air unit', `${b}/fresh-air`, 'fresh-air'], ['Total heat exchanger', `${b}/heat-exchanger`, 'heat-exchanger'], ['DX-Kit', '/more/dx-kit', 'dx-kit']] },
  { id: 'chillers', title: 'Chillers', line: 'Chilled water for large sites', href: `${b}#chillers`, img: chiller, items: [['Air-cooled screw chiller', '/more/air-cooled-screw-chiller', 'air-cooled-screw-chiller'], ['Water-cooled screw chiller', '/more/water-cooled-screw-chiller', 'water-cooled-screw-chiller'], ['Direct-drive centrifugal chiller', '/more/centrifugal-chiller', 'centrifugal-chiller']] },
];
export const menus = {
  residential: { list: residential, all: ['See all residential ACs', ac] as const, extra: ['Compare models', '/compare'] as const },
  commercial: { list: commercial, all: ['See all commercial systems', b] as const, extra: ['Our projects', '/projects'] as const },
};
export type MenuId = keyof typeof menus;
