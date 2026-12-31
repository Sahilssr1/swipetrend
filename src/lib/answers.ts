import { familyById, isCassette, modelsOf, type FamilyId } from '@/data/catalog';
import { site } from '@/data/site';
import { inr, num } from './format';
const list = (a: (string | number)[]) => (a.length < 2 ? `${a[0]}` : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
/** The questions people type about a range, answered in the first sentence from the published figures. */
export function familyAnswers(id: FamilyId): { q: string; a: string }[] {
  const f = familyById(id)!, m = modelsOf(id), n = `Hitachi ${f.name}`; const tons = [...new Set(m.map(x => x.tons))].sort((a, b) => a - b), stars = [...new Set(m.map(x => x.stars))].sort((a, b) => a - b);
  const lo = Math.min(...m.map(x => x.kwh)), hi = Math.max(...m.map(x => x.kwh)); const area = (b: number) => Math.floor(b / 120 / 5) * 5; const small = area(Math.min(...m.map(x => x.btu))), big = area(Math.max(...m.map(x => x.btu))); const w = m[0].warranty; const same = m.every(x => x.warranty.compressor === w.compressor);
  return [
    { q: `What sizes does the ${n} come in?`, a: `The ${n} comes in ${list(tons)} ton, as ${m.length === 1 ? 'one model' : `${m.length} models`} with a ${list(stars)} star BEE rating.` },
    { q: `What room size is it for?`, a: `${small === big ? `About ${small} sq ft` : `About ${small} to ${big} sq ft, depending on the model`}, by Hitachi India’s rule of 120 BTU for each square foot. Direct sun, a high ceiling or many people call for a bigger ${isCassette(m[0]) ? 'system' : 'size'}.` },
    { q: `How much electricity does it use?`, a: `${Math.round(lo) === Math.round(hi) ? `${num(lo)} units a year` : `${num(lo)} to ${num(hi)} units a year, depending on the model`}, by BEE norms (1,600 hours of cooling). At ₹8 a unit that is about ${Math.round(lo) === Math.round(hi) ? inr(lo * 8) : `${inr(lo * 8)} to ${inr(hi * 8)}`} a year.` },
    ...(same && w.compressor ? [{ q: `What is the warranty?`, a: `Hitachi lists the compressor warranty as ${w.compressor.toLowerCase()}${w.pcb ? `, the controller (PCB) as ${w.pcb.toLowerCase()}` : ''}${w.machine ? ` and the whole machine as ${w.machine.toLowerCase()}` : ''}. Conditions apply, so check the warranty card.` }] : []),
    { q: `Where can I buy the ${n} in Patna?`, a: `At Swipetrend, a Hitachi Exclusive Brand Store at Sobha Palace, Danapur–Khagaul Road, Patna. Prices change through the season, so call or WhatsApp ${site.phones[0].label} for today’s price.` },
  ];
}
