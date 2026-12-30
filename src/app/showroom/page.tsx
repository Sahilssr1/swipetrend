import { Tour } from '@/components/showroom/Tour';
import { Btn, Out } from '@/components/ui';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('3D showroom', 'Walk through the Swipetrend Hitachi store in Patna in 3D. Look around, move from the AC wall to the Signature Series tower, and open any AC to turn it.', '/showroom');
export default function Page() {
  return (
    <>
      <h1 className="sr">Walk through our Patna showroom in 3D</h1>
      <Tour />
      <section className="sec sec--tight"><div className="wrap split"><h2 className="d2"><Words>Now come and see it for real.</Words></h2><div className="prose"><p className="lead">{site.store.lines.join(', ')}.</p><p className="muted">This 3D store is rebuilt from photographs of our showroom. Distances are approximate and the ACs on display change, so call before you visit if you want to see a particular model.</p><div className="btns"><Btn href={site.phones[0].href} variant="brand">Call {site.phones[0].label}</Btn><Btn href="/air-conditioners" variant="line">All models</Btn></div><p><Out href={site.store.map}>Open in Maps</Out></p></div></div></section>
    </>
  );
}
