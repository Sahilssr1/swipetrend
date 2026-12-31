'use client';
import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Air } from './Air';
/** The hero's air, seen by the Blender camera of studio/demo.py: 3.6 m away, 0.26 m below the unit, 95.2 mm lens. */
const FOV = THREE.MathUtils.radToDeg(2 * Math.atan(18 / ((36 * 3.36) / 1.27)));
function Stage({ flow, run, still }: { flow: number; run: boolean; still: boolean }) {
  const air = useRef({ flow, swing: 0 }); const { invalidate, camera, setDpr } = useThree(); const go = useRef(run); const slow = useRef({ n: 0, bad: 0, step: 0 });
  useEffect(() => { camera.position.set(0, -0.26, 3.6); camera.lookAt(0, -0.26, 0); camera.updateProjectionMatrix(); }, [camera]);
  useEffect(() => {
    go.current = run; invalidate(); if (!run || still) return; let t = 0;
    const onScroll = () => { go.current = false; clearTimeout(t); t = window.setTimeout(() => { go.current = true; invalidate(); }, 160); };
    window.addEventListener('scroll', onScroll, { passive: true }); return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, [run, still, flow, invalidate]);
  useFrame(({ clock }, raw) => {
    const dt = still ? 1 : Math.min(raw, 0.05), a = air.current, l = slow.current;
    a.flow = THREE.MathUtils.damp(a.flow, flow, 2.2, dt); a.swing = still ? 0 : Math.sin(clock.elapsedTime * 0.45) * 0.16;
    if (still || !go.current) return;
    l.n += 1; if (raw > 0.03 && raw < 0.5) l.bad += 1;
    if (l.n === 40) { if (l.bad > 24) { l.step += 1; if (l.step > 2) { go.current = false; return; } setDpr(l.step === 1 ? 0.6 : 0.35); } l.n = l.bad = 0; }
    invalidate();
  });
  return <Air state={air} />;
}
export default function DemoAir(p: { flow: number; run: boolean; still: boolean }) {
  return <Canvas dpr={[1, 1.5]} frameloop="demand" resize={{ scroll: false }} camera={{ fov: FOV, near: 0.1, far: 12 }} gl={{ alpha: true, antialias: false, stencil: false, depth: false, toneMapping: THREE.NoToneMapping }} aria-hidden="true"><Stage {...p} /></Canvas>;
}
