import Image from 'next/image';
import hand from '@/media/hiphoto-aircloud-go-adapter-1.webp';
import { HomeDemo } from '@/components/home/HomeDemo';
import { SetupSteps } from '@/components/product/SetupSteps';
import { Clip } from '@/components/ui/Clip';
import { Btn, Notes, Out, Ref } from '@/components/ui';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('airCloud Go app', 'Control a Hitachi AC from your phone: location-based start and stop, voice control, energy estimates, family sharing and step-by-step pairing.', '/aircloud-go');
const what: [string, string, number?][] = [
  ['Starts when you’re nearly home', 'Smart-Fence uses your phone’s location. The AC turns on as you approach, and turns off or switches to an economy temperature when you leave.'],
  ['Keeps an eye on the bill', 'Enter your tariff, peak and off-peak, and set a monthly budget. The app estimates use and warns you as you get close.', 1],
  ['Listens', 'Works with Google Home and Amazon Echo, in English and several other languages.'],
  ['Runs to a timetable', 'Weekly timers and on/off timers, plus one shortcut that switches every connected AC on or off.'],
  ['Shares nicely', 'Invite up to 20 people. Set limits for children and guests.'],
  ['Starts a self-clean', 'Trigger FrostWash from the app while the house is empty.'],
  ['Explains itself', 'If the AC reports a fault, the app shows the error code so the technician arrives prepared.'],
];
export default function Page() {
  return (
    <>
      <section className="sec--night" data-hdr="dark" style={{ paddingTop: 'calc(var(--top) + 3rem)', paddingBottom: 'var(--sec)' }}><div className="wrap app__in app__in--demo"><div className="demo__intro"><h1 className="d1">Your AC, minus the remote hunt.</h1><p className="lead">airCloud Go is Hitachi’s free app for iOS and Android. It controls any number of ACs, in any number of homes.</p><div className="btns"><Btn href="#setup">How to set it up</Btn><Btn href="/air-conditioners?has=wifi" variant="line">Models with Wi-Fi</Btn></div><p className="demo__note">Try it: tap the phone or the remote and watch the AC. This is a demonstration, not your own AC.</p></div><HomeDemo /></div></section>
      <section className="sec sec--white" aria-labelledby="see"><div className="wrap split"><h2 id="see" className="d2"><Words>See it switch on an AC</Words></h2><Clip name="aircloud-go" label="Animation: the airCloud Go app on a phone switches on an AC and sets it to 27 degrees" /></div></section>
      <section className="sec" aria-labelledby="what"><div className="wrap split"><div className="beside"><h2 id="what" className="d2"><Words>What it’s good at</Words></h2><div className="beside__img"><Image src={hand} alt="The airCloud Go app on a phone, with a split AC on the wall behind it" sizes="(max-width: 860px) 92vw, 40vw" placeholder="blur" /></div></div><ul className="rows">{what.map(([t, b, n]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted" style={{ marginTop: '.4rem' }}>{b}{n && <Ref n={n} />}</p></li>)}</ul></div></section>
      <section id="setup" className="sec sec--white" aria-labelledby="set"><div className="wrap split"><div><h2 id="set" className="d2"><Words>Pair it in seven steps</Words></h2><p className="lead" style={{ marginTop: '1.2rem' }}>For ACs with built-in Wi-Fi. If yours uses an adapter, follow the <Out href={site.hitachi.aircloud}>adapter instructions</Out> instead.</p></div><SetupSteps /></div></section>
      <Notes ids={['cost']} />
    </>
  );
}
