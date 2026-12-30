import Image from 'next/image';
import { modelsOf } from '@/data/catalog';
import { scenes, sidesmart } from '@/media';
import { Btn, Notes, Out, Ref } from '@/components/ui';
import { num } from '@/lib/format';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('For business', 'Hitachi inverter cassettes from 1.5 to 4 tons and air365 SideSmart modular VRF up to 72 HP for shops, offices, hotels and buildings.', '/business');
const why = [
  ['Fits where people walk', 'The slim module goes on a rooftop, a balcony or in a utility room, and up in an ordinary lift.'],
  ['Three combinations', 'Premium reaches 48 HP and favours running cost. Standard and Economic run from the 20 HP class to 72 HP.'],
  ['Keeps going', 'In multi-module systems, compressor rotation shares the wear and a backup function lowers the risk of a full stop.'],
  ['Easy to service', 'Every screw is on the front panel, so checks don’t need access from the side.'],
];
export default function Page() {
  return (
    <>
      <section className="hero-img" data-top><Image src={scenes.office} alt="Meeting room with ceiling cassettes above a long table" fill priority sizes="100vw" placeholder="blur" /><div className="wrap"><h1 className="d1">Cooling for rooms<br />with a rota.</h1><p className="lead">Shops, clinics, offices, hotels. Ceiling cassettes for a floor, modular VRF for a building.</p></div></section>
      <section className="sec" id="cassette" aria-labelledby="cas"><div className="wrap">
        <div className="head-row"><h2 id="cas" className="d2"><Words>Inverter cassettes, 1.5 to 4 tons</Words></h2><p className="lead">One 950 mm panel, seven-way airflow and an inverter compressor on R32.</p></div>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Cassette models"><table style={{ minWidth: '50rem' }}><thead><tr>{['Model', 'Size class', 'BEE stars', 'Rated cooling', 'ISEER', 'Energy a year', 'Airflow, high', 'iceClean'].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{modelsOf('cassette-inverter').map(m => <tr key={m.id}><th scope="row"><a className="link num" href={`/air-conditioners/cassette-inverter?model=${m.id}`}>{m.code}</a></th><td>{m.tons} ton</td><td>{m.stars}</td><td>{num(m.watts)} W</td><td>{m.iseer}</td><td>{num(m.kwh)} units</td><td>{num(m.cfm)} CFM</td><td>{m.features.includes('iceclean') ? 'Yes' : 'No'}</td></tr>)}</tbody></table></div>
        <div className="btns" style={{ marginTop: '2rem' }}><Btn href="/air-conditioners/cassette-inverter">See the cassette range</Btn><Btn href="/air-conditioners?type=cassette" variant="line">Filter cassettes</Btn></div>
      </div></section>
      <section className="sec sec--night" id="sidesmart" aria-labelledby="ss"><div className="wrap">
        <div className="duo duo--cut"><div><h2 id="ss" className="d1"><Words>air365 SideSmart</Words></h2><p className="lead">The first slim modular VRF, by Hitachi’s account. Connect up to four modules and reach 72 HP, or 200 kW of cooling, in a strip 420 mm deep.<Ref n={1} /></p><div className="btns"><Btn href="/contact?topic=business" variant="brand">Discuss a project</Btn><Btn href="https://www.hitachiaircon.com/in/ranges/vrf-systems/sidesmarttm" variant="line">Official product page</Btn></div></div><Image src={sidesmart} alt="air365 SideSmart outdoor module with two stacked fans, 3D illustration" sizes="(max-width: 860px) 60vw, 34vw" /></div>
        <ul className="stats" style={{ marginTop: 'clamp(3.5rem,7vw,7rem)' }}><li><b>4</b>modules in one system</li><li><b>200 kW</b>maximum combined cooling</li><li><b>4.51</b>EER, at best</li><li><b>420 mm</b>deep, from 1650 × 1050 mm</li></ul>
      </div></section>
      <section aria-label="Rooftop installation" className="scene-b"><div style={{ position: 'relative', height: 'min(80svh, 50rem)' }}><Image src={scenes.roof} alt="Four SideSmart modules in a row on a rooftop at dusk" fill sizes="100vw" placeholder="blur" style={{ objectFit: 'cover' }} /></div></section>
      <section className="sec" aria-labelledby="whyv"><div className="wrap split"><h2 id="whyv" className="d2"><Words>Why a side-flow system</Words></h2><ul className="rows">{why.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted" style={{ marginTop: '.4rem' }}>{b}</p></li>)}</ul></div></section>
      <section className="sec sec--white"><div className="wrap split"><h2 className="d2"><Words>Need something else?</Words></h2><div className="prose"><p className="lead">Hitachi also makes ducted systems, top-flow VRF, ventilation units and central controllers for India. We haven’t covered them in detail here.</p><p><Out href="https://www.hitachiaircon.com/in/ranges/commercial-split-systems">Commercial split systems</Out></p><p><Out href="https://www.hitachiaircon.com/in/ranges/vrf-systems">All VRF systems</Out></p><p><Out href="https://www.hitachiaircon.com/in/ranges/ventilation">Ventilation and air quality</Out></p></div></div></section>
      <Notes ids={['vrf', 'energy']} />
    </>
  );
}
