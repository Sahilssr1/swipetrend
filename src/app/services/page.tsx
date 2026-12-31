import { services, steps } from '@/data/company';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import home from '@/media/hiphoto-toushi-plus-2.webp';
import meeting from '@/media/hiphoto-cassette-fixed-2.webp';
import roof from '@/media/site-air365.webp';
import hall from '@/media/site-hall.webp';
import boxes from '@/media/site-boxes.webp';
import ducts from '@/media/site-ducts.webp';
import { Btn } from '@/components/ui';
import { meta } from '@/lib/seo';
import '../pages.css';
import '@/components/home/store.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('Services', 'Residential AC, commercial HVAC, VRF, ductable and cassette systems, equipment supply, installation coordination and service support in Patna and Bihar.', '/services');
const shots: Record<string, [StaticImageData, string]> = {
  residential: [home, 'Split AC on a dark living room wall'],
  commercial: [meeting, 'Glass-walled meeting room with a ceiling cassette'],
  vrf: [roof, 'Hitachi air365 outdoor unit on a rooftop'],
  cassette: [hall, 'Banquet hall with a long AC grille along the ceiling'],
  supply: [boxes, 'Hitachi units in their boxes, delivered to a site'],
  service: [ducts, 'Insulated ducts and copper pipes being hung from a ceiling'],
};
export default function Page() {
  return (
    <>
      <div className="wrap"><header className="intro"><h1 className="d1">From one bedroom to every floor.</h1><p className="lead">We help from the first conversation to after-sales support. How much we take on depends on the size and nature of your project.</p></header>
        <ul className="svc">{services.map(s => <li key={s.id} id={s.id}><div className="svc__img"><Image src={shots[s.id][0]} alt={shots[s.id][1]} sizes="(max-width: 620px) 92vw, (max-width: 960px) 46vw, 31vw" placeholder="blur" /></div><h2 className="d3">{s.title}</h2><p className="muted">{s.body}</p><p className="small">{s.where}</p>{s.link ? <p><Link className="link" href={s.link[1]}>{s.link[0]}</Link></p> : <p><Link className="link" href="/contact?topic=business">Ask for a quotation</Link></p>}</li>)}</ul></div>
      <section className="sec" aria-labelledby="how"><div className="wrap"><div className="head-row"><h2 id="how" className="d2"><Words>How we work</Words></h2><p className="lead">The same four steps, whether it is one room or a whole hotel.</p></div><ol className="howto">{steps.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted">{b}</p></li>)}</ol></div></section>
      <section className="sec sec--white"><div className="wrap end"><h2 className="d2"><Words>Tell us about the space.</Words></h2><div className="btns"><Btn href="/contact" variant="brand">Get a quote</Btn><Btn href="/size-finder" variant="line">Find your size</Btn></div></div></section>
    </>
  );
}
