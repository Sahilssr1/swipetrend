import { Btn } from '@/components/ui';
import { HomeDemo } from './HomeDemo';
import { Words } from '@/components/ui/Words';
export function AppTeaser() {
  return (
    <section className="sec sec--white app" aria-labelledby="app-title">
      <div className="wrap app__in app__in--demo">
        <div className="app__a"><h2 id="app-title" className="d2"><Words>Leave work. The room gets the message.</Words></h2><p className="lead">airCloud Go links the AC to your phone. It can start cooling as you head home and switch off when you leave.</p><p className="muted">Try it here: tap the phone or the remote and watch the AC. This is a demonstration, not your own AC.</p><Btn href="/aircloud-go">About airCloud Go</Btn></div>
        <HomeDemo />
        <ul className="app__b">
          <li><b>Smart-Fence</b><span className="muted">Uses your phone’s location to start and stop the AC.</span></li>
          <li><b>Voice control</b><span className="muted">Works with Google Home and Amazon Echo.</span></li>
          <li><b>Up to 20 people</b><span className="muted">Share access, with limits for children and guests.</span></li>
          <li><b>Remote iceClean</b><span className="muted">Start a self-clean while everyone is out.</span></li>
        </ul>
      </div>
    </section>
  );
}
