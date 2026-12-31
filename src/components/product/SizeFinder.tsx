'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Counter from '@/components/reactbits/Counter';
import { isCassette, models, throwOf, type Model } from '@/data/catalog';
import { site } from '@/data/site';
import { modelImage } from '@/lib/look';
import { inr, num, tons } from '@/lib/format';
import { Btn, Ref, Stars } from '@/components/ui';
import './size.css';

/** Shizuka’s size isn’t in the catalogue; the plan draws it like Hitachi’s other window unit. */
const WINDOW = [660, 430, 660];
const ROOMS: [string, number, number][] = [['Small bedroom', 10, 10], ['Bedroom', 12, 10], ['Large bedroom', 14, 12], ['Living room', 16, 12], ['Shop or office', 22, 16]];
const FACTORS = ['Top floor or roof in full sun', 'Big west or south windows', 'Ceiling above 10 ft', 'Often more than four people', 'Open to a kitchen'];
const RATE = 8;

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
/** The next size that makes a real difference: 1.5 goes to 1.8, not 1.6. Nothing when the jump would be far too big (2 to 3 ton). */
const above = (m: Model) => { const next = models.filter(x => x.tons > m.tons + 0.19 && x.btu < m.btu * 1.5).sort((a, b) => a.tons - b.tons || a.btu - b.btu)[0]; return next ? suggest(next.btu) : []; };

