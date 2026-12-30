import Image from 'next/image';
import Link from 'next/link';
import { familyById, models, modelsOf, type FamilyId } from '@/data/catalog';
import { lineById, tables } from '@/data/commercial';
import { familyCard, scenes } from '@/media';
import { bodyCard } from '@/media/bodies';
import { Arrow, Btn } from '@/components/ui';
import './range.css';
import { Words } from '@/components/ui/Words';

function facts(id: FamilyId) {
  const ms = modelsOf(id); const t = [...new Set(ms.map(m => m.tons))].sort((a, b) => a - b); const s = [...new Set(ms.map(m => m.stars))].sort();
  const span = (a: number[], u: string) => (a.length > 1 ? `${a[0]} to ${a.at(-1)} ${u}` : `${a[0]} ${u}`);
  return `${ms.length} ${ms.length === 1 ? 'model' : 'models'}, ${span(t, 'ton')}, ${span(s, 'star')}`;
}
export function Range() {
  const sig = familyById('signature')!, tou = familyById('toushi-plus')!; const rest = (['sumo', 'yoshi', 'izen', 'shizen', 'shizuka', 'cassette-inverter'] as const).map(id => familyById(id)!);
  const big = [lineById('toushi-pro')!, lineById('air365-max')!];
  return (
    <section className="sec sec--white" aria-labelledby="range-title">
      <div className="wrap">
        <div className="head-row rise"><h2 id="range-title" className="d2"><Words>From one bedroom to a whole building.</Words></h2><div className="range__cta"><Btn href="/air-conditioners" variant="line">Browse all {models.length} models</Btn></div></div>
        <div className="range">
          <Link href={`/air-conditioners/${sig.id}`} className="tile tile--scene tile--a rise"><Image src={scenes.night} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" placeholder="blur" /><Text name={sig.name} line={sig.line} facts={facts(sig.id)} /></Link>
          <Link href={`/air-conditioners/${tou.id}`} className="tile tile--scene tile--b tile--day rise"><Image src={scenes.day} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" placeholder="blur" /><Text name={tou.name} line={tou.line} facts={facts(tou.id)} /></Link>
          {rest.map(f => (
            <Link key={f.id} href={`/air-conditioners/${f.id}`} className="tile tile--cut rise">
              <div className="tile__img"><Image src={familyCard[f.id]} alt="" sizes="(max-width: 700px) 80vw, 24vw" /></div>
              <Text name={f.name} kanji={f.kanji} line={f.line} facts={facts(f.id)} />
            </Link>
          ))}
          {big.map(l => (
            <Link key={l.id} href={`/business/${l.id}`} className="tile tile--cut rise">
              <div className="tile__img"><Image src={bodyCard[l.body]} alt="" sizes="(max-width: 700px) 80vw, 24vw" /></div>
              <Text name={l.name} line={l.line} facts={`${tables[l.id].rows.length} models, for business`} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
function Text({ name, kanji, line, facts }: { name: string; kanji?: string; line: string; facts: string }) {
  return <div className="tile__txt"><h3 className="d3">{name}{kanji && <span lang="ja" className="kanji">{kanji}</span>}</h3><p>{line}</p><p className="tile__facts small"><span>{facts}</span><Arrow /></p></div>;
}
