import { describe, expect, it } from 'vitest';
import { allLessons, exams } from '@/data/exams';
import type { Question } from '@/types/content';

const unique = (values: string[]) => new Set(values).size === values.length;

const validateQuestion = (q: Question): void => {
  expect(q.question.length, 'vraag').toBeGreaterThan(0);
  expect(q.explanation.length, `uitleg bij "${q.question}"`).toBeGreaterThan(0);
  switch (q.type) {
    case 'mc':
      expect(q.answers, q.question).toHaveLength(4);
      expect(unique(q.answers), `dubbele antwoorden bij "${q.question}"`).toBe(true);
      break;
    case 'tf':
      expect(typeof q.value).toBe('boolean');
      break;
    case 'match':
      expect(q.pairs.length, q.question).toBeGreaterThanOrEqual(3);
      expect(unique(q.pairs.map((p) => p[0])), `dubbele woorden bij "${q.question}"`).toBe(true);
      expect(unique(q.pairs.map((p) => p[1])), `dubbele uitleg bij "${q.question}"`).toBe(true);
      break;
    case 'order':
      expect(q.items.length, q.question).toBeGreaterThanOrEqual(3);
      expect(unique(q.items), q.question).toBe(true);
      break;
  }
};

describe('leerstof', () => {
  it("heeft unieke id's voor lessen en toetsen", () => {
    expect(unique([...allLessons.map((l) => l.id), ...exams.map((e) => e.id)])).toBe(true);
  });

  it.each(allLessons.map((l) => [l.id, l] as const))('les %s is volledig', (_id, lesson) => {
    expect(lesson.cards.length).toBeGreaterThan(0);
    for (const card of lesson.cards) {
      expect(card.title.length).toBeGreaterThan(0);
      expect(card.text.length).toBeGreaterThan(0);
    }
    if (lesson.generated) {
      expect(lesson.questions).toBeUndefined();
    } else {
      expect(lesson.questions?.length ?? 0, 'genoeg vragen voor een quiz').toBeGreaterThanOrEqual(5);
      lesson.questions?.forEach(validateQuestion);
    }
  });

  it('bevat de lessen van de toetswijzer', () => {
    expect(allLessons.map((l) => l.id)).toEqual([
      'g3',
      'g7',
      'g10',
      'g12',
      'l15',
      'l18',
      'l20',
      'l26',
      'l29',
      'num',
    ]);
  });
});

describe('grote toetsen', () => {
  it.each([
    ['toets-g', 12],
    ['toets', 16],
    ['toets-all', 19],
  ])('toets %s heeft %i vragen', (id, expected) => {
    const exam = exams.find((e) => e.id === id);
    const questions = exam?.make() ?? [];
    expect(questions).toHaveLength(expected);
    questions.forEach(validateQuestion);
    expect(questions.every((q) => q.lessonId)).toBe(true);
  });
});
