import Image from 'next/image';
import CountUp from '@/components/reactbits/CountUp';
import { scenes } from '@/media';
import { Statement } from '@/components/ui/Statement';
import { Btn, Notes, Out, Ref } from '@/components/ui';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('About Hitachi Cooling & Heating', 'More than 90 years in heating, ventilation and air conditioning, with a factory and global R&D centre at Kadi, Gujarat.', '/about');
const stats: [number, string, string][] = [[14, '', 'branch offices in India'], [35, '', 'warehouses'], [13500, '', 'places to buy a home AC'], [2000, '', 'service points, nearly']];
export default function Page() {
  return (
    <>
      <section className="hero-img" data-hdr="dark"><Image src={scenes.night} alt="Bedroom at night with a Magnum Grey AC above the bed" fill priority sizes="100vw" placeholder="blur" /><div className="wrap"><h1 className="d1">Air is life.</h1><p className="lead">That is Hitachi Cooling &amp; Heating’s commitment, in three words. The company has worked in heating and cooling for over 90 years.<Ref n={1} /></p></div></section>
      <section className="sec"><div className="wrap"><Statement>Products go through more than 140 test methods, with up to 90 procedures across four stages of development, before one reaches a wall.</Statement></div></section>
      <section className="sec sec--night" aria-labelledby="ind"><div className="wrap"><div className="head-row"><h2 id="ind" className="d2">At home in India</h2><p className="lead">The factory and global R&amp;D centre are in Kadi, near Ahmedabad. Training centres run in Delhi, Mumbai, Chennai and Kolkata.<Ref n={1} /></p></div>
        <ul className="stats">{stats.map(([n, s, l]) => <li key={l}><b><CountUp to={n} suffix={s} separator="," duration={1.2} /></b>{l}</li>)}</ul></div></section>
      <section className="sec"><div className="wrap duo"><Image src={scenes.marble} alt="Marble-finish AC on a pale wall above an oak console" sizes="(max-width: 860px) 100vw, 45vw" placeholder="blur" /><div><h2 className="d2">Who makes it</h2><p className="lead">Hitachi Cooling &amp; Heating products are made and sold by Bosch Home Comfort Group, which uses the Hitachi name under licence from Hitachi, Ltd.</p><p className="muted">In India the company is {site.company.name}, registered at {site.company.address.join(', ')}.</p><p><Out href="https://www.hitachiaircon.com/in/company-information">Official company information</Out></p></div></div></section>
      <section className="sec sec--white"><div className="wrap end"><h2 className="d2">See what they make.</h2><div className="btns"><Btn href="/air-conditioners">See the range</Btn><Btn href="/technology" variant="line">How it works</Btn></div></div></section>
      <Notes ids={['company']} />
    </>
  );
}
