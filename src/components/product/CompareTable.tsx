'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { familyById, featureInfo, isWindow, modelById, throwOf, type Feature, type Model } from '@/data/catalog';
import { site } from '@/data/site';
import { modelImage } from '@/lib/look';
import { inr, num, tons } from '@/lib/format';
import { MAX, useCompare } from '@/lib/compare';
import { Btn, Ref, Stars } from '@/components/ui';
import { ModelPicker } from './ModelPicker';
import './compare.css';

type Row = { label: string; help?: string; note?: number; get: (m: Model) => ReactNode; key: (m: Model) => string | number | null; best?: ['min' | 'max', string] };
const room = (m: Model) => Math.floor(m.btu / 120 / 5) * 5;
const main = (rate: number): Row[] => [
  { label: 'Room size', help: 'The largest room it suits, as a guide', note: 3, get: m => <>Up to {room(m)} sq ft</>, key: room },
  { label: 'Electricity cost a year', help: `At ₹${rate.toFixed(1)} a unit`, note: 1, get: m => inr(m.kwh * rate), key: m => m.kwh, best: ['min', 'Lowest'] },
  { label: 'Star rating', help: 'More stars use less power', get: m => <><Stars n={m.stars} /><span className="vs__n" aria-hidden="true">{m.stars} star</span></>, key: m => m.stars, best: ['max', 'Best'] },
  { label: 'Noise indoors', help: 'A lower number is quieter', get: m => (m.db ? `${m.db} dB(A)` : null), key: m => m.db, best: ['min', 'Quietest'] },
  { label: 'Reaches across the room', help: 'How far the air travels', note: 2, get: m => (throwOf(m) ? `${throwOf(m)} m` : null), key: m => throwOf(m) ?? null, best: ['max', 'Farthest'] },
  { label: 'Compressor warranty', get: m => m.warranty.compressor ?? null, key: m => m.warranty.compressor ?? null },
];
const TECH: Row[] = [
  { label: 'Size class', get: m => tons(m.tons), key: m => m.tons },
  { label: 'ISEER', help: 'Cooling for each unit of power', get: m => m.iseer, key: m => m.iseer, best: ['max', 'Best'] },
  { label: 'Units a year', get: m => num(m.kwh), key: m => m.kwh },
  { label: 'Rated cooling', get: m => `${num(m.watts)} W`, key: m => m.watts },
  { label: 'Heating', get: m => (m.heatWatts ? `${num(m.heatWatts)} W` : 'Cooling only'), key: m => m.heatWatts ?? 0 },
  { label: 'Airflow', get: m => (m.cfm ? `${num(m.cfm)} CFM` : null), key: m => m.cfm },
  { label: 'Power input', get: m => (m.inputW ? `${num(m.inputW)} W` : null), key: m => m.inputW },
  { label: 'Compressor', get: m => m.compressor, key: m => m.compressor },
  { label: 'Refrigerant', get: m => m.refrigerant, key: m => m.refrigerant },
  { label: 'Indoor unit', help: 'Width × height × depth, mm', get: m => m.dims?.join(' × ') ?? null, key: m => m.dims?.join() ?? null },
  { label: 'Outdoor unit', help: 'Width × height × depth, mm', get: m => m.odu?.join(' × ') ?? (isWindow(m) ? 'No outdoor unit' : null), key: m => m.odu?.join() ?? (isWindow(m) ? 'one' : null) },
];
const TOP: Feature[] = ['wifi', 'hotcold', 'iceclean', 'hybrid', 'swing4', 'stabfree'];
const STARTS: { q: string; a: string; ids: [string, string] }[] = [
  { q: '3 star or 5 star?', a: 'Two Toushi+ ACs of the same size. See what the stars save.', ids: ['d318pcd3bs1', 'v518pcdibt1'] },
  { q: 'Inverter or not?', a: 'A simple Senpai beside an inverter Toushi+, same size.', ids: ['b318pcaiba1', 'd318pcd3bs1'] },
  { q: 'Signature or Toushi+?', a: 'Is the special finish worth it for you?', ids: ['x518pcdigm', 'v518pcdibt1'] },
];
const list = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);

