import { Suspense } from 'react';
import { models } from '@/data/catalog';
import { Browser } from '@/components/product/Browser';
import { ProductCard } from '@/components/product/ProductCard';
import { Notes, Out, Ref } from '@/components/ui';
import { JsonLd } from '@/components/ui/JsonLd';
import { crumbs, meta } from '@/lib/seo';

export const metadata = meta('All air conditioners', 'Filter 29 Hitachi split, window and cassette air conditioners by size, star rating, energy use and features.', '/air-conditioners');
const base = 'https://www.hitachiaircon.com/in/ranges';
const more = [
  ['Yoshi', 'inverter split', `${base}/inverter-split-acs/yoshi`], ['Sumo', 'heavy-duty inverter split', `${base}/inverter-split-acs/sumo`], ['iKasu', 'inverter split', `${base}/inverter-split-acs/ikasu`],
  ['iZen', 'inverter split', `${base}/inverter-split-acs/izen`], ['iZen Hot & Cold', 'heats and cools', `${base}/hot-and-cold-acs/izen-hotcold-ac`], ['Shizen', 'heats and cools', `${base}/hot-and-cold-acs/shizen`], ['Shizuka', 'window', `${base}/window-acs/shizuka`],
];
export default function Page() {
  return (
    <>
      <JsonLd data={crumbs([['Home', '/'], ['Air conditioners', '/air-conditioners']])} />
      <div className="wrap">
        <header className="intro"><h1 className="d1">Pick by what matters to you.</h1><p className="lead">{models.length} models, every figure from Hitachi’s published specification tables. Energy use is per year, by BEE norms.<Ref n={1} /></p></header>
        <Suspense fallback={<div className="grid">{models.slice(0, 9).map(m => <ProductCard key={m.id} m={m} />)}</div>}><Browser /></Suspense>
      </div>
      <section className="sec"><div className="wrap split"><h2 className="d3">Also in the Hitachi range</h2><div><p className="muted" style={{ marginBottom: '1.2rem' }}>These families are sold in India too. We list only models whose full specification table we could check, so these link to the official pages.</p><ul className="rows">{more.map(([n, d, u]) => <li key={n}><Out href={u}>{n}</Out> <span className="muted">{d}</span></li>)}</ul></div></div></section>
      <Notes ids={['energy']} />
    </>
  );
}
