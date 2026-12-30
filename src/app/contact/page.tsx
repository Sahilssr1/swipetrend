import { Suspense } from 'react';
import { EnquiryForm } from '@/components/product/EnquiryForm';
import { Out } from '@/components/ui';
import { site } from '@/data/site';
import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('Contact', 'Write to Hitachi customer care by WhatsApp or email, call 1860-233-4448, or find a Bosch Home Comfort India branch office.', '/contact');
const offices: [string, string][] = [
  ['Ahmedabad', '9th Floor, Abhijeet-1, Mithakhali Six Road, Ahmedabad 380006'], ['Kadi (head office and works)', 'Hitachi Complex, Karan Nagar, Kadi, Dist. Mehsana 384440'], ['Noida', 'Parexl Square, C-171/2, 5th Floor, Sector 15B, Noida 201301'],
  ['Delhi', 'EFC Ltd, A-23, JDKD Corporate Park, Mohan Cooperative Industrial Area, Mathura Road, New Delhi 110044'], ['Gurgaon', 'SpringHouse Coworking, 3rd Floor, JMD Regent Arcade Mall, MG Road, Gurgaon 122002'], ['Lucknow', '8A Faizabad Road, opposite Dua Ka Ghar, Lucknow 226007'],
  ['Ludhiana', 'Sandhu Tower, B-20, 3369, Gurudev Nagar, Ferozepur Road, Ludhiana 141001'], ['Jaipur', 'S-14-15, Subhash Nagar Shopping Centre, Shastri Nagar, Jaipur 302016'], ['Mumbai', 'AWFIS, 9th Floor, R City Office Building, LBS Marg, Ghatkopar West, Mumbai 400086'],
  ['Pune', 'AWFIS Quantum Works, 2/15-16, off Paud Phata Road, Erandwane, Pune 411004'], ['Indore', 'AWFIS, 2nd Floor, Winway World Offices, Vijay Nagar, Indore 452010'], ['Bengaluru', 'AWFIS, Prestige Samrah Plaza, 4/2 St Mark’s Road, Bengaluru 560001'],
  ['Hyderabad', '1-8-303/33/1, 2nd Floor, Roxana, Sardar Patel Road, Secunderabad 500003'], ['Kolkata', 'Y-17, 4th Floor, Block EP, Sector V, Salt Lake, Kolkata 700091'], ['Kochi', 'AWFIS, First Floor, Mezhukkattil Matrix, Chittoor Road, Ernakulam, Kochi 682011'],
];
export default function Page() {
  const c = site.care;
  return (
    <>
      <div className="wrap"><header className="intro"><h1 className="d1">Say what you need.</h1><p className="lead">Fill this in and it becomes a message to Hitachi customer care, ready to send from your own WhatsApp or email.</p></header>
        <div className="contact"><Suspense fallback={<p>Loading the form…</p>}><EnquiryForm /></Suspense>
          <aside><h2 className="d3">Rather talk?</h2><ul className="rows" style={{ marginTop: '1.2rem' }}><li><p className="muted small">Customer care</p><a className="d3 num" style={{ textDecoration: 'none' }} href={c.phoneHref}>{c.phone}</a></li><li><p className="muted small">Landline</p><a className="d4" href={c.landlineHref}>{c.landline}</a></li><li><p className="muted small">Email</p><a className="d4" style={{ overflowWrap: 'anywhere' }} href={`mailto:${c.email}`}>{c.email}</a></li><li><Out href={site.links.dealers}>Find a dealer near you</Out></li></ul></aside></div>
      </div>
      <section className="sec" aria-labelledby="off"><div className="wrap"><div className="head-row"><h2 id="off" className="d2">Branch offices</h2><p className="lead">A selection of {site.company.name} offices. Call before visiting, and see the <Out href={site.links.contact}>official list</Out> for the rest.</p></div><ul className="offices">{offices.map(([n, a]) => <li key={n}><b>{n}</b><span className="muted">{a}</span></li>)}</ul></div></section>
    </>
  );
}
