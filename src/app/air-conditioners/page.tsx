import Link from 'next/link';
import { Suspense } from 'react';
import { models } from '@/data/catalog';
import { Browser } from '@/components/product/Browser';
import { ProductCard } from '@/components/product/ProductCard';
import { Btn, Notes, Ref } from '@/components/ui';
import { Words } from '@/components/ui/Words';
import { JsonLd } from '@/components/ui/JsonLd';
import { crumbs, meta } from '@/lib/seo';

export const metadata = meta('Residential air conditioners', `Filter ${models.length} Hitachi split, window and cassette air conditioners by size, star rating, energy use and features.`, '/air-conditioners');
export default function Page() {
  return (
    <>
      <JsonLd data={crumbs([['Home', '/'], ['Residential', '/air-conditioners']])} />
      <div className="wrap">
        <header className="intro"><h1 className="d1">Pick by what matters to you.</h1><p className="lead">{models.length} models from Hitachi India’s 2026 catalogues, each one in 3D. Energy use is per year, by BEE norms.<Ref n={1} /></p></header>
        <Suspense fallback={<div className="grid">{models.slice(0, 9).map(m => <ProductCard key={m.id} m={m} />)}</div>}><Browser /></Suspense>
      </div>
      <div className="wrap" style={{ paddingBottom: 'clamp(3rem,5vw,5rem)' }}><p className="lead">Looking for the iKasu? It’s on Hitachi’s website but not in our catalogues yet. <Link href="/more/ikasu" className="link">See the main facts</Link></p></div>
      <section className="sec sec--white" aria-labelledby="big"><div className="wrap split"><h2 id="big" className="d2"><Words>Cooling something bigger?</Words></h2><div><p className="lead">Ducted systems, multi-room systems and VRF for shops, offices, hotels and hospitals. Every unit is there in 3D too.</p><div className="btns" style={{ marginTop: '1.5rem' }}><Btn href="/business" variant="brand">See business systems</Btn></div></div></div></section>
      <Notes ids={['energy']} />
    </>
  );
}
