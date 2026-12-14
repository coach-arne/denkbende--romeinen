import { atom } from 'jotai';
import type { DictionaryFilter } from '@/lib/dictionary';

export const dictionaryFilterAtom = atom<DictionaryFilter>({});
export const dictionaryPageAtom = atom(0);

/** Past het filter aan en springt terug naar bladzijde 1. */
export const updateDictionaryFilterAtom = atom(null, (get, set, patch: DictionaryFilter) => {
  set(dictionaryFilterAtom, { ...get(dictionaryFilterAtom), ...patch });
  set(dictionaryPageAtom, 0);
});
