import type { Lesson } from '@/types/content';

export const h31Lesson: Lesson = {
  id: 'h31',
  label: 'Les 31',
  title: 'Herhaling',
  pages: 'blz. 62-63',
  icon: 'laurel',
  period: 'review',
  supporting: true,
  cards: [
    {
      title: 'Herhaling',
      text: 'Een laatste ronde over het hele thema. Denk goed na: welke woorden horen samen, wie ben je, en wat is oorzaak en gevolg?',
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Wat is het overkoepelende woord? keizer · vrije burgers · slaafgemaakten',
      answers: ['standen', 'bronnen', 'stadstaten', 'goden'],
      explanation: 'In een standenmaatschappij hebben niet alle standen dezelfde rechten.',
      goal: 'R18.1',
    },
    {
      type: 'mc',
      question: 'Wat is het overkoepelende woord? tempels · vazen · beelden',
      answers: ['bronnen', 'standen', 'stadstaten', 'goden'],
      explanation: 'Het zijn allemaal ongeschreven bronnen.',
      goal: 'G12.3',
    },
    {
      type: 'mc',
      question: 'Wat is het overkoepelende woord? Athene · Sparta · Rome',
      answers: ['stadstaten', 'bronnen', 'standen', 'goden'],
      explanation: 'Rome begon ook als stadstaat.',
      goal: 'G3.1',
    },
    {
      type: 'sort',
      question: 'Oude Grieken, Romeinen of allebei?',
      bins: ['oude Grieken', 'allebei', 'Romeinen'],
      items: [
        ['de democratie', 0],
        ['de mythen', 0],
        ['de Olympische Spelen', 0],
        ['de goden', 1],
        ['de slavernij', 1],
        ['de handel', 1],
        ['een sterk leger', 2],
        ['de keizers', 2],
        ['de heirbaan', 2],
      ],
      explanation: 'Grieken en Romeinen lijken op elkaar, maar ze zijn ook anders.',
      goal: 'herhaling',
    },
    {
      type: 'cause',
      question: 'Wat is het gevolg?',
      pairs: [
        [
          'Solon maakt nieuwe wetten.',
          'Athene wordt een democratie: alle vrije, volwassen mannen mogen meebeslissen.',
        ],
        [
          'De Romeinen leggen verharde wegen aan.',
          'Handelaars, soldaten en burgers reizen snel door het grote rijk.',
        ],
      ],
      explanation: 'Oorzaak en gevolg uit het hele thema.',
      goal: 'herhaling',
    },
    {
      type: 'mc',
      question:
        'Wie ben ik? "Ik ben een Romeinse veldheer. Met mijn leger win ik de oorlog tegen de Kelten."',
      answers: ['Julius Caesar', 'Augustus', 'Constantijn', 'Hannibal'],
      mascot: true,
      explanation: 'Caesar verovert Gallië.',
      goal: 'herhaling',
    },
    {
      type: 'mc',
      question:
        'Wie ben ik? "Ik ben een Griekse wetgever. Ik maak nieuwe wetten en verdeel de macht eerlijker onder de burgers."',
      answers: ['Solon', 'Socrates', 'Archimedes', 'Hippocrates'],
      mascot: true,
      explanation: 'Solon legt de basis van de democratie.',
      goal: 'herhaling',
    },
    {
      type: 'mc',
      question: 'Wie ben ik? "Ik ben de eerste Romeinse keizer en zorg voor vrede na een tijd van oorlog."',
      answers: ['Augustus', 'Julius Caesar', 'Constantijn', 'Romulus'],
      mascot: true,
      explanation: 'Met Augustus begint de Pax Romana.',
      goal: 'herhaling',
    },
    {
      type: 'mc',
      question: 'Wie ben ik? "Ik ben een Griekse wetenschapper. Ik ontdek dingen over water en wiskunde."',
      answers: ['Archimedes', 'Solon', 'Socrates', 'Hippocrates'],
      mascot: true,
      explanation: 'Denk aan de schroef van Archimedes.',
      goal: 'herhaling',
    },
    {
      type: 'mc',
      question: 'Wat zie je? Α Β Γ Δ Ε Ζ Η Θ',
      answers: ['het Griekse alfabet', 'Romeinse cijfers', 'het Romeinse leger', 'de limes'],
      explanation: 'Zo zien de eerste Griekse letters eruit.',
      goal: 'G7.3',
    },
  ],
};
