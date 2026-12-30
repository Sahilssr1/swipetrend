'use client';
import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

/** Temperature read-out glowing through the front panel. */
export function Digits({ value, dark }: { value: number; dark: boolean }) {
  const invalidate = useThree(s => s.invalidate);
  const [canvas, tex] = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return [c, t] as const;
  }, []);
  useEffect(() => {
    const g = canvas.getContext('2d')!; const fam = getComputedStyle(document.body).fontFamily; const ink = dark ? '#2f6484' : '#e6f5fd';
    g.clearRect(0, 0, 256, 128); g.font = `560 84px ${fam}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = dark ? 'rgba(235,248,255,.95)' : 'rgba(190,230,250,.8)'; g.shadowBlur = 16; g.fillStyle = ink; g.fillText(String(value), 128, 68);
    // The texture is an external GPU resource; flagging it is how three.js re-uploads it.
    // eslint-disable-next-line react-hooks/immutability
    tex.needsUpdate = true; invalidate();
  }, [value, dark, canvas, tex, invalidate]);
  return <mesh position={[0.36, 0.178, 0.2305]} renderOrder={4}><planeGeometry args={[0.084, 0.042]} /><meshBasicMaterial map={tex} transparent opacity={0.92} toneMapped={false} depthWrite={false} /></mesh>;
}
