import { Accordion } from '@/components/ui/Accordion';
import { familyAnswers } from '@/lib/answers';
import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { families, familyById, modelsOf } from '@/data/catalog';
import { familyScene } from '@/media';
import { photos } from '@/media/photos';
import { modelImage } from '@/lib/look';
import { Shots } from '@/components/ui/Shots';
import { ProductView, View } from '@/components/product/ProductView';
import { Arrow, Notes, Out, Ref } from '@/components/ui';
import { JsonLd } from '@/components/ui/JsonLd';
import type { NoteId } from '@/data/notes';
import { clip, crumbs, faqLd, meta, ogImage } from '@/lib/seo';
import { site } from '@/data/site';
import '@/components/home/range.css';
import { Words } from '@/components/ui/Words';

type Props = { params: Promise<{ family: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => families.map(f => ({ family: f.id }));
export async function generateMetadata({ params }: Props) {
  const f = familyById((await params).family); if (!f) return {};
  return meta(`Hitachi ${f.name}${/cassette/i.test(f.name) ? '' : ` ${f.kind.toLowerCase()}`} AC in Patna`, clip(`${f.intro} Specifications, running cost and warranty.`), `/air-conditioners/${f.id}`);
}
export default async function Page({ params }: Props) {
  const f = familyById((await params).family); if (!f) notFound();
  const list = modelsOf(f.id); const answers = familyAnswers(f.id);
  const ids: NoteId[] = ['energy', 'throw', ...f.highlights.flatMap(h => (h.note && h.note !== 'throw' ? [h.note] : []))];
  const n = (id: NoteId) => ids.indexOf(id) + 1;
  // Only photos wide enough to fill the screen replace our own room pictures.
  const all = [...(photos[f.id] ?? []), ...(f.id === 'izen' ? photos['izen-hotcold'] : [])]; const wide = all.find(p => p.kind === 'room' && p.img.width > 1200 && /room|sofa/.test(p.alt)); const scene = wide ?? familyScene[f.id];
  const rest = all.filter(p => p !== wide && p !== all[0] || (p === all[0] && f.id === 'signature'));
  const others = [...families.filter(x => x.id !== f.id && x.kind === f.kind), ...families.filter(x => x.kind !== f.kind)].slice(0, 4);
  return (
    <>
      <JsonLd data={crumbs([['Home', '/'], ['Residential', '/air-conditioners'], [f.name, `/air-conditioners/${f.id}`]])} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ProductGroup', name: `Hitachi ${f.name}`, description: f.intro, image: site.url + ogImage(`/air-conditioners/${f.id}`), category: 'Air conditioner', brand: { '@type': 'Brand', name: 'Hitachi' }, productGroupID: f.id, url: `${site.url}/air-conditioners/${f.id}`, hasVariant: list.map(m => ({ '@type': 'Product', name: `Hitachi ${m.name}`, mpn: m.code, sku: m.code, additionalProperty: [{ '@type': 'PropertyValue', name: 'ISEER', value: m.iseer }, { '@type': 'PropertyValue', name: 'BEE star rating', value: m.stars }] })) }} />
      <div className="pdp">
        <nav className="wrap" aria-label="Breadcrumb"><ol className="crumbs"><li><Link href="/">Home</Link></li><li><Link href="/air-conditioners">Residential</Link></li><li aria-current="page">{f.name}</li></ol></nav>
        <Suspense fallback={<View family={f} list={list} m={list[0]} energyNote={1} throwNote={2} />}><ProductView family={f} energyNote={1} throwNote={2} /></Suspense>
      </div>
      <section className="sec sec--night" aria-labelledby="why-title">
        <div className="wrap">
          <div className="head-row"><h2 id="why-title" className="d1"><Words>{f.line}</Words></h2><p className="lead">Best for: {f.best.charAt(0).toLowerCase() + f.best.slice(1)}.</p></div>
          <ul className="hl">{f.highlights.map(h => <li key={h.title}><h3 className="d4">{h.title}</h3><p className="muted">{h.body}{h.note && <Ref n={n(h.note)} />}</p></li>)}</ul>
        </div>
      </section>
      <div className="scene"><Image src={scene.img} alt={scene.alt} fill sizes="100vw" placeholder="blur" /></div>
      <Shots list={rest} />
      <JsonLd data={faqLd(answers)} />
      <section className="sec sec--white" aria-labelledby="qa"><div className="wrap split"><h2 id="qa" className="d2"><Words>Quick answers</Words></h2><Accordion items={answers.map((x, i) => ({ id: `qa-${i + 1}`, title: x.q, body: <p>{x.a}</p> }))} /></div></section>
      <section className="sec" aria-labelledby="more-title"><div className="wrap">
        <div className="head-row"><h2 id="more-title" className="d2"><Words>Look around</Words></h2><p className="lead">Specifications come from {f.url ? <Out href={f.url}>{f.source}</Out> : f.source}.</p></div>
        <div className="range">{others.map(o => <Link key={o.id} href={`/air-conditioners/${o.id}`} className="tile tile--cut"><div className="tile__img"><Image src={modelImage(modelsOf(o.id)[0])} alt="" sizes="24vw" /></div><div className="tile__txt"><h3 className="d3">{o.name}</h3><p>{o.line}</p><p className="tile__facts small"><span>{o.kind}</span><Arrow /></p></div></Link>)}</div>
      </div></section>
      <Notes ids={ids} />
    </>
  );
}
