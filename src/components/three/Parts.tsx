'use client';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Html, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useMedia } from '@/lib/hooks';
import { bodyMaterial } from './Body';
export type PartId = 'chassis' | 'fan' | 'coil' | 'filter' | 'panel' | 'louvre';
/** How far each part travels when the unit is opened, where its label sits, and its centre (metres). Made by studio/parts.py. */
const P: Record<PartId, { out: [number, number, number]; pin: [number, number, number]; mid: [number, number, number] }> = {
  chassis: { out: [0, 0, -0.3], pin: [-0.26, 0.29, 0.1], mid: [0, 0.147, 0.1] }, fan: { out: [0, 0, -0.03], pin: [-0.4, 0.17, 0.095], mid: [0, 0.125, 0.095] },
  coil: { out: [0, 0, 0.12], pin: [0.02, 0.265, 0.2], mid: [0, 0.153, 0.206] }, filter: { out: [0, 0, 0.27], pin: [0.33, 0.258, 0.244], mid: [0, 0.153, 0.244] },
  panel: { out: [0, 0, 0.6], pin: [0.24, 0.2, 0.235], mid: [0, 0.18, 0.2] }, louvre: { out: [0, -0.1, 0.38], pin: [-0.2, 0.015, 0.2], mid: [0, 0.03, 0.17] },
};
const inside: PartId[] = ['fan', 'coil', 'filter'];
const glow = (m: THREE.MeshStandardMaterial, v: number) => { m.emissiveIntensity = v; };
const IDS = Object.keys(P) as PartId[];
function Model({ open, part, solo, still, names, onPick, onReady }: Props) {
  const { scene } = useGLTF('/ac3d/explode.glb', false); const { invalidate, size, get } = useThree(); const model = useRef<{ nodes: Record<PartId, THREE.Object3D>; tint: { m: THREE.MeshStandardMaterial; id: PartId }[] } | null>(null); const now = useRef(open); const zoom = useRef(0); const pins = useRef<Record<string, THREE.Group | null>>({});
  const built = useMemo(() => {
    const r = scene.clone(true), n = {} as Record<PartId, THREE.Object3D>, t: { m: THREE.MeshStandardMaterial; id: PartId }[] = [];
    for (const id of IDS) { const o = r.getObjectByName(`p_${id}`)!; n[id] = o; o.traverse(x => { const k = x as THREE.Mesh; if (!k.isMesh) return; const f = (k.material as THREE.Material).name.replace(/^m_/, ''); const m = bodyMaterial(id === 'coil' && f === 'slat' ? 'steel' : f); m.emissive.set('#b3142b'); m.emissiveIntensity = 0; k.material = m; k.castShadow = k.receiveShadow = true; t.push({ m, id }); }); }
    return { root: r, nodes: n, tint: t };
  }, [scene]);
  useEffect(() => { model.current = built; const { gl } = get(); gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = true; onReady(); invalidate(); return () => built.tint.forEach(({ m }) => m.dispose()); }, [onReady, built, invalidate, get]);
  useEffect(() => { get().gl.shadowMap.needsUpdate = true; invalidate(); }, [get, open, part, solo, invalidate, size]);
  useFrame(({ camera, gl }, raw) => {
    const got = model.current; if (!got) return; const { nodes, tint } = got; const run = { on: false };
    const dt = still ? 10 : Math.min(raw, 0.05), d = (a: number, b: number, k = 5) => THREE.MathUtils.damp(a, b, k, dt); const near = (a: number, b: number) => { if (Math.abs(a - b) > 0.0006) run.on = true; };
    now.current = d(now.current, open, 3.2); near(now.current, open);
    for (const id of IDS) {
      const o = nodes[id], on = solo && id === part, to = on ? [0, 0.147 - P[id].mid[1], 0.16 - P[id].mid[2]] : P[id].out.map(v => v * now.current);
      o.position.set(d(o.position.x, to[0], 7), d(o.position.y, to[1], 7), d(o.position.z, to[2], 7)); near(o.position.z, to[2]); near(o.position.y, to[1]); o.visible = solo ? on : !inside.includes(id) || now.current > 0.03;
      const p = pins.current[id]; if (p) p.position.set(P[id].pin[0] + o.position.x, P[id].pin[1] + o.position.y, P[id].pin[2] + o.position.z);
    }
    for (const { m, id } of tint) { const to = id === part && !solo && now.current > 0.15 ? 0.16 : 0; glow(m, d(m.emissiveIntensity, to, 8)); near(m.emissiveIntensity, to); }
    const c = camera as THREE.PerspectiveCamera, wide = Math.min(1, size.width / size.height / 1.62), z = (solo ? (part === 'chassis' || part === 'panel' ? 1.95 : 2.25) : 1.95 - 0.67 * now.current) * wide; zoom.current = zoom.current ? d(zoom.current, z) : z; near(zoom.current, z); c.zoom = zoom.current; c.updateProjectionMatrix();
    if (run.on) { gl.shadowMap.needsUpdate = true; invalidate(); }
  });
  return (
    <group position={[0, -0.147, -0.16]}>
      <primitive object={built.root} />
      {IDS.map(id => <group key={id} ref={o => { pins.current[id] = o; }}>{(solo ? id === part : open > 0.2 || !inside.includes(id)) && <Html center zIndexRange={[4, 0]}><button type="button" className="xp3__pin" aria-pressed={id === part} onClick={() => onPick(id)}><i /><span>{names[id]}</span></button></Html>}</group>)}
    </group>
  );
}
interface Props { open: number; part: PartId; solo: boolean; still: boolean; names: Record<PartId, string>; onPick: (id: PartId) => void; onReady: () => void }
/** A split AC that comes apart. Drag turns it; up and down swipes still scroll the page. */
export default function Parts(p: Props) {
  const small = useMedia('(max-width: 820px)');
  return (
    <Canvas shadows dpr={small ? [1, 1.25] : [1, 1.5]} frameloop="demand" resize={{ scroll: false }} camera={{ fov: 26, position: [-1.35, 0.95, 2.45], near: 0.1, far: 12 }} gl={{ toneMapping: THREE.AgXToneMapping, toneMappingExposure: 1.45, alpha: true }}>
      <Suspense fallback={null}>
        <directionalLight position={[-2.2, 3.2, 2.6]} intensity={2.5} color="#fff3e4" castShadow shadow-mapSize={small ? [512, 512] : [1024, 1024]} shadow-radius={5} shadow-bias={-0.0004} shadow-normalBias={0.005} shadow-camera-left={-1.2} shadow-camera-right={1.2} shadow-camera-top={1.2} shadow-camera-bottom={-1.2} shadow-camera-near={0.5} shadow-camera-far={9} />
        <directionalLight position={[3, 1, -1.5]} intensity={0.8} /><Model {...p} />
        <Environment files="/room.hdr" environmentIntensity={0.66} />
        <OrbitControls makeDefault enableZoom={false} enablePan={false} minPolarAngle={0.5} maxPolarAngle={1.75} rotateSpeed={0.7} />
      </Suspense>
    </Canvas>
  );
}
