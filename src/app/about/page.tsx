import { JsonLd } from '@/components/ui/JsonLd';
import { PageLd } from '@/components/ui/PageLd';
import Image, { type StaticImageData } from 'next/image';
import { values } from '@/data/company';
import tA from '@/media/team-a.webp';
import tB from '@/media/team-b.webp';
import tC from '@/media/team-c.webp';
import tD from '@/media/team-d.webp';
import tE from '@/media/team-e.webp';
import tF from '@/media/team-f.webp';
import sections from '@/media/site-sections.webp';
import desk from '@/media/store-desk.webp';
import front from '@/media/store-front.webp';
import director from '@/media/director.webp';
import cabin from '@/media/office-cabin.webp';
import door from '@/media/office-door.webp';
import hallway from '@/media/office-hall.webp';
import lounge from '@/media/office-lounge.webp';
import hall from '@/media/site-hall.webp';
import { Store } from '@/components/home/Store';
import { Btn, Notes, Ref } from '@/components/ui';
import { site } from '@/data/site';
import { org, pageMeta } from '@/lib/seo';
import '../pages.css';
import './about.css';
import { Words } from '@/components/ui/Words';
export const metadata = pageMeta('/about');
/** Names and roles only for people the client has named. */
const team: { img: StaticImageData; alt: string; name?: string; role?: string }[] = [
  { img: tD, alt: 'Md. Talim in a white safety helmet on site', name: 'Md. Talim', role: 'HVAC Technician' },
  { img: tE, alt: 'A member of the team outside the corporate office' }, { img: tF, alt: 'A member of the team, wearing a collared sweater' },
  { img: tA, alt: 'A member of the team at the store' }, { img: tB, alt: 'Two of the site team in Swipetrend shirts' }, { img: tC, alt: 'A member of the site team' },
];
const office = [[door, 'Wooden front door of the corporate office, with plants on both sides', 'Entrance'], [cabin, 'The director’s cabin, with a white desk and a marble wall', 'Director’s cabin'], [lounge, 'A black sofa and coffee table by the window', 'Waiting area'], [hallway, 'A bright corridor with a wooden ceiling and plants', 'Corridor']] as const;
const stats = [['2022', 'Started in Patna'], ['50+', 'Projects'], ['20+', 'People in the team'], ['₹4 crore+', 'Reported turnover']] as const;
export default function Page() {
  return (
    <><PageLd path="/about" />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Person', name: 'Pankaj Singh', honorificPrefix: 'Mr.', jobTitle: 'Director', worksFor: org, image: site.url + director.src }} />
      <section className="ab__hero"><div className="wrap ab__top">
        <div className="ab__txt"><h1 className="d1">Engineering comfort. Delivering confidence.</h1><p className="lead">Swipetrend is a growing HVAC company rooted in Patna. We have been cooling homes, businesses and institutions since 2022.</p><div className="btns"><Btn href="/contact" variant="brand">Talk to us</Btn><Btn href="/showroom" variant="line">Walk through our store in 3D</Btn></div></div>
        <div className="ab__pics"><Image src={desk} alt="The front desk of the Swipetrend store, with its red wall and shelves" priority sizes="(max-width: 900px) 92vw, 44vw" placeholder="blur" /><Image src={front} alt="The red Hitachi store front at Sobha Palace, Patna" sizes="(max-width: 900px) 46vw, 20vw" placeholder="blur" /></div>
      </div>
        <div className="wrap"><dl className="ab__stats">{stats.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl></div></section>
      <section className="sec sec--white" aria-labelledby="who"><div className="wrap ab__who"><h2 id="who" className="d2"><Words>One team, from the first call to the last check</Words></h2><div><p className="lead">From one bedroom to a multi-floor building, we help you choose the right system, plan the site, and coordinate the work until it runs.</p><p className="muted">We run a Hitachi Exclusive Brand Store on Danapur–Khagaul Road and a corporate office on Boring Road, both in Patna.</p></div></div></section>
      <section className="sec sec--night" id="director" aria-labelledby="dir"><div className="wrap ab__dir"><Image src={director} alt="Mr. Pankaj Singh, director of Swipetrend, at his desk in the corporate office" sizes="(max-width: 700px) 92vw, 27rem" quality={85} placeholder="blur" />
        <div><p className="ab__role">Director, {site.legal}</p><h2 id="dir" className="d1">Mr. Pankaj Singh</h2><p className="lead">He leads a team of more than 20 people from our corporate office in Patna, serving homes, businesses and institutions across Bihar.</p><div className="btns"><Btn href="/contact" variant="brand">Get in touch</Btn><Btn href="#office" variant="line">See the office</Btn></div></div></div></section>
      <section className="sec" aria-label="Vision and mission"><div className="wrap ab__two">
        <div className="ab__card ab__card--red"><h2 className="d3">Our vision</h2><p>To become a trusted HVAC partner known for quality-minded execution, customer confidence and dependable support, contributing to comfortable, productive and energy-conscious spaces throughout Bihar and beyond.</p></div>
        <div className="ab__card"><h2 className="d3">Our mission</h2><p>To provide air-conditioning solutions that are thoughtfully selected, professionally coordinated and suited to what our clients actually need, and to build long-term relationships along the way.</p></div>
      </div>
        <div className="wrap ab__vals"><h2 id="val" className="d2"><Words>What we hold ourselves to</Words></h2><ul><li className="ab__valpic"><Image src={sections} alt="Numbered duct sections laid out on one of our sites" sizes="(max-width: 700px) 92vw, 31vw" placeholder="blur" /></li>{values.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted">{b}</p></li>)}</ul></div></section>
      <section className="sec sec--white" id="team" aria-labelledby="tm"><div className="wrap"><div className="head-row"><h2 id="tm" className="d2"><Words>The people behind the work</Words></h2><p className="lead">Some of the team you’ll meet at our store and on site.</p></div>
        <ul className="team">{team.map(x => <li key={x.alt}><Image src={x.img} alt={x.alt} sizes="(max-width: 800px) 46vw, 31vw" placeholder="blur" />{x.name && <p><b>{x.name}</b><span>{x.role}</span></p>}</li>)}</ul></div></section>
      <section className="sec sec--night" aria-labelledby="wk"><div className="wrap ab__work"><Image src={hall} alt="The BP Palace banquet hall, with a hidden AC and long ceiling grilles" sizes="(max-width: 900px) 92vw, 52vw" placeholder="blur" /><div><h2 id="wk" className="d2"><Words>Work you can go and see</Words></h2><p className="lead">At BP Palace, the AC is hidden above the ceiling of the wedding hall. We have also worked with banks, hotels, hospitals and schools across Bihar.</p><div className="btns"><Btn href="/projects" variant="brand">See our projects</Btn></div></div></div></section>
      <Store facts={false} />
      <section className="sec sec--white" id="office" aria-labelledby="ofc"><div className="wrap"><div className="head-row"><h2 id="ofc" className="d2"><Words>Our corporate office</Words></h2><p className="lead">{site.office.lines.join(', ')}.</p></div>
        <ul className="ab__office">{office.map(([img, alt, cap]) => <li key={cap}><Image src={img} alt={alt} sizes="(max-width: 700px) 46vw, 31vw" placeholder="blur" /><span>{cap}</span></li>)}</ul>
        <div className="btns ab__obtn"><Btn href={site.office.map} variant="line">Open in Maps</Btn></div></div></section>
      <section className="sec" aria-labelledby="hit"><div className="wrap split"><h2 id="hit" className="d2"><Words>Why Hitachi</Words></h2><div className="prose"><p className="lead">Hitachi Cooling &amp; Heating has over 90 years of experience in heating and cooling. Its Indian factory and global R&amp;D centre are at Kadi, Gujarat.<Ref n={1} /></p><p className="muted">The products are made and sold by Bosch Home Comfort Group, which uses the Hitachi name under licence from Hitachi, Ltd. {site.legal} is an authorised dealer.</p><div className="btns"><Btn href="/air-conditioners">See the range</Btn><Btn href="/contact" variant="line">Talk to us</Btn></div></div></div></section>
      <Notes ids={['company']} />
    </>
  );
}
