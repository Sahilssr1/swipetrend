import { families, modelsOf } from '@/data/catalog';
import { site } from '@/data/site';
import { Accordion } from '@/components/ui/Accordion';
import { Btn, Out } from '@/components/ui';
import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('Support', 'Hitachi AC customer care numbers, what to check before you call, warranty periods, installation requests and e-waste.', '/support');
const c = site.care;
const checks = [
  { id: 'not-cooling', title: 'It runs but doesn’t cool well', body: <><p>Check that it is in Cool mode and set below the room temperature. Wash the filter if the filter indicator is on. Close doors and windows, and make sure nothing blocks the outdoor unit.</p><p>If that doesn’t help, call customer care.</p></> },
  { id: 'no-start', title: 'It won’t turn on', body: <p>Check the wall switch and the circuit breaker, then the remote’s batteries. Also check whether an on or off timer is set. Don’t open the unit yourself.</p> },
  { id: 'water', title: 'Water drips from the indoor unit', body: <p>Turn the AC off. A blocked drain pipe or an unlevel unit is a common cause, and both need a technician.</p> },
  { id: 'wifi', title: 'The app can’t find the AC', body: <p>Switch the AC off and on again to restart the 10-minute pairing mode. You can also press Mode and On Timer together on the remote. If it still fails, delete the AC from airCloud Go and add it again.</p> },
  { id: 'code', title: 'There’s an error code', body: <p>Note the code, or open airCloud Go, which displays it. Give it to customer care with your model number so they can prepare for the visit.</p> },
];
const y = (s?: string) => s?.replace('Years', 'years').replace('Year', 'year') ?? 'See warranty card';
export default function Page() {
  return (
    <>
      <div className="wrap"><header className="intro"><h1 className="d1">Something not right?</h1><p className="lead">These go straight to Hitachi customer care. Keep your model number and purchase date handy.</p></header>
        <ul className="lines">
          <li><h2 className="d4">Call</h2><a className="big num" href={c.phoneHref}>{c.phone}</a><p className="small muted">Or on a landline: <a href={c.landlineHref}>{c.landline}</a></p></li>
          <li><h2 className="d4">WhatsApp</h2><a className="big num" href={`https://wa.me/${c.whatsappId}`} target="_blank" rel="noreferrer">{c.whatsapp}</a><p className="small muted">Send “hi” to start.</p></li>
          <li><h2 className="d4">Email</h2><a className="big" style={{ fontSize: 'clamp(1.15rem,1.5vw,1.45rem)' }} href={`mailto:${c.email}`}>{c.email}</a><p className="small muted">Best for documents and photos.</p></li>
        </ul>
      </div>
      <section className="sec" id="check" aria-labelledby="chk"><div className="wrap split"><div><h2 id="chk" className="d2">Before you call</h2><p className="muted" style={{ marginTop: '1rem' }}>General checks that are safe to do yourself. Your user manual has the last word.</p></div><Accordion items={checks} name="checks" open={0} /></div></section>
      <section className="sec sec--white" id="warranty" aria-labelledby="war"><div className="wrap"><div className="head-row"><h2 id="war" className="d2">Warranty at a glance</h2><p className="lead">“1 + 9 years” is how Hitachi writes it. Read the card that came with your AC for the conditions.</p></div>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Warranty periods"><table style={{ minWidth: '38rem' }}><thead><tr>{['Family', 'Whole machine', 'Controller (PCB)', 'Compressor'].map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{families.map(f => { const w = modelsOf(f.id)[0].warranty; return <tr key={f.id}><th scope="row"><b>{f.name}</b></th><td>{y(w.machine)}</td><td>{y(w.pcb)}</td><td>{y(w.compressor)}</td></tr>; })}</tbody></table></div></div></section>
      <section className="sec" aria-labelledby="oth"><div className="wrap split"><h2 id="oth" className="d2">Other requests</h2><ul className="rows">
        <li><Out href={site.links.care}>Book a service or an installation</Out><p className="muted small">On the official Hitachi site.</p></li><li><Out href={site.links.dealers}>Find a dealer</Out><p className="muted small">Search shops and installers near you.</p></li><li><Out href={site.links.resources}>Manuals and catalogues</Out><p className="muted small">Downloads by model.</p></li><li><Out href={site.links.escalation}>Escalate a complaint</Out><p className="muted small">If customer care hasn’t resolved it, contact management.</p></li><li><Out href={site.links.ewaste}>Dispose of an old AC</Out><p className="muted small">E-waste and plastic waste guidance (PDF).</p></li></ul></div></section>
      <section className="sec sec--white"><div className="wrap end"><h2 className="d2">A question, not a problem?</h2><div className="btns"><Btn href="/faqs">Read the FAQs</Btn><Btn href="/contact" variant="line">Write to Hitachi</Btn></div></div></section>
    </>
  );
}
