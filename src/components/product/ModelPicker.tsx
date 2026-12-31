'use client';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { familyById, isCassette, isWindow, models, type Model } from '@/data/catalog';
import { modelImage } from '@/lib/look';
import { MAX, useCompare } from '@/lib/compare';
import { tons } from '@/lib/format';
const KINDS: [string, (m: Model) => boolean][] = [['All', () => true], ['Split', m => !isWindow(m) && !isCassette(m)], ['Window', isWindow], ['Ceiling cassette', isCassette], ['Hot & cold', m => m.features.includes('hotcold')]];
const SIZES: [string, (t: number) => boolean][] = [['Any size', () => true], ['1 ton', t => t < 1.4], ['1.5 ton', t => t >= 1.4 && t < 1.7], ['1.8 to 2 ton', t => t >= 1.7 && t <= 2.2], ['3 ton and up', t => t > 2.2]];
/** Choose ACs to compare from pictures, with search, type and size. */
export function ModelPicker({ open, onClose }: { open: boolean; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null); const { ids, has, toggle, full } = useCompare(); const [q, setQ] = useState(''); const [k, setK] = useState(0); const [s, setS] = useState(0);
  useEffect(() => { const d = box.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  const list = useMemo(() => { const w = q.trim().toLowerCase().split(/\s+/).filter(Boolean); return models.filter(m => KINDS[k][1](m) && SIZES[s][1](m.tons) && w.every(x => `${m.name} ${m.code} ${familyById(m.family)?.name} ${m.stars} star ${m.tons} ton`.toLowerCase().includes(x))); }, [q, k, s]);
  const chips = (L: [string, unknown][], v: number, set: (n: number) => void, name: string) => <div className="pk__chips" role="group" aria-label={name}>{L.map(([l], i) => <button key={l} type="button" aria-pressed={i === v} onClick={() => set(i)}>{l}</button>)}</div>;
  return (
    <dialog ref={box} className="pk" aria-labelledby="pk-h" onClose={onClose} onClick={e => { if (e.target === box.current) onClose(); }}>
      <div className="pk__in">
        <div className="pk__top"><h2 id="pk-h" className="d3">Choose ACs to compare</h2><button type="button" className="pk__x" onClick={onClose} aria-label="Close">×</button></div>
        <input className="input" type="search" placeholder="Search by name, like Yoshi" aria-label="Search ACs" value={q} onChange={e => setQ(e.target.value)} />
        {chips(KINDS, k, setK, 'Type')}{chips(SIZES, s, setS, 'Size')}
        <ul className="pk__list" data-lenis-prevent>{list.map(m => { const on = has(m.id); return <li key={m.id}><button type="button" aria-pressed={on} disabled={!on && full} onClick={() => toggle(m.id)}><Image src={modelImage(m)} alt="" sizes="6rem" /><span><b>{m.name}</b><span>{tons(m.tons)}, {m.stars} star</span><span className="num">{m.code}</span></span><i>{on ? 'Added' : 'Add'}</i></button></li>; })}{!list.length && <li className="pk__none">No AC matches that. Try another size or type.</li>}</ul>
        <div className="pk__foot"><p role="status">{full ? `That’s ${MAX}, the most you can compare. Tap one to take it out.` : `${ids.length} chosen, up to ${MAX}`}</p><button type="button" className="btn btn--brand" onClick={onClose}>{ids.length > 1 ? `Compare ${ids.length} ACs` : 'Done'}</button></div>
      </div>
    </dialog>
  );
}
