import Link from 'next/link';
import { LegalPage } from '@/components/legal/LegalPage';
import { ChoicesButton } from '@/components/legal/PrivacyChoices';
import { Out } from '@/components/ui';
import { site } from '@/data/site';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta('/cookies');
export default function Page() {
  return <LegalPage path="/cookies" lead="This website sets no cookies of its own. Here is everything it saves, and the one optional feature that involves another company." points={['No advertising cookies.', 'No analytics or tracking cookies.', 'The Google map stays off until you turn it on.']} clauses={[
    { id: 'about', title: 'What cookies are', body: <p>Cookies are small files that a website saves in your browser. Browsers can also save small notes for a website in “local storage”. The difference: cookies are sent back to the website’s server each time, and local storage stays on your device.</p> },
    { id: 'ours', title: 'What this website saves', body: <><p>We use local storage for two things. Neither identifies you, and neither is sent to us.</p><div className="lg__table" tabIndex={0} role="region" aria-label="Table of saved items"><table><thead><tr><th scope="col">Name</th><th scope="col">What it does</th><th scope="col">How long</th></tr></thead><tbody><tr><th scope="row">compare</th><td>Remembers the ACs you add to your compare list</td><td>Until you clear it</td></tr><tr><th scope="row">privacy-choices</th><td>Remembers your privacy choices and the date you made them</td><td>Until you clear it</td></tr></tbody></table></div><p>They are needed for features you ask for, so they don’t need separate consent.</p></> },
    { id: 'map', title: 'The Google map', body: <><p>The contact page can show a Google map. It does not load until you press “Show the map here” or turn it on in your privacy choices. Then Google receives your IP address and browser details, and may read or set its own cookies. Google decides what those are; see its <Out href="https://policies.google.com/technologies/cookies">cookie page</Out>.</p><p>If you turn the map off, it stops loading here. Cookies that Google has already set stay in your browser until you delete them there.</p></> },
    { id: 'links', title: 'Links to other websites', body: <p>WhatsApp, Google Maps and Hitachi’s website open separately and follow their own cookie policies. Nothing from them loads here unless you press the link.</p> },
    { id: 'choices', title: 'Change your choices', body: <><p>Open your choices from the bottom of any page, or here.</p><div className="btns"><ChoicesButton className="btn">Open privacy choices</ChoicesButton></div></> },
    { id: 'browser', title: 'Clear them in your browser', body: <p>In your browser’s settings, look for “Site data” or “Cookies and site data”, find this website and delete it. The site keeps working, but your compare list will be empty.</p> },
    { id: 'changes', title: 'If this changes', body: <p>If we add analytics or anything else that is optional, we will list it here, keep it off, and ask you first. Questions: <a className="link" href={`mailto:${site.email}`}>{site.email}</a>. See also the <Link className="link" href="/privacy">Privacy Policy</Link>.</p> },
  ]} />;
}
