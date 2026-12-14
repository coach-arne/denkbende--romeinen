import type { Question, SortQuestion } from '@/types/content';
import { shuffle } from './random';

export const MAX_ORDER_ITEMS = 5;
export const MAX_SORT_ITEMS = 6;

/** Neemt een aaneengesloten stuk van `max` stappen, zodat een lange volgorde kort genoeg blijft. */
export const limitOrderItems = (
  items: readonly string[],
  max = MAX_ORDER_ITEMS,
  random = Math.random,
): string[] => {
  if (items.length <= max) return [...items];
  const start = Math.floor(random() * (items.length - max + 1));
  return items.slice(start, start + max);
};

/** Houdt hoogstens `max` kaartjes over, met uit elk bakje minstens één. */
export const limitSortItems = (items: SortQuestion['items'], max = MAX_SORT_ITEMS): SortQuestion['items'] => {
  if (items.length <= max) return items;
  const bins = [...new Set(items.map(([, bin]) => bin))];
  const firstPerBin = bins
    .map((bin) => shuffle(items.filter(([, b]) => b === bin))[0])
    .filter((item) => item !== undefined);
  const rest = shuffle(items.filter((item) => !firstPerBin.includes(item))).slice(
    0,
    Math.max(0, max - firstPerBin.length),
  );
  return items.filter((item) => firstPerBin.includes(item) || rest.includes(item));
};

type LimitOptions = { limitSort?: boolean };

/** Kortere versie van lange vragen. Alle andere vragen blijven zoals ze zijn. */
export const limitQuestion = (q: Question, { limitSort = false }: LimitOptions = {}): Question => {
  if (q.type === 'order' && q.items.length > MAX_ORDER_ITEMS)
    return { ...q, items: limitOrderItems(q.items) };
  if (q.type === 'sort' && limitSort && q.items.length > MAX_SORT_ITEMS) {
    return { ...q, items: limitSortItems(q.items) };
  }
  return q;
};
