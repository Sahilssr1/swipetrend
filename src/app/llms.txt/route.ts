import { families, modelsOf } from '@/data/catalog';
import { lines, tables } from '@/data/commercial';
import { faqs } from '@/data/faqs';
import { listings } from '@/data/listings';
import { pages } from '@/data/pages';
import { site } from '@/data/site';
import { references, services } from '@/data/company';
export const dynamic = 'force-static';
/** A plain-text summary of the site for AI assistants (llmstxt.org). Built from the same data as the pages. */
export function GET() {
  const u = (p: string) => site.url + p; const range = (a: number[], unit: string) => { const lo = Math.min(...a), hi = Math.max(...a); return lo === hi ? `${lo} ${unit}` : `${lo} to ${hi} ${unit}`; };
  const text = `# ${site.name}

> ${site.legal} is a heating, ventilation and air-conditioning (HVAC) company in Patna, Bihar, India, established in 2022. It is an authorised dealer of Hitachi air conditioners and runs a Hitachi Exclusive Brand Store. This is the dealer's own website, not Hitachi's.

- Store: ${site.store.lines.join(', ')} 801105, India
- Corporate office: ${site.office.lines.join(', ')}, India
- Phone: ${site.phones.map(p => p.label).join(', ')}
- WhatsApp: +${site.whatsappId}
- Email: ${site.email}
- Director: Mr. Pankaj Singh
- Team: 20+ people. Projects: 50+ since 2022, in Bihar.
- Prices are not published on the site because they change through the season. Ask for a quote.

## Services
${services.map(s => `- ${s.title}: ${s.body}`).join('\n')}

## Residential Hitachi ACs
${families.map(f => { const m = modelsOf(f.id); return `- [Hitachi ${f.name}](${u(`/air-conditioners/${f.id}`)}): ${f.kind}, ${m.length} model${m.length > 1 ? 's' : ''}, ${range(m.map(x => x.tons), 'ton')}, ${range(m.map(x => x.stars), 'star')}, ${range(m.map(x => Math.round(x.kwh)), 'units of electricity a year (BEE norms)')}. ${f.intro}`; }).join('\n')}

## Commercial Hitachi systems
${lines.map(l => `- [Hitachi ${l.name}](${u(`/business/${l.id}`)}): ${l.group}, ${tables[l.id].rows.length} models. ${l.intro}`).join('\n')}
${listings.map(l => `- [Hitachi ${l.name}](${u(`/more/${l.id}`)}): ${l.kind}. ${l.intro}`).join('\n')}

## Client references
${references.map(r => `- ${r.group}: ${r.items.map(([n, w]) => (w ? `${n} (${w})` : n)).join(', ')}`).join('\n')}

## Questions and answers
${faqs.map(f => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pages
${Object.entries(pages).map(([p, x]) => `- [${x.name}](${u(p)}): ${x.description}`).join('\n')}
`;
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
