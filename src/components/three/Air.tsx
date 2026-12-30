'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const N = 130;
const vert = /* glsl */ `
  attribute vec4 seed;
  uniform float uTime, uSwing, uFlow;
  varying float vT, vPhase, vFade, vX;
  vec3 path(float t){
    float lane = seed.x;
    float spread = 1.0 + t * (1.1 + seed.w * .5);
    float x = lane * spread + uSwing * t * t * 1.15 + sin(t * 5.0 + seed.y * 6.28 + uTime * .5) * .018 * t;
    float y = .035 - t * (.42 + seed.z * .34) - t * t * .34 + sin(t * 4.0 + uTime * .7 + lane * 7.0) * .012 * t;
    float z = .185 + t * (.95 + seed.w * .5);
    return vec3(x, y, z);
  }
  void main(){
    float t = position.y;
    vec3 p = path(t);
    vec3 q = path(min(t + .02, 1.02));
    vec3 dir = normalize(q - p + 1e-5);
    vec3 side = normalize(cross(dir, normalize(cameraPosition - (modelMatrix * vec4(p,1.)).xyz)));
    p += side * position.x * (.004 + t * .030) * (.5 + seed.w * 1.3);
    vX = position.x; vT = t; vPhase = seed.y; vFade = .45 + .55 * seed.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }`;
const frag = /* glsl */ `
  uniform float uTime, uFlow; uniform vec3 uColor;
  varying float vT, vPhase, vFade, vX;
  void main(){
    float head = fract(uTime * (.12 + .16 * uFlow) + vPhase);
    float d = head * 1.5 - vT;
    float streak = smoothstep(0., .16, d) * smoothstep(.75, .10, d);
    float soft = 1. - vX * vX; soft *= soft; // feathered edges: vapour, not ribbon
    float ends = smoothstep(0., .06, vT) * smoothstep(.92, .30, vT);
    gl_FragColor = vec4(uColor, (streak * .30 + .022) * soft * ends * vFade * (.25 + .75 * uFlow));
    #include <colorspace_fragment>
  }`;

/** Ribbons of air leaving the louvre. `state` is mutated by the parent each frame to avoid re-renders. */
export function Air({ state }: { state: React.RefObject<{ flow: number; swing: number }> }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const geo = useMemo(() => {
    const strip = new THREE.PlaneGeometry(2, 1, 1, 36); strip.translate(0, 0.5, 0);
    const g = new THREE.InstancedBufferGeometry(); g.index = strip.index; g.setAttribute('position', strip.attributes.position);
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    const seeds = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) seeds.set([-0.42 + (0.84 * i) / (N - 1), rnd(), rnd(), rnd()], i * 4);
    g.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 4)); g.instanceCount = N; return g;
  }, []);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uSwing: { value: 0 }, uFlow: { value: 0.5 }, uColor: { value: new THREE.Color('#ffffff') } }), []);
  useFrame((_, dt) => {
    const u = mat.current?.uniforms; if (!u) return;
    u.uTime.value += Math.min(dt, 0.05); u.uFlow.value = state.current.flow; u.uSwing.value = state.current.swing;
  });
  return <mesh geometry={geo} frustumCulled={false} renderOrder={5}><shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent depthWrite={false} side={THREE.DoubleSide} /></mesh>;
}
