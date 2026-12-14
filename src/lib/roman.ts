import { NUMERAL_POOLS } from '@/data/numerals';
import type { MultipleChoiceQuestion, NumeralLevel } from '@/types/content';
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

/** Grootste getal dat we in Romeinse cijfers schrijven (zonder streepjes boven de letters). */
export const MAX_ROMAN = 3999;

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

/** Zoals `decompose`, maar gelijke tekens achter elkaar horen samen: 1769 -> M, D, CC, L, X, IX. */
export const decomposeGrouped = (n: number): [string, number][] =>
  decompose(n).reduce<[string, number][]>((groups, [symbol, value]) => {
    const last = groups[groups.length - 1];
    if (last && symbol.length === 1 && last[0] === symbol.repeat(last[0].length)) {
      groups[groups.length - 1] = [last[0] + symbol, last[1] + value];
    } else {
      groups.push([symbol, value]);
    }
    return groups;
  }, []);

export const toRoman = (n: number): string =>
  decompose(n)
    .map(([symbol]) => symbol)
    .join('');

/** Is dit een getal dat we in Romeinse cijfers kunnen schrijven? */
export const isRomanWritable = (n: number): boolean => Number.isInteger(n) && n >= 1 && n <= MAX_ROMAN;

/** "XIV = X (10) + IV (4) = 14": de uitleg stap voor stap. */
export const explainNumeral = (n: number): string => {
  const roman = toRoman(n);
  const parts = decomposeGrouped(n);
  return parts.length > 1
    ? `${roman} = ${parts.map(([symbol, value]) => `${symbol} (${value})`).join(' + ')} = ${n}`
    : `${roman} = ${n}`;
};

const distractorsFor = (n: number, level: NumeralLevel): number[] => {
  const candidates =
    level === 1
      ? [n + 1, n - 1, n + 5, n - 5, n + 10, n - 10, n + 2, n - 2]
      : [n + 1, n - 1, n + 5, n - 5, n + 10, n - 10, n + 50, n - 50, n + 100, n - 100];
  return shuffle([...new Set(candidates.filter((x) => x > 0 && x <= MAX_ROMAN && x !== n))]).slice(0, 3);
};

/** Maakt één cijfervraag: `toRomanDirection` vraagt "schrijf n", anders "welk getal is ...". */
export const createNumeralQuestion = (
  n: number,
  toRomanDirection: boolean,
  level: NumeralLevel = 1,
): MultipleChoiceQuestion => {
  const distractors = distractorsFor(n, level);
  const roman = toRoman(n);
  const explanation = explainNumeral(n);

  return toRomanDirection
    ? {
        type: 'mc',
        question: `Hoe schrijf je ${n} in Romeinse cijfers?`,
        answers: [roman, ...distractors.map(toRoman)],
        explanation,
        goal: 'R18.5',
        lessonId: 'num',
        roman: true,
        spokenFeedback: `Het juiste antwoord is ${spellOut(roman)}.`,
      }
    : {
        type: 'mc',
        question: `Welk getal is ${roman}?`,
        answers: [String(n), ...distractors.map(String)],
        explanation,
        goal: 'R18.5',
        lessonId: 'num',
        speech: `Welk getal is ${spellOut(roman)}?`,
        spokenFeedback: `Het juiste antwoord is ${n}.`,
      };
};

/** `count` verschillende cijfervragen voor een niveau, afwisselend in beide richtingen. */
export const createNumeralQuestions = (count: number, level: NumeralLevel = 1): MultipleChoiceQuestion[] =>
  shuffle(NUMERAL_POOLS[level])
    .slice(0, count)
    .map((n, index) => createNumeralQuestion(n, index % 2 === 1, level));

/** Leest een jaartal uit een tekstveld; geeft niets terug als het niet in Romeinse cijfers kan. */
export const parseYear = (text: string): number | undefined => {
  const n = Number(text.trim());
  return isRomanWritable(n) ? n : undefined;
};
