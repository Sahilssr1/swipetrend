import Image from 'next/image';
import mark from '@/media/logo-mark.png';
import markLight from '@/media/logo-mark-light.png';
import word from '@/media/logo-word.png';
import wordLight from '@/media/logo-word-light.png';
/** Header lockup. Both versions are in the page; CSS shows the one that suits the background. */
export function Logo() {
  return (
    <span className="logo">
      <span className="logo__a"><Image src={mark} alt="" sizes="48px" priority /><Image src={word} alt="" sizes="180px" priority /></span>
      <span className="logo__b" aria-hidden="true"><Image src={markLight} alt="" sizes="48px" /><Image src={wordLight} alt="" sizes="180px" /></span>
    </span>
  );
}
