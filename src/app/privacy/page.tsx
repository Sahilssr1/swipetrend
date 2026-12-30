import { meta } from '@/lib/seo';
import '../pages.css';
export const metadata = meta('Privacy', 'What this site stores: the models you add to compare, on your own device, and nothing else.', '/privacy');
export default function Page() {
  return (<div className="wrap" style={{ paddingBottom: 'var(--sec)' }}><header className="intro"><h1 className="d1">Privacy</h1></header><div className="prose">
    <p className="lead">This site has no accounts, no analytics and no advertising or tracking cookies.</p>
    <h2 className="d3">What stays on your device</h2><p>The models you add to compare are saved in your browser’s local storage so they are there next time. Use Clear on the compare page to remove them.</p>
    <h2 className="d3">The contact form</h2><p>The form writes a message and opens it in your own WhatsApp or email app. We never receive it. Once you press send, the privacy terms of that app and of Hitachi customer care apply.</p>
    <h2 className="d3">Hosting</h2><p>The site is hosted by Vercel, which may keep standard request logs, including IP addresses, to run and secure its service.</p>
  </div></div>);
}
