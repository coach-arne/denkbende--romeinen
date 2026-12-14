import type { Lesson, NumeralLevel } from '@/types/content';

/** Leskaartjes van het Romeinse-cijfersspel. De vragen worden telkens gegenereerd (zie lib/roman.ts). */
export const numeralsLesson: Lesson = {
  id: 'num',
  label: 'Spel bij les 18',
  title: 'Romeinse cijfers',
  pages: '10 vragen',
  icon: 'tab',
  period: 'roman',
  generated: true,
  cards: [
    {
      title: 'De Romeinse cijfers',
      text: 'De Romeinen schreven getallen met letters. Er zijn zeven tekens:',
      blocks: [
        {
          kind: 'numerals',
          items: [
            { symbol: 'I', label: '1' },
            { symbol: 'V', label: '5' },
            { symbol: 'X', label: '10' },
            { symbol: 'L', label: '50' },
            { symbol: 'C', label: '100' },
            { symbol: 'D', label: '500' },
            { symbol: 'M', label: '1000' },
          ],
        },
      ],
      blocksSpeech: 'I is 1. V is 5. X is 10. L is 50. C is 100. D is 500. En M is 1000.',
      fact: 'Op oude klokken en gebouwen zie je ze nog vaak!',
    },
    {
      title: 'Zo lees je ze',
      text: [
        '<b>Groot vóór klein: optellen.</b><br>VI = 5 + 1 = 6 &nbsp;·&nbsp; XII = 10 + 1 + 1 = 12',
        '<b>Klein vóór groot: aftrekken.</b><br>IV = 5 − 1 = 4 &nbsp;·&nbsp; IX = 10 − 1 = 9',
        '<b>Hetzelfde teken</b> mag hoogstens 3 keer na elkaar.<br>III = 3, maar 4 schrijf je als IV.',
      ],
      speech:
        'Zo lees je Romeinse cijfers. Staat een groot teken vóór een klein teken, dan tel je op. V I is 5 plus 1, dat is 6. Staat een klein teken vóór een groot teken, dan trek je af. I V is 5 min 1, dat is 4. Hetzelfde teken mag hoogstens drie keer na elkaar staan.',
    },
    {
      title: 'Grote tekens en aftrekken',
      text: 'Ook bij grote getallen werkt het zo. Met <b>klein vóór groot</b> trek je af:',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>XL</b> = 50 − 10 = 40 &nbsp;·&nbsp; <b>XC</b> = 100 − 10 = 90',
            '<b>CD</b> = 500 − 100 = 400 &nbsp;·&nbsp; <b>CM</b> = 1000 − 100 = 900',
          ],
        },
      ],
      fact: 'Je kunt ook 60 lezen als L + X, 150 als C + L en 500 als gewoon D.',
    },
    {
      title: 'Jaartallen lezen',
      text: 'Lange getallen lees je van links naar rechts, in stukjes: eerst de <b>duizenden</b> (M), dan de <b>honderden</b> (C, D), dan de <b>tientallen</b> (X, L) en dan de <b>eenheden</b> (I, V).',
      blocks: [
        {
          kind: 'steps',
          items: [
            '<b>MDCCLXIX</b>',
            'M (1000) + D (500) + CC (200)',
            '+ L (50) + X (10) + IX (9)',
            '= <b>1769</b>',
          ],
        },
      ],
      fact: 'Kies bovenaan je niveau en probeer ook "Jouw jaar in Romeinse cijfers"!',
    },
  ],
};

/** Getallen waaruit de gegenereerde cijfervragen kiezen, per niveau. */
export const NUMERAL_POOLS: Record<NumeralLevel, readonly number[]> = {
  /** Starter: 1 tot 40. */
  1: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 28, 29, 30, 34,
    35, 39, 40,
  ],
  /** Grote tekens: L, C, D en M. */
  2: [45, 50, 55, 60, 70, 90, 99, 100, 105, 150, 200, 300, 400, 450, 500, 505, 600, 900, 1000],
  /** Jaartallen tussen 1000 en 2030. */
  3: [
    1000, 1066, 1250, 1492, 1563, 1600, 1769, 1789, 1830, 1914, 1958, 1969, 1990, 2000, 2010, 2018, 2020,
    2024, 2026,
  ],
};

export const NUMERAL_LEVELS: { level: NumeralLevel; name: string; hint: string }[] = [
  { level: 1, name: 'Starter', hint: '1 tot 40' },
  { level: 2, name: 'Grote tekens', hint: 'L, C, D en M' },
  { level: 3, name: 'Jaartallen', hint: '1000 tot 2030' },
];

export const NUMERAL_POOL: readonly number[] = Object.values(NUMERAL_POOLS).flat();
