import Image from 'next/image';
import Link from 'next/link';
import { families, modelsOf, type FamilyId } from '@/data/catalog';
import { familyCard, scenes, sidesmart } from '@/media';
import { Arrow, Btn } from '@/components/ui';
import './range.css';
import { Words } from '@/components/ui/Words';

function facts(id: FamilyId) {
  const ms = modelsOf(id); const t = [...new Set(ms.map(m => m.tons))].sort((a, b) => a - b); const s = [...new Set(ms.map(m => m.stars))].sort();
  const span = (a: number[], u: string) => (a.length > 1 ? `${a[0]} to ${a.at(-1)} ${u}` : `${a[0]} ${u}`);
  return `${ms.length} ${ms.length === 1 ? 'model' : 'models'}, ${span(t, 'ton')}, ${span(s, 'star')}`;
}
export function Range() {
  const [sig, tou, ...rest] = families;
  return (
    <section className="sec sec--white" aria-labelledby="range-title">
      <div className="wrap">
        <div className="head-row rise"><h2 id="range-title" className="d2"><Words>Six families, from one bedroom to a whole building.</Words></h2><div className="range__cta"><Btn href="/air-conditioners" variant="line">Browse all models</Btn></div></div>
        <div className="range">
          <Link href={`/air-conditioners/${sig.id}`} className="tile tile--scene tile--a rise"><Image src={scenes.night} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" placeholder="blur" /><Text name={sig.name} line={sig.line} facts={facts(sig.id)} /></Link>
          <Link href={`/air-conditioners/${tou.id}`} className="tile tile--scene tile--b tile--day rise"><Image src={scenes.day} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" placeholder="blur" /><Text name={tou.name} line={tou.line} facts={facts(tou.id)} /></Link>
          {rest.map(f => (
            <Link key={f.id} href={`/air-conditioners/${f.id}`} className="tile tile--cut rise">
              <div className="tile__img"><Image src={familyCard[f.id]} alt="" sizes="(max-width: 700px) 80vw, 24vw" /></div>
              <Text name={f.name} kanji={f.kanji} line={f.line} facts={facts(f.id)} />
            </Link>
          ))}
          <Link href="/business#sidesmart" className="tile tile--cut rise">
            <div className="tile__img tile__img--tall"><Image src={sidesmart} alt="" sizes="16vw" /></div>
            <Text name="air365 SideSmart" line="A building’s worth of cooling, 420 mm deep." facts="Modular VRF, up to 72 HP" />
          </Link>
        </div>
      </div>
    </section>
  );
}
function Text({ name, kanji, line, facts }: { name: string; kanji?: string; line: string; facts: string }) {
  return <div className="tile__txt"><h3 className="d3">{name}{kanji && <span lang="ja" className="kanji">{kanji}</span>}</h3><p>{line}</p><p className="tile__facts small"><span>{facts}</span><Arrow /></p></div>;
}
