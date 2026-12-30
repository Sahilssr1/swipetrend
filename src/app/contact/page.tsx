import { Suspense } from 'react';
import Image from 'next/image';
import sign from '@/media/store-sign.webp';
import { EnquiryForm } from '@/components/product/EnquiryForm';
import { Btn, Out } from '@/components/ui';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('Contact', 'Call Swipetrend on +91 98357 43417, visit the Hitachi Exclusive Brand Store on Danapur–Khagaul Road, Patna, or ask for a quote.', '/contact');
export default function Page() {
  return (
    <>
      <div className="wrap"><header className="intro"><h1 className="d1">Say what you need.</h1><p className="lead">Fill this in and it becomes a message to our team in Patna, ready to send from your own WhatsApp or email.</p></header>
        <div className="contact"><Suspense fallback={<p>Loading the form…</p>}><EnquiryForm /></Suspense>
          <aside><h2 className="d3">Rather talk?</h2><ul className="rows" style={{ marginTop: '1.2rem' }}>{site.phones.map(p => <li key={p.href}><a className="d3 num" style={{ textDecoration: 'none' }} href={p.href}>{p.label}</a></li>)}<li><p className="muted small">Email</p><a className="d4" style={{ overflowWrap: 'anywhere' }} href={`mailto:${site.email}`}>{site.email}</a></li></ul></aside></div>
      </div>
      <section className="sec" id="visit" aria-labelledby="vis"><div className="wrap duo">
        <Image src={sign} alt="Signboard outside the store: Hitachi exclusive brand shop, Swipetrend Pvt. Ltd., authorised dealer" sizes="(max-width: 860px) 100vw, 45vw" placeholder="blur" />
        <div><h2 id="vis" className="d2"><Words>Visit us</Words></h2>
          {[site.store, site.office].map(p => <address key={p.title} style={{ fontStyle: 'normal' }}><h3 className="d4">{p.title}</h3><p className="muted">{p.lines.map(l => <span key={l}>{l}<br /></span>)}</p><Out href={p.map}>Open in Maps</Out></address>)}
          <p><Btn href="/showroom" variant="line">Walk through the store in 3D</Btn></p>
        </div></div></section>
      <section className="sec sec--white"><div className="wrap end"><h2 className="d2"><Words>Need help with an AC you own?</Words></h2><div className="btns"><Btn href="/support">Support</Btn><Btn href="/faqs" variant="line">FAQs</Btn></div></div></section>
    </>
  );
}
