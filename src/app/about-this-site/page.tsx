import { families } from '@/data/catalog';
import { Notes, Out } from '@/components/ui';
import { notes, type NoteId } from '@/data/notes';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('About this site and sources', 'This is an independent design concept. Where its specifications and claims come from, and what the pictures are.', '/about-this-site');
export default function Page() {
  return (
    <>
      <div className="wrap" style={{ paddingBottom: 'var(--sec)' }}><header className="intro"><h1 className="d1">About this site</h1></header>
        <div className="prose">
          <p className="lead">This is an independent design concept. It isn’t run, endorsed or authorised by Hitachi, Ltd. or Bosch Home Comfort Group. The official site is <Out href={site.official}>hitachiaircon.com/in</Out>.</p>
          <h2 className="d3">Specifications</h2><p>Every number in a specification table was copied from the published table for that model in December 2026. Sizes such as “1.5 ton” are the nominal class read from the model number; the rated output is given beside it. Makers change specifications without notice, so check before buying.</p>
          <ul>{families.map(f => <li key={f.id}><Out href={f.source}>{f.name}</Out></li>)}</ul>
          <h2 className="d3">Pictures</h2><p>The product and room images are 3D illustrations made for this site. The units are modelled from published width, height and depth. Details such as grilles, seams and finishes are our interpretation and will differ from the real product.</p>
          <h2 className="d3">Running costs</h2><p>Published yearly energy use multiplied by the rate you choose. No taxes, slabs or fixed charges are included.</p>
          <h2 className="d3">Trademarks</h2><p>Hitachi and the product names belong to their owners and are used here to identify the products.</p>
        </div></div>
      <Notes ids={Object.keys(notes) as NoteId[]} />
    </>
  );
}
