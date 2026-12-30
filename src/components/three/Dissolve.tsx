'use client';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const frag = /* glsl */ `
  uniform sampler2D a, b, c, n; uniform float p, ratio; varying vec2 vUv;
  vec2 cover(vec2 u){ float img = 1.6; u -= .5; if(ratio > img) u.y *= img / ratio; else u.x *= ratio / img; return u * .97 + .5; }
  void main(){
    vec2 u = cover(vUv); vec2 q = vec2(vUv.x * ratio, vUv.y);
    // frost creeps in from the edges, melt runs from top to bottom
    float edge = 1. - min(min(vUv.x, 1. - vUv.x) * ratio, min(vUv.y, 1. - vUv.y)) * 1.6;
    float f1 = texture2D(n, q * .5).r * .75 + edge * .35;
    float m1 = smoothstep(0., .13, p * 1.35 - (1.1 - f1));
    float drip = texture2D(n, vec2(q.x * .9, q.y * .09)).g * .55;
    float m2 = smoothstep(0., .07, (p - 1.) * 1.7 - (1. - vUv.y) * .95 - drip * .62);
    float rim = m2 * (1. - m2) * 4.;
    vec3 col = mix(texture2D(a, u).rgb, texture2D(b, u).rgb, m1);
    col = mix(col, texture2D(c, u + vec2(0., rim * .012)).rgb, m2);
    col += m1 * (1. - m1) * .5 + rim * .10;
    gl_FragColor = vec4(col, 1.);
  }`;

/** Five octaves of tiling noise, made once instead of for every pixel of every frame. */
function noiseTexture(size = 256) {
  let s = 17; const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; const out = new Uint8Array(size * size * 4).fill(255);
  for (let ch = 0; ch < 2; ch++) {
    const sum = new Float32Array(size * size); let w = 0.5;
    for (let o = 0; o < 5; o++, w *= 0.5) {
      const g = 10 << o; const grid = Float32Array.from({ length: g * g }, rnd); const f = (t: number) => t * t * (3 - 2 * t);
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const u = (x / size) * g, v = (y / size) * g, i = u | 0, j = v | 0, fx = f(u - i), fy = f(v - j), i1 = (i + 1) % g, j1 = (j + 1) % g;
        sum[y * size + x] += w * ((grid[j * g + i] * (1 - fx) + grid[j * g + i1] * fx) * (1 - fy) + (grid[j1 * g + i] * (1 - fx) + grid[j1 * g + i1] * fx) * fy);
      }
    }
    sum.forEach((v, i) => { out[i * 4 + ch] = Math.round(Math.min(1, v) * 255); });
  }
  const t = new THREE.DataTexture(out, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

function Plane({ srcs, bind, onReady }: { srcs: string[]; bind: (draw: (p: number) => void) => void; onReady: () => void }) {
  // ImageBitmaps decode off the main thread, so mounting this never drops a frame mid-scroll.
  const maps = useLoader(THREE.ImageBitmapLoader, srcs, l => { (l as THREE.ImageBitmapLoader).setOptions({ imageOrientation: 'flipY' }); });
  const mat = useRef<THREE.ShaderMaterial>(null); const target = useRef(0);
  const { size, invalidate } = useThree();
  const uniforms = useMemo(() => {
    const [a, b, c] = maps.map(m => { const t = new THREE.Texture(m as unknown as HTMLImageElement); t.flipY = false; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return { value: t }; });
    return { a, b, c, n: { value: noiseTexture() }, p: { value: 0 }, ratio: { value: 1.6 } };
  }, [maps]);
  useEffect(() => { bind(p => { target.current = p; invalidate(); }); }, [bind, invalidate]);
  useEffect(() => { invalidate(); onReady(); }, [invalidate, onReady, size]);
  useFrame(() => {
    const u = mat.current?.uniforms; if (!u) return;
    const d = target.current - u.p.value; u.p.value += Math.abs(d) < 0.002 ? d : d * 0.22; u.ratio.value = size.width / size.height;
    if (Math.abs(d) >= 0.002) invalidate();
  });
  return <mesh frustumCulled={false}><planeGeometry args={[2, 2]} /><shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} depthTest={false} depthWrite={false} /></mesh>;
}
/** Draws only when `bind`'s callback is given a new progress value. */
export default function Dissolve({ srcs, bind, onReady }: { srcs: string[]; bind: (draw: (p: number) => void) => void; onReady: () => void }) {
  return <Canvas dpr={1} frameloop="demand" resize={{ scroll: false }} gl={{ antialias: false, alpha: false, depth: false, stencil: false, toneMapping: THREE.NoToneMapping }} aria-hidden="true"><Suspense fallback={null}><Plane srcs={srcs} bind={bind} onReady={onReady} /></Suspense></Canvas>;
}
