import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { listingById, listings } from '@/data/listings';
import { Btn } from '@/components/ui';
import { JsonLd } from '@/components/ui/JsonLd';
import { Clip } from '@/components/ui/Clip';
import { Shots } from '@/components/ui/Shots';
import { linePhotos } from '@/media/pick';
import { clip, crumbs, meta } from '@/lib/seo';
import '../../pages.css';
import '@/components/product/product.css';
import '@/components/business/line.css';
import './more.css';
type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => listings.map(l => ({ id: l.id }));
export async function generateMetadata({ params }: Props) { const l = listingById((await params).id); return l ? meta(`Hitachi ${l.name}`, clip(`${l.intro} Ask Swipetrend in Patna for sizes and a quotation.`), `/more/${l.id}`) : {}; }
export default async function Page({ params }: Props) {
  const l = listingById((await params).id); if (!l) notFound();
  const pics = linePhotos(l.id);
  const home = l.area === 'residential' ? (['Residential', '/air-conditioners'] as const) : (['Commercial', '/business'] as const);
  return (
    <>
      <JsonLd data={crumbs([['Home', '/'], [...home], [l.name, `/more/${l.id}`]])} />
      <div className="pdp">
        <nav className="wrap" aria-label="Breadcrumb"><ol className="crumbs"><li><Link href="/">Home</Link></li><li><Link href={home[1]}>{home[0]}</Link></li><li aria-current="page">{l.name}</li></ol></nav>
        <section className="wrap more" aria-label={`${l.name} overview`}>
          <div className="more__pic"><Image src={pics[0].img} alt={pics[0].alt} priority data-kind={pics[0].kind} sizes="(max-width: 900px) 92vw, 46vw" /></div>
          <div className="more__info">
            <h1 className="d1">{l.name}</h1><p className="lead">{l.intro}</p>
            <dl className="spec-list">{l.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="btns"><Btn href={`/contact?topic=${l.area === 'residential' ? 'quote' : 'business'}${l.software ? '' : `&product=${encodeURIComponent(l.name)}`}`} variant="brand">{l.software ? 'Ask us to design your system' : 'Ask for sizes and price'}</Btn>{l.official && <Btn href={l.official} variant="line">Official product page</Btn>}</div>
            <p className="small muted">{l.software ? 'This is a tool for engineers, not a product we sell.' : 'We supply this in Patna. These are the main facts; ask us for the full datasheet, the right size and a price.'}</p>
          </div>
        </section>
      </div>
      <section className="sec sec--night" aria-labelledby="why"><div className="wrap"><div className="head-row"><h2 id="why" className="d2">{l.line}</h2></div><ul className="pts">{l.points.map(p => <li key={p}>{p}</li>)}</ul></div></section>
      {l.id === 'airpoint-room-700' && <section className="sec sec--white" aria-labelledby="clip"><div className="wrap split"><h2 id="clip" className="d2">Tap your phone to set it up</h2><Clip name="airpoint-room-700" label="Animation: a phone taps the airPoint Room 700 and its settings open on the phone" /></div></section>}
      <Shots list={pics.slice(1)} />
      <section className="sec" aria-labelledby="near"><div className="wrap split"><h2 id="near" className="d2">Related pages</h2><ul className="rows">{l.near.map(([n, href]) => <li key={href}><Link href={href} className="d4 link">{n}</Link></li>)}</ul></div></section>
    </>
  );
}
