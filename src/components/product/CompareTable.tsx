'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { families, featureInfo, isWindow, modelById, models, modelsOf, throwOf, type Feature, type Model } from '@/data/catalog';
import { modelImage } from '@/lib/look';
import { num, tons } from '@/lib/format';
import { MAX, useCompare } from '@/lib/compare';
import { Btn, Stars } from '@/components/ui';

type Row = { label: string; get: (m: Model) => React.ReactNode; key: (m: Model) => string | number; best?: 'min' | 'max'; per?: boolean };
const NP = 'Not published';
const ROWS: Row[] = [
  { label: 'Size class', get: m => tons(m.tons), key: m => m.tons },
  { label: 'BEE rating', get: m => <Stars n={m.stars} />, key: m => m.stars, best: 'max' },
  { label: 'Rated cooling', get: m => `${num(m.watts)} W`, key: m => m.watts },
  { label: 'Heating', get: m => (m.heatWatts ? `${num(m.heatWatts)} W` : 'Cooling only'), key: m => m.heatWatts ?? 0 },
  { label: 'ISEER', get: m => m.iseer, key: m => m.iseer, best: 'max' },
  { label: 'Energy a year', get: m => `${num(m.kwh)} units`, key: m => m.kwh, best: 'min' },
  { label: 'Sound level', get: m => (m.db ? `${m.db} dB(A)` : NP), key: m => m.db ?? NP, best: 'min' },
  { label: 'Airflow', get: m => (m.cfm ? `${num(m.cfm)} CFM` : NP), key: m => m.cfm ?? NP, best: 'max' },
  { label: 'Air throw', get: m => (throwOf(m) ? `${throwOf(m)} m` : 'Not published'), key: m => throwOf(m) ?? 0 },
  { label: 'Rated power input', get: m => (m.inputW ? `${num(m.inputW)} W` : NP), key: m => m.inputW ?? NP, best: 'min' },
  { label: 'Compressor', get: m => m.compressor ?? NP, key: m => m.compressor ?? NP },
  { label: 'Refrigerant', get: m => m.refrigerant ?? NP, key: m => m.refrigerant ?? NP },
  { label: 'Indoor size (W × H × D)', get: m => (m.dims ? `${m.dims.join(' × ')} mm` : NP), key: m => m.dims?.join() ?? NP },
  { label: 'Outdoor size (W × H × D)', get: m => (m.odu ? `${m.odu.join(' × ')} mm` : isWindow(m) ? 'Single unit' : NP), key: m => m.odu?.join() ?? '' },
  { label: 'Compressor warranty', get: m => m.warranty.compressor ?? 'Not published', key: m => m.warranty.compressor ?? '' },
];

export function CompareTable() {
  const { ids, toggle, set, clear, full } = useCompare();
  const shared = useSearchParams().get('models');
  const [diff, setDiff] = useState(false); const [copied, setCopied] = useState(false);
  useEffect(() => { if (shared) { set([...new Set(shared.split(','))].filter(modelById).slice(0, MAX)); window.history.replaceState(null, '', '/compare'); } }, [shared, set]);
  const ms = ids.map(modelById).filter((m): m is Model => !!m);
  const same = (r: Row) => ms.length > 1 && new Set(ms.map(r.key)).size === 1;
  const feats = (Object.keys(featureInfo) as Feature[]).filter(f => ms.some(m => m.features.includes(f)));
  const copy = async () => { try { await navigator.clipboard.writeText(`${window.location.origin}/compare?models=${ids.join(',')}`); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } };
  return (
    <>
      <div className="cmp__add">
        <div className="field"><label htmlFor="add">Add a model</label>
          <select id="add" className="input" value="" disabled={full} onChange={e => e.target.value && toggle(e.target.value)}>
            <option value="">{full ? `Remove one to add another (up to ${MAX})` : 'Choose a model'}</option>
            {families.map(f => <optgroup key={f.id} label={f.name}>{modelsOf(f.id).filter(m => !ids.includes(m.id)).map(m => <option key={m.id} value={m.id}>{m.name}, {m.stars} star, {tons(m.tons)} ({m.code})</option>)}</optgroup>)}
          </select>
        </div>
        {ms.length > 0 && <div className="btns"><button className="btn btn--line" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button><button className="btn btn--line" onClick={clear}>Clear</button></div>}
      </div>
      {ms.length === 0 ? (
        <div className="empty"><h2 className="d3">Nothing to compare yet.</h2><p className="muted">Pick models above, or start with a common question.</p>
          <div className="btns"><button className="btn" onClick={() => set(['d318pcd3bs1', 'v518pcdibt1'])}>3 star or 5 star?</button><button className="btn" onClick={() => set(['b318pcaiba1', 'd318pcd3bs1'])}>Fixed speed or inverter?</button><button className="btn" onClick={() => set(['x518pcdigm', 'v518pcdibt1'])}>Signature or Toushi+?</button><Btn href="/air-conditioners" variant="line">Browse {models.length} models</Btn></div></div>
      ) : (
        <>
          {ms.length > 1 && <label className="chip" style={{ display: 'inline-block', marginBottom: '1.5rem' }}><input type="checkbox" className="sr" checked={diff} onChange={e => setDiff(e.target.checked)} /><span>Show differences only</span></label>}
          <div className="table-wrap" data-lenis-prevent-horizontal tabIndex={0} role="region" aria-label="Comparison table">
            <table className="cmp" style={{ minWidth: `${10 + ms.length * 14}rem` }}>
              <thead><tr><th scope="col"><span className="sr">Specification</span></th>{ms.map(m => <th key={m.id} scope="col"><Link href={`/air-conditioners/${m.family}?model=${m.id}`} style={{ textDecoration: 'none' }}><Image src={modelImage(m)} alt="" sizes="16rem" /><b>{m.name}</b><span className="small muted num">{m.code}</span></Link><br /><button className="link small" style={{ minHeight: '2.4rem' }} onClick={() => toggle(m.id)}>Remove<span className="sr"> {m.code}</span></button></th>)}</tr></thead>
              <tbody>
                {ROWS.filter(r => !diff || !same(r)).map(r => { const vals = ms.map(m => Number(r.key(m))); const known = vals.filter(v => !Number.isNaN(v)); const top = r.best && !same(r) && known.length > 1 ? Math[r.best](...known) : undefined; return <tr key={r.label} data-same={same(r) || undefined}><th scope="row">{r.label}</th>{ms.map((m, i) => <td key={m.id} data-best={(top !== undefined && vals[i] === top) || undefined}>{r.get(m)}</td>)}</tr>; })}
                {feats.filter(f => !diff || !ms.every(m => m.features.includes(f))).map(f => <tr key={f} data-same={(ms.length > 1 && ms.every(m => m.features.includes(f))) || undefined}><th scope="row">{featureInfo[f].label}</th>{ms.map(m => <td key={m.id}>{m.features.includes(f) ? 'Yes' : <span className="muted">Not listed</span>}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
