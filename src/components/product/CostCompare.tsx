'use client';
import { useId, useState, type CSSProperties } from 'react';
import Counter from '@/components/reactbits/Counter';
import { modelById, type Model } from '@/data/catalog';
import { inr, num } from '@/lib/format';
import { Ref } from '@/components/ui';
import './cost.css';
import { Words } from '@/components/ui/Words';

/** Yearly running cost from the published BEE energy figure and the visitor's own tariff. */
export function CostCompare({ ids, labels, note, title, lead }: { ids: string[]; labels?: string[]; note: number; title: string; lead: string }) {
  const [rate, setRate] = useState(8);
  const id = useId();
  const rows = ids.map(modelById).filter((m): m is Model => !!m);
  const max = Math.max(...rows.map(m => m.kwh));
  const worst = rows.reduce((a, b) => (b.kwh > a.kwh ? b : a)), best = rows.reduce((a, b) => (b.kwh < a.kwh ? b : a));
  const saving = Math.round((worst.kwh - best.kwh) * rate);
  return (
    <div className="cost">
      <div className="cost__side">
        <h2 className="d2"><Words>{title}</Words></h2>
        <p className="lead">{lead}<Ref n={note} /></p>
        <div className="field cost__rate">
          <label htmlFor={id}>Your electricity rate: <span className="num">₹{rate.toFixed(1)}</span> a unit</label>
          <input id={id} className="slider" type="range" min={3} max={15} step={0.5} value={rate} onChange={e => setRate(+e.target.value)} aria-valuetext={`${rate} rupees per unit`} style={{ '--k': (rate - 3) / 12 } as CSSProperties} />
        </div>
      </div>
      <div className="cost__chart">
        <ul>
          {rows.map((m, i) => (
            <li key={m.id} data-best={m === best || undefined}>
              <div className="cost__name"><b>{labels?.[i] ?? m.name}</b><span className="muted">{m.stars} star, {num(m.kwh)} units a year</span></div>
              <span className="cost__v num">{inr(m.kwh * rate)}</span>
              <div className="cost__bar"><i style={{ width: `${(m.kwh / max) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
        {rows.length > 1 && <p className="cost__save" aria-live="polite">{labels?.[rows.indexOf(best)] ?? best.name} costs <b className="num">₹<Counter value={saving} locale="en-IN" fontSize="1em" motionBlur={false} fade={0.05} /></b> less to run each year.</p>}
      </div>
    </div>
  );
}
