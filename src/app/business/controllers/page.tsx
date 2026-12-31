import Image from 'next/image';
import Link from 'next/link';
import { central, centralCols, room, roomCols, type Controller } from '@/data/controllers';
import { Btn } from '@/components/ui';
import { JsonLd } from '@/components/ui/JsonLd';
import { Words } from '@/components/ui/Words';
import { Clip } from '@/components/ui/Clip';
import { Shots } from '@/components/ui/Shots';
import { photos } from '@/media/photos';
import { crumbs, meta } from '@/lib/seo';
import '../../pages.css';
import '@/components/business/line.css';
import './controllers.css';
export const metadata = meta('Hitachi controllers', 'Central controllers and room controllers for Hitachi VRF systems: airCloud Pro, Central Station EX, EZ and mini, wired controllers and remotes, with sizes and capacities.', '/business/controllers');
const Cards = ({ list, small }: { list: Controller[]; small?: boolean }) => (
  <ul className="ctl" data-small={small || undefined}>{list.map(c => (
    <li key={c.id} id={c.id}><div className="ctl__img"><Image src={c.img} alt={`${c.name}, ${c.code}`} sizes="(max-width: 700px) 70vw, 22rem" /></div><div className="ctl__txt"><h3 className="d4">{c.name}</h3><p className="small muted num">{c.code}</p><p>{c.line}</p><ul>{c.points.map(p => <li key={p}>{p}</li>)}</ul><Link className="link" href={`/contact?topic=business&product=${encodeURIComponent(c.code)}`}>Ask for a quotation<span className="sr"> for the {c.name}</span></Link></div></li>
  ))}</ul>
);
const Compare = ({ list, cols, label }: { list: Controller[]; cols: string[]; label: string }) => (
  <div className="table-wrap" tabIndex={0} role="region" aria-label={label} data-lenis-prevent-horizontal><table className="all ctl__table" style={{ minWidth: `${13 + list.length * 11}rem` }}><thead><tr><td />{list.map(c => <th key={c.id} scope="col">{c.name}</th>)}</tr></thead><tbody>{cols.map((k, i) => <tr key={k}><th scope="row">{k}</th>{list.map(c => <td key={c.id}>{c.v[i]}</td>)}</tr>)}</tbody></table></div>
);
export default function Page() {
  return (
    <>
      <JsonLd data={crumbs([['Home', '/'], ['Commercial', '/business'], ['Controllers', '/business/controllers']])} />
      <div className="wrap" data-top><nav aria-label="Breadcrumb"><ol className="crumbs"><li><Link href="/">Home</Link></li><li><Link href="/business">Commercial</Link></li><li aria-current="page">Controllers</li></ol></nav></div>
      <section className="sec ctl__first" id="central" aria-labelledby="ct"><div className="wrap">
        <div className="head-row"><h1 id="ct" className="d1">One place to run every AC.</h1><p className="lead">A central controller switches, schedules and checks every indoor unit in a Hitachi VRF building.</p></div>
        <h2 className="sr">Central controllers</h2>
        <Cards list={central} />
        <div className="ctl__shots"><Shots bare list={['aircloud-pro', 'station-ex', 'central-stations', 'station-ez', 'station-mini', 'aircloud-pro-adapter'].flatMap(k => photos[k])} /></div>
      </div></section>
      <section className="sec sec--white" aria-labelledby="cc"><div className="wrap"><h2 id="cc" className="d2 ctl__h"><Words>Central controllers, side by side</Words></h2><Compare list={central} cols={centralCols} label="Central controllers compared" /><p className="small muted ctl__note">Central Station EX controls 160 indoor and 64 outdoor units by itself. Each extension adapter (PSC-AD128EX3) adds the same again, up to 15 adapters. You can join any number of airCloud Pro gateways in one project.</p></div></section>
      <section className="sec" id="room" aria-labelledby="rm"><div className="wrap"><div className="head-row"><h2 id="rm" className="d2"><Words>Controllers for each room</Words></h2><p className="lead">Three that fix to the wall, and two handheld remotes.</p></div><Cards list={room} small /><div className="ctl__shots"><Shots bare list={[...photos['eco-compact'], ...photos['remote-controllers']]} /></div><div className="ctl__h" style={{ marginTop: 'clamp(3rem,5vw,5rem)' }} /><Compare list={room} cols={roomCols} label="Room controllers compared" /><p className="small muted ctl__note">Some indoor units need a receiver kit before a wireless remote works. We check that when we quote.</p></div></section>
      <section className="sec sec--night" id="tap" aria-labelledby="taph"><div className="wrap split"><h2 id="taph" className="d2"><Words>Set up a controller by tapping it</Words></h2><div className="prose"><p className="lead">With Hitachi’s free airCloud Tap app, an installer holds a phone against the controller to read its settings, changes them on the phone, and taps again to save.</p><p>Copy one room’s settings to the next, look up fault codes, and type room names on a real keyboard. It works with the Advanced colour and Eco-Compact controllers.</p><div className="btns"><Btn href="/contact?topic=business" variant="brand">Plan your controls with us</Btn></div></div></div><div className="wrap ctl__shots"><Clip name="aircloud-tap" label="Animation: a phone taps an outdoor unit, then a wall controller, and the airCloud Tap menu opens" /><div className="ctl__shots"><Shots bare list={photos['aircloud-tap']} /></div></div></section>
      <div className="wrap ctl__src small muted">From Hitachi India’s air365 Max VRF catalogue. Specifications can change without notice, so we confirm them in your quotation.</div>
    </>
  );
}
