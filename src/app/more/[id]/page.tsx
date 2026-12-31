import Link from 'next/link';
import { notFound } from 'next/navigation';
import { listingById, listings } from '@/data/listings';
import { Btn } from '@/components/ui';
import { JsonLd } from '@/components/ui/JsonLd';
import { Sketch } from '@/components/ui/Sketch';
import { crumbs, meta } from '@/lib/seo';
import '../../pages.css';
import '@/components/product/product.css';
import '@/components/business/line.css';
import './more.css';
type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => listings.map(l => ({ id: l.id }));
export async function generateMetadata({ params }: Props) { const l = listingById((await params).id); return l ? meta(`Hitachi ${l.name}`, `${l.intro} Ask Swipetrend in Patna for sizes and a quotation.`, `/more/${l.id}`) : {}; }
export default async function Page({ params }: Props) {
  const l = listingById((await params).id); if (!l) notFound();
  const home = l.area === 'residential' ? (['Residential', '/air-conditioners'] as const) : (['Commercial', '/business'] as const);
  return (
    <>
      <JsonLd data={crumbs([['Home', '/'], [...home], [l.name, `/more/${l.id}`]])} />
      <div className="pdp">
        <nav className="wrap" aria-label="Breadcrumb"><ol className="crumbs"><li><Link href="/">Home</Link></li><li><Link href={home[1]}>{home[0]}</Link></li><li aria-current="page">{l.name}</li></ol></nav>
        <section className="wrap more" aria-label={`${l.name} overview`}>
          <div className="more__pic"><Sketch id={l.sketch} /><p className="small">{l.kind}</p></div>
          <div className="more__info">
            <h1 className="d1">{l.name}</h1><p className="lead">{l.intro}</p>
            <dl className="spec-list">{l.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="btns"><Btn href={`/contact?topic=${l.area === 'residential' ? 'quote' : 'business'}&product=${encodeURIComponent(l.name)}`} variant="brand">Ask for sizes and price</Btn>{l.official && <Btn href={l.official} variant="line">Official product page</Btn>}</div>
            <p className="small muted">This one is on Hitachi’s website but not in our printed catalogues, so we show only the main facts. Ask us and we will check the model, the datasheet and whether it can be supplied in Patna.</p>
          </div>
        </section>
      </div>
      <section className="sec sec--night" aria-labelledby="why"><div className="wrap"><div className="head-row"><h2 id="why" className="d2">{l.line}</h2></div><ul className="pts">{l.points.map(p => <li key={p}>{p}</li>)}</ul></div></section>
      <section className="sec" aria-labelledby="near"><div className="wrap split"><h2 id="near" className="d2">See these in 3D, with full specifications</h2><ul className="rows">{l.near.map(([n, href]) => <li key={href}><Link href={href} className="d4 link">{n}</Link></li>)}</ul></div></section>
    </>
  );
}
