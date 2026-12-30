'use client';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const vert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const frag = /* glsl */ `
  uniform sampler2D a, b, c; uniform float p, ratio; varying vec2 vUv;
  float hash(vec2 q){ return fract(sin(dot(q, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 q){ vec2 i = floor(q), f = fract(q); f = f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
  float fbm(vec2 q){ float s = 0., w = .5; for(int i=0;i<5;i++){ s += w * noise(q); q = q * 2.07 + 3.1; w *= .5; } return s; }
  vec2 cover(vec2 u){ float img = 1.6; u -= .5; if(ratio > img) u.y *= img / ratio; else u.x *= ratio / img; return u * .97 + .5; }
  void main(){
    vec2 u = cover(vUv); vec2 n = vec2(vUv.x * ratio, vUv.y);
    // frost creeps in from the edges, melt runs from top to bottom
    float edge = 1. - min(min(vUv.x, 1. - vUv.x) * ratio, min(vUv.y, 1. - vUv.y)) * 1.6;
    float f1 = fbm(n * 5.) * .75 + edge * .35;
    float m1 = smoothstep(0., .13, p * 1.35 - (1.1 - f1));
    float drip = fbm(vec2(n.x * 9., n.y * .9)) * .55;
    float q = p - 1.;
    float m2 = smoothstep(0., .07, q * 1.7 - (1. - vUv.y) * .95 - drip * .62);
    float rim = m2 * (1. - m2) * 4.;
    vec3 col = mix(texture2D(a, u).rgb, texture2D(b, u).rgb, m1);
    col = mix(col, texture2D(c, u + vec2(0., rim * .012)).rgb, m2);
    col += m1 * (1. - m1) * .5 + rim * .10;
    gl_FragColor = vec4(col, 1.);
  }`;

function Plane({ srcs, progress, onReady }: { srcs: string[]; progress: React.RefObject<number>; onReady: () => void }) {
  const tex = useTexture(srcs);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const { size, invalidate } = useThree();
  const uniforms = useMemo(() => ({ a: { value: tex[0] }, b: { value: tex[1] }, c: { value: tex[2] }, p: { value: 0 }, ratio: { value: 1.6 } }), [tex]);
  useEffect(() => { invalidate(); onReady(); }, [invalidate, onReady, size]);
  useFrame(() => { const u = mat.current?.uniforms; if (u) { u.p.value += (progress.current - u.p.value) * 0.16; u.ratio.value = size.width / size.height; } });
  return <mesh frustumCulled={false}><planeGeometry args={[2, 2]} /><shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} depthTest={false} /></mesh>;
}
export default function Dissolve({ srcs, progress, active, onReady }: { srcs: string[]; progress: React.RefObject<number>; active: boolean; onReady: () => void }) {
  return <Canvas dpr={[1, 1.5]} frameloop={active ? 'always' : 'never'} gl={{ antialias: false, toneMapping: THREE.NoToneMapping }} aria-hidden="true"><Suspense fallback={null}><Plane srcs={srcs} progress={progress} onReady={onReady} /></Suspense></Canvas>;
}
