import { families } from '@/data/catalog';
import { lines } from '@/data/commercial';
import { Notes, Out } from '@/components/ui';
import { notes, type NoteId } from '@/data/notes';
import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('Sources and pictures', 'Where the specifications and claims on this site come from, and what the pictures show.', '/about-this-site');
export default function Page() {
  return (
    <>
      <div className="wrap" style={{ paddingBottom: 'var(--sec)' }}><header className="intro"><h1 className="d1">Sources and pictures</h1></header>
        <div className="prose">
          <p className="lead">This is the website of Swipetrend Pvt. Ltd., an authorised Hitachi AC dealer in Patna. It is not run by Hitachi, Ltd. or Bosch Home Comfort Group.</p>
          <h2 className="d3">Specifications</h2><p>Every number in a specification table was copied from Hitachi India’s own catalogues, or from the published table for that model, in December 2026. If a catalogue leaves a value out, we say so or leave the row out. Sizes such as “1.5 ton” are the nominal class read from the model number; the rated output is given beside it. Makers change specifications without notice, so check before buying.</p>
          <ul>{[...new Set([...families.map(f => f.source), ...lines.map(l => l.source)])].map(s => <li key={s}>{s}</li>)}<li><Out href={families[0].url!}>Signature Series on Hitachi’s website</Out></li></ul>
          <h2 className="d3">Pictures</h2><p>The store photographs show our own showroom. Product photos, and the room photos in each product’s gallery, are Hitachi’s own. The 3D views, and the other room pictures, are illustrations made for this site. The 3D units are modelled from published width, height and depth. Details such as grilles, seams and finishes are our interpretation and will differ from the real product.</p>
          <h2 className="d3">Running costs</h2><p>Published yearly energy use multiplied by the rate you choose. No taxes, slabs or fixed charges are included.</p>
          <h2 className="d3">Trademarks</h2><p>Swipetrend Pvt. Ltd. is an authorised dealer of Hitachi air conditioners, and this is the dealer’s own website. Hitachi is a trademark of Hitachi, Ltd.; Hitachi Cooling &amp; Heating products are made by Bosch Home Comfort Group. The product names belong to their owners and are used here to identify the products.</p>
        </div></div>
      <Notes ids={Object.keys(notes) as NoteId[]} />
    </>
  );
}
