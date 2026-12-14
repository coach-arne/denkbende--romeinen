import type { Lesson } from '@/types/content';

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
  ],
};

/** Getallen waaruit de gegenereerde cijfervragen kiezen. */
export const NUMERAL_POOL: readonly number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 28, 29, 30, 34,
  35, 39, 40, 50, 60, 100, 500, 1000,
];