export function CompareTable() {
  const { ids, toggle, set, clear } = useCompare(); const shared = useSearchParams().get('models');
  const [diff, setDiff] = useState(false); const [copied, setCopied] = useState(false); const [picking, setPicking] = useState(false); const [tech, setTech] = useState(false); const [rate, setRate] = useState(8);
  const close = useCallback(() => setPicking(false), []);
  useEffect(() => { if (shared) { set([...new Set(shared.split(','))].filter(modelById).slice(0, MAX)); window.history.replaceState(null, '', '/compare'); } }, [shared, set]);
  const ms = ids.map(modelById).filter((m): m is Model => !!m); const many = ms.length > 1;
  // Two finishes or sizes can share a name, so add what tells them apart.
  const nm = (m: Model) => (ms.filter(x => x.name === m.name).length > 1 ? `${m.name} (${m.code})` : m.name);
  const link = () => `${window.location.origin}/compare?models=${ids.join(',')}`;
  const copy = async () => { try { await navigator.clipboard.writeText(link()); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } };
  const same = (r: Row) => many && new Set(ms.map(r.key)).size === 1;
  const show = (r: Row) => ms.some(m => r.key(m) !== null) && (!diff || !same(r));
  const line = (r: Row) => {
    const v = ms.map(m => { const k = r.key(m); return typeof k === 'number' ? k : NaN; }), known = v.filter(x => !Number.isNaN(x)); const top = r.best && known.length > 1 && new Set(known).size > 1 ? Math[r.best[0]](...known) : null;
    return <div role="row" className="vs__row" key={r.label} data-same={same(r) || undefined}><div role="rowheader" className="vs__lab"><b>{r.label}{r.note && <Ref n={r.note} />}</b>{r.help && <span>{r.help}</span>}</div>{ms.map((m, i) => <div role="cell" key={m.id} data-best={(top !== null && v[i] === top) || undefined}>{r.get(m) ?? <span className="vs__no">Not given</span>}{top !== null && v[i] === top && <em>{r.best![1]}</em>}</div>)}</div>;
  };
  const all = Object.keys(featureInfo) as Feature[]; const has = (f: Feature) => ms.some(m => m.features.includes(f)) && (!diff || !ms.every(m => m.features.includes(f)));
  const feat = (f: Feature) => <div role="row" className="vs__row" key={f} data-same={(many && ms.every(m => m.features.includes(f))) || undefined}><div role="rowheader" className="vs__lab"><b>{featureInfo[f].label}</b><span>{featureInfo[f].short}</span></div>{ms.map(m => <div role="cell" key={m.id}>{m.features.includes(f) ? <span className="vs__yes"><svg width="13" height="11" viewBox="0 0 13 11" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m1.5 5.8 3.2 3.2 6.8-7.5" /></svg>Yes</span> : <span className="vs__no">Not listed</span>}</div>)}</div>;
  const min = many ? Math.min(...ms.map(m => m.kwh)) : 0, max = many ? Math.max(...ms.map(m => m.kwh)) : 0; const low = ms.filter(m => m.kwh === min); const sizes = new Set(ms.map(m => m.tons)).size > 1;
  const eff = ms.filter(m => m.iseer === Math.max(...ms.map(x => x.iseer))), heat = ms.filter(m => m.heatWatts), quiet = ms.filter(m => m.db), hush = quiet.length > 1 && new Set(quiet.map(m => m.db)).size > 1 ? quiet.filter(m => m.db === Math.min(...quiet.map(x => x.db!))) : [];
  const facts: [string, string, ReactNode][] = !many ? [] : [
    max > min ? ['Cheapest to run', list(low.map(nm)), <>Saves about <b className="num">{inr((max - min) * rate)}</b> a year against the most costly one here.</>] : ['Cost to run', 'The same', <>Each one uses {num(min)} units a year.</>],
    ...(eff.length < ms.length ? [['Most efficient', list(eff.map(nm)), <>The most cooling for each unit of power: ISEER {eff[0].iseer}.</>] as [string, string, ReactNode]] : []),
    ...(hush.length ? [['Quietest indoors', list(hush.map(nm)), <>{hush[0].db} dB(A), among those with a published figure.</>] as [string, string, ReactNode]] : []),
    ...(heat.length && heat.length < ms.length ? [['Heats in winter too', list(heat.map(nm)), <>The others only cool.</>] as [string, string, ReactNode]] : []),
  ];
  const ask = `https://wa.me/${site.whatsappId}?text=${encodeURIComponent(`Hello, please send me today’s prices for:\n${ms.map(m => `- ${m.name} (${m.code})`).join('\n')}`)}`;
  return (
    <>
      <ModelPicker open={picking} onClose={close} />
      <ul className="vs__slots" data-n={ms.length} aria-label="ACs you are comparing">
        {ms.map(m => <li key={m.id} className="vs__slot"><button type="button" className="vs__x" onClick={() => toggle(m.id)} aria-label={`Remove ${m.name} ${m.code}`}>×</button>
          <Link href={`/air-conditioners/${m.family}?model=${m.id}`}><span className="vs__img"><Image src={modelImage(m)} alt="" sizes="(max-width: 760px) 45vw, 20rem" /></span><b>{m.name}</b><span>{tons(m.tons)}, {familyById(m.family)?.kind.toLowerCase()}</span><span className="num">{m.code}</span></Link>
          <Btn href={`/contact?topic=quote&model=${m.id}`} variant="line" small>Ask the price<span className="sr"> of {m.name}</span></Btn></li>)}
        {ms.length < MAX && <li className="vs__slot vs__slot--add"><button type="button" onClick={() => setPicking(true)}><i aria-hidden="true">+</i><b>{ms.length ? 'Add another AC' : 'Add an AC'}</b><span>{ms.length ? `Up to ${MAX}` : 'Choose from pictures'}</span></button></li>}
        {!ms.length && <li className="vs__slot vs__slot--add"><button type="button" onClick={() => setPicking(true)}><i aria-hidden="true">+</i><b>Add a second one</b><span>To see them side by side</span></button></li>}
      </ul>
      {!ms.length ? (
        <section aria-labelledby="st"><h2 id="st" className="d3 vs__h">Or start with a question people often ask</h2><ul className="vs__starts">{STARTS.map(s => <li key={s.q}><button type="button" onClick={() => set([...s.ids])}><span className="vs__pair">{s.ids.map(i => <Image key={i} src={modelImage(modelById(i)!)} alt="" sizes="12rem" />)}</span><b>{s.q}</b><span>{s.a}</span></button></li>)}</ul><p className="vs__help muted">Not sure what size you need? <Link className="link" href="/size-finder">Find your size first</Link></p></section>
      ) : (
        <>
          <div className="vs__bar">
            {many && <label className="chip"><input type="checkbox" className="sr" checked={diff} onChange={e => setDiff(e.target.checked)} /><span>Show only what’s different</span></label>}
            <span className="vs__acts"><button type="button" className="link" onClick={copy}>{copied ? 'Link copied' : 'Copy link to share'}</button><button type="button" className="link" onClick={clear}>Start again</button></span>
          </div>
          {many ? <section className="vs__sum" aria-labelledby="sum"><h2 id="sum" className="d3">In short</h2>
            <ul data-n={facts.length}>{facts.map(([t, who, why]) => <li key={t}><span>{t}</span><b>{who}</b><p>{why}</p></li>)}</ul>
            {sizes && <p className="vs__warn"><b>These are different sizes.</b> A bigger AC uses more power, so pick the size for your room first. <Link className="link" href="/size-finder">Find your size</Link></p>}
            <div className="vs__rate"><label htmlFor="rate">Your electricity rate: <b className="num">₹{rate.toFixed(1)}</b> a unit</label><input id="rate" className="slider" type="range" min={3} max={15} step={0.5} value={rate} onChange={e => setRate(+e.target.value)} aria-valuetext={`${rate} rupees per unit`} style={{ '--k': (rate - 3) / 12 } as CSSProperties} /></div>
          </section> : <p className="vs__one"><b>Add one more AC</b> to see which costs less to run, and what each one does.</p>}
          <div role="table" aria-label="Comparison table" className="vs" style={{ '--n': ms.length } as CSSProperties}>
            <div role="row" className="vs__names"><div role="columnheader" className="vs__lab"><span className="sr">Detail</span></div>{ms.map(m => <div role="columnheader" key={m.id}><Image src={modelImage(m)} alt="" sizes="6rem" /><b>{m.name}</b><span className="sr"> {m.code}</span></div>)}</div>
            <div role="row"><div role="cell" aria-colspan={ms.length + 1}><h3 className="vs__g">What matters most</h3></div></div>{main(rate).filter(show).map(line)}
            {TOP.some(has) && <><div role="row"><div role="cell" aria-colspan={ms.length + 1}><h3 className="vs__g">Useful features</h3></div></div>{TOP.filter(has).map(feat)}</>}
            <div role="row"><div role="cell" aria-colspan={ms.length + 1}><h3 className="vs__g vs__g--btn"><button type="button" aria-expanded={tech} onClick={() => setTech(!tech)}>All technical details<i aria-hidden="true" /></button></h3></div></div>
            {tech && <>{TECH.filter(show).map(line)}{all.filter(f => !TOP.includes(f) && has(f)).map(feat)}</>}
          </div>
          <p className="small muted vs__key">“Not listed” and “Not given” mean Hitachi’s catalogue doesn’t say. Ask us and we’ll check.</p>
          <div className="vs__end"><div><h2 className="d3">{many ? 'Which one costs less overall?' : 'Like this one?'}</h2><p className="muted">Prices change through the season. Send us {many ? 'these models' : 'this model'} and we’ll reply with today’s price{many ? 's' : ''}.</p></div><div className="btns"><Btn href={ask} variant="brand">Get {many ? 'prices' : 'the price'} on WhatsApp</Btn><Btn href="/contact#visit" variant="line">Visit the store</Btn></div></div>
        </>
      )}
    </>
  );
}
