'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import type { Finish } from '@/data/catalog';
import { Digits } from './Digits';

const FLAP_OPEN = 0.6;

/** Moulding grain (fine) and handling variation (slow), used as bump and roughness so highlights break up. */
function surfaceTexture(size: number, fine: number) {
  const d = new Uint8Array(size * size * 4); let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const g = 9, grid = Array.from({ length: g * g }, rnd); const f = (x: number) => x * x * (3 - 2 * x);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x / size) * g, v = (y / size) * g, i = u | 0, j = v | 0, a = f(u - i), b = f(v - j), q = (k: number, l: number) => grid[(l % g) * g + (k % g)];
    const slow = (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b;
    const n = Math.round(255 * (slow * (1 - fine) + rnd() * fine)); d.set([n, n, n, 255], (y * size + x) * 4);
  }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

/** The 950 mm indoor unit, built to published dimensions with baked occlusion. Origin: bottom centre of the back plate. */
export function Unit({ finish = 'white', digits, still = false }: { finish?: Finish | 'white'; digits?: number; still?: boolean }) {
  const { scene } = useGLTF('/ac.glb', false);
  const flap = useRef<THREE.Object3D>(null);
  const invalidate = useThree(s => s.invalidate);
  const root = useMemo(() => scene.clone(true), [scene]);
  const [ao, map] = useTexture(['/ao.webp', ...(finish === 'marble' || finish === 'silver' ? [`/${finish}.webp`] : [])]);
  const skin = useMemo(() => {
    const occ = ao.clone(); occ.flipY = false; occ.channel = 1; occ.needsUpdate = true;
    const grain = surfaceTexture(256, 0.85); grain.repeat.set(9, 9); const wear = surfaceTexture(256, 0.12); wear.repeat.set(2, 2);
    const shared = { aoMap: occ, aoMapIntensity: 1 };
    const P = THREE.MeshPhysicalMaterial, S = THREE.MeshStandardMaterial;
    let tex: THREE.Texture | null = null;
    if (map) { tex = map.clone(); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.flipY = false; tex.anisotropy = 8; tex.needsUpdate = true; }
    const [front, base] =
      finish === 'grey' ? [new P({ ...shared, color: '#4a4f55', roughness: 0.52, roughnessMap: wear, bumpMap: grain, bumpScale: 0.25, metalness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.22 }), '#3a3e43']
      : finish === 'silver' ? [new P({ ...shared, map: tex, roughness: 0.34, metalness: 0.9, anisotropy: 0.6 }), '#9ea2a5']
      : finish === 'marble' ? [new P({ ...shared, map: tex, roughness: 0.3, roughnessMap: wear, clearcoat: 0.7, clearcoatRoughness: 0.08, sheen: 0.25, sheenColor: new THREE.Color('#fff3e6'), sheenRoughness: 0.8 }), '#dcdbd7']
      : [new P({ ...shared, color: '#eceeec', roughness: 0.62, roughnessMap: wear, bumpMap: grain, bumpScale: 0.3, clearcoat: 0.42, clearcoatRoughness: 0.2 }), '#e6e8e6'];
    const body = new P({ ...shared, color: base, roughness: 0.5, metalness: finish === 'grey' || finish === 'silver' ? 0.4 : 0 });
    return {
      front, flap: front, body, inner: finish === 'grey' || finish === 'silver' ? body : new S({ ...shared, color: '#c9cccc', roughness: 0.6 }),
      dark: new S({ ...shared, color: '#24282b', roughness: 0.55 }), accent: new S({ ...shared, color: '#c3c8cb', roughness: 0.28, metalness: 1 }),
    } as Record<string, THREE.Material>;
  }, [ao, map, finish]);

  useEffect(() => {
    root.traverse(o => {
      const m = o as THREE.Mesh; if (!m.isMesh) return;
      m.userData.part ??= (m.material as THREE.Material).name.replace(/^m_/, '');
      m.material = skin[m.userData.part] ?? skin.body; m.castShadow = m.receiveShadow = true;
    });
    // Mesh compression re-centres nodes, so the louvre gets its hinge back here (metres).
    if (!root.getObjectByName('hinge')) {
      const hinge = new THREE.Group(); hinge.name = 'hinge'; hinge.position.set(0, 0.01, 0.1173); root.add(hinge); root.updateMatrixWorld(true);
      const louvre = root.getObjectByName('flap'); if (louvre) hinge.attach(louvre);
    }
    flap.current = root.getObjectByName('hinge') ?? null; invalidate();
  }, [root, skin, invalidate]);
  useEffect(() => () => { for (const m of new Set(Object.values(skin))) m.dispose(); }, [skin]);

  // The louvre opens once, then the view rests until someone turns it.
  useFrame((_, dt) => {
    const f = flap.current; if (!f || f.rotation.x === FLAP_OPEN) return;
    f.rotation.x = still || Math.abs(FLAP_OPEN - f.rotation.x) < 0.002 ? FLAP_OPEN : THREE.MathUtils.damp(f.rotation.x, FLAP_OPEN, 2.4, Math.min(dt, 0.05));
    invalidate();
  });
  return <group><primitive object={root} />{digits !== undefined && <Digits value={digits} dark={finish === 'white' || finish === 'marble'} />}</group>;
}
useGLTF.preload('/ac.glb', false);
