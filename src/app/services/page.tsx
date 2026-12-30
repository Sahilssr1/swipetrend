import { services, steps } from '@/data/company';
import Link from 'next/link';
import { Btn } from '@/components/ui';
import { meta } from '@/lib/seo';
import '../pages.css';
import '@/components/home/store.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('Services', 'Residential AC, commercial HVAC, VRF, ductable and cassette systems, equipment supply, installation coordination and service support in Patna and Bihar.', '/services');
export default function Page() {
  return (
    <>
      <div className="wrap"><header className="intro"><h1 className="d1">From one bedroom to every floor.</h1><p className="lead">We help from the first conversation to after-sales support. How much we take on depends on the size and nature of your project.</p></header>
        <ul className="svc">{services.map(s => <li key={s.id} id={s.id}><h2 className="d3">{s.title}</h2><p className="muted">{s.body}</p><p className="small">{s.where}</p>{s.link ? <p><Link className="link" href={s.link[1]}>{s.link[0]}</Link></p> : <p><Link className="link" href="/contact?topic=business">Ask for a quotation</Link></p>}</li>)}</ul></div>
      <section className="sec" aria-labelledby="how"><div className="wrap"><div className="head-row"><h2 id="how" className="d2"><Words>How we work</Words></h2><p className="lead">The same four steps, whether it is one room or a whole hotel.</p></div><ol className="howto">{steps.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted">{b}</p></li>)}</ol></div></section>
      <section className="sec sec--white"><div className="wrap end"><h2 className="d2"><Words>Tell us about the space.</Words></h2><div className="btns"><Btn href="/contact" variant="brand">Get a quote</Btn><Btn href="/size-finder" variant="line">Find your size</Btn></div></div></section>
    </>
  );
}
