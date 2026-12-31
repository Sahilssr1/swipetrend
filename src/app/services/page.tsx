import { JsonLd } from '@/components/ui/JsonLd';
import { PageLd } from '@/components/ui/PageLd';
import { services, steps } from '@/data/company';
import { site } from '@/data/site';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import home from '@/media/hiphoto-toushi-plus-2.webp';
import meeting from '@/media/hiphoto-cassette-fixed-2.webp';
import roof from '@/media/site-air365.webp';
import hall from '@/media/site-hall.webp';
import boxes from '@/media/site-boxes.webp';
import ducts from '@/media/site-ducts.webp';
import { Btn } from '@/components/ui';
import { org, pageMeta } from '@/lib/seo';
import '../pages.css';
import './services.css';
import { Words } from '@/components/ui/Words';
export const metadata = pageMeta('/services');
const shots: Record<string, [StaticImageData, string]> = {
  residential: [home, 'Split AC on a dark living room wall'],
  commercial: [meeting, 'Glass-walled meeting room with a ceiling cassette'],
  vrf: [roof, 'Hitachi air365 outdoor unit on a rooftop'],
  cassette: [hall, 'Banquet hall with a long AC grille along the ceiling'],
  supply: [boxes, 'Hitachi units in their boxes, delivered to a site'],
  service: [ducts, 'Insulated ducts and copper pipes being hung from a ceiling'],
};
const ways: [string, string, string][] = [
  ['Cool a room at home', 'Bedroom, living room or flat', '#residential'],
  ['Cool a shop or office', 'One floor or a few rooms', '#commercial'],
  ['Plan a whole building', 'Hotel, hospital, school or tower', '#vrf'],
  ['Get help with my AC', 'Not cooling, leaking or due a service', '/support'],
];
const Arrow = () => <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 7h15M10.5 1.5 16 7l-5.5 5.5" /></svg>;
const Tick = () => <svg width="14" height="12" viewBox="0 0 13 11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1.5 5.8 3.2 3.2 6.8-7.5" /></svg>;
export default function Page() {
  return (
    <><PageLd path="/services" />
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': services.map(x => ({ '@type': 'Service', '@id': `${site.url}/services#${x.id}`, name: x.title, serviceType: x.title, description: x.body, audience: { '@type': 'Audience', audienceType: x.where }, provider: org, areaServed: { '@type': 'State', name: 'Bihar' }, url: `${site.url}/services#${x.id}` })) }} />
      <section className="wrap sv__top"><div><h1 className="d1">From one bedroom to every floor.</h1><p className="lead">We help from the first conversation to after-sales support. How much we take on depends on your project.</p></div>
        <nav className="sv__ways" aria-label="What do you need?"><h2 className="d4">What do you need?</h2><ul>{ways.map(([t, b, h]) => <li key={t}><Link href={h}><span><b>{t}</b><small>{b}</small></span><Arrow /></Link></li>)}</ul></nav></section>
      <section className="sec sv__sec" aria-labelledby="all"><div className="wrap"><h2 id="all" className="d2"><Words>What we do</Words></h2>
        <ul className="sv">{services.map(s => <li key={s.id} id={s.id}><div className="sv__pic"><Image src={shots[s.id][0]} alt={shots[s.id][1]} sizes="(max-width: 620px) 92vw, (max-width: 1100px) 40vw, 21vw" placeholder="blur" /></div>
          <div className="sv__txt"><h3 className="d3">{s.title}</h3><p className="sv__for">{s.where}</p><ul>{s.gets.map(g => <li key={g}><Tick />{g}</li>)}</ul><Btn href={s.link?.[1] ?? '/contact?topic=business'} variant="line" small>{s.link?.[0] ?? 'Ask for a quotation'}</Btn></div></li>)}</ul>
        <p className="muted small sv__note">Installation and service work depends on the scope we agree for each project.</p></div></section>
      <section className="sec sec--night" aria-labelledby="how"><div className="wrap"><div className="head-row"><h2 id="how" className="d2"><Words>How we work</Words></h2><p className="lead">The same four steps, for one room or a whole hotel.</p></div><ol className="sv__steps">{steps.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p>{b}</p></li>)}</ol></div></section>
      <section className="sec sec--white"><div className="wrap end"><div><h2 className="d2"><Words>Tell us about the space.</Words></h2><p className="lead">Send the room size or a photo. We’ll take it from there.</p></div><div className="btns"><Btn href={`https://wa.me/${site.whatsappId}?text=${encodeURIComponent('Hello, I need help with an AC project. The space is: ')}`} variant="brand">Message us on WhatsApp</Btn><Btn href="/size-finder" variant="line">Find your size</Btn></div></div></section>
    </>
  );
}
