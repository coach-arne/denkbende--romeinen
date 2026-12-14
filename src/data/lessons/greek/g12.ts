import type { Lesson } from '@/types/content';

export const g12Lesson: Lesson = {
  id: 'g12',
  label: 'Les 11-12',
  title: 'Griekse goden, kunst en cultuur',
  pages: 'blz. 27-29',
  icon: 'bolt',
  period: 'greek',
  cards: [
    {
      title: 'De goden van de Olympos',
      text: 'De oude Grieken geloven in <b>veel goden en godinnen</b>. Elke god heeft een eigen taak, zoals zorgen voor de zee, de natuur of de mensen. De belangrijkste goden wonen volgens de Grieken op de hoogste berg van Griekenland: de <b>Olympos</b>.',
      blocks: [
        {
          kind: 'list',
          items: [
            'Zeus (oppergod, donder en bliksem)',
            'Hera (huwelijk)',
            'Poseidon (zee)',
            'Athena (wijsheid)',
            'Apollo (licht en muziek)',
            'Artemis (jacht)',
            'Ares (oorlog)',
            'Hermes (reizigers en handelaars)',
            'Aphrodite (liefde en schoonheid)',
            'Demeter (landbouw)',
            'Hestia (huis en haard)',
            'Hephaistos (smeden)',
          ],
        },
      ],
      goals: ['G12.1'],
    },
    {
      title: 'Goden lijken op mensen',
      text: 'De Griekse goden lijken een beetje op <b>mensen</b>. Ze praten, lachen, maken ruzie en zijn soms jaloers. Maar er is één groot verschil: goden zijn <b>onsterfelijk</b>, ze leven voor altijd. Ze zijn ook heel <b>machtig</b>: ze kunnen mensen <b>helpen of straffen</b>.',
      goals: ['G12.1'],
    },
    {
      title: 'Infofiche: Zeus',
      text: '',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>Familie:</b> getrouwd met zijn zus, de godin <b>Hera</b>',
            '<b>Beschermer van:</b> hij is de <b>oppergod</b> en let op de mensen op aarde',
            '<b>Voorwerpen:</b> een <b>staf</b> en <b>bliksems</b>: hij beïnvloedt het weer en gooit bliksems naar de aarde',
            '<b>Meer:</b> zijn lievelingsdier is de <b>adelaar</b>, zijn speciale boom is de <b>eik</b>',
          ],
        },
      ],
      goals: ['G12.1'],
    },
    {
      title: 'Tempels en offers',
      text: 'De Grieken doen er alles aan om hun goden <b>blij</b> te maken. Ze bouwen <b>tempels</b> op de mooiste plekken. Ze brengen <b>offers</b>: wijn, olie, bloemen en soms dieren. Vaak wordt een offer <b>verbrand</b>, zodat de rook naar de goden opstijgt.',
      fact: 'De stad <b>Athene</b> is genoemd naar de godin <b>Athena</b>, de godin van de wijsheid. Voor haar bouwen de Atheners het <b>Parthenon</b> op de <b>Akropolis</b>. Binnen stond een groot gouden beeld van Athena.',
      goals: ['G12.2'],
    },
    {
      title: 'Mythen: verhalen over goden en helden',
      text: 'De Grieken vertellen verhalen over <b>goden</b> en <b>dappere helden</b>: <b>mythen</b>. Met die verhalen verklaren ze hoe mensen zich gedragen en hoe de wereld ontstaan is. Een mythe heeft een <b>wijze les</b>. Voorbeelden: <b>Theseus en de Minotaurus</b>, en <b>het houten paard</b> van <b>Odysseus</b>.',
      goals: ['G12.2'],
    },
    {
      title: 'Bronnen',
      text: 'Alles wat ons iets vertelt over het verleden, is een <b>bron</b>. Er zijn twee soorten:',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>Geschreven bronnen</b>: boeken, brieven en andere teksten van lang geleden',
            '<b>Ongeschreven bronnen</b>: potten, gebouwen, munten, botten en beelden',
          ],
        },
      ],
      goals: ['G12.3'],
    },
    {
      title: 'Archeoloog en historicus',
      text: '<b>Samen</b> vergelijken ze bronnen. Als meerdere bronnen hetzelfde vertellen, hebben we een <b>bewijs</b>.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'De archeoloog',
              items: [
                'graaft oude voorwerpen op, werkt vooral met <b>ongeschreven</b> bronnen (scherven van potten, sieraden, munten) en zoekt uit waarvoor ze dienden',
              ],
            },
            {
              title: 'De historicus',
              items: [
                'leest oude teksten, werkt vooral met <b>geschreven</b> bronnen en probeert te begrijpen wat er vroeger gebeurd is',
              ],
            },
          ],
        },
      ],
      goals: ['G12.4'],
    },
    {
      title: 'Wat bewijst deze bron?',
      text: 'Griekse tempels staan nog in Griekenland, Turkije, Cyprus en Italië.',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>een munt</b>: de Grieken drijven handel en betalen met munten',
            '<b>een tempel</b>: ze bouwen indrukwekkende tempels voor hun goden',
            '<b>een steen met Griekse letters</b>: ze hebben een eigen schrift, het Griekse alfabet',
            '<b>een vaas met een schildering</b>: ze schilderen verhalen en het dagelijks leven op vazen',
          ],
        },
      ],
      goals: ['G12.3'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Waar wonen de Griekse goden volgens de oude Grieken?',
      answers: ['op de berg Olympos', 'in de zee', 'in Rome', 'op de maan'],
      explanation: 'De Olympos is de hoogste berg van Griekenland.',
      goal: 'G12.1',
    },
    {
      type: 'mc',
      question: 'Wat is het grote verschil tussen goden en mensen?',
      answers: [
        'Goden zijn onsterfelijk: ze leven voor altijd.',
        'Goden kunnen niet praten.',
        'Goden maken nooit ruzie.',
        'Goden zijn kleiner dan mensen.',
      ],
      explanation: 'Goden lijken op mensen, maar ze sterven nooit.',
      goal: 'G12.1',
    },
    {
      type: 'mc',
      question: 'Wie is de oppergod van de Grieken?',
      answers: ['Zeus', 'Apollo', 'Poseidon', 'Hermes'],
      explanation: 'Zeus gooit bliksems en beïnvloedt het weer.',
      goal: 'G12.1',
    },
    {
      type: 'fiche',
      question: 'Infofiche Zeus',
      god: 'Zeus',
      fields: [
        {
          label: 'Familie',
          question: 'Met wie is Zeus getrouwd?',
          answers: ['Hera', 'Athena', 'Aphrodite'],
        },
        {
          label: 'Voorwerpen',
          question: 'Welke voorwerpen horen bij Zeus?',
          answers: ['een staf en bliksems', 'een drietand', 'een boog en pijlen'],
        },
        {
          label: 'Lievelingsdier',
          question: 'Wat is zijn lievelingsdier?',
          answers: ['de adelaar', 'de uil', 'de pauw'],
        },
        {
          label: 'Speciale boom',
          question: 'Wat is zijn speciale boom?',
          answers: ['de eik', 'de olijfboom', 'de den'],
        },
      ],
      explanation: 'Nu ken je Zeus goed!',
      goal: 'G12.1',
    },
    {
      type: 'match',
      question: 'Welke god hoort bij welke taak?',
      pairs: [
        ['Zeus', 'oppergod, donder en bliksem'],
        ['Poseidon', 'de zee'],
        ['Athena', 'de wijsheid'],
        ['Hera', 'het huwelijk'],
      ],
      explanation: 'Elke god heeft een eigen taak.',
      goal: 'G12.1',
    },
    {
      type: 'mc',
      question: 'Waarom bouwen de Grieken tempels?',
      answers: [
        'om hun goden te eren en blij te maken',
        'om er zelf in te wonen',
        'om er te sporten',
        'om er graan te bewaren',
      ],
      explanation: 'Ze brengen er ook offers, zoals wijn, olie en bloemen.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Waarom verbranden de Grieken soms een offer?',
      answers: [
        'zodat de rook opstijgt naar de goden',
        'omdat het koud is',
        'om eten te koken',
        'om licht te maken in de nacht',
      ],
      explanation: 'Zo hopen ze de goden blij te maken.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Naar welke godin is de stad Athene genoemd?',
      answers: ['Athena', 'Hera', 'Aphrodite', 'Artemis'],
      explanation: 'Voor Athena bouwen de Atheners het Parthenon.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Wat is een mythe?',
      answers: [
        'een oud verhaal over goden en helden, met een wijze les',
        'een soort tempel',
        'een Griekse munt',
        'een sport op de Olympische Spelen',
      ],
      explanation: 'Theseus en de Minotaurus is een bekende mythe.',
      goal: 'G12.2',
    },
    {
      type: 'tf',
      question: 'Het geloof in goden leidt tot tempels én tot verhalen over goden en helden.',
      value: true,
      explanation: 'Tempels en mythen bestaan dankzij dat geloof.',
      goal: 'G12.2',
    },
    {
      type: 'sort',
      question: 'Geschreven of ongeschreven bron?',
      bins: ['geschreven', 'ongeschreven'],
      items: [
        ['een oud boek', 0],
        ['een brief van lang geleden', 0],
        ['een steen met Griekse letters', 0],
        ['een pot van aardewerk', 1],
        ['een tempel', 1],
        ['een munt', 1],
        ['een beeld', 1],
        ['een bot', 1],
      ],
      explanation: 'Een geschreven bron heeft tekst. Een ongeschreven bron niet.',
      goal: 'G12.3',
    },
    {
      type: 'source',
      question: 'Bron: een munt uit het oude Griekenland',
      kind: 'ongeschreven',
      proves: [
        'De Grieken drijven handel en betalen met munten.',
        'De Grieken hebben geen geld.',
        'De Grieken eten munten.',
      ],
      explanation: 'Een munt is een ongeschreven bron.',
      goal: 'G12.3',
    },
    {
      type: 'source',
      question: 'Bron: een vaas met een schildering van een held',
      kind: 'ongeschreven',
      proves: [
        'De Grieken schilderen verhalen op vazen.',
        'De Grieken kunnen niet tekenen.',
        'De Grieken drinken geen water.',
      ],
      explanation: 'Op aardewerk staan verhalen over goden, oorlogen en het dagelijks leven.',
      goal: 'G12.3',
    },
    {
      type: 'source',
      question: 'Bron: een steen met Griekse letters',
      kind: 'geschreven',
      proves: [
        'De Grieken hebben een eigen schrift.',
        'De Grieken spreken Nederlands.',
        'De Grieken schrijven met een balpen.',
      ],
      explanation: 'Er staat tekst op, dus het is een geschreven bron.',
      goal: 'G12.3',
    },
    {
      type: 'mc',
      question: 'Wat doet een archeoloog?',
      answers: [
        'Hij graaft oude voorwerpen op en zoekt uit waarvoor ze dienden.',
        'Hij maakt nieuwe wetten.',
        'Hij geneest zieken.',
        'Hij bouwt tempels.',
      ],
      explanation: 'Een archeoloog werkt vooral met ongeschreven bronnen.',
      goal: 'G12.4',
    },
    {
      type: 'mc',
      question: 'Wat doet een historicus?',
      answers: [
        'Hij leest oude teksten om te begrijpen wat er vroeger gebeurd is.',
        'Hij onderzoekt vulkanen.',
        'Hij speelt toneel.',
        'Hij traint voor de Olympische Spelen.',
      ],
      explanation: 'Een historicus werkt vooral met geschreven bronnen.',
      goal: 'G12.4',
    },
    {
      type: 'sort',
      question: 'Archeoloog of historicus?',
      bins: ['archeoloog', 'historicus'],
      items: [
        ['graaft in de grond', 0],
        ['vindt scherven van potten', 0],
        ['leest oude teksten', 1],
        ['werkt vooral met geschreven bronnen', 1],
      ],
      explanation: 'Samen vergelijken ze bronnen en zoeken ze bewijs.',
      goal: 'G12.4',
    },
    {
      type: 'mc',
      question: 'Wanneer spreken historici en archeologen van een bewijs?',
      answers: [
        'als meerdere bronnen hetzelfde vertellen',
        'als één persoon het zegt',
        'als het in een droom gebeurt',
        'als het op tv komt',
      ],
      explanation: 'Eén bron is niet altijd genoeg.',
      goal: 'G12.4',
    },
  ],
  open: [
    {
      question: 'Leg uit waarom de Grieken tempels bouwen.',
      model:
        'De Grieken bouwen tempels om hun goden te eren en blij te maken. Ze brengen er offers, zoals wijn, olie en bloemen.',
      keys: ['goden', 'eren', 'blij maken', 'offers'],
      goal: 'G12.2',
    },
    {
      question: 'Wat doen een archeoloog en een historicus? Wat is het verschil?',
      model:
        'Een archeoloog graaft voorwerpen op en werkt vooral met ongeschreven bronnen. Een historicus leest oude teksten en werkt vooral met geschreven bronnen.',
      keys: ['graaft', 'ongeschreven', 'teksten', 'geschreven'],
      goal: 'G12.4',
    },
  ],
};
