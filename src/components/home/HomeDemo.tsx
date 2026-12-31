'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import shut from '@/media/demo-off.webp';
import open from '@/media/demo-on.webp';
import remote from '@/media/demo-remote.webp';
import wide from '@/media/demo-remote-wide.webp';
import frame from '@/media/demo-phone.webp';
import Counter from '@/components/reactbits/Counter';
import { useReducedMotion, useWebGL } from '@/lib/hooks';
import './home.css';
import './demo.css';
const DemoAir = dynamic(() => import('@/components/three/DemoAir'), { ssr: false });
const modes = ['Cool', 'Dry', 'Fan'] as const; const speeds = ['Low', 'Medium', 'High'] as const;
type Mode = (typeof modes)[number]; type From = 'phone' | 'remote';
const START = 31;
/** Where a part sits on the rendered remote, in mm: on the tall one, then on the wide one used on phones (studio/demo.py). */
const at = (a: number[], b: number[]) => Object.fromEntries([...a.map((v, i) => [`--t${i}`, `${((v + (i < 2 ? 2 : 0)) / (i % 2 ? 117 : 60)) * 100}%`]), ...b.map((v, i) => [`--w${i}`, `${((v + (i < 2 ? 2 : 0)) / (i % 2 ? 36 : 164)) * 100}%`])]) as CSSProperties;
const K = [0, 1, 2, 3, 4].map(i => [44 + i * 22.6, 5, 20, 22]);
/** A phone and a remote that both run the same AC. A demonstration: it doesn't reach a real one, and it isn't the app's real screen. */
export function HomeDemo() {
  const [on, setOn] = useState(true); const [t, setT] = useState(24); const [mode, setMode] = useState<Mode>('Cool'); const [fan, setFan] = useState(1);
  const [room, setRoom] = useState(START); const [last, setLast] = useState<{ from: From; text: string; n: number } | null>(null); const box = useRef<HTMLDivElement>(null); const [seen, setSeen] = useState(false); const [near, setNear] = useState(false); const gl = useWebGL(); const still = useReducedMotion();
  useEffect(() => { const io = new IntersectionObserver(([e]) => { setSeen(e.isIntersecting); if (e.isIntersecting) setNear(true); }, { threshold: 0.15 }); io.observe(box.current!); return () => io.disconnect(); }, []);
  // The room drifts to the set temperature while the AC cools, and warms up again when it doesn't.
  const goal = on && mode !== 'Fan' ? t + (mode === 'Dry' ? 1 : 0) : START;
  useEffect(() => { if (!seen || room === goal) return; const id = setTimeout(() => setRoom(r => r + Math.sign(goal - r)), goal > room ? 1400 : 1300 - fan * 350); return () => clearTimeout(id); }, [seen, room, goal, fan]);
  const say = (from: From, text: string) => setLast(l => ({ from, text, n: (l?.n ?? 0) + 1 }));
  const temp = (from: From, d: number) => { const v = Math.min(30, Math.max(16, t + d)); if (v !== t) { setT(v); say(from, `Set to ${v}°`); } };
  const pick = (from: From, m: Mode) => { setMode(m); say(from, `${m} mode`); };
  const wind = (from: From, f: number) => { setFan(f); say(from, `Fan ${speeds[f].toLowerCase()}`); };
  const power = (from: From) => { setOn(!on); say(from, on ? 'Switched off' : 'Switched on'); };
  return (
    <div ref={box} className="demo" data-on={on || undefined} data-mode={mode} style={{ '--warm': Math.min(1, Math.max(0, (room - 24) / 7)) } as CSSProperties}>
      <div className="demo__room">
        <div className="demo__plate"><Image src={shut} alt="Hitachi split AC on a sunlit wall, 3D illustration" sizes="(max-width: 1100px) 94vw, 44rem" /><Image className="demo__open" src={open} alt="" sizes="(max-width: 1100px) 94vw, 44rem" /></div>
        <div className="demo__ac">
          <span className="demo__led" aria-hidden="true">{on ? (mode === 'Fan' ? 'FAN' : t) : ''}</span><i className="demo__lamp" key={last?.n} />
          <div className="demo__air" aria-hidden="true">{gl && near && <DemoAir flow={[0.5, 0.8, 1.15][fan] * (mode === 'Dry' ? 0.75 : 1)} run={seen && on} still={still} />}</div>
        </div>
        <p className="demo__say" role="status">{last ? <><b>{last.text}</b> from the {last.from}</> : 'Tap the phone or the remote'}</p>
        <div className="demo__temp"><span>Room now</span><b><Counter value={room} suffix="°" fontSize="1em" motionBlur={false} fade={0.05} /></b></div>
        <div className="rem" role="group" aria-label="Remote control">
          {last?.from === 'remote' && <span className="rem__ir" key={last.n} aria-hidden="true"><i /><i /><i /></span>}
          <Image className="rem__tall" src={remote} alt="" sizes="9rem" /><Image className="rem__wide" src={wide} alt="" sizes="92vw" />
          <div className="rem__lcd" aria-hidden="true" style={at([7, 8, 42, 33], [6, 5, 34.5, 22])}><small>{on ? mode : 'Off'}</small><b>{on ? `${t}°` : '--'}</b><small className="rem__bars" data-n={on ? fan + 1 : 0}><i /><i /><i /></small></div>
          <button className="rem__pow" style={at([7, 46, 42, 17], K[0])} aria-pressed={on} onClick={() => power('remote')} aria-label={on ? 'Turn the AC off' : 'Turn the AC on'}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 1.5v6M4.2 3.8a5.4 5.4 0 1 0 7.6 0" /></svg></button>
          <button className="rem__big" style={at([29.5, 67, 19.5, 17], K[2])} disabled={!on || t >= 30} onClick={() => temp('remote', 1)} aria-label="Remote: warmer">+</button><button className="rem__big" style={at([7, 67, 19.5, 17], K[1])} disabled={!on || t <= 16} onClick={() => temp('remote', -1)} aria-label="Remote: cooler">−</button>
          <button style={at([7, 88, 19.5, 17], K[3])} disabled={!on} onClick={() => pick('remote', modes[(modes.indexOf(mode) + 1) % 3])}>Mode</button>
          <button style={at([29.5, 88, 19.5, 17], K[4])} disabled={!on} onClick={() => wind('remote', (fan + 1) % 3)}>Fan</button>
        </div>
      </div>
      <div className="demo__link" aria-hidden="true">{last?.from === 'phone' && <i key={last.n} />}</div>
      <div className={`ph ${on ? '' : 'ph__off'}`} role="group" aria-label="Phone remote illustration" style={{ '--h': Math.min(1, Math.max(0, (t - 24) / 6)) } as CSSProperties}>
        <Image className="ph__frame" src={frame} alt="" sizes="20rem" />
        <div className="ph__s">
          <div className="ph__top"><span>Living room</span><span className="ph__net"><svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M1 4.2a9.2 9.2 0 0 1 13 0M3.6 7a5.5 5.5 0 0 1 7.8 0" /><circle cx="7.5" cy="10" r=".9" fill="currentColor" stroke="none" /></svg>Connected</span></div>
          <div><div className="ph__t"><Counter value={t} suffix="°" fontSize="1em" motionBlur={false} fade={0.05} /></div><p className="ph__cap">{on ? `Room ${room}°, ${mode === 'Fan' ? 'fan only' : room > goal ? 'cooling down' : room < goal ? 'warming up' : 'just right'}` : `Off, room ${room}°`}</p></div>
          <div>
            <div className="ph__pm"><button disabled={!on || t <= 16} onClick={() => temp('phone', -1)}>Cooler</button><button disabled={!on || t >= 30} onClick={() => temp('phone', 1)}>Warmer</button></div>
            <div className="ph__modes" role="group" aria-label="Mode">{modes.map(m => <button key={m} disabled={!on} aria-pressed={on && m === mode} onClick={() => pick('phone', m)}>{m}</button>)}</div>
            <div className="ph__modes" role="group" aria-label="Fan speed">{speeds.map((f, i) => <button key={f} disabled={!on} aria-pressed={on && i === fan} onClick={() => wind('phone', i)} aria-label={`Fan ${f}`}>{f === 'Medium' ? 'Mid' : f}</button>)}</div>
            <button className="ph__pow" onClick={() => power('phone')}>{on ? 'Turn off' : 'Turn on'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
