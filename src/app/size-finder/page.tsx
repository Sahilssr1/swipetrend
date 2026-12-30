import { SizeFinder } from '@/components/product/SizeFinder';
import { Notes } from '@/components/ui';
import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('Find your size', 'Set your room’s length and width to see the BTU it needs and the Hitachi ACs that cover it, using Hitachi India’s own sizing rule.', '/size-finder');
export default function Page() {
  return (<><div className="wrap"><header className="intro"><h1 className="d1">How big is the room?</h1><p className="lead">Too small and it never catches up. Too large and you pay for cooling you don’t use. Start with the floor.</p></header></div><SizeFinder /><div style={{ height: 'var(--sec)' }} /><Notes ids={['sizing', 'energy']} /></>);
}
