'use client';
import { useState, type CSSProperties } from 'react';
import Counter from '@/components/reactbits/Counter';
import { isCassette, models, throwOf, type Model } from '@/data/catalog';
import { num, tons } from '@/lib/format';
import { Btn, Ref } from '@/components/ui';
import { ProductCard } from './ProductCard';
import { Words } from '@/components/ui/Words';

/** Shizuka’s size isn’t in the catalogue; the plan draws it like Hitachi’s other window unit. */
const WINDOW = [660, 430, 660];
const FACTORS = ['Top floor or a roof in full sun', 'Large west or south-facing windows', 'Ceiling higher than 10 ft', 'Usually more than four people', 'Open to a kitchen'];

/** Smallest rated capacity that covers the need, best efficiency first. Ceiling cassettes only appear once no wall or window unit is large enough. */
function suggest(btu: number): Model[] {
  const enough = models.filter(m => m.btu >= btu * 0.98);
  const home = enough.filter(m => !isCassette(m));
  const fits = (home.length ? home : enough).sort((a, b) => a.btu - b.btu);
  if (!fits.length) return [];
  const limit = fits[0].btu * 1.12; const out: Model[] = [];
  for (const m of fits.filter(x => x.btu <= limit).sort((a, b) => b.iseer - a.iseer || a.btu - b.btu)) if (!out.some(o => o.family === m.family && o.stars === m.stars)) out.push(m);
  return out.slice(0, 3);
}
export function SizeFinder() {
  const [w, setW] = useState(12); const [l, setL] = useState(15); const [f, setF] = useState<string[]>([]);
  const area = w * l, btu = area * 120; const picks = suggest(btu); const top = picks[0];
  const S = 300 / 26; const W = l * S, H = w * S; const x = (340 - W) / 2, y = (330 - H) / 2;
  const reach = top && throwOf(top) ? throwOf(top)! * 3.281 : 0; const uw = top ? ((top.dims ?? WINDOW)[0] / 304.8) * S : 0;
  const cassette = !!top && isCassette(top);
  const slider = (id: string, label: string, v: number, set: (n: number) => void, min: number, max: number) => (
    <div className="field"><label htmlFor={id}>{label}: <span className="num">{v} ft</span> <span className="muted">({num(v * 0.3048, 1)} m)</span></label><input id={id} className="slider" type="range" min={min} max={max} value={v} aria-valuetext={`${v} feet`} onChange={e => set(+e.target.value)} style={{ '--k': (v - min) / (max - min) } as CSSProperties} /></div>
  );
  return (
    <>
      <div className="wrap finder">
        <div className="room">
          <svg viewBox="-10 0 385 340" role="img" aria-label={`Room plan, ${l} by ${w} feet, drawn to scale`}>
            <defs><linearGradient id="air" x1="0" x2="1"><stop stopColor="#9dbfce" stopOpacity=".95" /><stop offset="1" stopColor="#9dbfce" stopOpacity="0" /></linearGradient><clipPath id="rm"><rect x={x} y={y} width={W} height={H} /></clipPath></defs>
            <rect x={x} y={y} width={W} height={H} fill="#fbfcfc" stroke="#12171a" strokeWidth="4" />
            <g clipPath="url(#rm)">{cassette ? <circle cx={170} cy={165} r={Math.max(W, H) * 0.62} fill="#9dbfce" opacity=".45" /> : top && <path d={`M${x} ${165 - uw / 2} L${x + Math.max(W, reach * S)} ${165 - H * 0.75} V${165 + H * 0.75} L${x} ${165 + uw / 2}Z`} fill="url(#air)" />}</g>
            {top && (cassette ? <rect x={170 - uw / 2} y={165 - uw / 2} width={uw} height={uw} rx="2" fill="#12171a" /> : <rect x={x} y={165 - uw / 2} width={((top.dims ?? WINDOW)[2] / 304.8) * S + 2} height={uw} rx="1.5" fill="#1a1a1a" />)}
            <g fill="none" stroke="#12171a" strokeOpacity=".4" strokeWidth="1.5"><rect x={x + W - 6.5 * S - 3} y={165 - 2.5 * S} width={6.5 * S} height={5 * S} rx="4" /><rect x={x + W - 1.7 * S - 3} y={165 - 2.1 * S} width={1.2 * S} height={2 * S} rx="3" /><rect x={x + W - 1.7 * S - 3} y={165 + 0.1 * S} width={1.2 * S} height={2 * S} rx="3" /></g>
            <text x="170" y={y + H + 20} textAnchor="middle">{l} ft</text><text x={x + W + 10} y="165" textAnchor="start" dy="5">{w} ft</text>
          </svg>
          <p className="small muted">Plan view, to scale, with a 5 × 6.5 ft bed. {top && !cassette ? 'The solid mark is the AC on the wall.' : top ? 'The dark square is the ceiling cassette.' : ''}</p>
        </div>
        <div className="finder__ctl">
          {slider('len', 'Length', l, setL, 8, 26)}{slider('wid', 'Width', w, setW, 7, 24)}
          <div className="finder__out" aria-live="polite">
            <div><b><Counter value={btu} locale="en-IN" fontSize="1em" motionBlur={false} fade={0.04} /></b>BTU/h for {num(area)} sq ft<Ref n={1} /></div>
            <div><b>{top ? top.tons : '2+'}</b>{top ? 'ton size class' : 'units, or a central system'}</div>
          </div>
          <fieldset className="pick"><legend>Does any of this apply?</legend><div className="chips">{FACTORS.map(x => <label key={x} className="chip"><input type="checkbox" className="sr" checked={f.includes(x)} onChange={() => setF(f.includes(x) ? f.filter(y => y !== x) : [...f, x])} /><span>{x}</span></label>)}</div></fieldset>
          <p aria-live="polite" className={f.length ? '' : 'muted'}>{f.length ? 'These add heat that floor area alone can’t show. Ask us whether to go one size up.' : 'The rule covers floor area only. Tick anything that adds heat.'}</p>
        </div>
      </div>
      <div className="wrap" style={{ paddingTop: 'clamp(3.5rem,7vw,6.5rem)' }}>
        {picks.length ? (<><div className="head-row"><h2 className="d2"><Words>Models that cover it</Words></h2><p className="lead">The smallest rated capacity that meets {num(btu)} BTU/h, most efficient first.</p></div><div className="grid">{picks.map(m => <ProductCard key={m.id} m={m} />)}</div><p className="small muted" style={{ marginTop: '1rem' }}>{tons(top.tons)} is the nominal class from the model number; rated output is {num(top.btu)} BTU/h.</p></>)
          : (<div className="empty"><h2 className="d3">That’s bigger than one of these units can cover.</h2><p className="muted">{num(btu)} BTU/h needs several units, a ducted system or VRF. We can plan it with you.</p><div className="btns"><Btn href="/business">Systems for large spaces</Btn><Btn href="/contact?topic=business" variant="line">Ask about a project</Btn></div></div>)}
      </div>
    </>
  );
}
