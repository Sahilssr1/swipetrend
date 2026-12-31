import Image from 'next/image';
import Link from 'next/link';
import hall from '@/media/site-hall.webp';
import { references } from '@/data/company';
import { Btn } from '@/components/ui';
import './refs.css';
import { Words } from '@/components/ui/Words';
export function References() {
  return <div className="clients">{references.map(r => <div key={r.group}><h3>{r.group}</h3><ul>{r.items.map(([n, w]) => <li key={n + (w ?? '')}>{n}{w && <span>{w}</span>}</li>)}</ul></div>)}</div>;
}
export function ProjectsTeaser() {
  return (
    <section className="sec sec--night" aria-labelledby="proj-title"><div className="wrap">
      <div className="head-row"><h2 id="proj-title" className="d2"><Words>Banks, hotels, hospitals and homes across Bihar.</Words></h2><p className="lead">More than 50 projects since 2022. Here are some of the names and places behind them.</p></div>
      <div className="pj">
        <Link className="pj__pic" href="/projects#bp-palace"><Image src={hall} alt="The BP Palace banquet hall, with a long AC grille along the ceiling" sizes="(max-width: 1000px) 92vw, 40vw" placeholder="blur" /><span><b>BP Palace</b><small>Banquet hall, with the AC hidden above the ceiling</small></span></Link>
        <div className="pj__side"><References /><div className="btns"><Btn href="/projects" variant="brand">See our projects</Btn><Btn href="/services" variant="line">What we do</Btn></div></div>
      </div>
    </div></section>
  );
}
