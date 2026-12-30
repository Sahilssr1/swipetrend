'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { modelById } from '@/data/catalog';
import { MAX, useCompare } from '@/lib/compare';
import './tray.css';

export function CompareTray() {
  const { ids, toggle, clear } = useCompare();
  const path = usePathname();
  const show = ids.length > 0 && path.startsWith('/air-conditioners');
  return (
    <AnimatePresence>
      {show && (
        <motion.section className="tray" aria-label="Models to compare" initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}>
          <ul>{ids.map(id => { const m = modelById(id)!; return <li key={id}><span><b>{m.name}</b> <span className="num">{m.code}</span></span><button onClick={() => toggle(id)} aria-label={`Remove ${m.name} ${m.code}`}>×</button></li>; })}</ul>
          <div className="tray__end">
            <button className="link" onClick={clear}>Clear</button>
            {ids.length > 1 ? <Link href="/compare" className="btn btn--brand btn--sm">Compare {ids.length}</Link> : <span className="small">Add one more, up to {MAX}</span>}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
