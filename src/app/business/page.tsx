import Image from 'next/image';
import Link from 'next/link';
import ducts from '@/media/site-ducts.webp';
import { central, room } from '@/data/controllers';
import { listings } from '@/data/listings';
import { groups, lines, tables } from '@/data/commercial';
import { Kit, More } from '@/components/business/Kit';
import { scenes } from '@/media';
import { photos } from '@/media/photos';
import { Arrow, Btn, Notes, Ref } from '@/components/ui';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('For business', 'Hitachi ducted, concealed, multi-room and VRF systems for shops, offices, hotels, hospitals and buildings. See every model, with specifications and 3D views.', '/business');
const why = [
  ['Fits where people walk', 'The slim module goes on a rooftop, a balcony or in a utility room, and up in an ordinary lift.'],
  ['Three combinations', 'Premium reaches 48 HP and favours running cost. Standard and Economic run from the 20 HP class to 72 HP.'],
  ['Keeps going', 'In multi-module systems, compressor rotation shares the wear and a backup function lowers the risk of a full stop.'],
  ['Easy to service', 'Every screw is on the front panel, so checks don’t need access from the side.'],
];
const ANCHOR: Record<string, string> = { 'Commercial split systems': 'split', 'VRF systems': 'vrf', 'VRF indoor units': 'indoor', 'Indoor air quality': 'air' };
const piping = [
  ['Copper pipe', 'Seamless, de-oxidised copper for R410A, tested to JIS H3300. It must arrive clean inside, with both ends capped.'],
  ['Brazing', 'Phosphor-copper solder with 2 to 4% silver.'],
  ['Insulation', 'Closed-cell nitrile rubber, rated from −40 to 120 °C, in the thickness the table asks for.'],
  ['Drain pipe', 'PVC, 25 mm across and 3 mm thick for each unit.'],
  ['Outdoor protection', 'Stainless-steel cladding, a covered galvanised tray, or epoxy paint over woven glass fibre.'],
  ['Supports', '10 to 12 mm threaded rods for units and 6 to 8 mm for pipes, with a hard sleeve so the insulation is not crushed.'],
  ['Control cable', 'Two-core shielded wire, 0.75 to 1.25 mm², in 25 mm conduit.'],
];
const total = lines.reduce((n, l) => n + tables[l.id].rows.length + (tables[l.id].second?.rows.length ?? 0), 0);
export default function Page() {
  return (
    <>
      <section className="hero-img" data-top><Image src={scenes.office} alt="Meeting room with ceiling cassettes above a long table" fill priority sizes="100vw" placeholder="blur" /><div className="wrap"><h1 className="d1">Cooling for shops,<br />offices and buildings.</h1><p className="lead">Commercial split systems for a floor, VRF for a whole building.</p></div></section>
      <section className="sec" id="systems" aria-labelledby="sys"><div className="wrap">
        <div className="head-row"><h2 id="sys" className="d2"><Words>Pick the system that fits the building</Words></h2><p className="lead">{lines.length} product lines and {total} models from Hitachi India’s commercial catalogues. Open any of them to turn it in 3D.</p></div>
        {groups.map(g => <div className="kitgroup" key={g} id={ANCHOR[g]}><h3 className="d3">{g}</h3><Kit list={lines.filter(l => l.group === g)}>{g !== 'VRF systems' ? listings.filter(x => x.group === g).map(x => <More key={x.id} l={x} />) : <>
          <li style={{ display: 'grid' }}><a href="#sidesmart" className="tile tile--cut"><div className="tile__img"><Image src={photos.sidesmart[0].img} alt="" sizes="(max-width: 640px) 80vw, 20rem" /></div><div className="tile__txt"><h4 className="d4">air365 SideSmart</h4><p className="muted">Side-flow modules, up to 72 HP.</p><p className="tile__facts small"><span>Side-flow VRF</span><Arrow /></p></div></a></li>
          {listings.filter(x => x.group === g).map(x => <More key={x.id} l={x} />)}
        </>}</Kit></div>)}
        <div className="kitgroup" id="controllers"><h3 className="d3">Controllers</h3><ul className="kit">{[...central, room[0]].map((c, i) => <li key={c.id} style={{ display: 'grid' }}><Link href={`/business/controllers#${i < 4 ? c.id : 'room'}`} className="tile tile--cut"><div className="tile__img"><Image src={c.img} alt="" sizes="(max-width: 640px) 80vw, 20rem" /></div><div className="tile__txt"><h4 className="d4">{i < 4 ? c.name : 'Room controllers'}</h4><p className="muted">{i < 4 ? c.line : 'Three for the wall and two remotes.'}</p><p className="tile__facts small"><span>{i < 4 ? c.v[0] : '5 models'}</span><Arrow /></p></div></Link></li>)}<li style={{ display: 'grid' }}><Link href="/business/controllers#tap" className="tile tile--cut"><div className="tile__img"><Image src={photos['aircloud-tap'][0].img} alt="" sizes="(max-width: 640px) 80vw, 20rem" /></div><div className="tile__txt"><h4 className="d4">airCloud Tap</h4><p className="muted">Set up a controller by tapping it.</p><p className="tile__facts small"><span>Phone app for installers</span><Arrow /></p></div></Link></li>{listings.filter(x => x.group === 'Controllers').map(x => <More key={x.id} l={x} />)}</ul></div>
        <div className="kitgroup" id="chillers"><h3 className="d3">Chillers</h3><ul className="kit">{listings.filter(x => x.group === 'Chillers').map(x => <More key={x.id} l={x} />)}</ul></div>
      </div></section>
      <section className="sec sec--white" id="cassette" aria-labelledby="cas"><div className="wrap split"><h2 id="cas" className="d2"><Words>A single shop or office?</Words></h2><div className="prose"><p className="lead">A ceiling cassette may be all you need. Twelve models from 1.5 to 4 tons: inverter, one-way and fixed speed.</p><div className="btns"><Btn href="/air-conditioners?type=cassette" variant="brand">See cassettes</Btn><Btn href="/size-finder" variant="line">Find your size</Btn></div></div></div></section>
      <section className="sec sec--night" id="sidesmart" aria-labelledby="ss"><div className="wrap">
        <div className="duo duo--cut"><div><h2 id="ss" className="d1"><Words>air365 SideSmart</Words></h2><p className="lead">The first slim modular VRF, by Hitachi’s account. Connect up to four modules and reach 72 HP, or 200 kW of cooling, in a strip 420 mm deep.<Ref n={1} /></p><div className="btns"><Btn href="/contact?topic=business" variant="brand">Discuss a project</Btn><Btn href="https://www.hitachiaircon.com/in/ranges/vrf-systems/sidesmarttm" variant="line">Official product page</Btn></div></div><span className="white-card"><Image src={photos.sidesmart[1].img} alt={photos.sidesmart[1].alt} sizes="(max-width: 860px) 60vw, 34vw" /></span></div>
        <ul className="stats" style={{ marginTop: 'clamp(3.5rem,7vw,7rem)' }}><li><b>4</b>modules in one system</li><li><b>200 kW</b>maximum combined cooling</li><li><b>4.51</b>EER, at best</li><li><b>420 mm</b>deep, from 1650 × 1050 mm</li></ul>
      </div></section>
      <section aria-label="Rooftop installation" className="scene-b"><div style={{ position: 'relative', height: 'min(80svh, 50rem)' }}><Image src={scenes.roof} alt="Four SideSmart modules in a row on a rooftop at dusk" fill sizes="100vw" placeholder="blur" style={{ objectFit: 'cover' }} /></div></section>
      <section className="sec" aria-labelledby="whyv"><div className="wrap split"><h2 id="whyv" className="d2"><Words>Why a side-flow system</Words></h2><ul className="rows">{why.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted" style={{ marginTop: '.4rem' }}>{b}</p></li>)}</ul></div></section>
      <section className="sec sec--white" id="piping" aria-labelledby="pip"><div className="wrap split"><div className="beside"><div><h2 id="pip" className="d2"><Words>What goes behind the wall matters</Words></h2><p className="muted" style={{ marginTop: '1rem' }}>From Hitachi’s material specification for VRF and Set Free installations. We can share the list of approved makes with your quotation.</p></div><div className="beside__img"><Image src={ducts} alt="Insulated copper pipes and ducts hung from a ceiling on one of our sites" sizes="(max-width: 860px) 92vw, 40vw" placeholder="blur" /></div></div><ul className="rows">{piping.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted" style={{ marginTop: '.4rem' }}>{b}</p></li>)}</ul></div></section>
      <Notes ids={['vrf']} />
    </>
  );
}
