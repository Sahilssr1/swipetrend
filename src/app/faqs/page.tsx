import { FaqList } from '@/components/ui/FaqList';
import { JsonLd } from '@/components/ui/JsonLd';
import { faqs } from '@/data/faqs';
import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('FAQs', 'Answers on AC size, star ratings, running cost, iceClean, warranty and the airCloud Go app for Hitachi air conditioners, from Swipetrend in Patna.', '/faqs');
export default function Page() {
  return (<><JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} /><div className="wrap" style={{ paddingBottom: 'var(--sec)' }}><header className="intro"><h1 className="d1">Good questions.</h1></header><FaqList /></div></>);
}
