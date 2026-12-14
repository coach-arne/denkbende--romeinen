import type { Lesson } from '@/types/content';

export const l26Lesson: Lesson = {
  id: 'l26',
  label: 'Les 26',
  title: 'Pompeï, stad onder de as',
  pages: 'blz. 56-58',
  icon: 'volcano',
  period: 'roman',
  cards: [
    {
      title: 'Een stad onder de as',
      text: '<b>Pompeï</b> is een oude Romeinse stad in <b>Zuid-Italië</b>, dicht bij de grote stad <b>Napels</b>. In het jaar <b>79 van onze tijd</b> barst de vulkaan <b>de Vesuvius</b> uit. De stad wordt plots bedolven onder <b>as en stenen</b>. Alles wordt heel snel bedekt. Daardoor blijven huizen, straten en winkels <b>bijna helemaal bewaard</b>.',
      goals: ['R26.1'],
    },
    {
      title: 'De stad wordt teruggevonden',
      text: 'Eeuwenlang ligt Pompeï verborgen. In <b>1748</b> begint men met <b>opgraven</b>. Eerst zoeken mensen vooral naar schatten en beelden. Later werken <b>archeologen</b> heel <b>voorzichtig</b>, om meer te leren over het verleden. In <b>1763</b> vinden ze een steen met de naam van de stad erop: <b>Pompei</b>.',
      goals: ['R26.1', 'R26.2'],
    },
    {
      title: 'Waarom is Pompeï zo belangrijk?',
      text: 'Pompeï is een heel bijzondere <b>bron</b>. Je ziet er hoe de Romeinen <b>woonden, werkten en leefden</b>. Je ziet hoe mooi en goed georganiseerd een Romeinse stad was. Pompeï toont ook hoe <b>gevaarlijk</b> het is om dicht bij een vulkaan te wonen. Sommige mensen konden op tijd vluchten. Anderen niet: ze waren te laat, wilden niet weg, of wisten niet hoe groot het gevaar was.',
      fact: 'Een onderzoeker, <b>Fiorelli</b>, vulde de holtes in de as met <b>gips</b>. Zo zien we de vorm van mensen op het moment van de ramp. Dat maakt de geschiedenis heel echt, en soms ook verdrietig.',
      goals: ['R26.2'],
    },
    {
      title: 'Wie doet wat?',
      text: '',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'De archeoloog',
              items: [
                'zoekt in Pompeï <b>voorwerpen in de grond</b>',
                'Hij graaft voorzichtig huizen, straten en potten op',
              ],
            },
            {
              title: 'De historicus',
              items: [
                'gebruikt die vondsten, maar ook <b>teksten en verhalen</b>',
                'Hij denkt na over <b>wat er gebeurde en waarom</b>, en maakt er een duidelijk verhaal van',
              ],
            },
          ],
        },
      ],
      goals: ['R26.2'],
    },
    {
      title: 'Bronnen uit Pompeï',
      text: '',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>versteende lichamen (afgietsels):</b> de mensen werden plots verrast en konden niet op tijd vluchten',
            '<b>een muurschildering (fresco):</b> de Romeinen versierden hun huizen',
            '<b>een bakkerij met een oven en maalstenen:</b> er werkten bakkers, en mensen kochten brood',
            '<b>een straat met stapstenen:</b> de Romeinen legden hun straten slim aan, zodat je kon oversteken zonder in vuil of water te stappen',
            '<b>een steen met de naam "Pompei":</b> een geschreven bron die zegt welke stad dit is',
          ],
        },
      ],
      fact: 'In een feestzaal in Pompeï staat een meer dan 2000 jaar oud <b>fresco</b> van <b>Dionysus</b>, de god van <b>wijn en feest</b>.<br>Plinius de Jongere zag de uitbarsting en schreef er een brief over. Dat is ook een geschreven bron.',
      goals: ['R26.2'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Wat gebeurt er met Pompeï?',
      answers: [
        'De stad wordt bedolven onder as en stenen van een vulkaan.',
        'De stad wordt overspoeld door de zee.',
        'De stad wordt veroverd door Hannibal.',
        'De stad verdwijnt onder de sneeuw.',
      ],
      explanation: 'In het jaar 79 barst de Vesuvius uit.',
      goal: 'R26.1',
    },
    {
      type: 'mc',
      question: 'Hoe heet de vulkaan bij Pompeï?',
      answers: ['de Vesuvius', 'de Olympos', 'de Alpen', 'de Akropolis'],
      explanation: 'De Vesuvius ligt dicht bij Napels.',
      goal: 'R26.1',
    },
    {
      type: 'mc',
      question: 'In welk jaar barst de Vesuvius uit?',
      answers: [
        'in het jaar 79 van onze tijd',
        'in het jaar 79 voor onze tijd',
        'in het jaar 1748',
        'in het jaar 2026',
      ],
      explanation: 'In 1748 begint men met opgraven.',
      goal: 'R26.1',
    },
    {
      type: 'mc',
      question: 'Waar ligt Pompeï?',
      answers: [
        'in Zuid-Italië, dicht bij Napels',
        'in Griekenland, dicht bij Athene',
        'in België, dicht bij Tongeren',
        'in Spanje, dicht bij Córdoba',
      ],
      explanation: 'Rome ligt ook in Italië, maar verder naar het noorden.',
      goal: 'R26.1',
    },
    {
      type: 'tf',
      question: 'Omdat alles zo snel bedekt werd, bleef veel in Pompeï bewaard.',
      value: true,
      explanation: 'Huizen, straten, winkels en zelfs de vorm van mensen bleven bewaard.',
      goal: 'R26.1',
    },
    {
      type: 'order',
      question: 'Zet in de juiste volgorde.',
      items: [
        'De Vesuvius barst uit en Pompeï verdwijnt onder de as.',
        'Eeuwenlang ligt de stad verborgen.',
        'In 1748 begint men met opgraven.',
        'In 1763 vinden ze een steen met de naam Pompei.',
      ],
      explanation: 'Archeologen graven nu nog altijd in Pompeï.',
      goal: 'R26.2',
      extra: true,
    },
    {
      type: 'mc',
      question: 'Waarom is Pompeï een belangrijke bron?',
      answers: [
        'We leren er hoe de Romeinen woonden, werkten en leefden.',
        'Er wonen nog Romeinen.',
        'Het is de hoofdstad van het Romeinse Rijk.',
        'Hannibal woonde er.',
      ],
      explanation: 'De stad bleef onder de as bijna helemaal bewaard.',
      goal: 'R26.2',
    },
    {
      type: 'sort',
      question: 'Archeoloog of historicus?',
      bins: ['archeoloog', 'historicus'],
      items: [
        ['graaft voorzichtig huizen en potten op', 0],
        ['zoekt voorwerpen in de grond', 0],
        ['gebruikt ook teksten en verhalen', 1],
        ['denkt na over wat er gebeurde en waarom', 1],
      ],
      explanation: 'Samen begrijpen ze het verleden beter.',
      goal: 'R26.2',
    },
    {
      type: 'source',
      question: 'Bron: een bakkerij met een oven en maalstenen',
      kind: 'ongeschreven',
      proves: [
        'In Pompeï werkten bakkers, en mensen kochten brood.',
        'De Romeinen aten nooit brood.',
        'In Pompeï woonden geen mensen.',
      ],
      explanation: 'Maalstenen gebruikten ze om graan te malen.',
      goal: 'R26.2',
    },
    {
      type: 'source',
      question: 'Bron: een straat met grote stapstenen',
      kind: 'ongeschreven',
      proves: [
        'De Romeinen legden hun straten slim aan, zodat je droog kon oversteken.',
        'De Romeinen speelden hinkelen op straat.',
        "Er reden auto's door Pompeï.",
      ],
      explanation: 'Zo stapte je niet in vuil of water.',
      goal: 'R26.2',
    },
    {
      type: 'source',
      question: 'Bron: een muurschildering (fresco) in een huis',
      kind: 'ongeschreven',
      proves: [
        'De Romeinen versierden hun huizen.',
        'De Romeinen hadden geen muren.',
        'De Romeinen konden niet schilderen.',
      ],
      explanation: 'In Pompeï is er een fresco van Dionysus, de god van wijn en feest.',
      goal: 'R26.2',
    },
    {
      type: 'source',
      question: 'Bron: een steen met de naam "Pompei" erop',
      kind: 'geschreven',
      proves: ['Deze stad heette Pompeï.', 'De stad heette Rome.', 'Er woonde niemand.'],
      explanation: 'Er staat tekst op, dus het is een geschreven bron.',
      goal: 'R26.2',
    },
    {
      type: 'mc',
      question: 'Waarom konden niet alle mensen vluchten?',
      answers: [
        'Ze waren te laat, wilden niet weg, of wisten niet hoe groot het gevaar was.',
        'Er waren geen wegen.',
        'De keizer verbood het.',
        'Ze konden niet lopen.',
      ],
      explanation: 'Sommige mensen konden wel op tijd vluchten.',
      goal: 'R26.2',
    },
    {
      type: 'mc',
      question: 'Wie is Dionysus, op het fresco in Pompeï?',
      answers: [
        'de god van wijn en feest',
        'een Romeinse keizer',
        'een bakker uit Pompeï',
        'de god van de zee',
      ],
      explanation: 'Het fresco is meer dan 2000 jaar oud.',
      goal: 'R26.2',
    },
  ],
  open: [
    {
      question: 'Leg uit waarom Pompeï belangrijk is voor historici en archeologen.',
      model:
        'Pompeï werd plots bedolven onder as. Daardoor bleef de stad bijna helemaal bewaard. Zo leren we hoe de Romeinen woonden, werkten en leefden.',
      keys: ['as', 'bewaard', 'woonden', 'leefden'],
      goal: 'R26.2',
    },
    {
      question: 'Kies een vondst uit Pompeï. Wat vertelt ze over het leven van de Romeinen?',
      model: 'Bijvoorbeeld: de bakkerij met een oven toont dat er bakkers waren en dat mensen brood kochten.',
      keys: ['bakkerij', 'fresco', 'stapstenen'],
      goal: 'R26.2',
    },
  ],
};
