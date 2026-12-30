'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { spotById, stopById, stops, type Spot } from '@/data/showroom';
import interior from '@/media/store-interior.webp';
import { Btn } from '@/components/ui';
import { useMounted, useReducedMotion, useWebGL } from '@/lib/hooks';
import { Safe3D } from '@/components/three/Safe3D';
import type { View } from './Panorama';
import './tour.css';

const Panorama = dynamic(() => import('./Panorama'), { ssr: false });
const Viewer = dynamic(() => import('@/components/three/Viewer'), { ssr: false });
const FOV = 1.12;
/** Height for a walk marker: on the floor, but never so close underfoot that it leaves the view. */
const ring = (from: readonly number[], to: readonly number[]) => Math.max(0.03, from[2] - 0.36 * Math.hypot(to[0] - from[0], to[1] - from[1]));
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export function Tour() {
  const gl = useWebGL(); const mounted = useMounted(); const reduced = useReducedMotion();
  const [stopId, setStopId] = useState('entrance'); const [spot, setSpot] = useState<Spot | null>(null);
  const [sharp, setSharp] = useState(false); const [failed, setFailed] = useState(false); const [touched, setTouched] = useState(false); const [full, setFull] = useState(false);
  const stop = stopById(stopId);
  const root = useRef<HTMLDivElement>(null); const box = useRef<HTMLDivElement>(null); const panel = useRef<HTMLElement>(null); const opener = useRef<HTMLElement | null>(null);
  const view = useRef<View>({ yaw: stop.yaw, pitch: stop.pitch, fov: FOV, vy: 0, vp: 0, moving: 0 });
  const draw = useRef<() => void>(() => {}); const bind = useCallback((d: () => void) => { draw.current = d; d(); }, []);
  const onSettled = useCallback((s: boolean) => { setSharp(s); draw.current(); }, []);
  const onError = useCallback(() => setFailed(true), []);

  const go = useCallback((id: string) => {
    const next = stopById(id); const v = view.current; const from = v.yaw;
    setSpot(null); if (id !== stopId) { setSharp(false); setStopId(id); } setTouched(true);
    // arrive facing what that spot is about, turning the short way round
    v.yaw = from + wrap(next.yaw - from); v.pitch = next.pitch; v.vy = v.vp = 0; v.fov = next.fov ?? FOV; draw.current();
  }, [stopId]);

  // Place the markers: same projection as the shader, drawn as real buttons so they work with a keyboard.
  const overlay = useCallback(() => {
    const el = box.current; if (!el) return; const v = view.current; const W = el.clientWidth, H = el.clientHeight, th = Math.tan(v.fov / 2);
    const cp = Math.cos(v.pitch), sp = Math.sin(v.pitch), cy = Math.cos(v.yaw), sy = Math.sin(v.yaw);
    el.querySelectorAll<HTMLElement>('[data-x]').forEach(m => {
      const x = +m.dataset.x!, y = +m.dataset.y!, z = +m.dataset.z!; const f = x * sy * cp + y * cy * cp + z * sp, r = x * cy - y * sy, u = -x * sy * sp - y * cy * sp + z * cp;
      const px = W / 2 + (r / f / th) * (H / 2), py = H / 2 - (u / f / th) * (H / 2); const on = f > 0.05 && px > -40 && px < W + 40 && py > 40 && py < H - 70 && v.moving === 0;
      m.style.transform = `translate(${px}px, ${py}px)`; m.style.visibility = on ? 'visible' : 'hidden';
    });
  }, []);
  const step = useCallback((dt: number, walking: boolean) => {
    const v = view.current; let again = walking; v.moving = walking ? 1 : 0;
    if (Math.abs(v.vy) + Math.abs(v.vp) > 0.004) { v.yaw += v.vy * dt; v.pitch += v.vp * dt; const k = Math.exp(-4.2 * dt); v.vy *= k; v.vp *= k; again = true; }
    v.pitch = Math.min(1.05, Math.max(-1.05, v.pitch)); overlay(); return { view: v, again };
  }, [overlay]);
  useEffect(() => { draw.current(); }, [stopId, spot, full]);

  // Drag, pinch and arrow keys
  useEffect(() => {
    const el = box.current; if (!el) return; const pts = new Map<number, { x: number; y: number }>(); let last = 0, gap = 0;
    const per = () => (view.current.fov / el.clientHeight);
    const down = (e: PointerEvent) => { if ((e.target as HTMLElement).closest('button, a')) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); el.setPointerCapture(e.pointerId); view.current.vy = view.current.vp = 0; last = e.timeStamp; setTouched(true); el.dataset.drag = ''; };
    const move = (e: PointerEvent) => {
      const p = pts.get(e.pointerId); if (!p) return; const v = view.current;
      if (pts.size === 2) { p.x = e.clientX; p.y = e.clientY; const [a, b] = [...pts.values()]; const g = Math.hypot(a.x - b.x, a.y - b.y); if (gap) { v.fov = Math.min(1.5, Math.max(0.5, v.fov * (gap / g))); draw.current(); } gap = g; return; }
      const dx = e.clientX - p.x, dy = e.clientY - p.y, dt = Math.max(8, e.timeStamp - last) / 1000; last = e.timeStamp; p.x = e.clientX; p.y = e.clientY;
      const a = -dx * per(), b = dy * per(); v.yaw += a; v.pitch += b; v.vy = v.vy * 0.6 + (a / dt) * 0.4; v.vp = v.vp * 0.6 + (b / dt) * 0.4; const s = [v.vy, v.vp]; v.vy = v.vp = 0; draw.current(); el.dataset.v = s.join();
    };
    const up = (e: PointerEvent) => { if (!pts.delete(e.pointerId)) return; gap = 0; delete el.dataset.drag; const v = view.current; if (!reduced && e.timeStamp - last < 60 && el.dataset.v) [v.vy, v.vp] = el.dataset.v.split(',').map(n => Math.max(-3, Math.min(3, +n))); delete el.dataset.v; draw.current(); };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
  }, [reduced, gl]);
  const nudge = (y: number, p: number, z = 1) => { const v = view.current; setTouched(true); v.fov = Math.min(1.5, Math.max(0.5, v.fov * z)); if (reduced) { v.yaw += y * 0.35; v.pitch += p * 0.35; } else { v.vy += y * 1.6; v.vp += p * 1.6; } draw.current(); };
  const onKey = (e: React.KeyboardEvent) => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 0.6], ArrowDown: [0, -0.6] }[e.key]; if (k && e.target === box.current) { e.preventDefault(); nudge(k[0], k[1]); } };

  useEffect(() => { const on = () => setFull(document.fullscreenElement === root.current); document.addEventListener('fullscreenchange', on); return () => document.removeEventListener('fullscreenchange', on); }, []);
  useEffect(() => {
    if (!spot) return; panel.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setSpot(null); opener.current?.focus({ preventScroll: true }); } };
    document.addEventListener('keydown', key); return () => document.removeEventListener('keydown', key);
  }, [spot]);
  const rel = (at: readonly number[]) => ({ 'data-x': at[0] - stop.at[0], 'data-y': at[1] - stop.at[1], 'data-z': at[2] - stop.at[2] });
  const usable = gl && !failed;

  return (
    <div ref={root} className="tour" data-full={full || undefined} data-panel={spot ? '' : undefined}>
      <div ref={box} className="tour__view" tabIndex={0} role="application" aria-label={`3D showroom, standing at ${stop.name}. Use the arrow keys to look around.`} onKeyDown={onKey}>
        {(!mounted || !usable) && <Image src={interior} alt="Inside the Swipetrend store" fill sizes="100vw" priority style={{ objectFit: 'cover' }} />}
        {usable && <Panorama stop={stop} step={step} onSettled={onSettled} onError={onError} bind={bind} />}
        {usable && stop.spots.map(id => { const s = spotById(id); return <button key={stopId + id} type="button" className="spot" {...rel(s.at)} aria-expanded={spot?.id === id} onClick={e => { opener.current = e.currentTarget; setSpot(s); setTouched(true); }}><i /><span>{s.label}</span></button>; })}
        {usable && stop.go.map(id => { const s = stopById(id); return <button key={stopId + 'go' + id} type="button" className="walk" {...rel([s.at[0], s.at[1], ring(stop.at, s.at)])} onClick={() => go(id)}><i /><span>Go to {s.name}</span></button>; })}
      </div>
      {usable && !touched && <p className="tour__hint">Drag to look around. Pick a place below to walk there.</p>}
      {usable && !sharp && <p className="tour__load" role="status">Loading {stop.name}…</p>}
      {mounted && !usable && <p className="tour__hint">Your browser can’t show the 3D store, so here is a photo of it instead.</p>}
      <div className="tour__tools"><button type="button" onClick={() => nudge(0, 0, 0.8)} aria-label="Zoom in">+</button><button type="button" onClick={() => nudge(0, 0, 1.25)} aria-label="Zoom out">−</button>{mounted && document.fullscreenEnabled && <button type="button" onClick={() => (full ? document.exitFullscreen() : root.current?.requestFullscreen())?.catch(() => {})} aria-label={full ? 'Leave full screen' : 'Full screen'}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={full ? 'M6 1v5H1M10 1v5h5M6 15v-5H1M10 15v-5h5' : 'M1 6V1h5M15 6V1h-5M1 10v5h5M15 10v5h-5'} /></svg></button>}</div>
      <nav className="tour__nav" aria-label="Places in the store">{stops.map(s => <button key={s.id} type="button" aria-pressed={s.id === stopId} onClick={() => go(s.id)}>{s.name}</button>)}</nav>
      {spot && (
        <aside ref={panel} className="tour__panel" tabIndex={-1} aria-label={spot.title}>
          <button type="button" className="tour__x" onClick={() => { setSpot(null); opener.current?.focus({ preventScroll: true }); }} aria-label="Close">×</button>
          {spot.view && gl && <div className="tour__ac"><Safe3D key={spot.id} onFail={() => setSpot({ ...spot, view: undefined })}><Viewer finish={spot.view.finish} width={spot.view.width} still={reduced} onReady={() => {}} /></Safe3D><span>Drag to turn it</span></div>}
          <h2 className="d3">{spot.title}</h2><p className="muted">{spot.body}</p>
          <div className="btns">{spot.links.map(([l, h], i) => <Btn key={h} href={h} small variant={i ? 'line' : 'brand'}>{l}</Btn>)}{spot.view && <Btn href="/contact?topic=quote" small variant="line">Get a quote</Btn>}</div>
        </aside>
      )}
    </div>
  );
}
