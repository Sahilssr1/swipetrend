'use client';
import { useState, type CSSProperties } from 'react';
import Counter from '@/components/reactbits/Counter';
import '@/components/home/home.css';
const modes = ['Cool', 'Dry', 'Fan'] as const;
/** An illustration of remote control, not a copy of the app's real interface. */
export function PhoneDemo() {
  const [t, setT] = useState(24); const [on, setOn] = useState(true); const [mode, setMode] = useState<(typeof modes)[number]>('Cool');
  return (
    <div className={`ph ${on ? '' : 'ph__off'}`} role="group" aria-label="Phone remote illustration" style={{ '--h': Math.min(1, Math.max(0, (t - 20) / 10)) } as CSSProperties}>
      <div className="ph__s">
        <div className="ph__top"><span>Living room</span><span>{on ? mode : 'Off'}</span></div>
        <div><div className="ph__t"><Counter value={t} suffix="°" fontSize="1em" motionBlur={false} fade={0.05} /></div><p className="ph__cap" aria-live="polite">{on ? 'Illustration: tap to try' : 'Switched off from the sofa'}</p></div>
        <div>
          <div className="ph__pm"><button disabled={!on || t <= 16} onClick={() => setT(t - 1)} aria-label="Cooler">Cooler</button><button disabled={!on || t >= 30} onClick={() => setT(t + 1)} aria-label="Warmer">Warmer</button></div>
          <div className="ph__modes" style={{ marginTop: '.6rem' }}>{modes.map(m => <button key={m} disabled={!on} aria-pressed={on && m === mode} onClick={() => setMode(m)}>{m}</button>)}</div>
          <button className="ph__pow" aria-pressed={!on} onClick={() => setOn(!on)}>{on ? 'Turn off' : 'Turn on'}</button>
        </div>
      </div>
    </div>
  );
}
