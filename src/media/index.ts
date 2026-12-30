import type { StaticImageData } from 'next/image';
import type { FamilyId, Finish } from '@/data/catalog';
import sigGrey from './card-signature-grey.webp';
import sigSilver from './card-signature-silver.webp';
import sigMarble from './card-signature-marble.webp';
import sidesmart from './card-sidesmart.webp';
import { bodyCard } from './bodies';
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
import izenRoom from './room-izen.webp';
import yoshiRoom from './room-yoshi.webp';
import maxroof from './room-maxroof.webp';
import explode from './explode.webp';
import dust from './coil-dust.webp';
import frost from './coil-frost.webp';
import wash from './coil-wash.webp';

export const finishCard: Record<Finish, StaticImageData> = { grey: sigGrey, silver: sigSilver, marble: sigMarble };
export const familyCard: Record<FamilyId, StaticImageData> = { signature: sigGrey, sumo: bodyCard['sumo-1050'], yoshi: bodyCard['yoshi-1050'], izen: bodyCard['izen-950'], 'toushi-plus': bodyCard['clean-950'], shizen: bodyCard['shizen-997'], senpai: bodyCard['senpai-1050'], shizuka: bodyCard.shizuka, 'kaze-plus': bodyCard.kaze, 'cassette-inverter': bodyCard.cass4, 'cassette-1way': bodyCard.cass1, 'cassette-fixed': bodyCard['cass4-tall'] };
const sofa = { img: day, alt: 'White split AC on a warm plaster wall above a sofa, striped with late sun through a blind' };
const meeting = { img: office, alt: 'Meeting room with four ceiling cassettes above a long table' };
const gold = { img: izenRoom, alt: 'iZen split AC with a gold band on a warm plaster wall above a sofa' };
const silver = { img: yoshiRoom, alt: 'Yoshi split AC with a silver band on a dark panelled bedroom wall' };
const wall = { img: heat, alt: 'Outdoor unit on a sunlit terracotta wall' };
const frame = { img: windowac, alt: 'Window AC fitted in a teak window frame above a desk, trees outside' };
export const familyScene: Record<FamilyId, { img: StaticImageData; alt: string }> = {
  signature: { img: night, alt: 'Magnum Grey split AC on a dark panelled bedroom wall above the bed, lit by one warm lamp' },
  sumo: wall, yoshi: silver, izen: gold, 'toushi-plus': sofa, shizen: gold, senpai: wall, shizuka: frame, 'kaze-plus': frame, 'cassette-inverter': meeting, 'cassette-1way': meeting, 'cassette-fixed': meeting,
};
export const front = { 780: f780, 950: f950, 1050: f1050, window: fWindow, cassette: fCassette, odu: fOdu };
export const scenes = { day, night, marble, office, roof, heat, windowac, explode, maxroof };
export const coil = { dust, frost, wash };
export { sidesmart };
