import type { Model } from '@/data/catalog';
import { finishCard } from '@/media';
import { bodyCard } from '@/media/bodies';
export const modelImage = (m: Model) => (m.finish ? finishCard[m.finish] : bodyCard[m.body!]);
