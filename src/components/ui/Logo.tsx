import { body, box, smile, word } from './logo-paths';
/** The Swipetrend logo, "Happy AC": an air conditioner whose breeze is a smile. Takes the text colour; the smile is red (`--smile`). */
export function Logo() {
  return <svg className="logo" viewBox={box} fill="currentColor" aria-hidden="true"><path d={body} transform="translate(0 6) scale(.88)" /><path d={smile} transform="translate(0 6) scale(.88)" style={{ fill: 'var(--smile)' }} /><path d={word} /></svg>;
}
