import type { Model } from '@/data/catalog';
import { Accordion } from '@/components/ui/Accordion';
export function SpecTable({ m }: { m: Model }) {
  return (
    <div className="acc--wide">
      <Accordion open={1} items={m.specs.map(([g, rows]) => ({
        id: `spec-${g.toLowerCase().replace(/\W+/g, '-')}`, title: g,
        body: <div className="table-wrap"><table className="spec"><tbody>{rows.map(([l, u, v], i) => <tr key={l + i}><th scope="row">{l}{u && <span className="small">, {u}</span>}</th><td className={v === 'No' ? 'no' : undefined}>{v}</td></tr>)}</tbody></table></div>,
      }))} />
    </div>
  );
}
