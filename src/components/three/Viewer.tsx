'use client';
import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { Finish } from '@/data/catalog';
import { Body } from './Body';
import { Unit } from './Unit';

/** Painted wall with roller texture and the soft darkening a wall-mounted box leaves around itself. */
function Wall({ dark }: { dark: boolean }) {
  const [bump, contact, pool] = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!; const im = g.createImageData(512, 512); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < im.data.length; i += 4) { const v = 110 + r() * 60; im.data.set([v, v, v, 255], i); }
    g.putImageData(im, 0, 0); g.filter = 'blur(1.4px) contrast(1.6)'; g.drawImage(c, 0, 0);
    const b = new THREE.CanvasTexture(c); b.wrapS = b.wrapT = THREE.RepeatWrapping; b.repeat.set(9, 9); b.anisotropy = 8;
    const k = document.createElement('canvas'); k.width = 512; k.height = 256; const h = k.getContext('2d')!; h.filter = 'blur(20px)'; h.fillStyle = 'rgba(16,20,24,.8)'; h.fillRect(76, 82, 360, 104);
    // window light pools on the upper left of the wall and falls away
    const p = document.createElement('canvas'); p.width = p.height = 256; const q = p.getContext('2d')!; const rg = q.createRadialGradient(104, 104, 10, 118, 118, 150);
    rg.addColorStop(0, 'rgba(24,28,32,0)'); rg.addColorStop(0.45, 'rgba(24,28,32,.16)'); rg.addColorStop(1, 'rgba(24,28,32,.62)'); q.fillStyle = rg; q.fillRect(0, 0, 256, 256);
    // covers the whole wall; the edge colour carries on past the drawn gradient
    const pt = new THREE.CanvasTexture(p); pt.repeat.set(9 / 4.4, 6 / 3.4); pt.offset.set((1 - 9 / 4.4) / 2, (1 - 6 / 3.4) / 2);
    return [b, new THREE.CanvasTexture(k), pt];
  }, []);
  return (
    <>
      <mesh receiveShadow><planeGeometry args={[9, 6]} /><meshStandardMaterial color={dark ? '#7d868b' : '#c6c7c2'} roughness={0.94} bumpMap={bump} bumpScale={0.7} /></mesh>
      <mesh position={[0, 0.1, 0.0015]}><planeGeometry args={[9, 6]} /><meshBasicMaterial map={pool} transparent depthWrite={false} toneMapped={false} /></mesh>
      <mesh position={[0, 0.135, 0.002]}><planeGeometry args={[1.42, 0.71]} /><meshBasicMaterial map={contact} transparent opacity={0.55} depthWrite={false} toneMapped={false} /></mesh>
    </>
  );
}
// One lamp split into a small cluster: overlapping shadows give an edge that softens with distance.
const LAMP = [[0, 0, 0], [0.28, 0.1, 0.1], [-0.24, 0.16, -0.1], [0.06, -0.26, 0.16], [-0.1, 0.3, 0.1]] as const;

/** Drag-to-turn view of the indoor unit on its wall. Vertical swipes still scroll the page. */
export default function Viewer({ finish, width, still, body, onReady }: { finish: Finish | 'white'; width: number; still: boolean; body?: string; onReady: () => void }) {
  return (
    <Canvas shadows dpr={[1, 1.5]} frameloop="demand" resize={{ scroll: false }} camera={{ fov: 26, position: [-0.85, -0.12, 2.5], near: 0.1, far: 14 }} gl={{ toneMapping: THREE.AgXToneMapping, toneMappingExposure: 1.5 }} aria-hidden="true">
      <Suspense fallback={null}>
        {LAMP.map((o, i) => <directionalLight key={i} position={[-2.1 + o[0], 2.3 + o[1], 2.1 + o[2]]} intensity={3.1 / LAMP.length} color="#fff1df" castShadow shadow-mapSize={[1024, 1024]} shadow-radius={5} shadow-bias={-0.0004} shadow-normalBias={0.004} shadow-camera-left={-1.1} shadow-camera-right={1.1} shadow-camera-top={0.9} shadow-camera-bottom={-0.9} shadow-camera-near={0.5} shadow-camera-far={7} />)}
        <Wall dark={finish === 'grey'} />
        {body ? <Body id={body} /> : <group scale={[width / 950, 1, 1]}><Unit finish={finish} digits={24} still={still} /></group>}
        <Environment files="/room.hdr" environmentIntensity={0.55} />
        <Ready onReady={onReady} />
        <OrbitControls target={[0, 0.1, 0.05]} enableZoom={false} enablePan={false} minAzimuthAngle={-1.05} maxAzimuthAngle={1.05} minPolarAngle={1.25} maxPolarAngle={2.1} rotateSpeed={0.6} />
      </Suspense>
    </Canvas>
  );
}
function Ready({ onReady }: { onReady: () => void }) { return <group ref={o => { if (o) onReady(); }} />; }
