import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { lineById, lines, tables, type Row } from '@/data/commercial';
import { LineBody, LineView } from '@/components/business/LineView';
import { Kit } from '@/components/business/Kit';
import { scenes } from '@/media';
import { bodyPhotos, linePhotos } from '@/media/pick';
import { Shots } from '@/components/ui/Shots';
import { Btn } from '@/components/ui';
import { JsonLd } from '@/components/ui/JsonLd';
import { Words } from '@/components/ui/Words';
import { clip, crumbs, meta, ogImage } from '@/lib/seo';
import { site } from '@/data/site';
type Props = { params: Promise<{ line: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => lines.map(l => ({ line: l.id }));
export async function generateMetadata({ params }: Props) { const l = lineById((await params).line); return l ? meta(`Hitachi ${l.name}`, clip(`${l.intro} Specifications for ${tables[l.id].rows.length} models, and a 3D view.`), `/business/${l.id}`) : {}; }
const Table = ({ label, cols, rows }: { label: string; cols: string[]; rows: Row[] }) => (
  <div className="table-wrap" tabIndex={0} role="region" aria-label={label} data-lenis-prevent-horizontal><table className="all" style={{ minWidth: `${12 + cols.length * 7.5}rem` }}><thead><tr><th scope="col">Model</th>{cols.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead><tbody>{rows.map(r => <tr key={r.code}><th scope="row" className="num">{r.code}</th>{r.v.map((v, i) => <td key={cols[i]} className={v && v.length > 26 ? 'wide' : undefined}>{v ?? 'Not given'}</td>)}</tr>)}</tbody></table></div>
);
export default async function Page({ params }: Props) {
  const l = lineById((await params).line); if (!l) notFound(); const t = tables[l.id]; const pics = linePhotos(l.id); const extra = pics.slice(1).filter(p => !Object.values(bodyPhotos(l.id)).includes(p)); const still = { main: pics[0], byBody: bodyPhotos(l.id) };
  const near = [...lines.filter(x => x.group === l.group && x.id !== l.id), ...lines.filter(x => x.group !== l.group)].slice(0, 4);
  return (
    <>
      <JsonLd data={crumbs([['Home', '/'], ['Commercial', '/business'], [l.name, `/business/${l.id}`]])} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ProductGroup', name: `Hitachi ${l.name}`, description: l.intro, image: site.url + ogImage(`/business/${l.id}`), category: l.group, brand: { '@type': 'Brand', name: 'Hitachi' }, productGroupID: l.id, url: `${site.url}/business/${l.id}`, hasVariant: t.rows.map(r => ({ '@type': 'Product', name: `Hitachi ${l.name} ${r.code}`, mpn: r.code, sku: r.code })) }} />
      <div className="pdp">
        <nav className="wrap" aria-label="Breadcrumb"><ol className="crumbs"><li><Link href="/">Home</Link></li><li><Link href="/business">Commercial</Link></li><li aria-current="page">{l.name}</li></ol></nav>
        <Suspense fallback={<LineBody line={l} row={t.rows[0]} still={still} />}><LineView line={l} still={still} /></Suspense>
      </div>
      <section className="sec sec--night" aria-labelledby="why"><div className="wrap"><div className="head-row"><h2 id="why" className="d1"><Words>{l.line}</Words></h2></div><ul className="pts">{l.points.map(p => <li key={p}>{p}</li>)}</ul></div></section>
      <section className="sec" aria-labelledby="all"><div className="wrap"><div className="head-row"><h2 id="all" className="d2"><Words>Every model, side by side</Words></h2><p className="lead">From {l.source}. Specifications can change without notice, so we confirm them in your quotation.</p></div><Table label={`${l.name} models`} cols={t.cols} rows={t.rows} />
        {t.second && <div style={{ marginTop: 'clamp(3rem,5vw,5rem)' }}><h3 className="d3" style={{ marginBottom: '1.2rem' }}>{t.second.title}</h3><Table label={t.second.title} cols={t.second.cols} rows={t.second.rows} /></div>}
      </div></section>
      {l.id === 'air365-max' && <div className="scene"><Image src={scenes.maxroof} alt="Four air365 Max modules in a row on a rooftop at dusk" fill sizes="100vw" placeholder="blur" style={{ objectPosition: '50% 60%' }} /></div>}
      <Shots list={extra} />
      <section className="sec sec--white" aria-labelledby="plan"><div className="wrap split"><h2 id="plan" className="d2"><Words>Not sure what the building needs?</Words></h2><div className="prose"><p className="lead">Send us a floor plan. We work out the load, choose the system, and prepare a BOQ and quotation.</p><div className="btns"><Btn href="/contact?topic=business" variant="brand">Talk to us</Btn><Btn href="/projects" variant="line">See our projects</Btn></div></div></div></section>
      <section className="sec" aria-labelledby="also"><div className="wrap"><h2 id="also" className="d2" style={{ marginBottom: '2rem' }}><Words>Also for business</Words></h2><Kit list={near} as="h3" /></div></section>
    </>
  );
}
