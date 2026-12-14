import type { Lesson } from '@/types/content';

export const l18Lesson: Lesson = {
  id: 'l18',
  label: 'Les 18',
  title: 'Leven in het Romeinse Rijk',
  pages: 'blz. 39-42',
  icon: 'arch',
  period: 'roman',
  cards: [
    {
      title: 'Een standenmaatschappij',
      text: "In het Romeinse Rijk is <b>niet iedereen gelijk</b>. De mensen leven in verschillende groepen of <b>standen</b>. Niet iedereen heeft dezelfde <b>rechten</b>. Zo'n samenleving heet een <b>standenmaatschappij</b>.",
      blocks: [
        {
          kind: 'steps',
          items: ['de keizer', 'rijke burgers', 'arme mensen', 'slaafgemaakten'],
        },
      ],
      goals: ['R18.1'],
    },
    {
      title: 'Mannen en vrouwen',
      text: '<b>Vrij zijn</b> betekent: je mag zelf beslissen over je leven. Vrij zijn: rijke mannen en vrouwen en arme mannen. <b>Slaafgemaakten zijn niet vrij.</b>',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>Rijke mannen</b> hebben de meeste macht en nemen belangrijke beslissingen.',
            '<b>Arme mannen</b> zijn ook <b>vrij</b>, maar ze moeten hard werken, als <b>soldaat</b>, <b>handelaar</b> of <b>boer</b>.',
            '<b>Vrouwen</b> hebben <b>minder rechten</b> dan mannen. Rijke vrouwen kunnen behoorlijk vrij zijn, zeker als hun man gestorven is. Sommigen hebben een eigen zaak of zijn vroedvrouw, kapster of dokter. De meeste vrouwen zijn <b>arm</b> en zorgen voor het <b>huishouden</b> en de <b>kinderen</b>.',
          ],
        },
      ],
      goals: ['R18.1'],
    },
    {
      title: 'Rechten en plichten',
      text: '',
      blocks: [
        {
          kind: 'groups',
          groups: [
            {
              name: 'Rijke man (burger)',
              free: true,
              may: 'belangrijke beslissingen nemen',
              must: 'het rijk mee besturen',
            },
            {
              name: 'Arme man',
              free: true,
              may: 'zelf beslissen over zijn leven',
              must: 'hard werken als soldaat, handelaar of boer',
            },
            {
              name: 'Vrouw',
              free: true,
              may: 'soms een eigen zaak hebben',
              must: 'meestal zorgen voor het huishouden en de kinderen',
            },
            {
              name: 'Slaafgemaakte',
              free: false,
              may: 'niets zelf beslissen',
              must: 'hard werken voor de meester',
            },
          ],
        },
      ],
      goals: ['R18.1'],
    },
    {
      title: 'Slaafgemaakten',
      text: 'Ongeveer <b>4 op de 10</b> mensen in het Romeinse Rijk zijn <b>slaafgemaakten</b>. Ze zijn <b>niet vrij</b>. Ze worden verkocht op een <b>slavenmarkt</b> en moeten hard werken voor hun <b>meester</b>. Iemand wordt op <b>twee manieren</b> slaafgemaakt:',
      blocks: [
        {
          kind: 'list',
          items: [
            'Je wordt <b>geboren</b> als kind van slaafgemaakte ouders.',
            'Je wordt <b>gevangengenomen</b>, bijvoorbeeld door het Romeinse leger tijdens een <b>oorlog</b>.',
          ],
        },
      ],
      goals: ['R18.3'],
    },
    {
      title: '"Geluk" of "pech"',
      text: 'De aanhalingstekens staan er omdat het voor niemand echt geluk is om slaafgemaakt te zijn.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: '"Geluk"',
              items: [
                'werken in het huis van een vrije burger, als <b>kok</b>, <b>schoonmaker</b> of <b>leraar</b> voor de kinderen',
              ],
            },
            {
              title: '"Pech"',
              items: ['<b>zwaar of gevaarlijk werk</b>: op het land, in mijnen, of als gladiator'],
            },
          ],
        },
      ],
      goals: ['R18.3'],
    },
    {
      title: 'Landbouw: eten voor het hele rijk',
      text: '<b>Landbouw</b> is heel belangrijk. De meeste mensen wonen op het <b>platteland</b> en werken op het land. Het belangrijkste gewas is <b>tarwe</b>, want <b>brood</b> wordt elke dag gegeten. Verder kweken de Romeinen <b>druiven</b> en <b>olijven</b>. Daarvan maken ze <b>wijn</b> en <b>olijfolie</b>. Ze gebruiken die zelf en <b>verkopen</b> ze op de markt.',
      goals: ['R18.4'],
    },
    {
      title: 'Waarom zoveel voedsel?',
      text: 'Twee redenen:',
      blocks: [
        {
          kind: 'list',
          items: [
            'Op de grote stukken land van rijke Romeinen doen <b>slaafgemaakten</b> het zwaarste werk: zaaien, oogsten, dieren verzorgen, kaas, wijn en olijfolie maken.',
            'De <b>ploeg</b>, getrokken door <b>ossen</b>, maakt het werk sneller en makkelijker.',
          ],
        },
        {
          kind: 'steps',
          items: [
            'landbouw',
            'voedsel (de productie groeit) + handel (producten worden verkocht)',
            'genoeg eten voor de steden en het leger',
            'het rijk kan groeien',
          ],
        },
      ],
      goals: ['R18.3', 'R18.4'],
    },
    {
      title: 'Romeinse bouwwerken',
      text: [
        'Veel Romeinse gebouwen staan na 2000 jaar nog overeind. Overal waar de Romeinen gebieden veroveren, bouwen ze <b>steden</b>, met:',
        'Ze zijn ook knap in <b>techniek</b>. Ze bouwen <b>aquaducten</b> om water naar de stad te brengen, en ze leggen <b>wegen</b> en <b>bruggen</b> aan die we soms nu nog gebruiken.',
      ],
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>tempels</b>: om de goden te vereren',
            '<b>amfitheaters</b>: om het volk te vermaken',
            "<b>villa's</b>: voor de rijken",
            '<b>flatgebouwen (woonkazernes)</b>: voor de armen',
            'een <b>badhuis</b>: in elke stad, om je te wassen en te ontspannen',
          ],
        },
      ],
      fact: 'Een Romeins aquaduct in Spanje werd tot in de vorige eeuw nog gebruikt!',
      goals: ['R18.5'],
    },
    {
      title: 'Waarvoor dient het?',
      text: '',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>Het amfitheater:</b> een groot, rond gebouw met zitplaatsen rond de <b>arena</b>. Daar kijken de Romeinen naar <b>gladiatoren</b> die vechten tegen elkaar of tegen wilde dieren. Veel gladiatoren zijn slaafgemaakten, criminelen of krijgsgevangenen.',
            '<b>De tempel:</b> een heilig gebouw. De Romeinen bidden er, brengen <b>offers</b> en vragen de goden om hulp, geluk of bescherming.',
            '<b>Het badhuis:</b> om je te wassen, te ontspannen, vrienden te ontmoeten en te sporten, met warme en koude baden.',
            '<b>Het aquaduct:</b> een lange <b>waterbrug</b> die water van bronnen buiten de stad naar de stad brengt, om te drinken, je te wassen en de badhuizen te vullen.',
          ],
        },
      ],
      goals: ['R18.5'],
    },
    {
      title: 'Beton, een geniale uitvinding',
      text: 'De Romeinen bedenken <b>beton</b>. Het <b>cement</b> dat ze daarvoor nodig hebben, maken ze door <b>vulkanische as</b> te mengen met <b>puin</b>. Met beton maken ze hun gebouwen sterker, met <b>zuilen</b>, <b>bogen</b> en <b>koepels</b>.',
      goals: ['R18.5'],
    },
    {
      title: 'Ideeën die we nog gebruiken',
      text: '',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>wegen</b> en <b>bruggen</b>',
            '<b>beton</b>',
            '<b>geld</b>: munten om mee te betalen',
            '<b>Romeinse cijfers</b>: getallen geschreven met hoofdletters. Je ziet ze nog op gebouwen, klokken en oude stenen.',
          ],
        },
        {
          kind: 'numerals',
          items: [
            {
              symbol: 'I',
              label: '1',
            },
            {
              symbol: 'V',
              label: '5',
            },
            {
              symbol: 'X',
              label: '10',
            },
            {
              symbol: 'L',
              label: '50',
            },
            {
              symbol: 'C',
              label: '100',
            },
            {
              symbol: 'D',
              label: '500',
            },
            {
              symbol: 'M',
              label: '1000',
            },
          ],
        },
      ],
      goals: ['R18.5'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Wat is een standenmaatschappij?',
      answers: [
        'een samenleving waarin mensen in groepen verdeeld zijn en niet iedereen dezelfde rechten heeft',
        'een samenleving waarin iedereen gelijk is',
        'een stad met veel trappen',
        'een groep soldaten',
      ],
      explanation: 'Het Romeinse Rijk is een standenmaatschappij.',
      goal: 'R18.1',
    },
    {
      type: 'pyramid',
      question: 'Bouw de piramide van het Romeinse Rijk.',
      items: ['de keizer', 'rijke burgers', 'arme mensen', 'slaafgemaakten'],
      top: 'veel rechten',
      bottom: 'geen rechten',
      explanation: 'Bovenaan veel rechten, onderaan geen rechten.',
      goal: 'R18.1',
    },
    {
      type: 'mc',
      question: 'Wat betekent "vrij zijn"?',
      answers: [
        'zelf mogen beslissen over je leven',
        'niets moeten betalen',
        'altijd vakantie hebben',
        'in een villa wonen',
      ],
      explanation: 'Slaafgemaakten zijn niet vrij.',
      goal: 'R18.1',
    },
    {
      type: 'sort',
      question: 'Wie is vrij in de Romeinse samenleving?',
      bins: ['vrij', 'niet vrij'],
      items: [
        ['een rijke man', 0],
        ['een arme man', 0],
        ['een rijke vrouw', 0],
        ['een slaafgemaakte', 1],
      ],
      explanation: 'Arme mannen zijn vrij, maar moeten wel hard werken.',
      goal: 'R18.1',
    },
    {
      type: 'mc',
      question: 'Welk werk doen arme Romeinse mannen bijvoorbeeld?',
      answers: ['soldaat, handelaar of boer', 'keizer', 'generaal', 'senator'],
      explanation: 'Ze zijn vrij, maar ze moeten hard werken.',
      goal: 'R18.1',
    },
    {
      type: 'tf',
      question: 'Vrouwen hebben in het Romeinse Rijk evenveel rechten als mannen.',
      value: false,
      explanation: 'Vrouwen hebben minder rechten. De meeste zorgen voor het huishouden en de kinderen.',
      goal: 'R18.1',
    },
    {
      type: 'mc',
      question: 'Hoeveel mensen in het Romeinse Rijk zijn slaafgemaakt?',
      answers: ['ongeveer 4 op de 10', 'bijna niemand', '1 op de 100', 'iedereen'],
      explanation: 'Dat zijn heel veel mensen.',
      goal: 'R18.3',
    },
    {
      type: 'mc',
      question: 'Op welke twee manieren word je slaafgemaakt?',
      answers: [
        'als je ouders slaafgemaakt zijn, of als je gevangengenomen wordt in een oorlog',
        'als je te laat komt, of als je niet kunt zwemmen',
        'als je arm bent, of als je een meisje bent',
        'als je in Gallië woont, of als je Grieks spreekt',
      ],
      explanation: 'Slaafgemaakten worden verkocht op een slavenmarkt.',
      goal: 'R18.3',
    },
    {
      type: 'sort',
      question: 'Werk van slaafgemaakten: "geluk" of "pech"?',
      bins: ['"geluk"', '"pech"'],
      items: [
        ['kok in het huis van een rijke familie', 0],
        ['leraar voor de kinderen', 0],
        ['zwaar werk op het land', 1],
        ['werken in een mijn', 1],
        ['vechten als gladiator', 1],
      ],
      explanation: 'Niemand kiest ervoor om slaafgemaakt te zijn.',
      goal: 'R18.3',
    },
    {
      type: 'mc',
      question: 'Hoe maken slaafgemaakten het Romeinse Rijk groter en sterker?',
      answers: [
        'Ze doen het zwaarste werk, waardoor er genoeg voedsel en rijkdom is.',
        'Ze kiezen de keizer.',
        'Ze maken de wetten.',
        'Ze betalen veel belastingen.',
      ],
      explanation: 'Zonder hun werk is er niet genoeg voedsel voor de steden en het leger.',
      goal: 'R18.3',
    },
    {
      type: 'mc',
      question: 'Wat is het belangrijkste gewas van de Romeinen?',
      answers: ['tarwe, voor brood', 'rijst', 'aardappelen', 'maïs'],
      explanation: 'Brood wordt elke dag gegeten.',
      goal: 'R18.4',
    },
    {
      type: 'match',
      question: 'Wat maken de Romeinen ervan?',
      pairs: [
        ['tarwe', 'brood'],
        ['druiven', 'wijn'],
        ['olijven', 'olijfolie'],
      ],
      explanation: 'Ze gebruiken het zelf en verkopen het op de markt.',
      goal: 'R18.4',
    },
    {
      type: 'mc',
      question: 'Welk werktuig maakt het werk op het land sneller?',
      answers: ['een ploeg, getrokken door ossen', 'een tractor', 'een computer', 'een fiets'],
      explanation: 'Zo kunnen boeren meer land bewerken in minder tijd.',
      goal: 'R18.4',
    },
    {
      type: 'order',
      question: 'Waarom is landbouw zo belangrijk? Zet in volgorde.',
      items: [
        'Er is landbouw.',
        'Er komt meer voedsel, en producten worden verkocht.',
        'Er is genoeg eten voor de steden en het leger.',
        'Het Romeinse Rijk kan groeien en sterker worden.',
      ],
      explanation: 'Landbouw zorgt voor voedsel en handel.',
      goal: 'R18.4',
    },
    {
      type: 'multi',
      question: 'Geef twee redenen waarom de Romeinen zoveel voedsel kunnen maken.',
      answers: [
        'Veel slaafgemaakten doen het zware werk.',
        'De ploeg maakt het werk sneller en makkelijker.',
        'Het regent er elke dag.',
        'De goden laten eten uit de lucht vallen.',
      ],
      n: 2,
      explanation: 'Slaafgemaakten doen het zware werk, en de ploeg maakt het werk sneller en makkelijker.',
      goal: 'R18.4',
    },
    {
      type: 'match',
      question: 'Welk bouwwerk dient waarvoor?',
      pairs: [
        ['het amfitheater', 'kijken naar gladiatoren'],
        ['de tempel', 'de goden vereren en offers brengen'],
        ['het badhuis', 'je wassen en ontspannen'],
        ['het aquaduct', 'water naar de stad brengen'],
      ],
      explanation: 'Veel van die bouwwerken staan er nu nog.',
      goal: 'R18.5',
    },
    {
      type: 'mc',
      question: 'Wat is een aquaduct?',
      answers: [
        'een lange waterbrug die water naar de stad brengt',
        'een badkuip',
        'een rond theater',
        'een soort tempel',
      ],
      explanation: 'Zo hebben de Romeinen altijd vers water.',
      goal: 'R18.5',
    },
    {
      type: 'mc',
      question: 'Wie zijn gladiatoren?',
      answers: [
        'vechters in het amfitheater, vaak slaafgemaakten, criminelen of krijgsgevangenen',
        'priesters in de tempel',
        'boeren op het land',
        'leraren voor rijke kinderen',
      ],
      explanation: 'Het publiek kijkt en juicht.',
      goal: 'R18.5',
    },
    {
      type: 'mc',
      question: 'Waarmee maken de Romeinen het cement voor beton?',
      answers: ['vulkanische as gemengd met puin', 'suiker en water', 'klei en melk', 'zand en olijfolie'],
      explanation: 'Met beton kunnen ze bogen, zuilen en koepels bouwen.',
      goal: 'R18.5',
    },
    {
      type: 'sort',
      question: 'Welke Romeinse ideeën gebruiken we vandaag nog?',
      bins: ['kennen we nog', 'kennen de Romeinen nog niet'],
      items: [
        ['wegen en bruggen', 0],
        ['beton', 0],
        ['geld (munten)', 0],
        ['Romeinse cijfers', 0],
        ['de fiets', 1],
        ['elektriciteit', 1],
      ],
      explanation: 'Wegen, bruggen, beton, geld en Romeinse cijfers zijn Romeinse ideeën.',
      goal: 'R18.5',
    },
    {
      type: 'mc',
      question: 'Welk getal is MDLXIII?',
      answers: ['1563', '1663', '1513', '2563'],
      explanation: 'M (1000) + D (500) + L (50) + X (10) + III (3) = 1563',
      goal: 'R18.5',
    },
    {
      type: 'mc',
      question: 'Welk getal is MDCCLXIX?',
      answers: ['1769', '1771', '1669', '1769000'],
      explanation: 'M (1000) + D (500) + CC (200) + LX (60) + IX (9) = 1769',
      goal: 'R18.5',
    },
  ],
  open: [
    {
      question: 'Maak een schema van de groepen in de Romeinse samenleving. Wat mogen of moeten ze?',
      model:
        'Bovenaan staat de keizer. Rijke burgers nemen belangrijke beslissingen. Arme mannen zijn vrij, maar werken hard als soldaat, handelaar of boer. Vrouwen hebben minder rechten. Slaafgemaakten zijn niet vrij en werken voor hun meester.',
      keys: ['keizer', 'rijke burgers', 'arme mensen', 'slaafgemaakten', 'vrij'],
      goal: 'R18.1',
    },
    {
      question: 'Leg uit waarom slaafgemaakten belangrijk zijn voor het Romeinse Rijk.',
      model:
        'Slaafgemaakten doen het zwaarste werk, zoals op het land. Daardoor is er genoeg voedsel voor de steden en het leger, en kan het rijk groter en sterker worden.',
      keys: ['zwaar werk', 'voedsel', 'leger', 'groter', 'sterker'],
      goal: 'R18.3',
    },
    {
      question: 'Vertel waarom landbouw belangrijk is voor de Romeinen.',
      model:
        'Landbouw zorgt voor voedsel, zoals brood van tarwe, en voor handel. Met genoeg voedsel voor de steden en het leger kan het rijk groeien.',
      keys: ['voedsel', 'handel', 'leger', 'groeien'],
      goal: 'R18.4',
    },
    {
      question: 'Kies een Romeins bouwwerk. Hoe heet het en waarvoor dient het?',
      model:
        'Bijvoorbeeld: het aquaduct brengt water naar de stad. Of: in het amfitheater kijken mensen naar gladiatoren.',
      keys: ['aquaduct', 'amfitheater', 'badhuis', 'tempel'],
      goal: 'R18.5',
    },
  ],
};
