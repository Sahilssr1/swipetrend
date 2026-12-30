import type { StaticImageData } from 'next/image';
import type { FamilyId, Finish } from '@/data/catalog';
import sigGrey from './card-signature-grey.webp';
import sigSilver from './card-signature-silver.webp';
import sigMarble from './card-signature-marble.webp';
import toushi from './card-toushi.webp';
import senpai from './card-senpai.webp';
import kaze from './card-kaze.webp';
import cassette from './card-cassette.webp';
import sidesmart from './card-sidesmart.webp';
import f780 from './front-780.webp';
import f950 from './front-950.webp';
import f1050 from './front-1050.webp';
import fWindow from './front-window.webp';
import fCassette from './front-cassette.webp';
import fOdu from './front-odu.webp';
import day from './day.webp';
import night from './night.webp';
import marble from './marble.webp';
import office from './office.webp';
import roof from './roof.webp';
import heat from './heat.webp';
import windowac from './windowac.webp';
import explode from './explode.webp';
import dust from './coil-dust.webp';
import frost from './coil-frost.webp';
import wash from './coil-wash.webp';

export const finishCard: Record<Finish, StaticImageData> = { grey: sigGrey, silver: sigSilver, marble: sigMarble };
export const familyCard: Record<FamilyId, StaticImageData> = { signature: sigGrey, 'toushi-plus': toushi, senpai, 'kaze-plus': kaze, 'cassette-inverter': cassette };
export const familyScene: Record<FamilyId, { img: StaticImageData; alt: string }> = {
  signature: { img: night, alt: 'Magnum Grey split AC on a dark panelled bedroom wall above the bed, lit by one warm lamp' },
  'toushi-plus': { img: day, alt: 'White split AC on a warm plaster wall above a sofa, striped with late sun through a blind' },
  senpai: { img: day, alt: 'White split AC on a warm plaster wall above a sofa, striped with late sun through a blind' },
  'kaze-plus': { img: windowac, alt: 'Window AC fitted in a teak window frame above a desk, trees outside' },
  'cassette-inverter': { img: office, alt: 'Meeting room with four ceiling cassettes above a long table' },
};
export const front = { 780: f780, 950: f950, 1050: f1050, window: fWindow, cassette: fCassette, odu: fOdu };
export const scenes = { day, night, marble, office, roof, heat, windowac, explode };
export const coil = { dust, frost, wash };
export { sidesmart };
