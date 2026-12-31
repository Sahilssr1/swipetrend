import Image from 'next/image';
import { glance, values } from '@/data/company';
import tA from '@/media/team-a.webp';
import tB from '@/media/team-b.webp';
import tC from '@/media/team-c.webp';
import tD from '@/media/team-d.webp';
import sections from '@/media/site-sections.webp';
import interior from '@/media/store-interior.webp';
import { Store } from '@/components/home/Store';
import { Statement } from '@/components/ui/Statement';
import { Btn, Notes, Ref } from '@/components/ui';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('About us', 'Swipetrend Pvt. Ltd. is a Patna-based HVAC company, established in 2022, with a Hitachi Exclusive Brand Store and more than 50 projects.', '/about');
const team = [[tA, 'A member of the Swipetrend team at the store'], [tB, 'Two of the site team in Swipetrend shirts'], [tC, 'A member of the site team'], [tD, 'A member of the site team in a safety helmet']] as const;
export default function Page() {
  return (
    <>
      <section className="hero-img" data-hdr="dark"><Image src={interior} alt="Inside the Swipetrend showroom in Patna" fill priority sizes="100vw" placeholder="blur" /><div className="wrap"><h1 className="d1">Engineering comfort.<br />Delivering confidence.</h1><p className="lead">Swipetrend is a growing HVAC company rooted in Patna. We have been cooling homes, businesses and institutions since 2022.</p><div className="btns"><Btn href="/showroom" variant="brand">Walk through our store in 3D</Btn></div></div></section>
      <section className="sec"><div className="wrap"><Statement>From an individual room to a multi-floor building, we focus on practical solutions, transparent coordination and dependable service.</Statement></div></section>
      <section className="sec sec--white" aria-labelledby="gl"><div className="wrap split"><h2 id="gl" className="d2"><Words>At a glance</Words></h2><table><tbody>{glance.map(([k, v]) => <tr key={k}><th scope="row" className="muted" style={{ width: '42%' }}>{k}</th><td>{v}</td></tr>)}</tbody></table></div></section>
      <section className="sec sec--night" aria-label="Vision and mission"><div className="wrap duo" style={{ alignItems: 'start' }}><div><h2 className="d2"><Words>Our vision</Words></h2><p className="lead">To become a trusted HVAC partner known for quality-minded execution, customer confidence and dependable support, contributing to comfortable, productive and energy-conscious spaces throughout Bihar and beyond.</p></div><div><h2 className="d2"><Words>Our mission</Words></h2><p className="lead">To provide air-conditioning solutions that are thoughtfully selected, professionally coordinated and suited to what our clients actually need, and to build long-term relationships along the way.</p></div></div></section>
      <section className="sec" aria-labelledby="val"><div className="wrap split"><div className="beside"><h2 id="val" className="d2"><Words>What we hold ourselves to</Words></h2><div className="beside__img"><Image src={sections} alt="Numbered duct sections laid out on site before they are lifted into place" sizes="(max-width: 860px) 92vw, 40vw" placeholder="blur" /></div></div><ul className="rows">{values.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted" style={{ marginTop: '.3rem' }}>{b}</p></li>)}</ul></div></section>
      <section className="sec sec--white" id="team" aria-labelledby="tm"><div className="wrap"><div className="head-row"><h2 id="tm" className="d2"><Words>The people behind the work</Words></h2><p className="lead">Some of the team you’ll meet at our store and on site.</p></div>
        <ul className="team">{team.map(([img, alt]) => <li key={alt}><Image src={img} alt={alt} sizes="(max-width: 800px) 46vw, 23vw" placeholder="blur" /></li>)}</ul></div></section>
      <Store facts={false} />
      <section className="sec sec--white" aria-labelledby="hit"><div className="wrap split"><h2 id="hit" className="d2"><Words>Why Hitachi</Words></h2><div className="prose"><p className="lead">Hitachi Cooling &amp; Heating has over 90 years of experience in heating and cooling. Its Indian factory and global R&amp;D centre are at Kadi, Gujarat.<Ref n={1} /></p><p className="muted">The products are made and sold by Bosch Home Comfort Group, which uses the Hitachi name under licence from Hitachi, Ltd. {site.legal} is an authorised dealer.</p><div className="btns"><Btn href="/air-conditioners">See the range</Btn><Btn href="/contact" variant="line">Talk to us</Btn></div></div></div></section>
      <Notes ids={['company']} />
    </>
  );
}
