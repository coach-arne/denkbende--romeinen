import type { Lesson } from '@/types/content';

export const g2Lesson: Lesson = {
  id: 'g2',
  label: 'Les 2',
  title: 'Welkom bij de oude Grieken',
  pages: 'blz. 4-6',
  icon: 'acro',
  period: 'greek',
  supporting: true,
  cards: [
    {
      title: 'Op reis naar Athene',
      text: '<b>Athene</b> is nu de hoofdstad van Griekenland. Op een hoge rots, de <b>Akropolis</b>, staat een oude tempel: het <b>Parthenon</b>. Het dak is weg, maar de sterke <b>zuilen</b> staan er al meer dan 2000 jaar. Vanaf de Akropolis zie je de <b>Egeïsche Zee</b>.',
      fact: 'Een zuil is een dikke stenen paal die een gebouw ondersteunt.',
    },
    {
      title: 'Elke stad een eigen land',
      text: 'Griekenland heeft heuvels, bergen, rotsen, de zee en honderden eilandjes. Lang geleden is elke stad een apart landje, met eigen regels en wetten: een <b>stadstaat</b>. Alle stadstaten <b>spreken Grieks</b> en geloven in <b>dezelfde goden</b>. Soms drijven ze <b>handel</b> met elkaar, soms voeren ze <b>oorlog</b>. De twee grootste zijn <b>Athene</b> en <b>Sparta</b>.',
    },
    {
      title: 'Wat er overblijft',
      text: 'Hoe weten we vandaag nog zoveel over de oude Grieken? Door de <b>overblijfselen</b>: <b>tempels</b> (in Griekenland, Turkije en Italië), <b>beelden</b> en <b>aardewerk</b>. Op dat aardewerk tekenden de Grieken verhalen over hun goden, oorlogen en het dagelijks leven.',
    },
    {
      title: 'Athene en Sparta: naar school',
      text: '',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Athene',
              items: [
                'alleen <b>jongens</b> gaan naar school, vanaf ongeveer 7 jaar',
                'Ze oefenen op een <b>wastablet</b>',
                'Meisjes leren meestal het huishouden',
                'In de stad: pleinen, tempels, sportscholen, badhuizen, een theater en de <b>agora</b> (het marktplein)',
              ],
            },
            {
              title: 'Sparta',
              items: [
                '<b>jongens én meisjes</b> gaan naar school (lezen, schrijven, muziek)',
                'Jongens worden van jongs af getraind als <b>soldaat</b>',
                'Wie niet dapper is, wordt uitgelachen',
              ],
            },
          ],
        },
      ],
      fact: 'Een heel strenge opvoeding noemen we nog altijd een <b>spartaanse</b> opvoeding.',
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Hoe heet de beroemde tempel op de Akropolis van Athene?',
      answers: ['het Parthenon', 'het Colosseum', 'het Pantheon', 'de agora'],
      explanation: 'Het Parthenon staat al meer dan 2000 jaar op de Akropolis.',
      goal: 'G3.1',
    },
    {
      type: 'mc',
      question: 'Wat hebben alle Griekse stadstaten gemeen?',
      answers: [
        'Ze spreken Grieks en geloven in dezelfde goden.',
        'Ze hebben allemaal dezelfde koning.',
        'Ze maken nooit ruzie.',
        'Ze liggen allemaal op een eiland.',
      ],
      explanation: 'Elke stadstaat is anders, maar de taal en de goden zijn hetzelfde.',
      goal: 'G3.1',
    },
    {
      type: 'sort',
      question: 'Welke overblijfselen vertellen ons over de oude Grieken?',
      bins: ['overblijfsel van de Grieken', 'niet van de Grieken'],
      items: [
        ['tempels', 0],
        ['beelden', 0],
        ['aardewerk met tekeningen', 0],
        ['een gsm', 1],
        ['een auto', 1],
      ],
      explanation: 'Tempels, beelden en aardewerk zijn overblijfselen uit de oudheid.',
      goal: 'G12.3',
    },
    {
      type: 'mc',
      question: 'Wat is het Griekse woord voor marktplein?',
      answers: ['de agora', 'de polis', 'de Akropolis', 'de zuil'],
      explanation: 'Op de agora kopen en verkopen mensen. Ze praten er ook met elkaar.',
      goal: 'G7.2',
    },
    {
      type: 'sort',
      question: 'Athene of Sparta?',
      bins: ['Athene', 'Sparta'],
      items: [
        ['Alleen jongens gaan naar school.', 0],
        ['Jongens én meisjes gaan naar school.', 1],
        ['Jongens worden van jongs af getraind als soldaat.', 1],
        ['Er is een groot theater en een agora.', 0],
      ],
      explanation: 'Een strenge opvoeding noemen we nog altijd spartaans.',
      goal: 'G7.2',
    },
    {
      type: 'match',
      question: 'Wat betekent het woord?',
      pairs: [
        ['de tempel', 'een gebouw waarin een god wordt vereerd'],
        ['de zuil', 'een stenen paal die een gebouw ondersteunt'],
        ['het aardewerk', 'voorwerpen gemaakt van klei'],
        ['het overblijfsel', 'wat ergens van overgebleven is'],
      ],
      explanation: 'Die woorden kom je in heel het thema tegen.',
      goal: 'G7.2',
    },
    {
      type: 'mc',
      question: 'Een Griekse vrouw maakt kleding en dekens. Welke drie werkwoorden horen daarbij?',
      answers: [
        'weven, spinnen, borduren',
        'zwemmen, lopen, springen',
        'koken, bakken, braden',
        'lezen, schrijven, rekenen',
      ],
      explanation: 'Griekse vrouwen maken thuis kleding en dekens van wol.',
      goal: 'G7.2',
    },
  ],
};
