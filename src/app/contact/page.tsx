import { Suspense } from 'react';
import Image from 'next/image';
import desk from '@/media/store-desk.webp';
import cabin from '@/media/office-cabin.webp';
import front from '@/media/store-front.webp';
import { EnquiryForm } from '@/components/product/EnquiryForm';
import { Btn } from '@/components/ui';
import { Words } from '@/components/ui/Words';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import '../pages.css';
import './contact.css';
export const metadata = meta('Contact', 'Call Swipetrend on +91 98357 43417, visit the Hitachi Exclusive Brand Store on Danapur–Khagaul Road, Patna, or ask for a quote.', '/contact');
const icon = {
  call: <path d="M6.6 3.5 9 8 7.2 9.8a13 13 0 0 0 5 5L14 13l4.5 2.4v3a1.6 1.6 0 0 1-1.8 1.6A15.5 15.5 0 0 1 3 6.3 1.6 1.6 0 0 1 4.6 3.5Z" />,
  chat: <path d="M4 19.5 5.2 16a8 8 0 1 1 3 2.6ZM8.5 10.5h7M8.5 13.5h4.5" />,
  mail: <path d="M3.5 5.5h17v13h-17ZM4 6l8 6.5L20 6" />,
  way: <path d="M12 21s7-6.3 7-11.5a7 7 0 0 0-14 0C5 14.7 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
};
const [first, second] = site.phones;
const ways: { k: keyof typeof icon; title: string; text: string; href: string }[] = [
  { k: 'call', title: 'Call us', text: first.label, href: first.href },
  { k: 'chat', title: 'WhatsApp', text: 'Send a message', href: `https://wa.me/${site.whatsappId}` },
  { k: 'mail', title: 'Email', text: 'Send plans and photos', href: `mailto:${site.email}` },
  { k: 'way', title: 'Directions', text: 'To the store, in Google Maps', href: site.store.directions },
];
export default function Page() {
  return (
    <>
      <section className="wrap ct__hero"><div className="ct__say"><h1 className="d1">Talk to us,<br />or walk in.</h1><p className="lead">A real store in Patna, with people who can help you choose, fit and look after your AC.</p><div className="btns"><Btn href="#ask" variant="brand">Get a quote</Btn><Btn href="#visit" variant="line">Find the store</Btn></div></div>
        <Image src={desk} alt="The front desk of the Swipetrend store in Patna, with its red wall and shelves" priority sizes="(max-width: 900px) 92vw, 48vw" placeholder="blur" /></section>
      <div className="wrap"><ul className="ct__ways">{ways.map(w => <li key={w.k}><a href={w.href} {...(w.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon[w.k]}</svg><span><b>{w.title}</b><span>{w.text}</span></span></a></li>)}</ul></div>
      <section className="sec ct__ask" id="ask" aria-labelledby="ask-h"><div className="wrap ct__grid">
        <div className="ct__side"><h2 id="ask-h" className="d2"><Words>Get a quote</Words></h2><p className="lead">Tell us about the room or the building. Your message opens in your own WhatsApp or email, ready to send.</p>
          <ol>{[['Say what you need', 'Room size, floor and city are a good start.'], ['Send it', 'We get it on our own phone, in Patna.'], ['We reply', 'With a size, a model and a price.']].map(([t, b]) => <li key={t}><b>{t}</b><span className="muted">{b}</span></li>)}</ol>
          <p className="ct__phones"><a className="num" href={first.href}>{first.label}</a><a className="num" href={second.href}>{second.label}</a><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <div className="ct__card"><Suspense fallback={<p>Loading the form…</p>}><EnquiryForm /></Suspense></div>
      </div></section>
      <section className="sec sec--white" id="visit" aria-labelledby="vis"><div className="wrap">
        <div className="head-row"><h2 id="vis" className="d2"><Words>Find us</Words></h2><p className="lead">For the store, look for the red Hitachi front on Sobha Palace.</p></div>
        <div className="ct__map">
          <div className="ct__frame"><p>If the map doesn’t load, <a className="link" href={site.store.map} target="_blank" rel="noreferrer">open it in Google Maps</a>.</p><iframe src={site.store.embed} title="Google map showing the Swipetrend store in Patna" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
          <address className="ct__place"><Image src={front} alt="The front of the store at Sobha Palace, with a red Hitachi sign across the windows" sizes="(max-width: 900px) 92vw, 30vw" placeholder="blur" /><h3 className="d4">{site.store.title}</h3><p>{site.store.lines.join(', ')} 801105</p><p><a className="link" href={site.store.map} target="_blank" rel="noreferrer">Rated {site.store.google.rating} on Google, {site.store.google.reviews} reviews</a></p><div className="btns"><Btn href={site.store.directions} variant="brand" small>Get directions</Btn><Btn href="/showroom" variant="line" small>See it in 3D</Btn></div></address>
          <address className="ct__place"><Image src={cabin} alt="Inside the corporate office: a white desk in front of a marble wall" sizes="(max-width: 900px) 92vw, 30vw" placeholder="blur" /><h3 className="d4">{site.office.title}</h3><p>{site.office.lines.join(', ')}</p><div className="btns"><Btn href={site.office.map} variant="line" small>Open in Maps</Btn></div></address>
        </div></div></section>
      <section className="sec"><div className="wrap end"><h2 className="d2"><Words>Need help with an AC you own?</Words></h2><div className="btns"><Btn href="/support">Support</Btn><Btn href="/faqs" variant="line">FAQs</Btn></div></div></section>
    </>
  );
}
