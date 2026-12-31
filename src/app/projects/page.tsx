import Image from 'next/image';
import hall from '@/media/site-hall.webp';
import room from '@/media/site-room.webp';
import ducts from '@/media/site-ducts.webp';
import sections from '@/media/site-sections.webp';
import { sectors } from '@/data/company';
import { References } from '@/components/home/Projects';
import { Clip } from '@/components/ui/Clip';
import { Btn } from '@/components/ui';
import { scenes } from '@/media';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('Projects', 'Swipetrend project references across Bihar: banks, government and institutional sites, hotels, hospitals, schools, retail and apartments.', '/projects');
const work: { name: 'work-hall' | 'work-roof' | 'work-pipes' | 'work-delivery'; size: [number, number]; title: string; text: string; label: string }[] = [
  { name: 'work-hall', size: [624, 352], title: 'A finished banquet hall', text: 'One slim grille runs along the ceiling. The AC itself is out of sight.', label: 'Video: a long AC grille along the ceiling of a banquet hall' },
  { name: 'work-roof', size: [464, 832], title: 'VRF on the roof', text: 'A Hitachi air365 outdoor unit in place, with the next one still boxed.', label: 'Video: a Hitachi air365 outdoor unit on a rooftop' },
  { name: 'work-pipes', size: [464, 826], title: 'Pipework', text: 'Insulated copper pipes, hung before the false ceiling closes.', label: 'Video: insulated copper pipes hanging under a ceiling' },
  { name: 'work-delivery', size: [576, 576], title: 'Delivery to site', text: 'Hitachi units arrive boxed and wait beside their ceiling openings.', label: 'Video: stacked Hitachi boxes in a hall with openings cut in the ceiling' },
];
const pics = [
  { img: hall, title: 'Ready for guests', text: 'The hall with its lights on. The air comes from the dark line on the left.', alt: 'Banquet hall with pink ceiling lights, a flower stage and a long AC grille on the left' },
  { img: room, title: 'A hidden AC', text: 'All you see in the finished room is a slim white grille.', alt: 'Room with a slim white AC grille above dark wooden panels' },
  { img: ducts, title: 'Ducts going up', text: 'Insulated ducts and copper pipes, hung level before the ceiling is closed.', alt: 'Black insulated ducts and copper pipes hanging from a ceiling' },
  { img: sections, title: 'Made in sections', text: 'Each duct piece is numbered, then lifted into place.', alt: 'Numbered metal duct sections on the floor, with finished ducts above' },
];
export default function Page() {
  return (
    <>
      <section className="hero-img" data-hdr="dark"><Image src={scenes.roof} alt="Illustration of a VRF system on a rooftop at dusk" fill priority sizes="100vw" placeholder="blur" /><div className="wrap"><h1 className="d1">Fifty projects,<br />and counting.</h1><p className="lead">Since 2022 we have worked with banks, hotels, hospitals, schools, offices and families across Bihar.</p></div></section>
      <section className="sec" aria-labelledby="ref"><div className="wrap"><div className="head-row"><h2 id="ref" className="d2"><Words>Selected references</Words></h2><p className="lead">Project and client references from our company profile. Ask us about the scope and dates of any of them.</p></div><References /></div></section>
      <section className="sec sec--night" aria-labelledby="work"><div className="wrap"><div className="head-row"><h2 id="work" className="d2"><Words>Our work on site</Words></h2><p className="lead">Filmed on our phones while the jobs were under way.</p></div>
        <ul className="work">{work.map(w => <li key={w.name} style={{ flexGrow: w.size[0] / w.size[1], flexBasis: `${(w.size[0] / w.size[1]) * 16}rem` }}><Clip name={w.name} size={w.size} label={w.label} /><h3 className="d4">{w.title}</h3><p className="muted">{w.text}</p></li>)}</ul>
        <ul className="work work--pics">{pics.map(({ img, title, text, alt }) => <li key={title} style={{ flexGrow: img.width / img.height, flexBasis: `${(img.width / img.height) * 13}rem` }}><Image src={img} alt={alt} sizes="(max-width: 1100px) 92vw, 34vw" placeholder="blur" /><h3 className="d4">{title}</h3><p className="muted">{text}</p></li>)}</ul>
      </div></section>
      <section className="sec sec--white" aria-labelledby="sec"><div className="wrap split"><h2 id="sec" className="d2"><Words>Every sector cools differently</Words></h2><ul className="rows">{sectors.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted" style={{ marginTop: '.3rem' }}>{b}</p></li>)}</ul></div></section>
      <section className="sec"><div className="wrap end"><h2 className="d2"><Words>Planning a building?</Words></h2><div className="btns"><Btn href="/contact?topic=business" variant="brand">Discuss a project</Btn><Btn href="/business" variant="line">See the systems</Btn></div></div></section>
    </>
  );
}
