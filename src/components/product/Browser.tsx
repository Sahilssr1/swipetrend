'use client';
import { useSearchParams } from 'next/navigation';
import { useDeferredValue, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { families, models, type Model } from '@/data/catalog';
import { useMounted } from '@/lib/hooks';
import { ProductCard } from './ProductCard';

const TYPES: Record<string, { label: string; is: (m: Model) => boolean }> = {
  inverter: { label: 'Inverter split', is: m => ['signature', 'toushi-plus'].includes(m.family) },
  fixed: { label: 'Fixed-speed split', is: m => m.family === 'senpai' },
  window: { label: 'Window', is: m => m.family === 'kaze-plus' },
  cassette: { label: 'Cassette', is: m => m.family === 'cassette-inverter' },
};
const SIZES = [...new Set(models.map(m => m.tons))].sort((a, b) => a - b);
const STARS = [5, 4, 3, 2, 1];
const HAS = { iceclean: 'iceClean', wifi: 'Wi-Fi built in', octa: 'Octa Sensor', display: 'Temperature display' } as const;
const SORT: Record<string, { label: string; by: (a: Model, b: Model) => number }> = {
  range: { label: 'Range order', by: () => 0 },
  cost: { label: 'Lowest energy use', by: (a, b) => a.kwh - b.kwh },
  iseer: { label: 'Most efficient', by: (a, b) => b.iseer - a.iseer },
  quiet: { label: 'Quietest', by: (a, b) => a.db - b.db },
  size: { label: 'Smallest to largest', by: (a, b) => a.watts - b.watts },
};

export function Browser() {
  const params = useSearchParams();
  const mounted = useMounted();
  const [open, setOpen] = useState(false);
  const get = (k: string) => params.get(k)?.split(',').filter(Boolean) ?? [];
  const sel = { type: get('type'), size: get('size'), stars: get('stars'), has: get('has'), width: get('width') };
  const sort = params.get('sort') && SORT[params.get('sort')!] ? params.get('sort')! : 'range';
  const active = Object.values(sel).flat().length;

  // Read the address bar, not `params`: React may still be rendering the previous change.
  const live = () => new URLSearchParams(window.location.search);
  const commit = (next: URLSearchParams) => { const q = next.toString().replace(/%2C/g, ','); window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname); };
  const toggle = (k: keyof typeof sel, v: string) => {
    const n = live(); const cur = n.get(k)?.split(',').filter(Boolean) ?? []; const list = cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v];
    if (list.length) n.set(k, list.join(',')); else n.delete(k);
    commit(n);
  };
  const setSort = (v: string) => { const n = live(); if (v === 'range') n.delete('sort'); else n.set('sort', v); commit(n); };

  const query = useDeferredValue(params.toString());
  const list = useMemo(() => {
    const p = new URLSearchParams(query); const g = (k: string) => p.get(k)?.split(',').filter(Boolean) ?? [];
    const [type, size, stars, has, width] = [g('type'), g('size'), g('stars'), g('has'), g('width')];
    return models
      .filter(m => (!type.length || type.some(t => TYPES[t]?.is(m))) && (!size.length || size.includes(String(m.tons))) && (!stars.length || stars.includes(String(m.stars))) && has.every(h => m.features.includes(h as Model['features'][number])) && (!width.length || (width.includes(String(m.dims[0])) && m.family !== 'cassette-inverter')))
      .sort((SORT[p.get('sort') ?? 'range'] ?? SORT.range).by);
  }, [query]);

  const chips = (k: keyof typeof sel, opts: [string, string][]) => (
    <div className="chips">{opts.map(([v, label]) => <label key={v} className="chip"><input type="checkbox" className="sr" checked={sel[k].includes(v)} onChange={() => toggle(k, v)} /><span>{label}</span></label>)}</div>
  );
  return (
    <div className="browse">
      <button className="btn btn--line btn--sm filters__toggle" aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>Filters{active > 0 && ` (${active})`}</button>
      <form id="filters" className="filters" data-open={open || undefined} aria-label="Filter models" onSubmit={e => e.preventDefault()}>
        <fieldset><legend>Type</legend>{chips('type', Object.entries(TYPES).map(([k, v]) => [k, v.label]))}</fieldset>
        <fieldset><legend>Size in tons</legend>{chips('size', SIZES.map(s => [String(s), String(s)]))}</fieldset>
        <fieldset><legend>BEE stars</legend>{chips('stars', STARS.map(s => [String(s), String(s)]))}</fieldset>
        <fieldset><legend>Must have</legend>{chips('has', Object.entries(HAS))}</fieldset>
        {sel.width.length > 0 && <fieldset><legend>Width</legend>{chips('width', sel.width.map(w => [w, `${w} mm`]))}</fieldset>}
        {active > 0 && <button type="button" className="link" style={{ justifySelf: 'start', minHeight: '2.5rem' }} onClick={() => commit(new URLSearchParams(sort === 'range' ? '' : `sort=${sort}`))}>Clear all filters</button>}
      </form>
      <div>
        <h2 className="sr">Models</h2>
        <div className="browse__bar">
          <p role="status"><b>{list.length}</b> of {models.length} models</p>
          <div className="field"><label htmlFor="sort">Sort by</label><select id="sort" className="input" value={sort} onChange={e => setSort(e.target.value)}>{Object.entries(SORT).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</select></div>
        </div>
        {list.length ? (
          <div className="grid">
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((m, i) => <motion.div key={m.id} layout={mounted ? 'position' : false} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }} style={{ display: 'grid' }}><ProductCard m={m} eager={i < 3} /></motion.div>)}
            </AnimatePresence>
          </div>
        ) : (
          <div className="empty"><h2 className="d3">No Hitachi model matches all of that.</h2><p className="muted">Try removing a filter. Larger sizes, for example, only come as cassettes.</p><button className="btn" onClick={() => commit(new URLSearchParams())}>Show all {models.length} models</button></div>
        )}
      </div>
    </div>
  );
}
export const familyNames = families.map(f => f.name);
