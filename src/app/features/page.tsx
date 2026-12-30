import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { families, featureInfo, modelsOf, type Feature } from '@/data/catalog';
import { Btn } from '@/components/ui';
import { meta } from '@/lib/seo';
import '../pages.css';
import { Words } from '@/components/ui/Words';
export const metadata = meta('Features', 'Every feature on Hitachi split, window and cassette ACs, explained plainly and matched to the models that have it.', '/features');
const moments: [string, Feature[], string][] = [
  ['You walk in at 45 °C', ['powerful', 'xpandable'], 'Powerful mode runs at full output, and Xpandable adds capacity while the room catches up.'],
  ['Lights out', ['sleep', 'backlight'], 'Good Sleep mode adjusts overnight. The backlit remote means no fumbling for the switch.'],
  ['Everyone’s over', ['octa', 'swing4'], 'Octa Sensor registers the crowd. Four-way swing gets air to the person in the corner.'],
  ['The monsoon arrives', ['softdry', 'hydrophilic'], 'Soft Dry clears moisture from the coil, and coated fins let water run off.'],
  ['Power cut, 3 am', ['restart'], 'Auto restart brings cooling back by itself on the models that have it.'],
  ['Out for the weekend', ['iceclean', 'wifi'], 'Start a self-clean from your phone and come home to a rinsed coil.'],
];
const all = Object.keys(featureInfo) as Feature[];
export default function Page() {
  return (
    <>
      <div className="wrap"><header className="intro"><h1 className="d1">What it does on a Tuesday.</h1><p className="lead">Technology explains how an AC works. This page is about living with one.</p></header></div>
      <section className="sec sec--night" aria-label="Everyday moments"><div className="wrap uses">{moments.map(([t, fs, b]) => <SpotlightCard key={t} spotlightColor="#cfe3ec" intensity={0.16} spotlightSize={320}><div><h2 className="d3">{t}</h2><p style={{ marginTop: '.8rem', color: 'var(--night-ink-2)' }}>{b}</p></div><p className="small">{fs.map(f => featureInfo[f].label).join(' and ')}</p></SpotlightCard>)}</div></section>
      <section className="sec" aria-labelledby="mx"><div className="wrap">
        <div className="head-row"><h2 id="mx" className="d2"><Words>Feature by feature</Words></h2><p className="lead">Taken from the published tables. “Not listed” means the table for that family does not mention it.</p></div>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Feature table"><table className="matrix"><thead><tr><th scope="col">Feature</th>{families.map(f => <th key={f.id} scope="col">{f.name}</th>)}</tr></thead>
          <tbody>{all.map(k => <tr key={k}><th scope="row"><b>{featureInfo[k].label}</b><span className="small muted">{featureInfo[k].body}</span></th>{families.map(f => { const ms = modelsOf(f.id); const n = ms.filter(m => m.features.includes(k)).length; return <td key={f.id} className={n === 0 ? 'none' : n < ms.length ? 'part' : undefined}>{n === 0 ? 'Not listed' : n === ms.length ? 'Yes' : `${n} of ${ms.length} models`}</td>; })}</tr>)}</tbody></table></div>
      </div></section>
      <section className="sec sec--white"><div className="wrap end"><h2 className="d2"><Words>Know what you want?</Words></h2><div className="btns"><Btn href="/air-conditioners">Filter the range</Btn><Btn href="/size-finder" variant="line">Find your size</Btn></div></div></section>
    </>
  );
}
