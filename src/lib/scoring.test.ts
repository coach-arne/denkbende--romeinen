import { describe, expect, it } from 'vitest';
import type { Lesson } from '@/types/content';
import { starsFor, takeQuestions, totalStars } from './scoring';

describe('starsFor', () => {
  it.each([
    [10, 10, 3],
    [9, 10, 2],
    [7, 10, 2],
    [6, 10, 1],
    [4, 10, 1],
    [3, 10, 0],
    [0, 10, 0],
    [0, 0, 0],
  ])('%i van %i geeft %i sterren', (correct, total, expected) => {
    expect(starsFor(correct, total)).toBe(expected);
  });
});

describe('totalStars', () => {
  it('telt alleen de gevraagde ids mee', () => {
    expect(totalStars({ a: 3, b: 2, c: 1 }, ['a', 'c', 'x'])).toBe(4);
  });
});

describe('takeQuestions', () => {
  const lesson = (id: string, n: number): Lesson => ({
    id,
    label: id,
    title: id,
    pages: '',
    icon: 'acro',
    period: 'greek',
    cards: [],
    questions: Array.from({ length: n }, (_, i) => ({
      type: 'tf' as const,
      question: `${id}-${i}`,
      value: true,
      explanation: '',
      goal: 'herhaling' as const,
    })),
  });

  it('neemt per les maximaal het gevraagde aantal en onthoudt de les', () => {
    const result = takeQuestions([lesson('a', 5), lesson('b', 1)], 3);
    expect(result.filter((q) => q.lessonId === 'a')).toHaveLength(3);
    expect(result.filter((q) => q.lessonId === 'b')).toHaveLength(1);
  });
});
