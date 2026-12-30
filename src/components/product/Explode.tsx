'use client';
import Image from 'next/image';
import { useState } from 'react';
import { scenes } from '@/media';
import './explode.css';
const parts = [
  { id: 'chassis', name: 'Chassis', x: 27, y: 27, body: '780, 950 or 1050 mm wide. The width decides how far the air travels.' },
  { id: 'fan', name: 'Wave Blade fan', x: 21.5, y: 54, body: 'A long cylinder of blades that draws air through the coil and pushes it out of the louvre.' },
  { id: 'coil', name: 'Coil', x: 45.5, y: 31, body: 'Copper tubes run through aluminium fins. Refrigerant inside takes heat from the air passing over them. This is the part iceClean washes.' },
  { id: 'filter', name: 'SuperFine mesh filter', x: 69, y: 34, body: 'Catches dust before it reaches the coil. It lifts out so you can rinse it.' },
  { id: 'panel', name: 'Front panel', x: 82, y: 57, body: 'White, Magnum Grey, Brushed Silver or Marble, depending on the family.' },
  { id: 'louvre', name: 'Louvre', x: 42, y: 92, body: 'Swings up and down while vanes behind it turn left and right.' },
];
export function Explode() {
  const [i, setI] = useState(2);
  return (
    <div className="xp">
      <div className="xp__img"><Image src={scenes.explode} alt="Exploded view of a split AC indoor unit: chassis, fan, coil, filter, front panel and louvre" sizes="(max-width: 900px) 95vw, 72rem" priority />
        {parts.map((p, k) => <button key={p.id} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-pressed={k === i} onClick={() => setI(k)} onPointerEnter={e => e.pointerType === 'mouse' && setI(k)}><i /><span>{p.name}</span></button>)}
      </div>
      <p className="xp__cap" aria-live="polite"><b>{parts[i].name}.</b> {parts[i].body}</p>
    </div>
  );
}
