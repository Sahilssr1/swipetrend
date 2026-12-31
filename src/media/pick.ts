import { photos, type Photo } from './photos';
import air365 from './site-air365.webp';
/** Photos for a commercial line or listing. Server components only: it pulls in every photo. */
const joined: Record<string, string[]> = { 'ceiling-duct': ['ceiling-low', 'ceiling-air'] };
export const linePhotos = (id: string): Photo[] => [...(joined[id] ?? [id]).flatMap(k => photos[k] ?? []), ...(id === 'air365-max' ? [{ img: air365, kind: 'room' as const, alt: 'air365 outdoor unit on a rooftop, photographed on one of our jobs' }] : [])];
/** Where the photo of a line changes with the size chosen. */
export const bodyPhotos = (id: string): Record<string, Photo> => { const p = photos[id]; return id === 'air365-max' ? { 'vrf-975': p[1], 'vrf-1235': p[0], 'vrf-1625': p[2] } : {}; };
