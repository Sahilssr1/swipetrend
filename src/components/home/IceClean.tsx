'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { coil } from '@/media';
import { Ref } from '@/components/ui';
import { useNear, useReducedMotion, useWebGL } from '@/lib/hooks';
import './iceclean.css';

const Dissolve = dynamic(() => import('@/components/three/Dissolve'), { ssr: false });
const steps = [
  { img: coil.dust, alt: 'Close-up of cooling fins and copper pipes covered in dust fibres', title: 'Every coil gathers dust.', body: 'Air passes through the fins all day and leaves its dust behind. Less air gets through, and cooling suffers.' },
  { img: coil.frost, alt: 'The same fins coated in white frost', title: 'So it freezes itself.', body: 'iceClean, powered by FrostWash, grows a layer of frost across the indoor coil. The dust is locked in with it.' },
  { img: coil.wash, alt: 'The same fins clean, with water droplets running down them', title: 'Then lets go.', body: 'The frost melts and rinses dust, mould and bacteria off the metal. No ladder, no brush.' },
];

const SRCS = steps.map(s => s.img.src);

export function IceClean({ firstNote }: { firstNote: number }) {
  const reduced = useReducedMotion();
  const gl = useWebGL();
  const [near, inRange] = useNear<HTMLDivElement>('150% 0px', true);
  const pin = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const draw = useRef<(p: number) => void>(() => {});
  const bind = useCallback((fn: (p: number) => void) => { draw.current = fn; fn(progress.current); }, []);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (reduced || !pin.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: pin.current, start: 'top top', end: 'bottom bottom',
      onUpdate: s => {
        // hold on each state for a moment, dissolve in between
        const p = s.progress;
        const next = gsap.utils.clamp(0, 1, (p - 0.16) / 0.26) + gsap.utils.clamp(0, 1, (p - 0.58) / 0.26);
        if (next !== progress.current) { progress.current = next; draw.current(next); }
        setStep(p < 0.3 ? 0 : p < 0.7 ? 1 : 2);
      },
    });
    return () => st.kill();
  }, [reduced]);

  return (
    <section className="ice sec--night" aria-labelledby="ice-title">
      <h2 id="ice-title" className="sr">iceClean: how the coil cleans itself</h2>
      <div ref={near}>
        <div ref={pin} className="ice__track" data-static={reduced || undefined}>
          <div className="ice__pin">
            <div className="ice__img" data-ready={ready || undefined}>
              {steps.map((s, i) => <Image key={s.title} src={s.img} alt={s.alt} fill sizes="100vw" data-on={i <= step || undefined} />)}
              {gl && !reduced && inRange && <Dissolve srcs={SRCS} bind={bind} onReady={onReady} />}
            </div>
            <div className="ice__copy wrap">
              {steps.map((s, i) => (
                <div key={s.title} className="ice__step" data-state={i === step ? 'on' : i < step ? 'past' : 'next'}>
                  <h3 className="d1">{s.title}</h3><p className="lead">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="wrap ice__proof">
        <div className="drop" role="img" aria-label="Airflow lost after about two simulated years of dust: 18 percent without FrostWash, 6 percent with it">
          <div><span className="drop__bar" style={{ '--v': 18 / 18 } as React.CSSProperties} /><b className="num">18%</b><span>airflow lost without FrostWash</span></div>
          <div><span className="drop__bar drop__bar--cool" style={{ '--v': 6 / 18 } as React.CSSProperties} /><b className="num">6%</b><span>airflow lost with FrostWash</span></div>
        </div>
        <div className="ice__facts">
          <p className="d3">After roughly two simulated years of household dust, the unit that washed itself had lost a third as much airflow.<Ref n={firstNote} /></p>
          <p className="muted">One FrostWash cycle removed 99% of bacteria and viruses and 95% of mould from the heat exchanger in laboratory tests.<Ref n={firstNote + 1} /></p>
        </div>
      </div>
    </section>
  );
}
