import type { Model } from '@/data/catalog';
import { familyCard, finishCard } from '@/media';
export const modelImage = (m: Model) => (m.finish ? finishCard[m.finish] : familyCard[m.family]);
