import type { Lesson } from '@/types/content';

export const l17Lesson: Lesson = {
  id: 'l17',
  label: 'Les 17',
  title: 'Belangrijke Romeinen',
  pages: 'blz. 35-38',
  icon: 'laurel',
  period: 'roman',
  supporting: true,
  cards: [
    {
      title: '"Avé! Ik ben Julius Caesar."',
      text: 'Ik ben een Romeinse <b>generaal</b> en leider. Met mijn soldaten trek ik naar <b>Gallië</b>: het gebied waar nu <b>Frankrijk en België</b> liggen. Daar wonen de <b>Kelten</b>. De oorlog is lang en zwaar, maar wij <b>winnen</b>. Gallië wordt een deel van het Romeinse Rijk. Daardoor word ik heel <b>populair en machtig</b>. Maar sommige belangrijke mannen zijn bang dat ik <b>alleen wil heersen</b>. In het jaar <b>44 voor onze tijd</b> wordt Caesar vermoord. Daarna komt er veel onrust en oorlog in Rome.',
      fact: 'Later wordt de naam <b>"Caesar"</b> gebruikt als titel voor keizers.',
      goals: ['R20.3'],
    },
    {
      title: '"Avé! Ik ben Augustus."',
      text: 'Julius Caesar is mijn <b>oom</b>. Na zijn dood is er veel ruzie: verschillende leiders willen de macht. Ik win, en 17 jaar na de dood van mijn oom word ik de <b>eerste keizer</b> van het Romeinse Rijk. Nu is er <b>één leider</b> voor het hele rijk. Ik zorg voor rust en orde: een lange periode van vrede, de <b>Pax Romana</b> (Romeinse vrede).',
      blocks: [
        {
          kind: 'list',
          items: [
            'hij laat <b>wegen, tempels en theaters</b> bouwen',
            'hij betaalt de <b>lonen van soldaten</b>',
            'hij koopt <b>graan</b> voor de gewone mensen, met zijn eigen geld',
            'hij laat de <b>limes</b> (de grenzen) bewaken',
          ],
        },
      ],
      fact: 'De maand <b>augustus</b> is genoemd naar keizer Augustus.',
      goals: ['R20.4', 'R20.5'],
    },
    {
      title: '"Avé! Ik ben Cornelia Africana."',
      text: 'Ik groei op in een <b>rijke, belangrijke familie</b>. Mijn vader is een bekende <b>generaal</b>. Ik krijg een <b>goede opleiding</b>: ik leer lezen, schrijven en nadenken. Dat is bijzonder, want de meeste meisjes krijgen dat niet. Ik krijg <b>twaalf kinderen</b>, maar veel van hen sterven jong, en ook mijn man sterft vroeg. Ik <b>hertrouw nooit</b> en voed mijn kinderen <b>alleen</b> op. Mijn zonen leren dat ze ook aan <b>arme burgers</b> moeten denken. Later worden zij belangrijke leiders.',
      goals: ['R18.2'],
    },
    {
      title: 'Waarom is Cornelia bijzonder?',
      text: '',
      blocks: [
        {
          kind: 'list',
          items: [
            'Ze krijgt een <b>goede opleiding</b>, en dat is zeldzaam voor een meisje.',
            'Ze voedt haar kinderen <b>alleen</b> op, na de dood van haar man.',
            'Ze heeft geen officiële macht, maar ze heeft toch <b>invloed</b>, door <b>brieven</b> te schrijven en met belangrijke mensen te <b>praten</b>.',
            'Na haar dood krijgt ze een <b>standbeeld</b>. Dat is heel uitzonderlijk voor een vrouw.',
          ],
        },
      ],
      fact: 'Het Romeinse beeld zelf is verdwenen. Alleen de <b>sokkel</b> (de steen waarop het stond) bestaat nog. Die steen is een <b>bron</b>: hij bewijst dat Cornelia een belangrijke vrouw was.<br>Volgens een oud verhaal wees Cornelia naar haar kinderen en zei ze: "Dit zijn mijn juwelen."',
      goals: ['R18.2'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Welk gebied verovert Julius Caesar?',
      answers: ['Gallië, waar nu Frankrijk en België liggen', 'Egypte', 'Griekenland', 'Carthago'],
      explanation: 'In Gallië wonen de Kelten.',
      goal: 'R20.3',
    },
    {
      type: 'mc',
      question: 'Waarom zijn sommige Romeinen bang voor Julius Caesar?',
      answers: [
        'Ze denken dat hij alleen wil heersen.',
        'Hij is heel klein.',
        'Hij spreekt geen Latijn.',
        'Hij houdt niet van badhuizen.',
      ],
      explanation: 'Caesar wordt heel populair en machtig.',
      goal: 'R20.3',
    },
    {
      type: 'cause',
      question: 'Oorzaak en gevolg',
      pairs: [
        ['Julius Caesar wil meer en meer macht.', 'Julius Caesar wordt vermoord.'],
        ['Julius Caesar wordt vermoord.', 'Er komt onrust in Rome en er ontstaat oorlog.'],
      ],
      explanation: 'Dat gebeurt in het jaar 44 voor onze tijd.',
      goal: 'R20.3',
    },
    {
      type: 'mc',
      question: 'Wie is de eerste keizer van het Romeinse Rijk?',
      answers: ['Augustus', 'Julius Caesar', 'Hannibal', 'Romulus'],
      explanation: 'Let op: Julius Caesar is een generaal en dictator, maar geen keizer.',
      goal: 'R20.4',
    },
    {
      type: 'mc',
      question: 'Wat betekent Pax Romana?',
      answers: ['Romeinse vrede', 'Romeinse soldaat', 'Romeinse munt', 'Romeinse weg'],
      explanation: 'Onder Augustus begint een lange periode van vrede.',
      goal: 'R20.5',
    },
    {
      type: 'sort',
      question: 'Waarom vinden veel mensen Augustus een goede keizer?',
      bins: ['klopt', 'klopt niet'],
      items: [
        ['Hij bouwt wegen, tempels en theaters.', 0],
        ['Hij bewaakt de grenzen van het rijk.', 0],
        ['Hij koopt graan voor het volk.', 0],
        ['Hij betaalt de lonen van soldaten.', 0],
        ['Hij voert heel veel oorlog.', 1],
        ['Hij geeft geld aan de rijken.', 1],
      ],
      explanation: 'Augustus zorgt voor rust, orde en vrede.',
      goal: 'R20.4',
    },
    {
      type: 'mc',
      question: '"Ik ben zo rijk dat ik de lonen van duizenden soldaten betaal." Wat betekent "rijk" hier?',
      answers: ['veel geld hebben', 'een groot gebied'],
      explanation: 'In "het Romeinse Rijk" betekent rijk juist: een groot gebied.',
      goal: 'R20.4',
    },
    {
      type: 'mc',
      question: '"Het rijk heeft geen geld om graan te kopen." Wat betekent "rijk" hier?',
      answers: ['een groot gebied (het Romeinse Rijk)', 'veel geld hebben'],
      explanation: 'Hier gaat het over het land, niet over iemand met veel geld.',
      goal: 'R20.4',
    },
    {
      type: 'mc',
      question: 'Waarom is Cornelia Africana een bijzondere vrouw?',
      answers: [
        'Ze krijgt een goede opleiding, voedt haar kinderen alleen op en krijgt een standbeeld.',
        'Ze is de eerste keizerin.',
        'Ze wint de Olympische Spelen.',
        'Ze verovert Gallië.',
      ],
      explanation: 'Een standbeeld voor een vrouw is in die tijd heel uitzonderlijk.',
      goal: 'R18.2',
    },
    {
      type: 'tf',
      question: 'De meeste meisjes in Rome krijgen een uitgebreide opleiding.',
      value: false,
      explanation: 'Daarom is het zo bijzonder dat Cornelia goed opgeleid is.',
      goal: 'R18.2',
    },
    {
      type: 'source',
      question: 'Bron: een stenen sokkel in Rome, waarop ooit het standbeeld van Cornelia stond',
      kind: 'ongeschreven',
      askKind: false,
      proves: [
        'Cornelia Africana was een belangrijke vrouw.',
        'Cornelia was een keizerin.',
        'Cornelia woonde in Griekenland.',
      ],
      explanation: 'Het beeld is verdwenen, maar de sokkel is een bewijs.',
      goal: 'R18.2',
    },
    {
      type: 'mc',
      question:
        'Wie ben ik? "Ik ben een Romeinse vrouw en moeder van beroemde zonen. Ik ben bekend om mijn wijsheid en opvoeding."',
      answers: ['Cornelia Africana', 'Helena', 'Athena', 'Ariadne'],
      mascot: true,
      explanation: 'Cornelia voedt haar zonen op om ook aan arme burgers te denken.',
      goal: 'R18.2',
    },
    {
      type: 'match',
      question: 'Wat betekent het woord?',
      pairs: [
        ['de generaal', 'de baas in het leger'],
        ['heersen', 'de macht hebben, de baas zijn'],
        ['de strijd', 'een gevecht, soms tussen legers'],
        ['de limes', 'de grenzen van het Romeinse Rijk'],
        ['de burger', 'een inwoner van een land, stad of staat'],
      ],
      explanation: 'Die woorden staan in de teksten over Caesar, Augustus en Cornelia.',
      goal: 'R20.4',
    },
    {
      type: 'match',
      question: 'Wat betekent het woord?',
      pairs: [
        ['het bestuur', 'het geven van leiding'],
        ['de regering', 'de belangrijkste leiders die beslissen'],
        ['officieel', 'volgens de regels, goedgekeurd door de leiders'],
      ],
      explanation: 'Ook deze woorden staan in de teksten.',
      goal: 'R20.4',
    },
  ],
  open: [
    {
      question: 'Welke vraag zou jij stellen aan Julius Caesar, Augustus of Cornelia?',
      model:
        'Bijvoorbeeld: "Caesar, waarom wilde je zoveel gebieden veroveren?" of "Cornelia, wat leerden je kinderen van jou?"',
      keys: [],
      goal: 'R18.2',
    },
  ],
};
