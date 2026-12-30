'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import type { Finish } from '@/data/catalog';

export const UNIT = { w: 0.95, h: 0.294, d: 0.23 };
const FLAP_OPEN = 0.62;

/** The 950 mm indoor unit, built to published dimensions. Origin: bottom centre of the back plate. */
export function Unit({ finish = 'white', digits, swing = true }: { finish?: Finish | 'white'; digits?: number; swing?: boolean }) {
  const { scene } = useGLTF('/ac.glb', false);
  const flap = useRef<THREE.Object3D>(null);
  const root = useMemo(() => scene.clone(true), [scene]);
  const [marble, silver] = useTexture(['/marble.webp', '/silver.webp']);
  const mats = useMemo(() => {
    const tex = (t: THREE.Texture) => { const c = t.clone(); c.colorSpace = THREE.SRGBColorSpace; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.flipY = false; c.anisotropy = 8; c.needsUpdate = true; return c; };
    const P = THREE.MeshPhysicalMaterial;
    return {
      white: [new P({ color: '#f2f4f4', roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.12 }), '#eceeee'],
      grey: [new P({ color: '#3b4046', roughness: 0.36, metalness: 0.55, clearcoat: 0.4, clearcoatRoughness: 0.1 }), '#33383d'],
      silver: [new P({ map: tex(silver), color: '#ffffff', roughness: 0.36, metalness: 0.8 }), '#a5a9ac'],
      marble: [new P({ map: tex(marble), roughness: 0.16, clearcoat: 0.8, clearcoatRoughness: 0.06 }), '#e6e6e3'],
    } as Record<Finish | 'white', [THREE.MeshPhysicalMaterial, string]>;
  }, [marble, silver]);

  useEffect(() => {
    const [skin, base] = mats[finish];
    const shell = new THREE.MeshPhysicalMaterial({ color: base, roughness: 0.42, metalness: finish === 'grey' ? 0.4 : 0 });
    const dark = new THREE.MeshStandardMaterial({ color: '#0d1012', roughness: 0.7 });
    root.traverse(o => {
      const m = o as THREE.Mesh; if (!m.isMesh) return;
      const names = `${m.name} ${m.parent?.name} ${(m.material as THREE.Material).name}`;
      if (/front|flap/.test(names)) m.material = skin;
      else if (/cavity|vane/.test((m.material as THREE.Material).name) || m.userData.dark) { m.userData.dark = true; m.material = dark; }
      else if (/accent/.test(names)) m.material = new THREE.MeshStandardMaterial({ color: '#cfd4d7', roughness: 0.2, metalness: 1 });
      else m.material = shell;
    });
    flap.current = root.getObjectByName('flap') ?? null;
    return () => shell.dispose();
  }, [root, mats, finish]);

  useFrame(({ clock }, dt) => {
    if (!flap.current) return;
    const target = swing ? FLAP_OPEN + Math.sin(clock.elapsedTime * 0.7) * 0.13 : FLAP_OPEN;
    flap.current.rotation.x = THREE.MathUtils.damp(flap.current.rotation.x, target, 2.4, Math.min(dt, 0.05));
  });

  return <group><primitive object={root} />{digits !== undefined && <Digits value={digits} dark={finish === 'white' || finish === 'marble'} />}</group>;
}

function Digits({ value, dark }: { value: number; dark: boolean }) {
  const invalidate = useThree(s => s.invalidate);
  const [canvas, tex] = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 192; c.height = 96;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return [c, t] as const;
  }, []);
  useEffect(() => {
    const g = canvas.getContext('2d')!; const fam = getComputedStyle(document.body).fontFamily;
    g.clearRect(0, 0, 192, 96); g.fillStyle = dark ? '#5d7c8c' : '#dff1fa'; g.font = `600 74px ${fam}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(value), 96, 52);
    // The texture is an external GPU resource; flagging it is how three.js re-uploads it.
    // eslint-disable-next-line react-hooks/immutability
    tex.needsUpdate = true; invalidate();
  }, [value, dark, canvas, tex, invalidate]);
  return <mesh position={[0.365, 0.178, 0.2295]}><planeGeometry args={[0.084, 0.042]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} /></mesh>;
}
useGLTF.preload('/ac.glb', false);
