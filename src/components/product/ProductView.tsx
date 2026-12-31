'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import { featureInfo, isCassette, isWindow, modelsOf, throwOf, type Family, type Model } from '@/data/catalog';
import { modelImage, modelPhoto } from '@/lib/look';
import { num, tons } from '@/lib/format';
import { useReducedMotion, useWebGL } from '@/lib/hooks';
import { Btn, Ref, Stars } from '@/components/ui';
import { CompareButton } from './CompareButton';
import { CostCompare } from './CostCompare';
import { SpecTable } from './SpecTable';
import { Safe3D } from '@/components/three/Safe3D';
import { outdoorFor } from '@/components/three/bodies';
import { Words } from '@/components/ui/Words';

const Viewer = dynamic(() => import('@/components/three/Viewer'), { ssr: false });
const Studio = dynamic(() => import('@/components/three/Studio'), { ssr: false });
const FINISH = { grey: 'Magnum Grey', silver: 'Brushed Silver', marble: 'Marble' } as const;

export function ProductView({ family, energyNote, throwNote }: { family: Family; energyNote: number; throwNote: number }) {
  const list = modelsOf(family.id);
  const wanted = useSearchParams().get('model');
  const m = list.find(x => x.id === wanted) ?? list[0];
  return <View key={family.id} family={family} list={list} m={m} energyNote={energyNote} throwNote={throwNote} />;
}

