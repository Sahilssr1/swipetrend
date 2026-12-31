import Link from 'next/link';
import { LegalPage } from '@/components/legal/LegalPage';
import { site } from '@/data/site';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta('/disclaimer');
export default function Page() {
  return <LegalPage path="/disclaimer" lead="What the information on this website can tell you, and what it can’t." clauses={[
    { id: 'general', title: 'General information', body: <p>This website gives general information about air conditioners and our work. It is not engineering, electrical or legal advice for your site. Please confirm the details with us before you buy or build.</p> },
    { id: 'hitachi', title: 'Our relationship with Hitachi', body: <p>{site.legal} is an authorised dealer of Hitachi air conditioners. This is the dealer’s own website. It is not run or checked by Hitachi, Ltd. or Bosch Home Comfort Group, who make or license the products. “Hitachi” is a trademark of Hitachi, Ltd., used here to identify the products we sell.</p> },
    { id: 'specs', title: 'Specifications', body: <p>Figures come from Hitachi India’s catalogues and product pages, as listed on <Link className="link" href="/about-this-site">Sources and pictures</Link>. They are measured in test conditions, and your results will differ with the room, the weather, the voltage, the installation and how you use the AC. Specifications can change without notice.</p> },
    { id: 'tools', title: 'Size finder and running costs', body: <p>The size finder uses floor area and a simple rule. It can’t see your walls, windows or roof, so we confirm the size on site. Running costs multiply the published yearly energy figure by the rate you choose. They leave out taxes, slabs and fixed charges, and are not a promise about your bill.</p> },
    { id: 'pictures', title: 'Pictures, 3D models and demonstrations', body: <p>Product photos are Hitachi’s. The 3D models, some room pictures, and the phone and remote demonstrations are our own illustrations. Colours, sizes and details can differ from the real product, and the 3D parts must not be used for repairs or spare parts. The 3D showroom shows our store as it was when we photographed it, so the displays may have changed.</p> },
    { id: 'projects', title: 'Projects and clients', body: <p>The projects and client names come from our own records. They show where we have worked, and don’t mean that the client recommends us or is connected with this website. Every project is different, so past work doesn’t promise the same result.</p> },
    { id: 'reviews', title: 'Google rating', body: <p>The Google rating on the contact page was read from our Google listing on 31 December 2026. The reviews belong to the people who wrote them. Open the listing to see the current rating.</p> },
    { id: 'care', title: 'Repairs and safety', body: <p>The checks on our support page are simple ones for owners. Don’t open an AC, touch its wiring or handle refrigerant yourself. Call a trained technician.</p> },
    { id: 'links', title: 'Other websites', body: <p>We aren’t responsible for the content or privacy practices of websites that we link to.</p> },
    { id: 'mistakes', title: 'Found a mistake?', body: <p>Please tell us at <a className="link" href={`mailto:${site.email}`}>{site.email}</a> and we will correct it. This page should be read with our <Link className="link" href="/terms">Terms &amp; Conditions</Link>.</p> },
  ]} />;
}
