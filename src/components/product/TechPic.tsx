'use client';
import dynamic from 'next/dynamic';
import Image, { type StaticImageData } from 'next/image';
import { useCallback, useState } from 'react';
import { Safe3D } from '@/components/three/Safe3D';
import { useWebGL } from '@/lib/hooks';
const Studio = dynamic(() => import('@/components/three/Studio'), { ssr: false });
/** A technology picture; where we have the part as a model, it opens in 3D. */
export function TechPic({ img, alt, fit, body, name }: { img: StaticImageData; alt: string; fit?: string; body?: string; name: string }) {
  const gl = useWebGL(); const [three, setThree] = useState(false); const [ready, setReady] = useState(false); const onReady = useCallback(() => setReady(true), []); const onFail = useCallback(() => setThree(false), []);
  return (
    <div className="tech__pic" data-fit={fit} data-three={(three && ready) || undefined}>
      {!(three && ready) && <Image src={img} alt={alt} sizes="(max-width: 860px) 92vw, 42vw" placeholder="blur" />}
      {three && body && <div className="tech__3d"><Safe3D onFail={onFail}><Studio body={body} onReady={onReady} /></Safe3D></div>}
      {three && ready && <span className="tech__hint">Drag to turn it</span>}
      {gl && body && <button type="button" className="btn btn--sm" onClick={() => { setThree(!three); setReady(false); }}>{three ? 'Back to picture' : 'View in 3D'}<span className="sr">: {name}</span></button>}
    </div>
  );
}
