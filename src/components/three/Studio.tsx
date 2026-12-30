'use client';
import { Suspense, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Body } from './Body';
import { mountOf } from './bodies';

/** Soft pool of shade on the ground for units that stand. */
function Ground({ y, w, d }: { y: number; w: number; d: number }) {
  const tex = useMemo(() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!; g.filter = 'blur(18px)'; g.fillStyle = 'rgba(14,20,26,.75)'; g.fillRect(56, 56, 144, 144); return new THREE.CanvasTexture(c); }, []);
  return <mesh rotation-x={-Math.PI / 2} position={[0, y, 0]}><planeGeometry args={[w * 1.75, d * 1.75]} /><meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} /></mesh>;
}
/** Centres the unit and backs the camera off until it fills the frame, whatever its shape. */
function Fit({ id, scale }: { id: string; scale?: [number, number, number] }) {
  const g = useRef<THREE.Group>(null); const shade = useRef<THREE.Group>(null); const get = useThree(s => s.get), size = useThree(s => s.size), controls = useThree(s => s.controls); const mount = mountOf(id);
  useLayoutEffect(() => {
    const o = g.current; if (!o) return; const { camera, invalidate } = get(); o.position.set(0, 0, 0); o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()); o.position.copy(c).negate();
    if (shade.current) { shade.current.position.y = -s.y / 2 + 0.001; shade.current.scale.set(s.x, 1, s.z); }
    const cam = camera as THREE.PerspectiveCamera; const dir = (mount === 'ceiling' ? new THREE.Vector3(-0.5, -0.62, 1.5) : new THREE.Vector3(-0.85, 0.34, 1.6)).normalize(); const v = Math.tan((cam.fov * Math.PI) / 360), h = v * (size.width / size.height);
    const X = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), dir).normalize(), Y = new THREE.Vector3().crossVectors(dir, X); let t = 0;
    for (let i = 0; i < 8; i++) { const p = new THREE.Vector3(i & 1 ? s.x : -s.x, i & 2 ? s.y : -s.y, i & 4 ? s.z : -s.z).multiplyScalar(0.5); t = Math.max(t, Math.abs(p.dot(X)) / h + p.dot(dir), Math.abs(p.dot(Y)) / v + p.dot(dir)); }
    cam.position.copy(dir.multiplyScalar(t * 1.14)); cam.near = 0.05; cam.far = 40; cam.updateProjectionMatrix(); (controls as unknown as { update?: () => void } | null)?.update?.(); invalidate();
  }, [id, scale, get, size, controls, mount]);
  return <><group ref={g}><Body id={id} scale={scale} /></group>{mount === 'stand' && <group ref={shade}><Ground y={0} w={1} d={1} /></group>}</>;
}
function Ready({ onReady }: { onReady: () => void }) { return <group ref={o => { if (o) onReady(); }} />; }

/** Turn any unit all the way round. Vertical swipes still scroll the page. */
export default function Studio({ body, scale, onReady }: { body: string; scale?: [number, number, number]; onReady: () => void }) {
  const up = mountOf(body) === 'ceiling';
  return (
    <Canvas shadows dpr={[1, 1.5]} frameloop="demand" resize={{ scroll: false }} camera={{ fov: 28, position: [-1.4, 0.6, 3] }} gl={{ toneMapping: THREE.AgXToneMapping, toneMappingExposure: 1.45, alpha: true }} aria-hidden="true">
      <Suspense fallback={null}>
        <directionalLight position={up ? [-2.4, -2.6, 2.6] : [-2.6, 3.4, 2.8]} intensity={2.4} color="#fff1df" castShadow shadow-mapSize={[2048, 2048]} shadow-radius={5} shadow-bias={-0.0004} shadow-normalBias={0.006} shadow-camera-left={-1.6} shadow-camera-right={1.6} shadow-camera-top={1.6} shadow-camera-bottom={-1.6} shadow-camera-near={0.5} shadow-camera-far={9} />
        <directionalLight position={up ? [2.5, 2, 1.5] : [3, 1, -1.5]} intensity={0.7} color="#cfe0f2" />
        <Fit id={body} scale={scale} />
        <Environment files="/room.hdr" environmentIntensity={0.62} />
        <Ready onReady={onReady} />
        <OrbitControls makeDefault enableZoom={false} enablePan={false} minPolarAngle={up ? 0.9 : 0.55} maxPolarAngle={up ? 2.85 : 1.6} rotateSpeed={0.7} />
      </Suspense>
    </Canvas>
  );
}
