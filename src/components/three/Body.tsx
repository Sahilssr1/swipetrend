'use client';
import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';

/** Colour (linear), roughness, metalness, clearcoat. Same names as studio/bodies.py. */
const M: Record<string, [[number, number, number], number, number, number?]> = {
  white: [[0.8, 0.805, 0.795], 0.5, 0, 0.35], chin: [[0.47, 0.48, 0.485], 0.5, 0, 0.1], sheet: [[0.6, 0.61, 0.62], 0.42, 0.75], panel: [[0.78, 0.785, 0.78], 0.5, 0], ivory: [[0.72, 0.7, 0.6], 0.5, 0, 0.1],
  dark: [[0.018, 0.019, 0.02], 0.6, 0], black: [[0.022, 0.023, 0.025], 0.42, 0, 0.1], blade: [[0.055, 0.057, 0.06], 0.45, 0], bladel: [[0.5, 0.5, 0.47], 0.45, 0], guard: [[0.1, 0.105, 0.11], 0.4, 0.3], guardw: [[0.72, 0.72, 0.7], 0.4, 0],
  slat: [[0.62, 0.63, 0.63], 0.38, 0.5], fin: [[0.17, 0.18, 0.19], 0.4, 0.6], coil: [[0.06, 0.24, 0.45], 0.45, 0.35], steel: [[0.3, 0.36, 0.4], 0.38, 0.6], copper: [[0.72, 0.33, 0.18], 0.25, 1], brass: [[0.72, 0.52, 0.18], 0.28, 1], gold: [[0.66, 0.44, 0.1], 0.28, 0.8],
  red: [[0.62, 0.012, 0.03], 0.35, 0], logo: [[0.09, 0.09, 0.095], 0.45, 0], digits: [[0.42, 0.47, 0.5], 0.5, 0], foam: [[0.045, 0.045, 0.048], 0.92, 0], label: [[0.7, 0.72, 0.74], 0.5, 0],
  band_izen: [[0.5, 0.34, 0.19], 0.3, 0.85], band_yoshi: [[0.42, 0.43, 0.445], 0.26, 0.9], band_sumo: [[0.56, 0.3, 0.26], 0.28, 0.85],
};
const ENDS: Record<string, [number, number, number]> = { band_izen: [0.07, 0.028, 0.025], band_yoshi: [0.012, 0.013, 0.014], band_sumo: [0.16, 0.06, 0.05] };
/** The coloured band darkens towards both ends of the unit. */
function bandMap(name: string) {
  const n = 128, d = new Float32Array(n * 4), c = M[name][0], e = ENDS[name];
  for (let i = 0; i < n; i++) { const u = i / (n - 1); const t = Math.min(1, Math.min(u, 1 - u) / 0.16); for (let k = 0; k < 3; k++) d[i * 4 + k] = e[k] + (c[k] - e[k]) * t; d[i * 4 + 3] = 1; }
  const t = new THREE.DataTexture(d, n, 1, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t;
}
/** The same finishes for models that need no baked shading. */
export function bodyMaterial(name: string) { const [c, rough, metal, coat = 0] = M[name] ?? M.panel; const m = new THREE.MeshPhysicalMaterial({ roughness: rough, metalness: metal, clearcoat: coat, clearcoatRoughness: 0.2, side: THREE.DoubleSide }); m.color.setRGB(...c, THREE.LinearSRGBColorSpace); return m; }
export const bodyFiles = (id: string) => [`/ac3d/${id}.glb`, `/ac3d/${id}.webp`] as const;

export function Body({ id, scale = [1, 1, 1] }: { id: string; scale?: [number, number, number] }) {
  const [glb, img] = bodyFiles(id); const { scene } = useGLTF(glb, false); const ao = useTexture(img); const invalidate = useThree(s => s.invalidate);
  const [root, mats] = useMemo(() => {
    const r = scene.clone(true); const occ = ao.clone(); occ.flipY = false; occ.channel = 1; occ.needsUpdate = true; const made = new Map<string, THREE.MeshPhysicalMaterial>();
    r.traverse(o => {
      const m = o as THREE.Mesh; if (!m.isMesh) return; const name = (m.material as THREE.Material).name.replace(/^m_/, ''); let mat = made.get(name);
      if (!mat) {
        const [c, rough, metal, coat = 0] = M[name] ?? M.panel; mat = new THREE.MeshPhysicalMaterial({ roughness: rough, metalness: metal, clearcoat: coat, clearcoatRoughness: 0.2, side: THREE.DoubleSide });
        mat.color.setRGB(...c, THREE.LinearSRGBColorSpace); if (ENDS[name]) { mat.color.set('#fff'); mat.map = bandMap(name); }
        if (m.geometry.attributes.uv1) { mat.aoMap = occ; mat.aoMapIntensity = 1; } made.set(name, mat);
      }
      m.material = mat; if (name === 'steel' && id.startsWith('vrf')) m.visible = false; // fins too fine for a screen: they shimmer
      m.castShadow = m.receiveShadow = !['logo', 'digits', 'red'].includes(name);
    });
    return [r, made] as const;
  }, [scene, ao, id]);
  useEffect(() => { invalidate(); return () => mats.forEach(m => { m.map?.dispose(); m.dispose(); }); }, [mats, invalidate]);
  return <primitive object={root} scale={scale} />;
}