export function View({ family, list, m, energyNote, throwNote }: { family: Family; list: Model[]; m: Model; energyNote: number; throwNote: number }) {
  const reduced = useReducedMotion(); const gl = useWebGL();
  const [three, setThree] = useState(false); const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []); const [failed, setFailed] = useState(false); const onFail = useCallback(() => { setThree(false); setFailed(true); }, []);
  const split = family.kind.includes('split'); const [side, setSide] = useState<'in' | 'out'>('in'); const out = useMemo(() => (m.odu ? outdoorFor(m.odu) : null), [m]);
  const seen = side === 'out' && out ? `out${out.body}${out.scale}` : m.finish ? `fin${m.finish}${m.dims?.[0]}` : `${m.body}`;
  const pick = (id: string) => { const p = new URLSearchParams(window.location.search); p.set('model', id); window.history.replaceState(null, '', `?${p}`); };
  const isSig = family.id === 'signature';
  const same = (a: Partial<Model>) => list.find(x => x.stars === (a.stars ?? m.stars) && x.finish === (a.finish ?? m.finish))!;
  const cost = [...new Map([list.reduce((a, b) => (b.kwh / b.watts > a.kwh / a.watts ? b : a)), m, list.reduce((a, b) => (b.kwh / b.watts < a.kwh / a.watts ? b : a))].filter(x => x.tons === m.tons).map(x => [x.id, x])).values()];
  const reach = throwOf(m);
  return (
    <>
      <section className="wrap pdp__top" aria-label={`${family.name} overview`}>
        <div className="pdp__view" data-photo={(!(three && ready) && !!modelPhoto(m)) || undefined} data-cover={(!(three && ready) && /cassette-(inverter|fixed)/.test(family.id)) || undefined} data-dark={m.finish === 'grey' || undefined}>
          {!(three && ready) && <Image src={modelImage(m)} alt={`${m.name} ${family.kind.toLowerCase()} air conditioner${modelPhoto(m) ? '' : ', 3D illustration'}`} priority sizes="(max-width: 1000px) 90vw, 55vw" />}
          {three && <div className="pdp__3d" key={seen}><Safe3D onFail={onFail}>{side === 'out' && out ? <Studio body={out.body} scale={out.scale} onReady={onReady} /> : m.finish || split ? <Viewer finish={m.finish ?? 'white'} width={m.dims?.[0] ?? 950} body={m.finish ? undefined : m.body!} still={reduced} onReady={onReady} /> : <Studio body={m.body!} onReady={onReady} />}</Safe3D></div>}
          {three && out && <div className="pdp__side" role="group" aria-label="Which unit"><button type="button" aria-pressed={side === 'in'} onClick={() => setSide('in')}>Indoor</button><button type="button" aria-pressed={side === 'out'} onClick={() => setSide('out')}>Outdoor</button></div>}
          {gl && (three ? <span className="pdp__hint">Drag to turn it</span> : null)}
          {failed && <p className="pdp__hint" role="status">The 3D view didn’t load. Here is the picture.</p>}
          {gl && <button className="btn btn--sm" onClick={() => { setThree(!three); setReady(false); setSide('in'); setFailed(false); }}>{three ? 'Back to picture' : 'View in 3D'}</button>}
        </div>
        <div className="pdp__info">
          <div><h1 className="d1">{family.name}{family.kanji && <span lang="ja" className="kanji">{family.kanji}</span>}</h1><p className="lead" style={{ marginTop: '1rem' }}>{family.intro}</p></div>
          {isSig ? (
            <>
              <fieldset className="pick"><legend>Finish</legend><div className="chips">{(['grey', 'silver', 'marble'] as const).map(f => <label key={f} className="chip"><input type="radio" name="finish" className="sr" checked={m.finish === f} onChange={() => pick(same({ finish: f }).id)} /><span>{FINISH[f]}</span></label>)}</div></fieldset>
              <fieldset className="pick"><legend>Rating</legend><div className="chips">{[3, 5].map(s => <label key={s} className="chip"><input type="radio" name="stars" className="sr" checked={m.stars === s} onChange={() => pick(same({ stars: s }).id)} /><span>{s} star, {s === 3 ? '950' : '1050'} mm wide</span></label>)}</div></fieldset>
            </>
          ) : list.length > 1 && (
            <fieldset className="pick"><legend>Choose from {list.length} models</legend>
              <div className={`opt ${list.length > 5 ? 'opt--many' : ''}`} data-lenis-prevent>{list.map(x => <label key={x.id}><b>{x.name}</b><span className="small muted num">{x.code}</span><span className="opt__r">{tons(x.tons)}, {x.stars} star</span><input type="radio" name="model" className="sr" checked={x.id === m.id} onChange={() => pick(x.id)} /></label>)}</div>
            </fieldset>
          )}
          <dl className="keys" aria-live="polite">
            <div><dt>Model number</dt><dd className="num">{m.code}</dd></div>
            <div><dt>BEE rating</dt><dd><Stars n={m.stars} /></dd></div>
            <div><dt>Rated cooling</dt><dd>{num(m.watts / 1000, 2)} kW</dd></div>
            <div><dt>ISEER</dt><dd>{m.iseer}</dd></div>
            <div><dt>Energy a year<Ref n={energyNote} /></dt><dd>{num(m.kwh)} units</dd></div>
            {m.heatWatts ? <div><dt>Heating</dt><dd>{num(m.heatWatts / 1000, 2)} kW</dd></div> : m.db ? <div><dt>Sound level</dt><dd>{m.db} dB(A)</dd></div> : m.maxWatts && <div><dt>Maximum cooling</dt><dd>{num(m.maxWatts / 1000, 2)} kW</dd></div>}
            {m.dims && <div><dt>{isWindow(m) ? 'Width' : isCassette(m) ? 'Indoor unit body' : 'Indoor unit width'}</dt><dd>{m.dims[0]} mm</dd></div>}
            {reach ? <div><dt>Air throw<Ref n={throwNote} /></dt><dd>{reach} m</dd></div> : m.cfm ? <div><dt>Airflow</dt><dd>{num(m.cfm)} CFM</dd></div> : <div><dt>Size class</dt><dd>{tons(m.tons)}</dd></div>}
          </dl>
          <div className="btns"><Btn href={`/contact?topic=quote&model=${m.id}`} variant="brand">Get a quote for this</Btn><CompareButton id={m.id} name={m.code} className="cmp-btn" /></div>
          <p className="small muted">Prices change through the season, so ask us for today’s. <Link className="link" href="/size-finder">Check the size</Link> first if you are not sure.</p>
        </div>
      </section>

      <section className="sec sec--white" aria-labelledby="in-title"><div className="wrap split"><h2 id="in-title" className="d2"><Words>What’s in this model</Words></h2><ul className="feat">{m.features.map(f => <li key={f}><b>{featureInfo[f].label}</b><span className="muted">{featureInfo[f].short}</span></li>)}</ul></div></section>

      <section className="sec"><div className="wrap"><CostCompare ids={cost.map(x => x.id)} labels={cost.map(x => `${x.name}${cost.filter(y => y.name === x.name).length > 1 ? ` (${x.code})` : ''}`)} note={energyNote} title="What it costs to run." lead={cost.length > 1 ? `This model beside other ${tons(m.tons)} units in the family.` : 'One year of cooling at your own electricity rate.'} /></div></section>

      <section className="sec sec--white" id="specifications" aria-labelledby="spec-title"><div className="wrap split"><div><h2 id="spec-title" className="d2"><Words>Specifications</Words></h2><p className="muted" style={{ marginTop: '1rem' }}>{m.name}, <span className="num">{m.code}</span></p></div><SpecTable m={m} /></div></section>

      {(m.warranty.compressor) && <section className="sec sec--tight" aria-labelledby="war-title"><div className="wrap split"><h2 id="war-title" className="d2"><Words>Warranty</Words></h2><dl className="warr">{[['Compressor', m.warranty.compressor], ['Controller (PCB)', m.warranty.pcb], ['Whole machine', m.warranty.machine]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v?.replace('Years', 'years').replace('Year', 'year')}</dd></div>)}</dl></div></section>}
    </>
  );
}
