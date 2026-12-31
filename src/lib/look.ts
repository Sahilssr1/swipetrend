import type { Model } from '@/data/catalog';
import { finishCard } from '@/media';
import { bodyCard } from '@/media/bodies';
import sumo from '@/media/hiphoto-sumo-1.webp';
import yoshi from '@/media/hiphoto-yoshi-1.webp';
import izen from '@/media/hiphoto-izen-1.webp';
import toushiPlus from '@/media/hiphoto-toushi-plus-1.webp';
import senpai from '@/media/hiphoto-senpai-1.webp';
import shizuka from '@/media/hiphoto-shizuka-1.webp';
import kazePlus from '@/media/hiphoto-kaze-plus-1.webp';
import cassetteInverter from '@/media/hiphoto-cassette-inverter-1.webp';
import cassette1way from '@/media/hiphoto-cassette-1way-1.webp';
import cassetteFixed from '@/media/hiphoto-cassette-fixed-1.webp';
import hotcold from '@/media/hiphoto-izen-hotcold-1.webp';
/** The real photo of a family where Hitachi has a full one; our own render for Signature finishes and Shizen. Imported one by one because this file ships to the browser. */
const photo: Partial<Record<Model['family'], typeof hotcold>> = { 'sumo': sumo, 'yoshi': yoshi, 'izen': izen, 'toushi-plus': toushiPlus, 'senpai': senpai, 'shizuka': shizuka, 'kaze-plus': kazePlus, 'cassette-inverter': cassetteInverter, 'cassette-1way': cassette1way, 'cassette-fixed': cassetteFixed };
export const modelPhoto = (m: Model) => (m.family === 'izen' && m.heatWatts ? hotcold : photo[m.family]);
export const modelImage = (m: Model) => modelPhoto(m) ?? (m.finish ? finishCard[m.finish] : bodyCard[m.body!]);
