import Image from 'next/image';
import Link from 'next/link';
import interior from '@/media/store-interior.webp';
import wall from '@/media/store-wall.webp';
import signature from '@/media/store-signature.webp';
import { Arrow, Btn, Out } from '@/components/ui';
import { site } from '@/data/site';
import './store.css';
import { Words } from '@/components/ui/Words';
export function Store({ facts = true }: { facts?: boolean }) {
  return (
    <section className="sec store" id="store" aria-labelledby="store-title">
      <div className="wrap">
        <div className="store__top">
          <h2 id="store-title" className="d2"><Words>See them up close before you buy.</Words></h2>
          <div><p className="lead">Our Hitachi Exclusive Brand Store is on Danapur–Khagaul Road in Patna. Compare units side by side, then sit down and plan your rooms with us.</p>
            <div className="btns"><Btn href="/showroom" variant="brand">Walk through in 3D</Btn><Btn href={site.store.map} variant="line">Get directions</Btn><Btn href={site.phones[0].href} variant="line">Call {site.phones[0].label}</Btn></div></div>
        </div>
        <div className="store__pics">
          <Link href="/showroom" className="store__enter"><Image src={interior} alt="Inside the Swipetrend store: display panels, a consultation table and the front desk" sizes="(max-width: 760px) 100vw, 52vw" placeholder="blur" /><span>Enter the 3D showroom <Arrow /></span></Link>
          <Image src={signature} alt="Signature Series units on display in the store" sizes="(max-width: 760px) 50vw, 24vw" placeholder="blur" />
          <Image src={wall} alt="Wall of Hitachi split ACs on display in the store" sizes="(max-width: 760px) 50vw, 24vw" placeholder="blur" />
        </div>
        {facts && <dl className="store__facts"><div><dt>Established</dt><dd>2022</dd></div><div><dt>Projects</dt><dd>50+</dd></div><div><dt>People</dt><dd>20+</dd></div><div><dt>Store</dt><dd className="store__addr">{site.store.lines.join(', ')} <Out href={site.store.map}>Map</Out></dd></div></dl>}
      </div>
    </section>
  );
}
