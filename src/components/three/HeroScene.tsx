'use client';
import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { heatOf, plates, type Plate } from '@/data/plates';
import { Air } from './Air';
import { Digits } from './Digits';

/**
 * Only the moving air and the read-out are drawn live; the photograph underneath is a plain <img>.
 * The loop stops while the page scrolls or the hero is off screen, so it never competes with scrolling.
 */
function Stage({ plate, temp, still, onReady }: { plate: Plate; temp: number; still: boolean; onReady: () => void }) {
  const { size, invalidate, setDpr, gl } = useThree();
  const air = useRef({ flow: 0.3, swing: 0 });
  const loop = useRef({ run: true, slow: 0, n: 0, step: 0 });
  const vh = (plate.vw * plate.h) / plate.w;

  useEffect(() => { onReady(); }, [onReady]);
  useEffect(() => { invalidate(); }, [temp, invalidate, size]);
  useEffect(() => {
    if (still) return;
    const l = loop.current; let timer = 0; let visible = true;
    const resume = () => { if (!visible || document.hidden || l.step > 2) return; l.run = true; invalidate(); };
    const onScroll = () => { l.run = false; clearTimeout(timer); timer = window.setTimeout(resume, 160); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) resume(); else l.run = false; });
    io.observe(gl.domElement);
    window.addEventListener('scroll', onScroll, { passive: true }); document.addEventListener('visibilitychange', resume);
    return () => { clearTimeout(timer); io.disconnect(); window.removeEventListener('scroll', onScroll); document.removeEventListener('visibilitychange', resume); };
  }, [still, gl, invalidate]);

  useFrame(({ pointer, camera }, raw) => {
    const l = loop.current; const dt = still ? 1 : Math.min(raw, 0.05);
    air.current.flow = THREE.MathUtils.damp(air.current.flow, 1 - heatOf(temp) * 0.85, 1.5, dt);
    air.current.swing = THREE.MathUtils.damp(air.current.swing, still ? -0.15 : pointer.x * 0.5 - 0.14, 1.3, dt);
    // The camera that took the photograph, cropped exactly like CSS object-fit: cover.
    const s = Math.max(size.width / plate.w, size.height / plate.h); const fw = plate.w * s, fh = plate.h * s;
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(plate.cx, plate.cy, plate.dist); c.fov = THREE.MathUtils.radToDeg(2 * Math.atan(vh / 2 / plate.dist)); c.aspect = plate.w / plate.h;
    c.setViewOffset(fw, fh, (fw - size.width) * plate.ax, (fh - size.height) * plate.ay, size.width, size.height);
    if (still || !l.run) return;
    // On a slow graphics chip: halve the resolution, halve it again, then hold a still frame.
    l.n += 1; if (raw > 0.03 && raw < 0.5) l.slow += 1;
    if (l.n === 40) { if (l.slow > 24) { l.step += 1; if (l.step > 2) { l.run = false; return; } setDpr(l.step === 1 ? 0.6 : 0.35); } l.n = l.slow = 0; }
    invalidate();
  });
  return <><Digits value={temp} dark /><Air state={air} /></>;
}

export default function HeroScene({ phone, temp, still, onReady }: { phone: boolean; temp: number; still: boolean; onReady: () => void }) {
  return (
    <Canvas key={phone ? 'p' : 'd'} dpr={[1, 1.25]} frameloop="demand" resize={{ scroll: false }} camera={{ manual: true, near: 0.1, far: 12 }} gl={{ alpha: true, antialias: false, stencil: false, depth: false, toneMapping: THREE.NoToneMapping }} aria-hidden="true">
      <Suspense fallback={null}><Stage plate={phone ? plates.phone : plates.desktop} temp={temp} still={still} onReady={onReady} /></Suspense>
    </Canvas>
  );
}
