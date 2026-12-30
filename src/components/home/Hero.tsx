'use client';
import dynamic from 'next/dynamic';
import { getImageProps } from 'next/image';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Counter from '@/components/reactbits/Counter';
import { Btn, Ref } from '@/components/ui';
import { useMedia, useReducedMotion, useWebGL } from '@/lib/hooks';
import { heatOf, plates, sunOf, type Plate } from '@/data/plates';
import './hero.css';

const Scene = dynamic(() => import('@/components/three/HeroScene'), { ssr: false });
const MIN = 16, MAX = 30;

const word = (t: number) => (t <= 18 ? 'Fetch a blanket' : t <= 21 ? 'Properly cold' : t <= 23 ? 'Cool' : t === 24 ? 'The default on every star-rated AC in India' : t <= 26 ? 'Easy on the bill' : t <= 28 ? 'Just taking the edge off' : 'Is it even on?');

/** The same photograph the WebGL layer uses, so the page looks finished before any script runs. */
function Still({ light, eager }: { light: 'hot' | 'cool'; eager?: boolean }) {
  const common = { alt: '', fill: true, quality: 85, sizes: '100vw', ...(eager ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {}) };
  const d = getImageProps({ ...common, src: plates.desktop[light] }).props;
  const { srcSet, ...m } = getImageProps({ ...common, src: plates.phone[light] }).props;
  return <picture><source media="(min-width: 821px)" srcSet={d.srcSet} sizes="100vw" /><source srcSet={srcSet} sizes="100vw" /><img {...m} alt="" className={`hero__still hero__still--${light}`} /></picture>;
}

/** Where the unit's display sits on screen: the photograph's own camera, cropped like object-fit: cover. */
function Readout({ plate, value }: { plate: Plate; value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current, box = el?.parentElement; if (!el || !box) return;
    const place = () => {
      const w = box.clientWidth, h = box.clientHeight, s = Math.max(w / plate.w, h / plate.h), fw = plate.w * s, fh = plate.h * s;
      const m = (fw / plate.vw) * (plate.dist / (plate.dist - 0.23)); // pixels per metre at the front panel
      el.style.left = `${fw / 2 + (0.36 - plate.cx) * m - (fw - w) * plate.ax}px`; el.style.top = `${fh / 2 - (0.178 - plate.cy) * m - (fh - h) * plate.ay}px`;
      el.style.fontSize = `${0.036 * m}px`; el.style.opacity = '1';
    };
    const ro = new ResizeObserver(place); ro.observe(box); return () => ro.disconnect();
  }, [plate]);
  return <span ref={ref} className="hero__temp" aria-hidden="true">{value}</span>;
}

export function Hero() {
  const phone = useMedia('(max-width: 820px)');
  const reduced = useReducedMotion();
  const gl = useWebGL();
  const [temp, setTemp] = useState(30);
  const [ready, setReady] = useState(false);
  const touched = useRef(false);
  const onReady = useCallback(() => setReady(true), []);
  const shown = reduced && !touched.current ? 24 : temp; // eslint-disable-line react-hooks/refs

  // Opening move: the room starts hot and settles at 24.
  useEffect(() => {
    if (reduced || (gl && !ready)) return;
    let t = 30;
    const id = setInterval(() => { if (touched.current || t <= 24) return clearInterval(id); t -= 1; setTemp(t); }, 330);
    return () => clearInterval(id);
  }, [reduced, ready, gl]);

  return (
    <section className="hero" style={{ '--heat': heatOf(shown), '--sun': sunOf(shown), '--cold': Math.min(1, Math.max(0, (23 - shown) / 7)), '--k': (shown - MIN) / (MAX - MIN) } as CSSProperties} aria-labelledby="hero-title">
      <div className="hero__stage" data-ready={ready || undefined}>
        <Still light="hot" eager />
        <Still light="cool" />
        <i className="hero__cold" />
        <Readout plate={phone ? plates.phone : plates.desktop} value={shown} />
        {gl && <Scene phone={phone} temp={shown} still={reduced} onReady={onReady} />}
      </div>
      <div className="wrap hero__body">
        <h1 id="hero-title" className="hero__title">
          <span className="sr">54° outside, 24° in here. Hitachi air conditioners from Swipetrend, Patna.</span>
          <span aria-hidden="true"><span className="nowrap">54° outside,</span><br /><span className="nowrap"><Counter value={shown} fontSize="1em" tabular={false} suffix="°" duration={0.55} bounce={0.08} motionBlur={false} fade={0.02} /> in here.</span></span>
        </h1>
        <div className="hero__foot">
          <p className="hero__lead">Swipetrend is a Hitachi Exclusive Brand Store in Patna. Our Signature Series and Toushi+ ACs are designed for up to 54 °C outside.<Ref n={1} /></p>
          <div className="dial">
            <label htmlFor="dial" className="dial__label"><span>Room temperature</span><output htmlFor="dial" aria-live="off">{word(shown)}{shown === 24 && <Ref n={2} />}</output></label>
            <div className="dial__ticks" aria-hidden="true">{Array.from({ length: MAX - MIN + 1 }, (_, i) => <i key={i} data-major={(i + MIN) % 2 === 0 || undefined} data-on={i + MIN === shown || undefined}><span className="num">{(i + MIN) % 2 === 0 ? i + MIN : ''}</span></i>)}</div>
            <input id="dial" className="slider" type="range" min={MIN} max={MAX} step={1} value={shown} aria-valuetext={`${shown} degrees Celsius`} onChange={e => { touched.current = true; setTemp(+e.target.value); }} onPointerDown={() => { touched.current = true; }} />
          </div>
          <div className="btns hero__btns"><Btn href="/air-conditioners">See the range</Btn><Btn href="/size-finder" variant="line">Find your size</Btn></div>
        </div>
      </div>
    </section>
  );
}
