import { Suspense } from 'react';
import { CompareTable } from '@/components/product/CompareTable';
import { Notes } from '@/components/ui';
import { meta } from '@/lib/seo';
export const metadata = meta('Compare models', 'Put up to four Hitachi air conditioners side by side: energy use, sound, size, features and warranty.', '/compare');
export default function Page() {
  return (<><div className="wrap" style={{ paddingBottom: 'var(--sec)' }}><header className="intro"><h1 className="d1">Which AC is right for you?</h1><p className="lead">Put up to four side by side. We show what each one costs to run and what it does, in plain words.</p></header><Suspense fallback={<p>Loading your comparison…</p>}><CompareTable /></Suspense></div><Notes ids={['energy', 'throw', 'sizing']} /></>);
}
