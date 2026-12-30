import Link from 'next/link';
import { footerNav, site } from '@/data/site';
import { Btn, Out } from '@/components/ui';
import './footer.css';

export function Footer() {
  return (
    <footer className="ftr sec--night">
      <div className="wrap">
        <div className="ftr__top">
          <h2 className="d1">Come in from<br />the heat.</h2>
          <div className="btns"><Btn href="/size-finder" variant="red">Find your size</Btn><Btn href={site.links.dealers} variant="line">Find a dealer</Btn></div>
        </div>
        <div className="ftr__grid">
          <div className="ftr__care">
            <h3 className="d4">Hitachi customer care</h3>
            <p><a className="ftr__phone num" href={site.care.phoneHref}>{site.care.phone}</a></p>
            <p className="muted">or WhatsApp <a className="link" href={`https://wa.me/${site.care.whatsappId}`} target="_blank" rel="noreferrer">{site.care.whatsapp}</a></p>
          </div>
          {footerNav.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="d4">{col.title}</h3>
              <ul>{col.links.map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="ftr__legal muted small">
          <p>This is an independent design concept. It is not operated, endorsed or authorised by Hitachi, Ltd. or Bosch Home Comfort Group. Hitachi is a trademark of Hitachi, Ltd.; Hitachi Cooling &amp; Heating products are made and sold by Bosch Home Comfort Group. Product images are 3D illustrations drawn from published dimensions, not photographs.</p>
          <p>Specifications can change without notice. Check the <Out href={site.official}>official Hitachi site</Out> or a dealer before you buy.</p>
        </div>
      </div>
    </footer>
  );
}
