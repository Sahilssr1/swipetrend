'use client';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState } from 'react';
import { Safe3D } from '@/components/three/Safe3D';
import type { PartId } from '@/components/three/Parts';
import { useReducedMotion, useWebGL } from '@/lib/hooks';
import { scenes } from '@/media';
import './explode.css';
const Parts = dynamic(() => import('@/components/three/Parts'), { ssr: false });
const parts = [
  { id: 'chassis', name: 'Chassis', x: 27, y: 27, body: '780, 950 or 1050 mm wide. The width decides how far the air travels.' },
  { id: 'fan', name: 'Wave Blade fan', x: 21.5, y: 54, body: 'A long cylinder of blades that draws air through the coil and pushes it out of the louvre.' },
  { id: 'coil', name: 'Coil', x: 45.5, y: 31, body: 'Copper tubes run through aluminium fins. Refrigerant inside takes heat from the air passing over them. This is the part iceClean washes.' },
  { id: 'filter', name: 'SuperFine mesh filter', x: 69, y: 34, body: 'Catches dust before it reaches the coil. It lifts out so you can rinse it.' },
  { id: 'panel', name: 'Front panel', x: 82, y: 57, body: 'White, Magnum Grey, Brushed Silver or Marble, depending on the family.' },
  { id: 'louvre', name: 'Louvre', x: 42, y: 92, body: 'Swings up and down while vanes behind it turn left and right.' },
];
const names = Object.fromEntries(parts.map(p => [p.id, p.name])) as Record<PartId, string>;
/** The AC taken apart: a picture at first, then a live model to turn, open and take pieces out of. */
export function Explode() {
  const [i, setI] = useState(2); const gl = useWebGL(); const still = useReducedMotion(); const [ready, setReady] = useState(false); const [failed, setFailed] = useState(false); const [open, setOpen] = useState(1); const [solo, setSolo] = useState(false);
  const onReady = useCallback(() => setReady(true), []); const onFail = useCallback(() => setFailed(true), []); const onPick = useCallback((id: PartId) => { setI(parts.findIndex(p => p.id === id)); }, []); const [idle, setIdle] = useState(false); const live = gl && !failed && idle;
  useEffect(() => {
    let id = 0, t = 0; const go = () => setIdle(true); const rest = () => { clearTimeout(t); t = window.setTimeout(() => { if ('requestIdleCallback' in window) id = window.requestIdleCallback(go, { timeout: 2500 }); else go(); }, 900); };
    rest(); window.addEventListener('scroll', rest, { passive: true }); return () => { clearTimeout(t); window.removeEventListener('scroll', rest); if (id) window.cancelIdleCallback(id); };
  }, []);
  return (
    <div className="xp">
      <div className="xp__img" data-live={(live && ready) || undefined}>
        {!(live && ready) && <><Image src={scenes.explode} alt="Exploded view of a split AC indoor unit: chassis, fan, coil, filter, front panel and louvre" sizes="(max-width: 900px) 95vw, 72rem" priority />
          {!gl && parts.map((p, k) => <button key={p.id} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-pressed={k === i} onClick={() => setI(k)}><i /><span>{p.name}</span></button>)}</>}
        {live && <div className="xp3"><Safe3D onFail={onFail}><Parts open={open} part={parts[i].id as PartId} solo={solo} still={still} names={names} onPick={onPick} onReady={onReady} /></Safe3D></div>}
      </div>
      {live && ready && <div className="xp__ctl">
        <label className="xp__range"><span>Closed</span><input type="range" min={0} max={1} step={0.01} value={open} disabled={solo} onChange={e => setOpen(Number(e.target.value))} aria-label="Take the AC apart" /><span>Open</span></label>
        <div className="xp__parts" role="group" aria-label="Parts">{parts.map((p, k) => <button key={p.id} type="button" aria-pressed={k === i} onClick={() => setI(k)}>{p.name}</button>)}</div>
        <button type="button" className="btn btn--sm" aria-pressed={solo} onClick={() => setSolo(!solo)}>{solo ? 'Show the whole AC' : `Show only the ${parts[i].name === 'Wave Blade fan' ? 'fan' : parts[i].id === 'filter' ? 'filter' : parts[i].name.toLowerCase()}`}</button>
      </div>}
      <p className="xp__cap" aria-live="polite"><b>{parts[i].name}.</b> {parts[i].body}{live && ready && <span className="muted small xp__tip">Drag the AC to turn it.</span>}</p>
    </div>
  );
}
