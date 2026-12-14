import type { Lesson } from '@/types/content';

export const g5Lesson: Lesson = {
  id: 'g5',
  label: 'Les 5-6',
  title: 'De mythe van de Minotaurus',
  pages: 'blz. 13-15',
  icon: 'temple',
  period: 'greek',
  supporting: true,
  cards: [
    {
      title: 'Wie is wie?',
      text: '',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>Aegeus</b>: de koning van Athene',
            '<b>Theseus</b>: de zoon van koning Aegeus',
            '<b>Minos</b>: de koning van Kreta',
            '<b>Ariadne</b>: de dochter van koning Minos',
            '<b>de Minotaurus</b>: een monster, half mens en half stier',
          ],
        },
      ],
    },
    {
      title: 'Het verhaal (deel 1)',
      text: 'Koning Minos van Kreta stuurt een brief naar Athene: Athene moet jongens en meisjes naar Kreta sturen, voor de <b>Minotaurus</b>. Koning Aegeus is daar heel droevig om. Zijn zoon <b>Theseus</b> wil het monster verslaan. Op Kreta wordt <b>Ariadne</b> verliefd op Theseus. Ze geeft hem een <b>bol toverdraad</b>. Zo vindt hij de weg in het <b>labyrint</b>, een groot doolhof. Theseus <b>belooft</b> dat hij met haar zal trouwen.',
    },
    {
      title: 'Het verhaal (deel 2)',
      text: 'Theseus vindt de Minotaurus, vecht met hem en wint. Hij leidt de jongens en meisjes veilig uit het labyrint. Op de terugweg overnacht hij met Ariadne op het eiland Naxos. Maar hij <b>houdt zijn belofte niet</b>. De god <b>Dionysus</b> spreekt daarom een <b>vloek</b> uit. Door die vloek <b>vergeet</b> Theseus om een <b>wit zeil</b> te hijsen (wit betekent: "ik leef nog"). Koning Aegeus ziet een <b>zwart zeil</b> en denkt dat zijn zoon dood is. Hij is zo verdrietig dat hij sterft.',
      fact: 'Volgens de mythe heet de zee bij Griekenland daarom de <b>Egeïsche Zee</b>, naar koning Aegeus.',
    },
    {
      title: 'Wat is een mythe?',
      text: 'Een <b>mythe</b> is een heel oud verhaal over goden, godinnen en helden. Een mythe eindigt met een <b>wijze les</b> of <b>moraal</b>. De moraal van dit verhaal: <b>je mag nooit een belofte verbreken</b>.',
    },
  ],
  questions: [
    {
      type: 'match',
      question: 'Wie is wie?',
      pairs: [
        ['Aegeus', 'de koning van Athene'],
        ['Theseus', 'de zoon van koning Aegeus'],
        ['Minos', 'de koning van Kreta'],
        ['Ariadne', 'de dochter van koning Minos'],
        ['de Minotaurus', 'een monster, half mens en half stier'],
      ],
      explanation: 'Dat zijn de personages uit de mythe.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Wat is een labyrint?',
      answers: ['een doolhof', 'een monster', 'een schip', 'een tempel'],
      explanation: 'In het labyrint woont de Minotaurus.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Wat helpt Theseus om de weg terug te vinden in het labyrint?',
      answers: ['een bol toverdraad van Ariadne', 'een kaart van Minos', 'een fakkel van Zeus', 'een kompas'],
      explanation: 'Hij volgt de draad terug naar de uitgang.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Wat belooft Theseus aan Ariadne?',
      answers: [
        'dat hij met haar zal trouwen',
        'dat hij haar een schip geeft',
        'dat hij de Minotaurus spaart',
        'dat hij nooit meer terugkomt',
      ],
      explanation: 'Maar hij houdt zich niet aan die belofte.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Wat is de moraal (wijze les) van de mythe van de Minotaurus?',
      answers: [
        'Je mag nooit een belofte verbreken.',
        'Meedoen is belangrijker dan winnen.',
        'Haast en spoed is zelden goed.',
        'Je moet niet sterk zijn, maar slim.',
      ],
      explanation: 'Theseus verbreekt zijn belofte en dat loopt slecht af.',
      goal: 'G12.2',
    },
    {
      type: 'order',
      question: 'Zet het verhaal in de juiste volgorde.',
      items: [
        'Koning Aegeus is droevig door de brief van koning Minos.',
        'Theseus besluit de Minotaurus te verslaan.',
        'Ariadne wordt verliefd op Theseus.',
        'De toverdraad toont Theseus de weg in het labyrint.',
        'Theseus vecht met de Minotaurus en wint.',
        'Theseus leidt de jongens en meisjes uit het labyrint.',
        'Theseus overnacht met Ariadne op het eiland Naxos.',
        'Dionysus spreekt een vloek uit.',
        'Door de vloek vergeet Theseus het witte zeil.',
        'Koning Aegeus ziet het zwarte zeil.',
      ],
      explanation: 'Zo loopt het verhaal van de Minotaurus.',
      goal: 'G12.2',
    },
    {
      type: 'cause',
      question: 'Oorzaak en gevolg',
      pairs: [
        ['Ariadne geeft Theseus een bol toverdraad.', 'Theseus vindt de weg in het labyrint.'],
        ['Theseus houdt zijn belofte aan Ariadne niet.', 'Er wordt een vloek uitgesproken.'],
        ['Theseus vergeet het witte zeil.', 'Koning Aegeus denkt dat zijn zoon dood is.'],
      ],
      explanation: 'In een mythe heeft alles een gevolg.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Wat is een mythe?',
      answers: [
        'een oud verhaal over goden en helden, met een wijze les',
        'een nieuwsbericht van gisteren',
        'een recept om te koken',
        'een wet van Solon',
      ],
      explanation: 'Mythen vertellen ook waarom mensen zich gedragen zoals ze doen.',
      goal: 'G12.2',
    },
  ],
  open: [
    {
      question: 'Wie is voor jou de held van dit verhaal? Waarom?',
      model:
        'Er is geen fout antwoord. Bijvoorbeeld: Ariadne, want zonder haar draad vond Theseus de weg niet terug.',
      keys: [],
      goal: 'G12.2',
    },
  ],
};
