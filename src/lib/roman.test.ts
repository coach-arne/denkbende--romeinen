import { describe, expect, it } from 'vitest';
import { NUMERAL_POOL } from '@/data/numerals';
import { createNumeralQuestion, createNumeralQuestions, decompose, toRoman } from './roman';

describe('toRoman', () => {
  it.each([
    [1, 'I'],
    [4, 'IV'],
    [9, 'IX'],
    [14, 'XIV'],
    [29, 'XXIX'],
    [39, 'XXXIX'],
    [40, 'XL'],
    [500, 'D'],
    [1000, 'M'],
  ])('schrijft %i als %s', (n, expected) => {
    expect(toRoman(n)).toBe(expected);
  });
});

describe('decompose', () => {
  it('splitst een getal in delen die samen het getal vormen', () => {
    expect(decompose(14)).toEqual([
      ['X', 10],
      ['IV', 4],
    ]);
    for (const n of NUMERAL_POOL) {
      expect(decompose(n).reduce((sum, [, value]) => sum + value, 0)).toBe(n);
    }
  });
});

describe('createNumeralQuestion', () => {
  it('zet het juiste antwoord vooraan, met unieke antwoorden', () => {
    for (const n of NUMERAL_POOL) {
      for (const toRomanDirection of [true, false]) {
        const q = createNumeralQuestion(n, toRomanDirection);
        expect(q.answers).toHaveLength(4);
        expect(new Set(q.answers).size).toBe(4);
        expect(q.answers[0]).toBe(toRomanDirection ? toRoman(n) : String(n));
        expect(q.roman).toBe(toRomanDirection ? true : undefined);
      }
    }
  });

  it('legt de samenstelling uit in de uitleg', () => {
    expect(createNumeralQuestion(14, true).explanation).toBe('XIV = X (10) + IV (4) = 14');
    expect(createNumeralQuestion(5, true).explanation).toBe('V = 5');
  });
});

describe('createNumeralQuestions', () => {
  it('maakt het gevraagde aantal verschillende vragen', () => {
    const questions = createNumeralQuestions(10);
    expect(questions).toHaveLength(10);
    expect(new Set(questions.map((q) => q.question)).size).toBe(10);
  });
});
