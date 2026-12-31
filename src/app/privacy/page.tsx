import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('Privacy', 'What this site stores: the models you add to compare, on your own device, and nothing else.', '/privacy');
export default function Page() {
  return (<div className="wrap" style={{ paddingBottom: 'var(--sec)' }}><header className="intro"><h1 className="d1">Privacy</h1></header><div className="prose">
    <p className="lead">This site has no accounts, no analytics and no advertising. The only outside content is the Google map on the contact page.</p>
    <h2 className="d3">What stays on your device</h2><p>The models you add to compare are saved in your browser’s local storage so they are there next time. Use Clear on the compare page to remove them.</p>
    <h2 className="d3">The contact form</h2><p>The form writes a message and opens it in your own WhatsApp or email app. Nothing reaches us until you press send there. We then use your details only to answer you.</p>
    <h2 className="d3">The map</h2><p>The contact page shows a map from Google. When it loads, Google receives your IP address and may set its own cookies, as it does on any site with a Google map. The other pages don’t load it.</p>
    <h2 className="d3">Hosting</h2><p>The site is hosted by Vercel, which may keep standard request logs, including IP addresses, to run and secure its service.</p>
  </div></div>);
}
