import Image from 'next/image';
import { tech } from '@/data/tech';
import { Explode } from '@/components/product/Explode';
import { Btn, Notes, Ref } from '@/components/ui';
import type { NoteId } from '@/data/notes';
import { coil } from '@/media';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('Technology', 'How Hitachi ACs clean their own coil, adjust capacity, throw air 24 metres and keep working at 54 °C, with the test conditions behind each figure.', '/technology');
const ids = [...tech.flatMap(t => (t.note ? [t.note] : [])), 'hygiene'] as NoteId[];
export default function Page() {
  return (
    <>
      <section className="tech-top"><div className="wrap"><header className="intro" style={{ paddingBottom: 0 }}><h1 className="d1">Six parts between you and summer.</h1><p className="lead">A split AC looks like one white box. Open it up and each layer has a job.</p></header><Explode /></div></section>
      <section className="sec sec--white" aria-label="Technologies"><div className="wrap">
        <ul className="toc">{tech.map(t => <li key={t.id}><a href={`#${t.id}`}>{t.name}</a></li>)}</ul>
        {tech.map(t => (
          <article key={t.id} id={t.id} className="tech">
            <div className="tech__fig">{t.figure ? <><b>{t.figure[0]}</b><span>{t.figure[1]}{t.note && <Ref n={ids.indexOf(t.note) + 1} />}</span></> : null}</div>
            <div className="tech__txt"><p className="tech__name">{t.name}</p><h2 className="d2"><Words>{t.title}</Words></h2>{t.body.map((b, i) => <p key={b} className="lead">{b}{!t.figure && t.note && i === t.body.length - 1 && <Ref n={ids.indexOf(t.note) + 1} />}</p>)}<p className="small"><b>Found on:</b> {t.on}</p>
              {t.id === 'iceclean' && <div className="trio">{([['Dust', coil.dust], ['Freeze', coil.frost], ['Rinse', coil.wash]] as const).map(([n, s]) => <figure key={n}><Image src={s} alt="" sizes="(max-width: 700px) 33vw, 18vw" /><figcaption>{n}</figcaption></figure>)}</div>}
            </div>
          </article>
        ))}
      </div></section>
      <section className="sec"><div className="wrap end"><h2 className="d2"><Words>See which models have what.</Words></h2><div className="btns"><Btn href="/features">Feature by feature</Btn><Btn href="/compare" variant="line">Compare models</Btn></div></div></section>
      <Notes ids={ids} />
    </>
  );
}
