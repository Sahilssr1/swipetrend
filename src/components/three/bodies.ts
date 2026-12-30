/** How each 3D model in public/ac3d hangs in its viewer. */
export type Mount = 'wall' | 'ceiling' | 'stand';
export const mountOf = (body: string): Mount => (/^(senpai|sumo|izen|yoshi|clean|shizen|hiwall)/.test(body) ? 'wall' : /^(cass|silent)/.test(body) ? 'ceiling' : 'stand');
/** The outdoor units come in more sizes than we model, so the nearest one is scaled to the published size. */
const ODU: [string, number[]][] = [['odu-750', [750, 550, 290]], ['odu-800', [800, 640, 298]], ['odu-930', [930, 680, 335]]];
export function outdoorFor(d: number[]): { body: string; scale: [number, number, number] } {
  const [body, n] = ODU.reduce((a, b) => (Math.abs(b[1][0] - d[0]) < Math.abs(a[1][0] - d[0]) ? b : a));
  return { body, scale: [d[0] / n[0], d[1] / n[1], d[2] / n[2]] };
}
