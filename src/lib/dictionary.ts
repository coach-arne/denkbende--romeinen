import { DICTIONARY, type DictionaryEntry, type DictionaryGroup } from '@/data/dictionary';
import type { MultipleChoiceQuestion } from '@/types/content';
import { shuffle } from './random';

export const DICTIONARY_PAGE_SIZE = 30;
export const DICTIONARY_QUIZ_SIZE = 10;

export type DictionaryFilter = {
  /** Alleen Griekse (G) of Romeinse (R) woorden; woorden voor beide horen bij allebei. */
  group?: 'G' | 'R';
  /** Alleen woorden uit deze les. */
  lessonId?: string;
  /** Zoekt in het woord zelf (hoofdletters maken niet uit). */
  query?: string;
};

const belongsToGroup = (entryGroup: DictionaryGroup, group: 'G' | 'R'): boolean =>
  entryGroup === 'GR' || entryGroup === group;

export const filterDictionary = (
  filter: DictionaryFilter,
  entries: readonly DictionaryEntry[] = DICTIONARY,
): DictionaryEntry[] => {
  const query = filter.query?.trim().toLowerCase();
  return entries.filter(
    (entry) =>
      (!filter.group || belongsToGroup(entry.group, filter.group)) &&
      (!filter.lessonId || entry.lessons.includes(filter.lessonId)) &&
      (!query || entry.word.toLowerCase().includes(query)),
  );
};

export const pageCount = (total: number, size: number = DICTIONARY_PAGE_SIZE): number =>
  Math.max(1, Math.ceil(total / size));

/** Eén bladzijde uit een lijst; `page` begint bij 0. */
export const paginate = <T>(items: readonly T[], page: number, size: number = DICTIONARY_PAGE_SIZE): T[] =>
  items.slice(page * size, (page + 1) * size);

/** Meerkeuzevragen "Wat betekent ...?" met de uitleg van andere woorden als foute antwoorden. */
export const createDictionaryQuestions = (
  count: number,
  entries: readonly DictionaryEntry[] = DICTIONARY,
): MultipleChoiceQuestion[] =>
  shuffle(entries)
    .slice(0, count)
    .map((entry) => {
      const others = shuffle(entries.filter((e) => e.meaning !== entry.meaning)).slice(0, 3);
      return {
        type: 'mc',
        question: `Wat betekent "${entry.word}"?`,
        answers: [entry.meaning, ...others.map((e) => e.meaning)],
        explanation: `${entry.word}: ${entry.meaning}.`,
        goal: 'herhaling',
        lessonId: entry.lessons[0] ?? 'intro',
      } satisfies MultipleChoiceQuestion;
    });
