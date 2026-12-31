import { photos, type Photo } from './photos';
/** Photos for a commercial line or listing. Server components only: it pulls in every photo. */
const joined: Record<string, string[]> = { 'ceiling-duct': ['ceiling-low', 'ceiling-air'], 'ducted-high-pressure': ['ducted-rpi-fsr', 'ducted-rpi-fsnq', 'ducted-rpi-hndusq', 'ducted-rpih-hnaun1q'] };
export const linePhotos = (id: string): Photo[] => (joined[id] ?? [id]).flatMap(k => photos[k] ?? []);
/** Where the photo of a line changes with the size chosen. */
export const bodyPhotos = (id: string): Record<string, Photo> => { const p = photos[id]; return id === 'air365-max' ? { 'vrf-975': p[1], 'vrf-1235': p[0], 'vrf-1625': p[2] } : {}; };
