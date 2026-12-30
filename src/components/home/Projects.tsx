import { references } from '@/data/company';
import { Btn } from '@/components/ui';
import './store.css';
import { Words } from '@/components/ui/Words';
export function References() {
  return <div className="refs">{references.map(r => <div key={r.group}><h3 className="d4">{r.group}</h3><ul>{r.items.map(([n, w]) => <li key={n + (w ?? '')}>{n}{w && <span>{w}</span>}</li>)}</ul></div>)}</div>;
}
export function ProjectsTeaser() {
  return (
    <section className="sec sec--night" aria-labelledby="proj-title"><div className="wrap">
      <div className="head-row"><h2 id="proj-title" className="d2"><Words>Banks, hotels, hospitals and homes across Bihar.</Words></h2><p className="lead">More than 50 projects since 2022. These are some of the names and places behind them.</p></div>
      <References />
      <div className="btns" style={{ marginTop: '2.5rem' }}><Btn href="/projects" variant="brand">Our projects</Btn><Btn href="/services" variant="line">What we do</Btn></div>
    </div></section>
  );
}
