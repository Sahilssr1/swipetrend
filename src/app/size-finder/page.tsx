import { PageLd } from '@/components/ui/PageLd';
import { SizeFinder } from '@/components/product/SizeFinder';
import { Notes } from '@/components/ui';
import { pageMeta } from '@/lib/seo';
import '../pages.css';
export const metadata = pageMeta('/size-finder');
export default function Page() {
  return (<><PageLd path="/size-finder" /><div className="wrap"><header className="intro"><h1 className="d1">What size AC do you need?</h1><p className="lead">Three quick steps. Too small and the room never cools. Too big and you pay for power you don’t use.</p></header></div><SizeFinder /><div style={{ height: 'var(--sec)' }} /><Notes ids={['sizing', 'energy']} /></>);
}
