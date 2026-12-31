import Link from 'next/link';
import { footerNav, legalNav, site } from '@/data/site';
import { Logo } from '@/components/ui/Logo';
import { Btn } from '@/components/ui';
import { ChoicesButton } from '@/components/legal/PrivacyChoices';
import './footer.css';
import { Words } from '@/components/ui/Words';

export function Footer() {
  return (
    <footer className="ftr sec--night">
      <div className="wrap">
        <div className="ftr__top">
          <h2 className="d1"><Words>Come in from<br />the heat.</Words></h2>
          <div className="btns"><Btn href="/contact" variant="brand">Get a quote</Btn><Btn href={site.store.map} variant="line">Visit the store</Btn></div>
        </div>
        <div className="ftr__grid">
          <div className="ftr__care">
            <span className="ftr__logo" role="img" aria-label="Swipetrend Pvt. Ltd."><Logo /></span>
            {site.phones.map(p => <p key={p.href}><a className="ftr__phone num" href={p.href}>{p.label}</a></p>)}
            <p><a className="link ftr__mail" href={`mailto:${site.email}`}>{site.email}</a></p>
            <div className="ftr__places">{[site.store, site.office].map(p => <address key={p.title}><b>{p.title}</b><a href={p.map} target="_blank" rel="noreferrer">{p.lines.join(', ')}<span className="sr"> (map, opens in a new tab)</span></a></address>)}</div>
          </div>
          <div className="ftr__navs">{footerNav.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="d4">{col.title}</h3>
              <ul>{col.links.map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </nav>
          ))}</div>
        </div>
        <nav className="ftr__legal" aria-label="Legal"><p>© {site.updated.slice(0, 4)} {site.legal}</p><ul>{legalNav.map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}<li><ChoicesButton /></li></ul></nav>
      </div>
    </footer>
  );
}