/** The room from above, to scale, drawn as large as the space allows. */
function Plan({ l, w, top }: { l: number; w: number; top?: Model }) {
  const S = Math.min(330 / l, 230 / w), W = l * S, H = w * S, x = 14, y = 10, cy = y + H / 2, cx = x + W / 2; const d = top?.dims ?? WINDOW; const uw = (d[0] / 304.8) * S; const cas = !!top && isCassette(top); const reach = top && throwOf(top) ? throwOf(top)! * 3.281 * S : W;
  return (
    <svg className="sz__plan" viewBox={`0 0 ${W + 72} ${H + 46}`} role="img" aria-label={`Room plan, ${l} by ${w} feet, drawn to scale with a bed`}>
      <defs><linearGradient id="air" x1="0" x2="1"><stop stopColor="#a9cfe0" /><stop offset="1" stopColor="#a9cfe0" stopOpacity=".12" /></linearGradient><clipPath id="rm"><rect x={x} y={y} width={W} height={H} /></clipPath></defs>
      <rect x={x} y={y} width={W} height={H} fill="#fff" stroke="#1a1a1a" strokeWidth="5" />
      <g clipPath="url(#rm)">{cas ? <circle cx={cx} cy={cy} r={Math.max(W, H) * 0.62} fill="#a9cfe0" opacity=".55" /> : top && <path d={`M${x} ${cy - uw / 2} L${x + Math.max(W, reach)} ${cy - H * 0.75} V${cy + H * 0.75} L${x} ${cy + uw / 2}Z`} fill="url(#air)" />}</g>
      <g fill="#fff" stroke="#1a1a1a" strokeOpacity=".45" strokeWidth="1.6"><rect x={x + W - 6.5 * S - 5} y={cy - 2.5 * S} width={6.5 * S} height={5 * S} rx="5" /><rect x={x + W - 1.7 * S - 5} y={cy - 2.1 * S} width={1.2 * S} height={2 * S} rx="3" /><rect x={x + W - 1.7 * S - 5} y={cy + 0.1 * S} width={1.2 * S} height={2 * S} rx="3" /></g>
      {top && (cas ? <rect x={cx - uw / 2} y={cy - uw / 2} width={uw} height={uw} rx="3" fill="#b3142b" /> : <rect x={x} y={cy - uw / 2} width={(d[2] / 304.8) * S + 3} height={uw} rx="2" fill="#b3142b" />)}
      <text x={cx} y={y + H + 28} textAnchor="middle">{l} ft</text><text x={x + W + 12} y={cy + 6}>{w} ft</text>
    </svg>
  );
}
export function SizeFinder() {
  const [w, setW] = useState(12); const [l, setL] = useState(14); const [f, setF] = useState<string[]>([]); const [bigger, setBigger] = useState(false); const out = useRef<HTMLDivElement>(null); const [seen, setSeen] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0.25 }); io.observe(out.current!); return () => io.disconnect(); }, []);
  const area = w * l, btu = area * 120; const base = suggest(btu), top = base[0]; const up = top ? above(top) : []; const hot = f.length > 0 && up.length > 0; const picks = hot && bigger ? up : base; const lowest = Math.min(...picks.map(m => m.kwh)); const mixed = new Set(picks.map(m => m.kwh)).size > 1;
  const set = (a: number, b: number) => { setL(a); setW(b); };
  const ask = `https://wa.me/${site.whatsappId}?text=${encodeURIComponent(`Hello, I need an AC for a room of ${l} × ${w} ft (${num(area)} sq ft).${f.length ? `\nAbout the room: ${f.map(x => x.toLowerCase()).join(', ')}.` : ''}\nYour website suggests ${top ? `${tons(top.tons)}${hot ? `, or ${tons(up[0].tons)} because of the extra heat` : ''}` : 'a system for a larger space'}. What do you advise, and what is the price today?`)}`;
  const side = (id: string, label: string, v: number, to: (n: number) => void, min: number, max: number) => (
    <div className="sz__side"><label htmlFor={id}>{label}</label><div className="sz__num"><button type="button" onClick={() => to(Math.max(min, v - 1))} disabled={v <= min} aria-label={`${label}: 1 foot less`}>−</button><output htmlFor={id}><b className="num">{v}</b> ft<small>{num(v * 0.3048, 1)} m</small></output><button type="button" onClick={() => to(Math.min(max, v + 1))} disabled={v >= max} aria-label={`${label}: 1 foot more`}>+</button></div>
      <input id={id} className="slider" type="range" min={min} max={max} value={v} aria-valuetext={`${v} feet`} onChange={e => to(+e.target.value)} style={{ '--k': (v - min) / (max - min) } as CSSProperties} /></div>
  );
  return (
    <>
      <div className="wrap sz">
        <div className="sz__steps">
          <fieldset className="sz__step"><legend><i>1</i>Which room is it?</legend><div className="sz__rooms">{ROOMS.map(([n, a, b]) => <button key={n} type="button" aria-pressed={l === a && w === b} onClick={() => set(a, b)}><b>{n}</b><span>about {a} × {b} ft</span></button>)}</div></fieldset>
          <fieldset className="sz__step"><legend><i>2</i>Set the exact size</legend><div className="sz__sides">{side('len', 'Length', l, setL, 8, 26)}{side('wid', 'Width', w, setW, 7, 24)}</div><p className="small muted">No tape? One big step is about 2.5 ft.</p></fieldset>
          <fieldset className="sz__step"><legend><i>3</i>Does the room get extra heat?</legend><div className="chips">{FACTORS.map(x => <label key={x} className="chip"><input type="checkbox" className="sr" checked={f.includes(x)} onChange={() => { const n = f.includes(x) ? f.filter(y => y !== x) : [...f, x]; setF(n); setBigger(n.length > 0); }} /><span>{x}</span></label>)}</div><p className="small muted">Tick any that fit, or leave them all empty.</p></fieldset>
        </div>
        <div className="sz__out" ref={out} id="result">
          <div className="sz__ans" aria-live="polite">
            {top ? <><p>For {num(area)} sq ft you need about</p><p className="sz__ton"><b>{(hot && bigger ? up[0] : top).tons}</b> ton</p>{hot ? <p className="sz__why">{bigger ? <>One size up from {tons(top.tons)}, because of the extra heat. <button type="button" className="link" onClick={() => setBigger(false)}>Show {tons(top.tons)}</button></> : <>The room gets extra heat, so consider {tons(up[0].tons)}. <button type="button" className="link" onClick={() => setBigger(true)}>Show {tons(up[0].tons)}</button></>}</p> : <p className="sz__why">{isCassette(top) ? 'More than one wall AC can cool. Choose a ceiling cassette like these, or ask us about using two smaller ACs.' : f.length ? 'The room gets extra heat, so talk to us before you choose. It may need two ACs.' : 'Enough to cool the room without paying for more than you use.'}</p>}</>
              : <><p>For {num(area)} sq ft</p><p className="sz__ton sz__ton--s"><b>One AC isn’t enough</b></p><p className="sz__why">This room needs several units, or a ducted or VRF system. We can plan it with you.</p></>}
          </div>
          <Plan l={l} w={w} top={hot && bigger ? up[0] : top} />
          <div className="sz__foot"><Btn href={ask} variant="brand">Check it with us on WhatsApp</Btn><p className="small">Worked out as <Counter value={btu} locale="en-IN" fontSize="1em" motionBlur={false} fade={0.04} /> BTU/h, by Hitachi’s own rule.<Ref n={1} /> We confirm it on site.</p></div>
        </div>
        <a className="sz__bar" href="#models" data-off={seen || undefined}><span>{top ? <>You need about <b>{(hot && bigger ? up[0] : top).tons} ton</b></> : <b>One AC isn’t enough</b>}</span><i>See ACs</i></a>
      </div>
      <section className="wrap sz__models" id="models" aria-labelledby="mod">
        {picks.length ? <>
          <div className="head-row"><h2 id="mod" className="d2">ACs that fit this room</h2><p className="lead">Our three best matches, most efficient first.</p></div>
          <ul>{picks.map(m => <li key={m.id}>
            <Link href={`/air-conditioners/${m.family}?model=${m.id}`}><span className="sz__img"><Image src={modelImage(m)} alt="" sizes="(max-width: 700px) 40vw, 24rem" /></span><span className="sz__txt"><b>{m.name}</b><span className="sz__st"><Stars n={m.stars} /> {tons(m.tons)}</span><span>Costs about <b className="num">{inr(m.kwh * RATE)}</b> a year to run<sup>2</sup></span>{mixed && m.kwh === lowest && <em>Lowest running cost</em>}</span></Link>
            <Btn href={`/contact?topic=quote&model=${m.id}`} variant="line" small>Ask the price<span className="sr"> of {m.name}</span></Btn></li>)}</ul>
          <div className="btns"><Btn href={`/compare?models=${picks.map(m => m.id).join(',')}`}>Compare {picks.length === 1 ? 'it with others' : `these ${picks.length}`}</Btn><Btn href="/air-conditioners" variant="line">See all ACs</Btn></div>
          <p className="small muted">Running cost uses ₹{RATE} a unit. Your own rate may differ.</p>
        </> : <div className="empty"><h2 id="mod" className="d3">Let’s plan this one together.</h2><p className="muted">Send us the size and a photo. We’ll suggest the right system.</p><div className="btns"><Btn href="/business">Systems for large spaces</Btn><Btn href="/contact?topic=business" variant="line">Ask about a project</Btn></div></div>}
      </section>
    </>
  );
}
