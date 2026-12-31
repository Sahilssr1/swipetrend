import { PageLd } from '@/components/ui/PageLd';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Hero } from '@/components/home/Hero';
import { IceClean } from '@/components/home/IceClean';
import { ToScale } from '@/components/home/ToScale';
import { Range } from '@/components/home/Range';
import { Finishes } from '@/components/home/Finishes';
import { Store } from '@/components/home/Store';
import { ProjectsTeaser } from '@/components/home/Projects';
import { AppTeaser } from '@/components/home/AppTeaser';
import { CostCompare } from '@/components/product/CostCompare';
import { Statement } from '@/components/ui/Statement';
import { Btn, Notes, Ref } from '@/components/ui';
import { scenes } from '@/media';
import '@/components/home/home.css';
import { Words } from '@/components/ui/Words';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <><PageLd path="/" />
      <Hero />
      <section className="sec"><div className="wrap"><Statement>Cooling the room is the easy part. Doing it quietly, evenly and with a clean coil, summer after summer, is where the engineering goes.</Statement></div></section>
      <IceClean firstNote={3} />
      <ToScale note={5} />
      <section className="heat" aria-labelledby="heat-title">
        <Image src={scenes.heat} alt="Outdoor unit on a sunlit terracotta wall, casting a hard shadow" fill sizes="100vw" placeholder="blur" className="drift" />
        <div className="wrap heat__txt"><h2 id="heat-title" className="d1"><Words>The half that<br />stays outside.</Words></h2><p className="lead">While you sit in the cool, the outdoor unit works in full sun. Signature Series and Toushi+ are designed for up to 54 °C.<Ref n={1} /></p><Btn href="/technology#tropical">How it copes</Btn></div>
      </section>
      <Range />
      <Store />
      <Finishes />
      <section className="sec"><div className="wrap"><CostCompare ids={['b318pcaiba1', 'd318pcd3bs1', 'v518pcdibt1']} labels={['Senpai fixed speed', 'Toushi+ 3 star', 'Toushi+ 5 star']} note={6} title="What the stars are worth." lead="Three 1.5 ton Hitachi splits, one year each. Set your own rate and the sums follow." /></div></section>
      <ProjectsTeaser />
      <AppTeaser />
      <Notes ids={['heat', 'default24', 'airflow', 'hygiene', 'throw', 'energy']} />
    </>
  );
}
