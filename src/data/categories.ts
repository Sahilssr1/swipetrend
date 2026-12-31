import type { StaticImageData } from 'next/image';
import type { SketchId } from '@/components/ui/Sketch';
import inverter from '@/media/body-izen-950.webp';
import fixed from '@/media/body-senpai-1050.webp';
import hotcold from '@/media/body-shizen-997.webp';
import windowAc from '@/media/body-shizuka.webp';
import cassette from '@/media/body-cass4.webp';
import ducted from '@/media/body-duct-1190.webp';
import vrf from '@/media/body-vrf-1235.webp';
import indoor from '@/media/body-silent.webp';
import station from '@/media/ctl-station-ex.webp';
import fresh from '@/media/body-fresh-1270.webp';

/** Product categories, grouped the way Hitachi India groups them: residential and commercial. */
export interface Category { id: string; title: string; line: string; href: string; img?: StaticImageData; sketch?: SketchId; /** An entry without a link is a sub-heading. */ items: [name: string, href?: string][] }
const ac = '/air-conditioners', b = '/business';
export const residential: Category[] = [
  { id: 'inverter', title: 'Inverter split ACs', line: 'For rooms you cool every day', href: `${ac}?type=inverter`, img: inverter, items: [['Signature Series', `${ac}/signature`], ['Sumo', `${ac}/sumo`], ['Yoshi', `${ac}/yoshi`], ['iZen', `${ac}/izen`], ['Toushi+', `${ac}/toushi-plus`], ['iKasu', '/more/ikasu']] },
  { id: 'fixed', title: 'Non-inverter split ACs', line: 'For rooms you cool now and then', href: `${ac}?type=fixed`, img: fixed, items: [['Senpai', `${ac}/senpai`]] },
  { id: 'hotcold', title: 'Hot & cold ACs', line: 'Cool in summer, warm in winter', href: `${ac}?has=hotcold`, img: hotcold, items: [['iZen Hot & Cold', `${ac}/izen?model=g418phdist`], ['Shizen', `${ac}/shizen`]] },
  { id: 'window', title: 'Window ACs', line: 'No outdoor unit to place', href: `${ac}?type=window`, img: windowAc, items: [['Shizuka inverter', `${ac}/shizuka`], ['Kaze Plus', `${ac}/kaze-plus`]] },
  { id: 'cassette', title: 'Cassette ACs', line: 'Hidden in the ceiling', href: `${ac}?type=cassette`, img: cassette, items: [['Inverter cassette', `${ac}/cassette-inverter`], ['1-way cassette', `${ac}/cassette-1way`], ['Fixed-speed cassette', `${ac}/cassette-fixed`]] },
];
export const commercial: Category[] = [
  { id: 'split', title: 'Commercial split systems', line: 'For shops, showrooms and halls', href: `${b}#split`, img: ducted, items: [['Toushi Pro ducted', `${b}/toushi-pro`], ['Concealed split', `${b}/concealed-split`], ['Flexi Split', `${b}/flexi-split`], ['Multi one-way cassette', `${b}/multi-cassette`]] },
  { id: 'vrf', title: 'VRF systems', line: 'One system for the whole building', href: `${b}#vrf`, img: vrf, items: [['Top flow'], ['Set Free Sigma+', '/more/set-free-sigma'], ['air365 Max', `${b}/air365-max`], ['Side flow'], ['air365 SideSmart', `${b}#sidesmart`], ['Set Free mini RAS-HNBRMQ2', '/more/set-free-mini-hnbrmq2'], ['Set Free mini RAS-HNSKQ', '/more/set-free-mini-hnskq']] },
  { id: 'indoor', title: 'VRF indoor units', line: 'Ceiling, wall and floor units', href: `${b}#indoor`, img: indoor, items: [['Silent-Iconic cassette', `${b}/silent-iconic`], ['4-way cassette', `${b}/cassette-4way`], ['Compact cassette', `${b}/cassette-compact`], ['2-way cassette', `${b}/cassette-2way`], ['1-way cassette', `${b}/cassette-1way-vrf`], ['Slim in-the-ceiling', `${b}/ceiling-slim`], ['Duct type', `${b}/ceiling-duct`], ['High-static ducted', `${b}/ceiling-high-static`], ['Hi wall', `${b}/hi-wall`], ['Floor/ceiling', `${b}/floor-ceiling`], ['Floor concealed', `${b}/floor-concealed`]] },
  { id: 'controllers', title: 'Controllers', line: 'Run every unit from one place', href: `${b}/controllers`, img: station, items: [['airCloud Pro', `${b}/controllers#aircloud-pro`], ['Central Station EX', `${b}/controllers#station-ex`], ['Central Station EZ', `${b}/controllers#station-ez`], ['Central Station mini', `${b}/controllers#station-mini`], ['Room controllers', `${b}/controllers#room`]] },
  { id: 'air', title: 'Indoor air quality', line: 'Fresh air without losing the cool', href: `${b}#air`, img: fresh, items: [['All fresh air unit', `${b}/fresh-air`], ['Total heat exchanger', `${b}/heat-exchanger`]] },
  { id: 'chillers', title: 'Chillers', line: 'Chilled water for large sites', href: `${b}#chillers`, sketch: 'air', items: [['Air-cooled screw', '/more/air-cooled-screw-chiller'], ['Water-cooled screw', '/more/water-cooled-screw-chiller'], ['Direct-drive centrifugal', '/more/centrifugal-chiller']] },
];
export const menus = {
  residential: { list: residential, all: ['See all residential ACs', ac] as const, extra: ['airCloud Go app', '/aircloud-go'] as const },
  commercial: { list: commercial, all: ['See all commercial systems', b] as const, extra: ['Our projects', '/projects'] as const },
};
export type MenuId = keyof typeof menus;
