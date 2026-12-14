import { NUMERAL_POOL } from '@/data/numerals';
import type { MultipleChoiceQuestion } from '@/types/content';
import { shuffle } from './random';
import { spellOut } from './text';

const ROMAN_TABLE: readonly (readonly [number, string])[] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

/** Splitst een getal in Romeinse delen, bv. 14 -> [['X', 10], ['IV', 4]]. */
export const decompose = (n: number): [string, number][] => {
  const parts: [string, number][] = [];
  let rest = n;
  for (const [value, symbol] of ROMAN_TABLE) {
    while (rest >= value) {
      parts.push([symbol, value]);
      rest -= value;
    }
  }
  return parts;
};

export const toRoman = (n: number): string =>
  decompose(n)
    .map(([symbol]) => symbol)
    .join('');

const distractorsFor = (n: number): number[] => {
  const candidates =
    n >= 100 ? [50, 100, 500, 1000] : [n + 1, n - 1, n + 5, n - 5, n + 10, n - 10, n + 2, n - 2];
  return shuffle([...new Set(candidates.filter((x) => x > 0 && x !== n))]).slice(0, 3);
};

/** Maakt één cijfervraag: `toRomanDirection` vraagt "schrijf n", anders "welk getal is ...". */
export const createNumeralQuestion = (n: number, toRomanDirection: boolean): MultipleChoiceQuestion => {
  const distractors = distractorsFor(n);
  const roman = toRoman(n);
  const parts = decompose(n);
  const explanation =
    parts.length > 1
      ? `${roman} = ${parts.map(([symbol, value]) => `${symbol} (${value})`).join(' + ')} = ${n}`
      : `${roman} = ${n}`;

  return toRomanDirection
    ? {
        type: 'mc',
        question: `Hoe schrijf je ${n} in Romeinse cijfers?`,
        answers: [roman, ...distractors.map(toRoman)],
        explanation,
        lessonId: 'num',
        roman: true,
        spokenFeedback: `Het juiste antwoord is ${spellOut(roman)}.`,
      }
    : {
        type: 'mc',
        question: `Welk getal is ${roman}?`,
        answers: [String(n), ...distractors.map(String)],
        explanation,
        lessonId: 'num',
        speech: `Welk getal is ${spellOut(roman)}?`,
        spokenFeedback: `Het juiste antwoord is ${n}.`,
      };
};

/** `count` verschillende cijfervragen, afwisselend in beide richtingen. */
export const createNumeralQuestions = (count: number): MultipleChoiceQuestion[] =>
  shuffle(NUMERAL_POOL)
    .slice(0, count)
    .map((n, index) => createNumeralQuestion(n, index % 2 === 1));
