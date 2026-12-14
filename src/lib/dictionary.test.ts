import { describe, expect, it } from 'vitest';
import { DICTIONARY } from '@/data/dictionary';
import {
  createDictionaryQuestions,
  DICTIONARY_PAGE_SIZE,
  filterDictionary,
  pageCount,
  paginate,
} from './dictionary';

describe('filterDictionary', () => {
  it('geeft alles zonder filter', () => {
    expect(filterDictionary({})).toHaveLength(DICTIONARY.length);
  });
  it('houdt woorden voor beide groepen bij elk filter', () => {
    const greek = filterDictionary({ group: 'G' });
    const roman = filterDictionary({ group: 'R' });
    const both = DICTIONARY.filter((e) => e.group === 'GR');
    expect(both.length).toBeGreaterThan(0);
    for (const entry of both) {
      expect(greek).toContain(entry);
      expect(roman).toContain(entry);
    }
    expect(greek.every((e) => e.group !== 'R')).toBe(true);
  });
  it('filtert op les en zoekt zonder op hoofdletters te letten', () => {
    expect(filterDictionary({ lessonId: 'g3' }).every((e) => e.lessons.includes('g3'))).toBe(true);
    expect(filterDictionary({ query: 'AGORA' }).map((e) => e.word)).toContain('de agora');
    expect(filterDictionary({ query: 'zzzz' })).toEqual([]);
  });
});

describe('paginate', () => {
  it('knipt in bladzijden van hoogstens 30 woorden', () => {
    expect(pageCount(0)).toBe(1);
    expect(pageCount(30)).toBe(1);
    expect(pageCount(31)).toBe(2);
    expect(paginate(DICTIONARY, 0)).toHaveLength(DICTIONARY_PAGE_SIZE);
    expect(paginate([1, 2, 3], 1, 2)).toEqual([3]);
  });
});

describe('createDictionaryQuestions', () => {
  it('maakt meerkeuzevragen met het juiste antwoord vooraan en unieke antwoorden', () => {
    const questions = createDictionaryQuestions(10);
    expect(questions).toHaveLength(10);
    for (const q of questions) {
      expect(q.answers).toHaveLength(4);
      expect(new Set(q.answers).size).toBe(4);
      const entry = DICTIONARY.find((e) => q.question.includes(`"${e.word}"`));
      expect(q.answers[0]).toBe(entry?.meaning);
    }
  });
});
