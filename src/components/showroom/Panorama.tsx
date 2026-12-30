'use client';
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { Stop } from '@/data/showroom';

export interface View { yaw: number; pitch: number; fov: number; vy: number; vp: number; moving: number }
const vert = `varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 0., 1.); }`;
const frag = /* glsl */ `
  uniform sampler2D a, b; uniform float mixT, tanH, ratio; uniform vec3 R, U, F; varying vec2 q;
  vec3 look(sampler2D t, float z){
    vec3 d = normalize(F + R * q.x * tanH * ratio * z + U * q.y * tanH * z);
    return texture2D(t, vec2(.5 + atan(d.x, d.y) / 6.2831853, .5 + asin(clamp(d.z, -1., 1.)) / 3.14159265)).rgb;
  }
  void main(){
    // walking: the old view rushes past while the new one settles in
    vec3 col = mixT < .001 ? look(b, 1.) : mix(look(b, 1. + .28 * mixT), look(a, 1. - .42 * (1. - mixT)), smoothstep(.15, .85, mixT));
    vec2 v = q * .5; gl_FragColor = vec4(col * (1. - dot(v, v) * .22), 1.);
  }`;

const cache = new Map<string, Promise<THREE.Texture>>();
function load(url: string) {
  let p = cache.get(url);
  if (!p) {
    p = new Promise<THREE.Texture>((ok, no) => new THREE.ImageBitmapLoader().setOptions({ imageOrientation: 'flipY' }).load(url, bmp => {
      const t = new THREE.Texture(bmp as unknown as HTMLImageElement); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true; ok(t);
    }, undefined, e => { cache.delete(url); no(e); }));
    cache.set(url, p);
  }
  return p;
}

function Stage({ stop, step, onSettled, onError, bind }: { stop: Stop; step: (dt: number, walking: boolean) => { view: View; again: boolean }; onSettled: (sharp: boolean) => void; onError: () => void; bind: (draw: () => void) => void }) {
  const { invalidate, gl, size } = useThree();
  const mat = useRef<THREE.ShaderMaterial>(null); const t = useRef(0); const next = useRef<{ tex: THREE.Texture; walk: boolean } | null>(null); const shown = useRef<(THREE.Texture | null)[]>([null, null]);
  const uniforms = useMemo(() => ({ a: { value: null as THREE.Texture | null }, b: { value: null as THREE.Texture | null }, mixT: { value: 0 }, tanH: { value: 1 }, ratio: { value: 1 }, R: { value: new THREE.Vector3() }, U: { value: new THREE.Vector3() }, F: { value: new THREE.Vector3() } }), []);
  useEffect(() => { bind(invalidate); }, [bind, invalidate]);
  useEffect(() => { invalidate(); }, [size, invalidate]);
  useEffect(() => {
    let live = true; const max = gl.capabilities.maxTextureSize; const phone = Math.min(window.innerWidth, window.innerHeight) < 700;
    const hi = !phone && max >= 6144 ? stop.hi.src : stop.mid.src;
    const show = (tex: THREE.Texture, walk: boolean) => {
      if (!live) return; next.current = { tex, walk: walk || !!next.current?.walk }; invalidate();
    };
    load(stop.low.src).then(low => { show(low, true); onSettled(false); return load(hi); }).then(sharp => {
      if (!live) return; show(sharp, false); onSettled(true);
      // keep only the view on screen at full size; the others reload from the browser cache
      for (const [k, p] of cache) if (k !== hi && !k.includes('-s.')) { cache.delete(k); void p.then(x => { if (!shown.current.includes(x)) x.dispose(); }); }
    }).catch(() => { if (live) onError(); });
    return () => { live = false; };
  }, [stop, gl, invalidate, onSettled, onError]);
  useFrame((_, raw) => {
    const u = mat.current?.uniforms; if (!u) return; const dt = Math.min(raw, 0.05); const n = next.current;
    if (n) { if (n.walk && u.b.value) { u.a.value = u.b.value; t.current = 1; } u.b.value = n.tex; next.current = null; shown.current = [u.a.value, n.tex]; }
    if (!u.b.value) return;
    if (t.current > 0) { t.current = Math.max(0, t.current - dt / 0.75); if (t.current === 0) { u.a.value = null; shown.current = [null, u.b.value]; } }
    const { view: v, again } = step(dt, t.current > 0);
    const cp = Math.cos(v.pitch), sp = Math.sin(v.pitch), cy = Math.cos(v.yaw), sy = Math.sin(v.yaw);
    u.F.value.set(sy * cp, cy * cp, sp); u.R.value.set(cy, -sy, 0); u.U.value.crossVectors(u.R.value, u.F.value);
    u.ratio.value = size.width / size.height; u.tanH.value = Math.tan(v.fov / 2); u.mixT.value = t.current * t.current * (3 - 2 * t.current);
    if (again) invalidate();
  });
  return <mesh frustumCulled={false}><planeGeometry args={[2, 2]} /><shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} depthTest={false} depthWrite={false} /></mesh>;
}
export default function Panorama(props: React.ComponentProps<typeof Stage>) {
  return <Canvas dpr={[1, 2]} frameloop="demand" resize={{ scroll: false }} gl={{ antialias: false, alpha: false, depth: false, stencil: false, toneMapping: THREE.NoToneMapping }} aria-hidden="true"><Stage {...props} /></Canvas>;
}
