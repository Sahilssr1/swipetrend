import Image from 'next/image';
import Link from 'next/link';
import { footerNav, site } from '@/data/site';
import full from '@/media/logo-full-light.png';
import { Btn } from '@/components/ui';
import './footer.css';

export function Footer() {
  return (
    <footer className="ftr sec--night">
      <div className="wrap">
        <div className="ftr__top">
          <h2 className="d1">Come in from<br />the heat.</h2>
          <div className="btns"><Btn href="/contact" variant="brand">Get a quote</Btn><Btn href={site.store.map} variant="line">Visit the store</Btn></div>
        </div>
        <div className="ftr__grid">
          <div className="ftr__care">
            <Image src={full} alt="Swipetrend Pvt. Ltd." sizes="180px" className="ftr__logo" />
            {site.phones.map(p => <p key={p.href}><a className="ftr__phone num" href={p.href}>{p.label}</a></p>)}
            <p><a className="link ftr__mail" href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          {footerNav.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="d4">{col.title}</h3>
              <ul>{col.links.map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="ftr__places">{[site.store, site.office].map(p => <address key={p.title}><b>{p.title}</b>{p.lines.join(', ')}</address>)}</div>
        <div className="ftr__legal muted small">
          <p>{site.legal} is an authorised dealer of Hitachi air conditioners. This is the dealer’s own website, not Hitachi’s. Hitachi is a trademark of Hitachi, Ltd.; Hitachi Cooling &amp; Heating products are made by Bosch Home Comfort Group.</p>
          <p>Product pictures are 3D illustrations. Specifications can change without notice, so please confirm them with us before you buy.</p>
        </div>
      </div>
    </footer>
  );
}
