import Image from 'next/image';
/** A menu entry's picture, ready-made at menu size, so nothing is added to the script or the image service. */
export const Thumb = ({ id }: { id?: string }) => id ? <Image className="thumb" src={`/menu/${id}.webp`} alt="" width={72} height={56} unoptimized /> : null;
