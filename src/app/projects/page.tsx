import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import front from '@/media/site-bp-front.webp';
import hall from '@/media/site-hall.webp';
import meeting from '@/media/hiphoto-cassette-fixed-2.webp';
import home from '@/media/hiphoto-toushi-plus-2.webp';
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
type Shot = { title: string; text: string; alt: string; ratio: number } & ({ clip: 'work-roof' | 'work-pipes' | 'work-delivery'; size: [number, number] } | { img: StaticImageData });
const clip = (name: 'work-roof' | 'work-pipes' | 'work-delivery', size: [number, number], title: string, text: string, alt: string): Shot => ({ clip: name, size, ratio: size[0] / size[1], title, text, alt });
const photo = (img: StaticImageData, title: string, text: string, alt: string): Shot => ({ img, ratio: img.width / img.height, title, text, alt });
const sectorPics = [[hall, 'Hotels and halls', 'Banquet hall with pink ceiling lights and a flower stage'], [meeting, 'Offices', 'Glass-walled meeting room with a ceiling cassette'], [home, 'Homes', 'Split AC on a dark living room wall']] as const;
const rows: Shot[][] = [
  [
    clip('work-roof', [464, 832], 'VRF on the roof', 'A Hitachi air365 outdoor unit in place, with the next one still boxed.', 'Video: a Hitachi air365 outdoor unit on a rooftop'),
    clip('work-pipes', [464, 826], 'Pipework', 'Insulated copper pipes, hung before the false ceiling closes.', 'Video: insulated copper pipes hanging under a ceiling'),
    photo(room, 'A hidden AC', 'All you see in the finished room is a slim white grille.', 'Room with a slim white AC grille above dark wooden panels'),
  ],
  [
    clip('work-delivery', [576, 576], 'Delivery to site', 'Hitachi units arrive boxed and wait beside their ceiling openings.', 'Video: stacked Hitachi boxes in a hall with openings cut in the ceiling'),
    photo(ducts, 'Ducts going up', 'Insulated ducts and copper pipes, hung level before the ceiling is closed.', 'Black insulated ducts and copper pipes hanging from a ceiling'),
    photo(sections, 'Made in sections', 'Each duct piece is numbered, then lifted into place.', 'Numbered metal duct sections on the floor, with finished ducts above'),
  ],
];
export default function Page() {
  return (
    <>
      <section className="hero-img" data-hdr="dark"><Image src={scenes.roof} alt="Illustration of a VRF system on a rooftop at dusk" fill priority sizes="100vw" placeholder="blur" /><div className="wrap"><h1 className="d1">Fifty projects,<br />and counting.</h1><p className="lead">Since 2022 we have worked with banks, hotels, hospitals, schools, offices and families across Bihar.</p></div></section>
      <section className="sec sec--white" id="bp-palace" aria-labelledby="bp"><div className="wrap">
        <div className="head-row"><div><p className="small muted">Hotel and banquet hall</p><h2 id="bp" className="d1"><Words>BP Palace</Words></h2></div><p className="lead">A hall for weddings and events, with the AC hidden above the ceiling. Long slim grilles run the length of the room, so the lights and the stage get all the attention.</p></div>
        <div className="bp"><Image src={front} alt="The front of BP Palace, a hotel with banquet rooms" sizes="(max-width: 900px) 92vw, 46vw" placeholder="blur" /><Image src={hall} alt="The BP Palace banquet hall with pink ceiling lights, a flower stage and a long AC grille on the left" sizes="(max-width: 900px) 92vw, 46vw" placeholder="blur" /><Clip name="work-hall" size={[624, 352]} label="Video: a long AC grille along the ceiling of the BP Palace banquet hall" /></div>
      </div></section>
      <section className="sec" aria-labelledby="ref"><div className="wrap"><div className="head-row"><h2 id="ref" className="d2"><Words>Selected references</Words></h2><p className="lead">Project and client references from our company profile. Ask us about the scope and dates of any of them.</p></div><References /></div></section>
      <section className="sec sec--night" aria-labelledby="work"><div className="wrap"><div className="head-row"><h2 id="work" className="d2"><Words>Our work on site</Words></h2><p className="lead">Filmed on our phones while the jobs were under way.</p></div>
        {rows.map((row, i) => <ul key={i} className="work">{row.map(x => <li key={x.title} data-tall={x.ratio < 0.7 || undefined} style={{ flexGrow: x.ratio, flexBasis: `${x.ratio * 13}rem` }}>
          {'clip' in x ? <Clip name={x.clip} size={x.size} label={x.alt} /> : <Image src={x.img} alt={x.alt} sizes="(max-width: 1100px) 92vw, 60vw" placeholder="blur" />}
          <h3 className="d4">{x.title}</h3><p className="muted">{x.text}</p></li>)}</ul>)}
      </div></section>
      <section className="sec sec--white" aria-labelledby="sec"><div className="wrap split"><div className="beside"><h2 id="sec" className="d2"><Words>Every sector cools differently</Words></h2>
        <ul className="sectors">{sectorPics.map(([img, name, alt]) => <li key={name}><Image src={img} alt={alt} sizes="(max-width: 860px) 92vw, 44vw" placeholder="blur" /><span>{name}</span></li>)}</ul></div><ul className="rows">{sectors.map(([t, b]) => <li key={t}><h3 className="d4">{t}</h3><p className="muted" style={{ marginTop: '.3rem' }}>{b}</p></li>)}</ul></div></section>
      <section className="sec"><div className="wrap end"><h2 className="d2"><Words>Planning a building?</Words></h2><div className="btns"><Btn href="/contact?topic=business" variant="brand">Discuss a project</Btn><Btn href="/business" variant="line">See the systems</Btn></div></div></section>
    </>
  );
}
