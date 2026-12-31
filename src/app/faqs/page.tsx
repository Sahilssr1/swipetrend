import { PageLd } from '@/components/ui/PageLd';
import { FaqList } from '@/components/ui/FaqList';
import { JsonLd } from '@/components/ui/JsonLd';
import { faqs } from '@/data/faqs';
import { faqLd, pageMeta } from '@/lib/seo';
import '../pages.css';
export const metadata = pageMeta('/faqs');
export default function Page() {
  return (<><PageLd path="/faqs" /><JsonLd data={faqLd(faqs)} /><div className="wrap" style={{ paddingBottom: 'var(--sec)' }}><header className="intro"><h1 className="d1">Good questions.</h1></header><FaqList /></div></>);
}
