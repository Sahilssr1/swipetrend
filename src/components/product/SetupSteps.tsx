'use client';
import Stepper from '@/components/reactbits/Stepper';
const steps = [
  ['Open the pairing page', 'Keep the AC plugged in. Open airCloud Go, sign in and tap “Add Air Conditioner” on the home screen.'],
  ['Scan the QR code', 'It is on the “SSID & KEY” label, in the user manual or behind the front panel of the indoor unit.'],
  ['Confirm your Wi-Fi', 'Check that the app shows your home network, then enter its password. Tap Edit if it shows the wrong one.'],
  ['Turn the AC on', 'Start with it off, then switch it on. It stays in pairing mode for 10 minutes and the Wi-Fi light blinks.'],
  ['Wait for the connection', 'The Wi-Fi light stops blinking and stays on once the AC has joined your router.'],
  ['Name it', 'Choose something easy to say out loud. Voice assistants struggle with unusual names.'],
  ['Done', 'The app confirms the setup. The AC may go offline for a short while to update its software.'],
];
export function SetupSteps() {
  return <div className="steps-wrap"><Stepper theme="light" indicator="bars" width={620} radius={14} accentColor="#cf0a1e" nextButtonText="Next step" completeButtonText="Finish" completedContent={<div><h3 className="d3">All paired.</h3><p className="muted">If it didn’t work, press Mode and On Timer together on the remote to re-enter pairing mode, then start again.</p></div>}>{steps.map(([t, b], i) => <div key={t}><p className="small muted">Step {i + 1} of {steps.length}</p><h3 className="d3">{t}</h3><p className="lead">{b}</p></div>)}</Stepper></div>;
}
