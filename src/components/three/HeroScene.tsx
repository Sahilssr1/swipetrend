'use client';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { Unit, UNIT } from './Unit';
import { Air } from './Air';

const heatOf = (t: number) => THREE.MathUtils.clamp((t - 21) / 9, 0, 1);

const wallVert = /* glsl */ `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const wallFrag = /* glsl */ `
  uniform float uHeat, uTime; uniform vec2 uPos; uniform float uScale;
  varying vec2 vP;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
  float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q,0.)) + min(max(q.x,q.y),0.) - r; }
  void main(){
    vec3 cold = vec3(.520,.665,.735), hot = vec3(.775,.330,.150);
    vec3 col = mix(cold, hot, smoothstep(.12, .95, uHeat));
    // low sun through a blind: rakes across the wall, strongest when hot
    vec2 s = vec2(vP.x * .86 + vP.y * .5, vP.y * .86 - vP.x * .5);
    float slats = smoothstep(.40, .58, abs(fract(s.y * 5.4) - .5) * 2.);
    float win = smoothstep(-2.6, -1.2, s.x) * smoothstep(2.9, 1.2, s.x) * smoothstep(-1.75, -1.15, s.y) * smoothstep(1.55, .95, s.y);
    float sun = slats * win * mix(.10, .78, uHeat);
    float grain = noise(vP * 95.) * .5 + noise(vP * 31.) * .5;
    // contact and cast shadow of the unit
    vec2 p = (vP - uPos) / uScale - vec2(0., ${(UNIT.h / 2).toFixed(3)});
    vec2 b = vec2(${(UNIT.w / 2).toFixed(3)}, ${(UNIT.h / 2).toFixed(3)});
    float castS = 1. - smoothstep(-.02, mix(.16, .05, uHeat), box(p - vec2(.07, -.10), b, .04));
    float ao = 1. - smoothstep(-.02, .11, box(p, b, .03));
    col = mix(col, col * mix(vec3(1.30, 1.27, 1.22), vec3(1.62, 1.50, 1.30), uHeat), sun * (1. - castS * .95));
    col *= 1. - castS * mix(.20, .34, uHeat) - ao * .16;
    col *= .985 + grain * .035;
    col *= 1. - .16 * dot(vP * vec2(.22, .32), vP * vec2(.22, .32));
    gl_FragColor = vec4(col, 1.);
    #include <colorspace_fragment>
  }`;

function Stage({ temp, still, onReady }: { temp: number; still: boolean; onReady: () => void }) {
  const { viewport, size, invalidate } = useThree();
  const group = useRef<THREE.Group>(null);
  const wall = useRef<THREE.ShaderMaterial>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  const air = useRef({ flow: 0.5, swing: 0 });
  const uniforms = useMemo(() => ({ uHeat: { value: 1 }, uTime: { value: 0 }, uPos: { value: new THREE.Vector2() }, uScale: { value: 1 } }), []);
  const phone = size.width < 820;
  const scale = phone ? Math.min((viewport.width * 0.84) / UNIT.w, (viewport.height * 0.2) / UNIT.h) : Math.min((viewport.width * 0.43) / UNIT.w, (viewport.height * 0.3) / UNIT.h);
  const x = phone ? 0 : viewport.width * 0.2;
  const y = phone ? viewport.height * 0.19 : viewport.height * 0.115;

  useEffect(() => { onReady(); }, [onReady]);
  useEffect(() => { invalidate(); }, [temp, invalidate, size]);

  const hot = useMemo(() => new THREE.Color('#ffd2a0'), []);
  const cool = useMemo(() => new THREE.Color('#eaf5ff'), []);
  useFrame(({ pointer }, rawDt) => {
    const dt = still ? 1 : Math.min(rawDt, 0.05); const u = wall.current?.uniforms; if (!u || !group.current) return;
    const heat = heatOf(temp);
    u.uHeat.value = THREE.MathUtils.damp(u.uHeat.value, heat, still ? 50 : 1.7, dt);
    u.uTime.value += dt; u.uPos.value.set(x, y); u.uScale.value = scale;
    air.current.flow = THREE.MathUtils.damp(air.current.flow, 1 - heat * 0.8, 1.5, dt);
    air.current.swing = THREE.MathUtils.damp(air.current.swing, still ? -0.15 : pointer.x * 0.55 - 0.12, 1.4, dt);
    if (key.current) { key.current.color.lerpColors(cool, hot, u.uHeat.value); key.current.intensity = 1.7 + u.uHeat.value * 1.5; }
    if (!still) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.05, 2, dt);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.03, 2, dt);
    }
  });
  return (
    <>
      <mesh><planeGeometry args={[Math.max(viewport.width * 1.3, 6), Math.max(viewport.height * 1.3, 4)]} /><shaderMaterial ref={wall} vertexShader={wallVert} fragmentShader={wallFrag} uniforms={uniforms} /></mesh>
      <directionalLight ref={key} position={[-2.4, 2.6, 2.6]} intensity={2.4} />
      <group ref={group} position={[x, y, 0.004]} scale={scale}>
        <Unit digits={temp} swing={!still} />
        <Air state={air} />
      </group>
      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#8b979b']} />
        <Lightformer intensity={2.6} position={[-3, 3, 3]} scale={[5, 2, 1]} color="#fff4e6" />
        <Lightformer intensity={1.4} position={[3, 1, 3]} scale={[1.4, 4, 1]} color="#e6f3ff" />
        <Lightformer intensity={0.8} position={[0, -3, 2]} scale={[8, 2, 1]} color="#dfe7ea" />
      </Environment>
    </>
  );
}

export default function HeroScene({ temp, active, still, onReady }: { temp: number; active: boolean; still: boolean; onReady: () => void }) {
  return (
    <Canvas dpr={[1, 1.75]} frameloop={still ? 'demand' : active ? 'always' : 'never'} camera={{ fov: 26, position: [0, 0, 4.4], near: 0.1, far: 12 }} gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.NoToneMapping }} aria-hidden="true">
      <Suspense fallback={null}><Stage temp={temp} still={still} onReady={onReady} /></Suspense>
    </Canvas>
  );
}
