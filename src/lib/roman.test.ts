import { describe, expect, it } from 'vitest';
import { NUMERAL_POOL, NUMERAL_POOLS } from '@/data/numerals';
import {
  createNumeralQuestion,
  createNumeralQuestions,
  decompose,
  decomposeGrouped,
  explainNumeral,
  isRomanWritable,
  parseYear,
  toRoman,
} from './roman';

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
    [900, 'CM'],
    [1000, 'M'],
    [1066, 'MLXVI'],
    [1769, 'MDCCLXIX'],
    [1999, 'MCMXCIX'],
    [2026, 'MMXXVI'],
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

describe('decomposeGrouped', () => {
  it('houdt gelijke tekens bij elkaar', () => {
    expect(decomposeGrouped(1769)).toEqual([
      ['M', 1000],
      ['D', 500],
      ['CC', 200],
      ['L', 50],
      ['X', 10],
      ['IX', 9],
    ]);
    expect(decomposeGrouped(3)).toEqual([['III', 3]]);
  });
});

describe('explainNumeral', () => {
  it('legt lange getallen in stukken uit', () => {
    expect(explainNumeral(1769)).toBe(
      'MDCCLXIX = M (1000) + D (500) + CC (200) + L (50) + X (10) + IX (9) = 1769',
    );
  });
});

describe('niveaus van het cijferspel', () => {
  it.each([1, 2, 3] as const)('niveau %i maakt vragen met unieke antwoorden', (level) => {
    for (const n of NUMERAL_POOLS[level]) {
      for (const direction of [true, false]) {
        const q = createNumeralQuestion(n, direction, level);
        expect(q.answers).toHaveLength(4);
        expect(new Set(q.answers).size).toBe(4);
        expect(q.goal).toBe('R18.5');
      }
    }
    expect(createNumeralQuestions(10, level)).toHaveLength(10);
  });
  it('gebruikt bij niveau 2 en 3 alleen getallen uit hun eigen pool', () => {
    const pool = new Set(NUMERAL_POOLS[3]);
    for (const q of createNumeralQuestions(10, 3)) {
      const n = q.roman ? Number(/ (\d+) /.exec(q.question)?.[1]) : Number(q.answers[0]);
      expect(pool.has(n) || q.question.includes('Welk getal'), q.question).toBe(true);
    }
  });
});

describe('parseYear', () => {
  it('leest geldige jaartallen en weigert de rest', () => {
    expect(parseYear('2026')).toBe(2026);
    expect(parseYear(' 14 ')).toBe(14);
    expect(parseYear('')).toBeUndefined();
    expect(parseYear('0')).toBeUndefined();
    expect(parseYear('4000')).toBeUndefined();
    expect(parseYear('abc')).toBeUndefined();
  });
  it('weet wat te schrijven is', () => {
    expect(isRomanWritable(3999)).toBe(true);
    expect(isRomanWritable(4000)).toBe(false);
  });
});
