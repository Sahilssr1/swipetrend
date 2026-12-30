import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { families, familyById, modelsOf } from '@/data/catalog';
import { familyCard, familyScene, scenes } from '@/media';
import { ProductView, View } from '@/components/product/ProductView';
import { Arrow, Notes, Out, Ref } from '@/components/ui';
import { JsonLd } from '@/components/ui/JsonLd';
import type { NoteId } from '@/data/notes';
import { crumbs, meta } from '@/lib/seo';
import { site } from '@/data/site';
import '@/components/home/range.css';
import { Words } from '@/components/ui/Words';

type Props = { params: Promise<{ family: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => families.map(f => ({ family: f.id }));
export async function generateMetadata({ params }: Props) {
  const f = familyById((await params).family); if (!f) return {};
  return meta(`Hitachi ${f.name} ${f.kind.toLowerCase()} AC`, `${f.intro} See published specifications, running cost and warranty for ${modelsOf(f.id).length} model${modelsOf(f.id).length > 1 ? 's' : ''}.`, `/air-conditioners/${f.id}`);
}
export default async function Page({ params }: Props) {
  const f = familyById((await params).family); if (!f) notFound();
  const list = modelsOf(f.id);
  const ids: NoteId[] = ['energy', 'throw', ...f.highlights.flatMap(h => (h.note && h.note !== 'throw' ? [h.note] : []))];
  const n = (id: NoteId) => ids.indexOf(id) + 1;
  const scene = f.id === 'senpai' ? { img: scenes.heat, alt: 'Outdoor unit on a sunlit terracotta wall' } : familyScene[f.id];
  const others = families.filter(x => x.id !== f.id).slice(0, 4);
  return (
    <>
      <JsonLd data={crumbs([['Home', '/'], ['Air conditioners', '/air-conditioners'], [f.name, `/air-conditioners/${f.id}`]])} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ProductGroup', name: `Hitachi ${f.name}`, description: f.intro, brand: { '@type': 'Brand', name: 'Hitachi' }, productGroupID: f.id, url: `${site.url}/air-conditioners/${f.id}`, hasVariant: list.map(m => ({ '@type': 'Product', name: `Hitachi ${m.name}`, mpn: m.code, sku: m.code, additionalProperty: [{ '@type': 'PropertyValue', name: 'ISEER', value: m.iseer }, { '@type': 'PropertyValue', name: 'BEE star rating', value: m.stars }] })) }} />
      <div className="pdp">
        <nav className="wrap" aria-label="Breadcrumb"><ol className="crumbs"><li><Link href="/">Home</Link></li><li><Link href="/air-conditioners">Air conditioners</Link></li><li aria-current="page">{f.name}</li></ol></nav>
        <Suspense fallback={<View family={f} list={list} m={list[0]} energyNote={1} throwNote={2} />}><ProductView family={f} energyNote={1} throwNote={2} /></Suspense>
      </div>
      <section className="sec sec--night" aria-labelledby="why-title">
        <div className="wrap">
          <div className="head-row"><h2 id="why-title" className="d1"><Words>{f.line}</Words></h2><p className="lead">Best for: {f.best.charAt(0).toLowerCase() + f.best.slice(1)}.</p></div>
          <ul className="hl">{f.highlights.map(h => <li key={h.title}><h3 className="d4">{h.title}</h3><p className="muted">{h.body}{h.note && <Ref n={n(h.note)} />}</p></li>)}</ul>
        </div>
      </section>
      <div className="scene"><Image src={scene.img} alt={scene.alt} fill sizes="100vw" placeholder="blur" /></div>
      <section className="sec" aria-labelledby="more-title"><div className="wrap">
        <div className="head-row"><h2 id="more-title" className="d2"><Words>Look around</Words></h2><p className="lead">Specifications come from the <Out href={f.source}>official {f.name} page</Out>.</p></div>
        <div className="range">{others.map(o => <Link key={o.id} href={`/air-conditioners/${o.id}`} className="tile tile--cut"><div className="tile__img"><Image src={familyCard[o.id]} alt="" sizes="24vw" /></div><div className="tile__txt"><h3 className="d3">{o.name}</h3><p>{o.line}</p><p className="tile__facts small"><span>{o.kind}</span><Arrow /></p></div></Link>)}</div>
      </div></section>
      <Notes ids={ids} />
    </>
  );
}
