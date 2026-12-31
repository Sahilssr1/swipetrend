import { pages, type PageInfo, type PagePath } from '@/data/pages';
import { crumbs, pageLd } from '@/lib/seo';
import { JsonLd } from './JsonLd';
/** Tells search and answer engines what a page is and where it sits. */
export function PageLd({ path }: { path: PagePath }) {
  const p: PageInfo = pages[path]; const under = p.under as PagePath | undefined;
  return <><JsonLd data={pageLd(path)} />{path !== '/' && <JsonLd data={crumbs([['Home', '/'], ...(under ? [[pages[under].name, under] as [string, string]] : []), [p.name, path]])} />}</>;
}
