import { Suspense } from 'react';
import { CompareTable } from '@/components/product/CompareTable';
import { Notes } from '@/components/ui';
import { meta } from '@/lib/seo';
export const metadata = meta('Compare models', 'Put up to four Hitachi air conditioners side by side: energy use, sound, size, features and warranty.', '/compare');
export default function Page() {
  return (<><div className="wrap" style={{ paddingBottom: 'var(--sec)' }}><header className="intro"><h1 className="d1">Side by side.</h1><p className="lead">Up to four models. Add them here or from any product card, then send the link to whoever else gets a say.</p></header><Suspense fallback={<p>Loading your comparison…</p>}><CompareTable /></Suspense></div><Notes ids={['energy', 'throw']} /></>);
}
