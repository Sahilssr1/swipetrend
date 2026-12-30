'use client';
import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Finish } from '@/data/catalog';
import { finishCard } from '@/media';
import { Btn } from '@/components/ui';
import './finishes.css';
import { Words } from '@/components/ui/Words';

const list: { id: Finish; name: string; body: string; tone: string; ink: string; sw: string }[] = [
  { id: 'grey', name: 'Magnum Grey', body: 'For dark walls, home theatres and anyone who has ever painted around an AC.', tone: '#262c31', ink: '#eef2f2', sw: 'linear-gradient(160deg,#6b727a,#2b3035)' },
  { id: 'silver', name: 'Brushed Silver', body: 'Sits comfortably with steel, glass and concrete.', tone: '#aab4b8', ink: '#12171a', sw: 'linear-gradient(170deg,#eef0f1,#8d9397 45%,#d9dcde)' },
  { id: 'marble', name: 'Marble', body: 'Grey veining on white, for rooms that already have stone in them.', tone: '#dcd9d3', ink: '#12171a', sw: 'center/900% url(/marble.webp)' },
];
export function Finishes() {
  const [i, setI] = useState(0);
  const f = list[i];
  return (
    <section className="fin" style={{ background: f.tone, color: f.ink }} aria-labelledby="fin-title">
      <div className="wrap fin__in">
        <h2 id="fin-title" className="d1"><Words>An AC you<br />won’t hide.</Words></h2>
        <div className="fin__unit">
          <AnimatePresence initial={false}>
            <motion.div key={f.id} initial={{ opacity: 0, x: 70 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -70 }} transition={{ duration: 0.65, ease: [0.2, 0.7, 0.1, 1] }}>
              <Image src={finishCard[f.id]} alt={`Signature Series split AC in ${f.name}`} sizes="(max-width: 900px) 95vw, 70vw" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="fin__foot">
          <fieldset className="fin__sw"><legend className="sr">Signature Series finish</legend>
            {list.map((x, k) => <label key={x.id}><input type="radio" name="finish" className="sr" checked={k === i} onChange={() => setI(k)} /><i style={{ background: x.sw }} /><span>{x.name}</span></label>)}
          </fieldset>
          <p>{f.body}</p>
          <Btn href="/air-conditioners/signature" variant="line">Signature Series</Btn>
        </div>
      </div>
    </section>
  );
}
