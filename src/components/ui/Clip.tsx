'use client';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/hooks';
import './shots.css';
/** A short silent clip. Plays only while on screen, can always be paused, and waits for a tap with reduced motion. */
export function Clip({ name, label, size = [704, 464] }: { name: 'aircloud-go' | 'aircloud-tap' | 'airpoint-room-700' | `work-${'hall' | 'roof' | 'pipes' | 'delivery'}`; label: string; size?: [number, number] }) {
  const ref = useRef<HTMLVideoElement>(null); const reduced = useReducedMotion(); const stopped = useRef(false); const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current; if (!v || reduced) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !stopped.current) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v); return () => io.disconnect();
  }, [reduced]);
  const toggle = () => { const v = ref.current!; stopped.current = !v.paused; if (v.paused) v.play().catch(() => {}); else v.pause(); };
  return (
    <figure className="clip">
      <video ref={ref} src={`/clips/${name}.mp4`} poster={`/clips/${name}.webp`} muted loop playsInline preload="none" aria-label={label} width={size[0]} height={size[1]} onPlay={() => setOn(true)} onPause={() => setOn(false)} />
      <button type="button" className="btn btn--sm" onClick={toggle}>{on ? 'Pause' : 'Play'}<span className="sr"> animation</span></button>
    </figure>
  );
}
