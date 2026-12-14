import type { Lesson } from '@/types/content';

export const l15Lesson: Lesson = {
  id: 'l15',
  label: 'Les 15',
  title: 'Welkom bij de Romeinen',
  pages: 'blz. 31-34',
  icon: 'house',
  period: 'roman',
  cards: [
    {
      title: 'Een groot en machtig rijk',
      text: 'Ongeveer <b>2000 jaar geleden</b> zijn de <b>Romeinen</b> een van de machtigste volken ter wereld. Ze heersen over grote delen van <b>West-Europa</b>, de <b>Balkan</b>, het <b>Midden-Oosten</b>, <b>Noord-Afrika</b> en het gebied rond de <b>Middellandse Zee</b>. Ook ons land hoort erbij.',
      goals: ['R15.1'],
    },
    {
      title: 'Van dorp tot wereldrijk',
      text: 'In het midden van het rijk ligt <b>Rome</b>. Eerst is Rome een klein <b>landbouwdorp</b> op <b>zeven heuvels</b> in Italië. Het wordt een <b>stadstaat</b>. Met een <b>sterk en goed georganiseerd leger</b> verovert Rome steeds meer gebieden. De mensen daar moeten naar de Romeinen luisteren. Zo groeit het Romeinse Rijk uit tot een <b>wereldrijk</b>. Gebieden veroveren om je rijk groter te maken noemen we <b>imperialisme</b>.',
      blocks: [
        {
          kind: 'steps',
          items: ['landbouwdorp', 'stadstaat Rome', 'sterk leger verovert gebieden', 'wereldrijk'],
        },
      ],
      goals: ['R15.1'],
    },
    {
      title: 'De legende van Romulus en Remus',
      text: "Een <b>legende</b> is een oud verhaal dat lang wordt doorverteld. In een mandje op de rivier de <b>Tiber</b> drijven twee baby's: <b>Romulus</b> en <b>Remus</b>. Een <b>wolvin</b> vindt hen en geeft hen melk. Later zorgen een herder en zijn vrouw voor de jongens. Als ze groot zijn, willen de broers een stad bouwen. Maar ze krijgen ruzie, en Remus sterft. Romulus wordt de leider en noemt de stad naar zichzelf: <b>Rome</b>.",
      goals: ['R15.1'],
    },
    {
      title: 'Wat zeggen historici?',
      text: '<b>Historici</b> (mensen die de geschiedenis onderzoeken) weten iets anders. Rome begon als een groep <b>kleine boerendorpjes</b> langs de Tiber. Die dorpjes groeiden langzaam naar elkaar toe en werden <b>één stad</b>.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Legende',
              items: ['Romulus bouwt de stad Rome'],
            },
            {
              title: 'Historici',
              items: ['kleine boerendorpjes groeien samen tot één stad'],
            },
          ],
        },
      ],
      fact: 'De Romeinse schrijver <b>Titus Livius</b> schreef de legende ongeveer 2000 jaar geleden op. Dat verhaal is een <b>geschreven bron</b>. In 2007 vonden archeologen in Rome een grot met mozaïeken en schelpen. Die bewijst niet dat Romulus en Remus er woonden, wel dat het een belangrijke plek was.',
      goals: ['R15.1'],
    },
    {
      title: 'Wonen als een arme Romein',
      text: 'De meeste Romeinen in de stad wonen in een <b>woonkazerne</b>: een soort appartementsgebouw boven winkels en snackbars. Ze hebben maar <b>twee kleine kamertjes</b>. Er is <b>geen stromend water</b>, <b>geen verwarming</b>, <b>geen toilet</b> en <b>geen keuken</b>. Koken is te gevaarlijk in de houten huizen. Daarom <b>eten ze buitenshuis</b>. Water halen ze aan een <b>fontein</b> in de stad.',
      fact: 'In de <b>openbare toiletten</b> zitten soms twintig mensen naast elkaar, en ze vertellen elkaar het laatste nieuws. In plaats van wc-papier gebruiken ze een <b>spons aan een stok</b>!',
      goals: ['R15.2'],
    },
    {
      title: 'Wonen als een rijke Romein',
      text: 'Rijke Romeinen wonen in een grote <b>villa</b>, met dakpannen en een grote <b>binnentuin</b>. Er is een <b>wc</b>, <b>stromend water</b>, een <b>keuken</b> en een <b>eetkamer</b>. Iedereen heeft een eigen slaapkamer. In de ramen zit <b>glas</b>, en er is <b>verwarming</b>, soms zelfs vloerverwarming. Op de muren staan kleurrijke <b>schilderingen</b>. De vloer is een <b>mozaïek</b> van duizenden kleine steentjes. De <b>slaafgemaakten</b> van de familie wonen mee in de villa.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Arme Romein',
              items: ['woonkazerne', 'geen stromend water', 'geen toilet', 'geen keuken', 'eet buitenshuis'],
            },
            {
              title: 'Rijke Romein',
              items: [
                'villa',
                'wel stromend water',
                'wel een toilet',
                'wel een keuken',
                'eet in de eetkamer',
              ],
            },
          ],
        },
      ],
      goals: ['R15.2'],
    },
    {
      title: 'Naar het badhuis',
      text: 'In de meeste huizen is er <b>geen bad</b>. Daarom gaan de Romeinen naar een <b>openbaar badhuis</b>. Sommige zijn zo groot dat er duizenden mensen in kunnen. Ze wassen zich, praten, sporten en spelen er spelletjes. Er is een <b>koud</b> dompelbad en een <b>heel heet</b> bad met stoom. Zeep is heel duur. Daarom smeren ze zich in met <b>olijfolie en zand</b>, en schrapen ze dat eraf met een metalen <b>krabbertje</b>.',
      goals: ['R15.2'],
    },
    {
      title: 'Een kind in Rome',
      text: '',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Rijke jongen',
              items: [
                'leert <b>rekenen, lezen en schrijven</b>, in het Grieks en het Latijn',
                'speelt spelletjes en leert muziek',
              ],
            },
            {
              title: 'Arme jongen',
              items: ['gaat <b>niet naar school</b>', 'helpt zijn <b>vader</b> met zijn werk'],
            },
            {
              title: 'Meisje',
              items: ['helpt haar <b>moeder</b> in het huishouden', 'leert <b>koken en weven</b>'],
            },
          ],
        },
      ],
      goals: ['R15.2'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Hoe lang geleden zijn de Romeinen een van de machtigste volken ter wereld?',
      answers: [
        'ongeveer 2000 jaar geleden',
        'ongeveer 20 jaar geleden',
        'ongeveer 200 jaar geleden',
        'ongeveer 20 000 jaar geleden',
      ],
      explanation: "De Grieken waren op hun hoogtepunt nog wat eerder, zo'n 2500 jaar geleden.",
      goal: 'R15.1',
    },
    {
      type: 'mc',
      question: 'Hoe kunnen de Romeinen hun rijk zo groot maken?',
      answers: [
        'met een sterk en goed georganiseerd leger',
        'door alles te kopen',
        'door heel vriendelijk te vragen',
        'met vliegtuigen',
      ],
      explanation: 'Ze veroveren gebied na gebied.',
      goal: 'R15.1',
    },
    {
      type: 'order',
      question: 'Hoe groeit Rome? Zet in volgorde.',
      items: [
        'Rome is een klein landbouwdorp op zeven heuvels.',
        'Rome wordt een stadstaat.',
        'Het leger verovert steeds meer gebieden.',
        'Het Romeinse Rijk wordt een wereldrijk.',
      ],
      explanation: 'Gebieden veroveren om je rijk groter te maken noemen we imperialisme.',
      goal: 'R15.1',
    },
    {
      type: 'mc',
      question: 'Hoe noemen we het veroveren van gebieden om een rijk groter te maken?',
      answers: ['imperialisme', 'democratie', 'filosofie', 'landbouw'],
      explanation: 'Het Romeinse Rijk groeit door imperialisme.',
      goal: 'R15.1',
    },
    {
      type: 'tf',
      question: 'Ook het gebied waar België nu ligt, hoort bij het Romeinse Rijk.',
      value: true,
      explanation: 'Het Romeinse Rijk is heel groot: van Europa tot Afrika en het Midden-Oosten.',
      goal: 'R15.1',
    },
    {
      type: 'sort',
      question: 'Legende of historici?',
      bins: ['legende', 'historici'],
      items: [
        ["Een wolvin zorgt voor de baby's Romulus en Remus.", 0],
        ['Romulus bouwt de stad en noemt ze Rome.', 0],
        ['Kleine boerendorpjes groeien samen tot één stad.', 1],
      ],
      explanation: 'Een legende is een oud verhaal. Historici onderzoeken wat echt gebeurd is.',
      goal: 'R15.1',
    },
    {
      type: 'mc',
      question: 'Waar komt de naam Rome vandaan, volgens de legende?',
      answers: ['van Romulus', 'van Remus', 'van de rivier de Tiber', 'van een Griekse god'],
      explanation: 'Romulus wordt de leider van de nieuwe stad.',
      goal: 'R15.1',
    },
    {
      type: 'order',
      question: 'Zet de legende in de juiste volgorde.',
      items: [
        "Twee baby's drijven in een mandje op de Tiber.",
        'Een wolvin geeft hen melk.',
        'Een herder en zijn vrouw zorgen voor de jongens.',
        'De broers krijgen ruzie over hun nieuwe stad.',
        'Romulus noemt de stad Rome.',
      ],
      explanation: 'Het verhaal wordt al eeuwen doorverteld.',
      goal: 'R15.1',
    },
    {
      type: 'mc',
      question: 'Waarom is het verhaal van Titus Livius een bron?',
      answers: [
        'Het is een geschreven tekst van lang geleden.',
        'Het is een pot van klei.',
        'Het is een munt.',
        'Het is een tempel.',
      ],
      explanation: 'Een tekst van lang geleden is een geschreven bron.',
      goal: 'R15.1',
    },
    {
      type: 'sort',
      question: 'Arme of rijke Romein?',
      bins: ['arme Romein', 'rijke Romein'],
      items: [
        ['woont in een woonkazerne', 0],
        ['woont in een villa', 1],
        ['heeft geen keuken en eet buitenshuis', 0],
        ['heeft een mozaïek op de vloer', 1],
        ['heeft geen stromend water', 0],
        ['heeft verwarming en glas in de ramen', 1],
      ],
      explanation: 'Het leven van een rijke en een arme Romein ziet er heel anders uit.',
      goal: 'R15.2',
    },
    {
      type: 'mc',
      question: 'Waarom hebben arme Romeinen geen keuken?',
      answers: [
        'Koken is te gevaarlijk in de houten huizen die dicht bij elkaar staan.',
        'Ze houden niet van eten.',
        'Keukens bestaan nog niet.',
        'De keizer verbiedt het.',
      ],
      explanation: 'Daarom eten ze meestal buitenshuis.',
      goal: 'R15.2',
    },
    {
      type: 'mc',
      question: 'Waar wassen de meeste Romeinen zich?',
      answers: ['in een openbaar badhuis', 'in hun eigen badkamer', 'in de rivier de Tiber', 'in de tempel'],
      explanation: 'In het badhuis praten, sporten en spelen ze ook.',
      goal: 'R15.2',
    },
    {
      type: 'mc',
      question: 'Waarmee maken de Romeinen zich proper in het badhuis?',
      answers: [
        'met olijfolie en zand, en een metalen krabbertje',
        'met dure zeep',
        'met douchegel',
        'met melk',
      ],
      explanation: 'Zeep is heel duur in de Romeinse tijd.',
      goal: 'R15.2',
    },
    {
      type: 'sort',
      question: 'Wie zegt dit?',
      bins: ['rijke jongen', 'arme jongen', 'meisje'],
      items: [
        ['Ik leer rekenen, lezen en schrijven in het Grieks en Latijn.', 0],
        ['Ik speel spelletjes en leer muziek.', 0],
        ['Ik help mijn vader met zijn werk.', 1],
        ['Ik ga niet naar school.', 1],
        ['Ik help mijn moeder in het huishouden.', 2],
        ['Ik leer koken en weven.', 2],
      ],
      explanation: 'Alleen kinderen van rijke ouders gaan naar school.',
      goal: 'R15.2',
    },
    {
      type: 'tf',
      question: 'Alle Romeinse kinderen gaan naar school.',
      value: false,
      explanation: 'Arme jongens helpen hun vader, en meisjes leren het huishouden.',
      goal: 'R15.2',
    },
  ],
  open: [
    {
      question: 'Vertel hoe Rome uitgroeit van een stadstaat tot een wereldrijk.',
      model:
        'Rome is eerst een klein dorp en daarna een stadstaat. Met een sterk leger verovert Rome steeds meer gebieden. Zo wordt het een wereldrijk.',
      keys: ['dorp', 'stadstaat', 'sterk leger', 'veroveren', 'wereldrijk'],
      goal: 'R15.1',
    },
    {
      question: 'Vergelijk het leven van een rijke en een arme Romein. Hoe zien hun huizen eruit?',
      model:
        'Een rijke Romein woont in een villa met een tuin, water, een toilet, een keuken en verwarming. Een arme Romein woont in een woonkazerne met twee kleine kamertjes, zonder water, toilet of keuken.',
      keys: ['villa', 'woonkazerne', 'water', 'toilet', 'keuken'],
      goal: 'R15.2',
    },
    {
      question: 'Vergelijk het leven van een Romeinse jongen en een Romeins meisje.',
      model:
        'Een rijke jongen gaat naar school en leert lezen, schrijven en rekenen. Een meisje helpt haar moeder in het huishouden en leert koken en weven.',
      keys: ['school', 'huishouden', 'koken', 'weven'],
      goal: 'R15.2',
    },
    {
      question: 'Wat vind jij: zijn de Romeinen propere mensen of niet? Waarom?',
      model:
        'Er is geen fout antwoord, als je het uitlegt met info uit de tekst. Bijvoorbeeld: Ja, want ze gaan vaak naar het badhuis. Of: Nee, want ze gebruiken geen zeep en delen een spons.',
      keys: [],
      goal: 'R15.2',
    },
  ],
};
