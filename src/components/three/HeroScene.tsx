'use client';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { heatOf, plates, sunOf, type Plate } from '@/data/plates';
import { Air } from './Air';
import { Digits } from './Digits';

const vert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const frag = /* glsl */ `
  uniform sampler2D hot, cool; uniform float uSun, uCold, uTime; varying vec2 vUv;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
  void main(){
    // both frames share one camera, so blending them is blending the light
    vec3 col = mix(texture2D(cool, vUv).rgb, texture2D(hot, vUv).rgb, uSun);
    float l = dot(col, vec3(.2126,.7152,.0722));
    // grade: warm highlights in the heat, blue shadows in the cool
    col *= mix(vec3(1.), mix(vec3(.96,.92,.90), vec3(1.05,.99,.90), smoothstep(.1,.6,l)), uSun * .7);
    col *= mix(vec3(1.), mix(vec3(.74,.93,1.10), vec3(.90,1.,1.04), smoothstep(.05,.6,l)), uCold);
    vec2 v = vUv - .5; col *= 1. - dot(v, v) * .30;
    gl_FragColor = vec4(col, 1.);
    #include <colorspace_fragment>
    gl_FragColor.rgb += (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .014;
  }`;

function Stage({ plate, temp, still, onReady }: { plate: Plate; temp: number; still: boolean; onReady: () => void }) {
  const [hot, cool] = useTexture([plate.hot.src, plate.cool.src], t => { for (const x of t) { x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; } });
  const { size, invalidate } = useThree();
  const mat = useRef<THREE.ShaderMaterial>(null);
  const air = useRef({ flow: 0.3, swing: 0 });
  const drift = useRef({ x: 0, y: 0 });
  const uniforms = useMemo(() => ({ hot: { value: hot }, cool: { value: cool }, uSun: { value: 1 }, uCold: { value: 0 }, uTime: { value: 0 } }), [hot, cool]);
  const vh = (plate.vw * plate.h) / plate.w;

  useEffect(() => { invalidate(); onReady(); }, [onReady, invalidate]);
  useEffect(() => { invalidate(); }, [temp, invalidate, size]);

  useFrame(({ pointer, camera }, raw) => {
    const dt = still ? 1 : Math.min(raw, 0.05); const u = mat.current?.uniforms; if (!u) return;
    const k = still ? 60 : 1.8; const heat = heatOf(temp);
    u.uSun.value = THREE.MathUtils.damp(u.uSun.value, sunOf(temp), k, dt);
    u.uCold.value = THREE.MathUtils.damp(u.uCold.value, THREE.MathUtils.clamp((23 - temp) / 7, 0, 1), k, dt);
    u.uTime.value = still ? 0 : u.uTime.value + dt;
    air.current.flow = THREE.MathUtils.damp(air.current.flow, 1 - heat * 0.85, 1.5, dt);
    air.current.swing = THREE.MathUtils.damp(air.current.swing, still ? -0.15 : pointer.x * 0.5 - 0.14, 1.3, dt);
    drift.current.x = THREE.MathUtils.damp(drift.current.x, still ? 0 : pointer.x, 2, dt);
    drift.current.y = THREE.MathUtils.damp(drift.current.y, still ? 0 : pointer.y, 2, dt);
    // Crop the original camera exactly like CSS object-fit: cover, with a little spare for pointer drift.
    const s = Math.max(size.width / plate.w, size.height / plate.h) * 1.025; const fw = plate.w * s, fh = plate.h * s;
    const c = camera as THREE.PerspectiveCamera;
    c.position.set(plate.cx, plate.cy, plate.dist); c.rotation.set(0, 0, 0);
    c.fov = THREE.MathUtils.radToDeg(2 * Math.atan(vh / 2 / plate.dist)); c.aspect = plate.w / plate.h;
    const mx = (fw - size.width) * plate.ax, my = (fh - size.height) * plate.ay;
    c.setViewOffset(fw, fh, THREE.MathUtils.clamp(mx + drift.current.x * 9, 0, fw - size.width), THREE.MathUtils.clamp(my - drift.current.y * 6, 0, fh - size.height), size.width, size.height);
  });
  return (
    <>
      <mesh position={[plate.cx, plate.cy, 0]} renderOrder={-1}><planeGeometry args={[plate.vw, vh]} /><shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} depthWrite={false} /></mesh>
      <Digits value={temp} dark />
      <Air state={air} />
    </>
  );
}

export default function HeroScene({ phone, temp, active, still, onReady }: { phone: boolean; temp: number; active: boolean; still: boolean; onReady: () => void }) {
  return (
    <Canvas key={phone ? 'p' : 'd'} dpr={[1, 1.75]} frameloop={still ? 'demand' : active ? 'always' : 'never'} camera={{ manual: true, near: 0.1, far: 12 }} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} aria-hidden="true">
      <Suspense fallback={null}><Stage plate={phone ? plates.phone : plates.desktop} temp={temp} still={still} onReady={onReady} /></Suspense>
    </Canvas>
  );
}
