import { describe, expect, it } from 'vitest';
import { DICTIONARY } from '@/data/dictionary';
import { allLessons, exams, goalQuestionPool } from '@/data/exams';
import { GOAL_CODES, GOALS } from '@/data/goals';
import type { Question } from '@/types/content';

const unique = (values: string[]) => new Set(values).size === values.length;

const validateQuestion = (q: Question): void => {
  expect(q.question.length, 'vraag').toBeGreaterThan(0);
  expect(q.explanation.length, `uitleg bij "${q.question}"`).toBeGreaterThan(0);
  expect([...GOAL_CODES, 'herhaling'] as string[], `leerdoel bij "${q.question}"`).toContain(q.goal);
  switch (q.type) {
    case 'mc':
      expect(q.answers.length, q.question).toBeGreaterThanOrEqual(2);
      expect(q.answers.length, q.question).toBeLessThanOrEqual(4);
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
    case 'sort':
      expect(q.bins.length, q.question).toBeGreaterThanOrEqual(2);
      expect(q.items.length, q.question).toBeGreaterThanOrEqual(q.bins.length);
      expect(
        q.items.every(([, bin]) => bin >= 0 && bin < q.bins.length),
        q.question,
      ).toBe(true);
      break;
    case 'cause':
      expect(q.pairs.length, q.question).toBeGreaterThanOrEqual(1);
      break;
    case 'cloze':
      expect(q.text, q.question).toContain('{0}');
      break;
    case 'multi':
      expect(q.n, q.question).toBeGreaterThanOrEqual(1);
      expect(q.answers.length, q.question).toBeGreaterThan(q.n);
      expect(unique(q.answers), q.question).toBe(true);
      break;
    default:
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
      expect(card.text.length + (card.blocks?.length ?? 0), `inhoud van ${card.title}`).toBeGreaterThan(0);
    }
    if (lesson.generated) {
      expect(lesson.questions).toBeUndefined();
    } else {
      expect(lesson.questions?.length ?? 0, 'genoeg vragen voor een quiz').toBeGreaterThanOrEqual(2);
      lesson.questions?.forEach(validateQuestion);
    }
  });

  it('bevat de lessen van de toetswijzer', () => {
    expect(allLessons.map((l) => l.id)).toEqual([
      'intro',
      'g2',
      'g3',
      'g5',
      'g7',
      'g9',
      'g10',
      'g12',
      'l15',
      'l17',
      'l18',
      'l19',
      'l20',
      'l25',
      'l26',
      'l29',
      'num',
      'h23',
      'h31',
    ]);
  });
});

describe('grote toetsen', () => {
  it.each([
    ['toets-g', 13],
    ['toets', 19],
    ['toets-all', 20],
  ])('toets %s heeft %i vragen', (id, expected) => {
    const exam = exams.find((e) => e.id === id);
    const questions = exam?.make() ?? [];
    expect(questions).toHaveLength(expected);
    questions.forEach(validateQuestion);
    expect(questions.every((q) => q.lessonId)).toBe(true);
  });
});

describe('leerdoelen', () => {
  it('heeft 30 unieke leerdoelen die naar een bestaande les wijzen', () => {
    expect(GOALS).toHaveLength(30);
    expect(unique(GOALS.map((g) => g.code))).toBe(true);
    const lessonIds = allLessons.map((l) => l.id);
    for (const goal of GOALS) expect(lessonIds).toContain(goal.lessonId);
  });

  it.each(GOALS.map((g) => [g.code, g] as const))('doel %s heeft vragen en een kaartje', (code, goal) => {
    expect(goalQuestionPool.get(code)?.length ?? 0, `vragen voor ${code}`).toBeGreaterThanOrEqual(3);
    const lesson = allLessons.find((l) => l.id === goal.lessonId);
    expect(
      lesson?.cards.some((card) => card.goals?.includes(code)),
      `kaartje voor ${code}`,
    ).toBe(true);
  });
});

describe('woordkeuze', () => {
  const BANNED: [RegExp, string][] = [
    [/\bslaven\b/i, 'slaven'],
    [/\binsula\b/i, 'insula'],
    [/\bdomus\b/i, 'domus'],
    [/stadsstaat|stadsstaten/i, 'stadsstaat'],
    [/klassenmaatschappij/i, 'klassenmaatschappij'],
    [/\bparlement\b/i, 'parlement'],
    [/v\.\s?Chr\.|n\.\s?Chr\./i, 'v.Chr./n.Chr.'],
    [/Romeinse snelweg/i, 'Romeinse snelweg'],
  ];
  const texts: [string, string][] = [
    ...allLessons.map((l) => [`les ${l.id}`, JSON.stringify(l)] as [string, string]),
    ['woordenboek', JSON.stringify(DICTIONARY)],
  ];

  it.each(texts)('%s gebruikt alleen de werkboektermen', (_name, text) => {
    for (const [pattern, label] of BANNED) expect(text, label).not.toMatch(pattern);
  });
});

describe('woordenboek', () => {
  it('heeft unieke woorden met een betekenis en bestaande lessen', () => {
    expect(DICTIONARY.length).toBeGreaterThanOrEqual(90);
    expect(unique(DICTIONARY.map((e) => e.word))).toBe(true);
    const lessonIds = allLessons.map((l) => l.id);
    for (const entry of DICTIONARY) {
      expect(entry.meaning.length, entry.word).toBeGreaterThan(0);
      for (const id of entry.lessons) expect(lessonIds, entry.word).toContain(id);
    }
  });
});
