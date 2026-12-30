'use client';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { Finish } from '@/data/catalog';
import { Unit } from './Unit';

/** Drag-to-turn view of the indoor unit. Vertical swipes still scroll the page. */
export default function Viewer({ finish, width, still, onReady }: { finish: Finish | 'white'; width: number; still: boolean; onReady: () => void }) {
  return (
    <Canvas dpr={[1, 1.75]} frameloop={still ? 'demand' : 'always'} camera={{ fov: 24, position: [-0.8, 0.1, 2.55] }} gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }} onCreated={onReady} aria-hidden="true">
      <Suspense fallback={null}>
        <directionalLight position={[-2, 3, 3]} intensity={1.6} />
        <group position={[0, -0.12, -0.1]} scale={[width / 950, 1, 1]}><Unit finish={finish} digits={24} swing={!still} /></group>
        <ContactShadows position={[0, -0.5, 0]} opacity={0.3} scale={3} blur={2.6} far={1} frames={1} />
        <Environment resolution={256} frames={1}>
          <color attach="background" args={['#8f9a9e']} />
          <Lightformer intensity={4} position={[-3, 3, 3]} scale={[5, 1.6, 1]} />
          <Lightformer intensity={2.2} position={[3, 1.4, 3]} scale={[1.2, 4, 1]} color="#e6f3ff" />
          <Lightformer intensity={1} position={[0, 3, -3]} scale={[6, 1, 1]} />
        </Environment>
        <OrbitControls enableZoom={false} enablePan={false} minAzimuthAngle={-1.15} maxAzimuthAngle={1.15} minPolarAngle={1.1} maxPolarAngle={2.05} rotateSpeed={0.6} />
      </Suspense>
    </Canvas>
  );
}
