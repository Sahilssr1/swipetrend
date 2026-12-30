import Image from 'next/image';
import { sectors } from '@/data/company';
import { References } from '@/components/home/Projects';
import { Btn } from '@/components/ui';
import { scenes } from '@/media';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('Projects', 'Swipetrend project references across Bihar: banks, government and institutional sites, hotels, hospitals, schools, retail and apartments.', '/projects');
export default function Page() {
  return (
    <>
      <section className="hero-img" data-hdr="dark"><Image src={scenes.roof} alt="Illustration of a VRF system on a rooftop at dusk" fill priority sizes="100vw" placeholder="blur" /><div className="wrap"><h1 className="d1">Fifty projects,<br />and counting.</h1><p className="lead">Since 2022 we have worked with banks, hotels, hospitals, schools, offices and families across Bihar.</p></div></section>
      <section className="sec" aria-labelledby="ref"><div className="wrap"><div className="head-row"><h2 id="ref" className="d2"><Words>Selected references</Words></h2><p className="lead">Project and client references from our company profile. Ask us about the scope and dates of any of them.</p></div><References /></div></section>
      <section className="sec sec--white" aria-labelledby="sec"><div className="wrap split"><h2 id="sec" className="d2"><Words>Every sector cools differently</Words></h2><ul className="rows">{sectors.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted" style={{ marginTop: '.3rem' }}>{b}</p></li>)}</ul></div></section>
      <section className="sec"><div className="wrap end"><h2 className="d2"><Words>Planning a building?</Words></h2><div className="btns"><Btn href="/contact?topic=business" variant="brand">Discuss a project</Btn><Btn href="/business" variant="line">See the systems</Btn></div></div></section>
    </>
  );
}
