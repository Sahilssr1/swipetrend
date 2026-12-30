import hotD from '@/media/plate-hot-d.webp';
import coolD from '@/media/plate-cool-d.webp';
import hotM from '@/media/plate-hot-m.webp';
import coolM from '@/media/plate-cool-m.webp';

/** Ray-traced hero photographs and the camera that took them (metres; see studio/plate.py). */
export const plates = {
  desktop: { hot: hotD, cool: coolD, w: 2400, h: 1350, cx: -0.583, cy: -0.219, dist: 3.2, vw: 2.65, ax: 0.86, ay: 0.12 },
  phone: { hot: hotM, cool: coolM, w: 1080, h: 2400, cx: 0, cy: -0.478, dist: 3, vw: 1.12, ax: 0.5, ay: 0.34 },
} as const;
export type Plate = (typeof plates)[keyof typeof plates];
/** 0 = shaded and cool, 1 = full sun. */
export const heatOf = (t: number) => Math.min(1, Math.max(0, (t - 21) / 9));
export const sunOf = (t: number) => { const h = Math.min(1, Math.max(0, (heatOf(t) - 0.34) / 0.66)); return h * h * (3 - 2 * h); };
