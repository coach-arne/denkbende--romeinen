import type { Lesson } from '@/types/content';

export const g3Lesson: Lesson = {
  id: 'g3',
  label: 'Les 3',
  title: 'Leven in een stadstaat',
  pages: 'blz. 7-11',
  icon: 'acro',
  period: 'greek',
  cards: [
    {
      title: 'Steden op slimme plekken',
      text: 'De oude Grieken bouwen hun steden op slimme plekken, met:',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>water</b>: dicht bij een rivier of de zee',
            '<b>voedsel</b>: grond om te boeren',
            '<b>veiligheid</b>: op een heuvel of rots, zodat vijanden er moeilijk bij kunnen',
          ],
        },
      ],
      goals: ['G3.1'],
    },
    {
      title: 'Wat is een stadstaat?',
      text: 'Griekenland is geen één groot land. Het bestaat uit <b>honderden stadstaten</b>. Een <b>stadstaat</b> of <b>polis</b> is een <b>stad met het land eromheen</b>. Elke stadstaat heeft een <b>eigen leider</b>, eigen <b>wetten</b> en eigen regels. In de stad wonen vooral rijke mensen, zoals handelaars. Op het <b>platteland</b> wonen de <b>boeren</b>. Zij zorgen voor voedsel voor iedereen.',
      fact: 'Uit het woord "polis" komen onze woorden <b>politiek</b> en <b>politie</b>.',
      goals: ['G3.1'],
    },
    {
      title: 'Athene, rijk en machtig',
      text: '<b>Athene</b> is de rijkste en machtigste stadstaat. De stad ligt aan de <b>Egeïsche Zee</b> en heeft een belangrijke <b>haven</b>. In de buurt zijn <b>zilvermijnen</b>: de handel in zilver maakt Athene rijk. Als er vijanden komen, vluchten de mensen naar de <b>Akropolis</b>, het hoogste en veiligste deel van de stad. Midden in de stad ligt de <b>agora</b>, het marktplein.',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>water</b>: aan de zee, met een haven voor de handel',
            '<b>voedsel</b>: tegen de heuvels groeien gewassen',
            '<b>veiligheid</b>: de Akropolis',
          ],
        },
      ],
      goals: ['G3.1'],
    },
    {
      title: 'Boeren op het platteland',
      text: 'In Griekenland valt <b>weinig regen</b>, de zomers zijn <b>heet</b> en er zijn veel <b>bergen</b>. Daarom kweken de boeren gewassen die weinig water nodig hebben: <b>gerst</b>, <b>olijven</b> en <b>druiven</b>. In de bergen grazen <b>geiten en schapen</b>. Graan kopen ze in het buitenland.',
      blocks: [
        {
          kind: 'steps',
          items: [
            'De boer sterft',
            'zijn land wordt verdeeld onder zijn zonen',
            'de stukken land worden steeds kleiner',
            'de boeren worden armer',
            'sommigen worden slaafgemaakt',
          ],
        },
      ],
      goals: ['G3.1'],
    },
    {
      title: 'Wie heeft de macht in Athene?',
      text: 'Eerst bestuurt een <b>kleine groep rijke mensen</b> de stad. Dat noemen we de <b>aristocratie</b>. Zij maken de regels. Gewone mensen hebben weinig te zeggen. In veel andere stadstaten heeft zelfs <b>één man</b> alle macht.',
      blocks: [
        {
          kind: 'steps',
          items: ['aristocraten', 'mannen', 'vrouwen', 'slaafgemaakten en vreemdelingen'],
        },
      ],
      goals: ['G3.1', 'G3.3'],
    },
    {
      title: 'Solon en de democratie',
      text: '<b>Solon</b> is een belangrijke leider van Athene. Hij maakt <b>nieuwe, eerlijkere wetten</b>. Daardoor mogen <b>meer mensen meebeslissen</b> over de stad. Zo legt hij de basis van de <b>democratie</b>. Dat Griekse woord betekent: <b>het volk is de baas</b>. Alle <b>vrije, volwassen mannen</b> mogen naar de <b>volksvergadering</b>. <b>Vrouwen, slaafgemaakten en vreemdelingen</b> mogen niet meedoen.',
      fact: 'De volksvergadering komt 40 keer per jaar samen, soms met 8000 mannen. Ze stemmen door hun <b>hand op te steken</b>. Het is er vaak luid. Soms draaien ze een beslissing de volgende dag weer terug, als iedereen wat kalmer is.',
      goals: ['G3.2', 'G3.3'],
    },
    {
      title: 'Democratie toen en nu',
      text: 'Bij ons is er ook <b>democratie</b>. Bij de <b>gemeenteraadsverkiezingen</b> kiezen volwassenen wie de gemeente bestuurt. Het grote verschil: nu mogen <b>mannen én vrouwen</b> stemmen. In het oude Athene mochten enkel mannen.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Athene toen',
              items: ['alleen vrije volwassen mannen', 'ze steken hun hand op in de volksvergadering'],
            },
            {
              title: 'Bij ons nu',
              items: ['mannen en vrouwen', 'ze kiezen wie hen bestuurt'],
            },
          ],
        },
      ],
      goals: ['G3.2'],
    },
  ],
  questions: [
    {
      type: 'sort',
      question: 'Waarom bouwen de Grieken een stad op die plek?',
      bins: ['water', 'voedsel', 'veiligheid'],
      items: [
        ['dicht bij de zee of een rivier', 0],
        ['grond om gewassen te kweken', 1],
        ['op een hoge heuvel of rots', 2],
        ['een haven voor de schepen', 0],
        ['geiten en schapen in de bergen', 1],
        ['een Akropolis om naartoe te vluchten', 2],
      ],
      explanation: 'Water, voedsel en veiligheid: daarom ontstaan steden op slimme plekken.',
      goal: 'G3.1',
    },
    {
      type: 'mc',
      question: 'Wat is een stadstaat of polis?',
      answers: [
        'een stad met het land eromheen, met een eigen bestuur en eigen wetten',
        'een heel groot land met één koning',
        'een dorp zonder regels',
        'een tempel voor de goden',
      ],
      explanation: 'Elke stadstaat maakt zijn eigen regels en wetten.',
      goal: 'G3.1',
    },
    {
      type: 'tf',
      question: 'Het oude Griekenland is één groot land met één koning.',
      value: false,
      explanation: 'Het bestaat uit honderden stadstaten, elk met een eigen bestuur.',
      goal: 'G3.1',
    },
    {
      type: 'mc',
      question: 'Waarom wordt Athene zo rijk?',
      answers: [
        'door de handel in zilver uit de zilvermijnen',
        'door goud dat uit de lucht valt',
        "door de verkoop van auto's",
        'omdat de goden geld geven',
      ],
      explanation: 'Athene heeft een haven en zilvermijnen. De zilverhandel maakt de stad rijk.',
      goal: 'G3.1',
    },
    {
      type: 'mc',
      question: 'Waar vluchten de inwoners van Athene naartoe als er vijanden komen?',
      answers: ['naar de Akropolis', 'naar de agora', 'naar de haven', 'naar Sparta'],
      explanation: 'De Akropolis is het hoogste en veiligste deel van de stad.',
      goal: 'G3.1',
    },
    {
      type: 'match',
      question: 'Spreek je al een woordje Grieks?',
      pairs: [
        ['de polis', 'een stad met het land eromheen die zichzelf bestuurt'],
        ['de akropolis', 'het hoogste en veiligste deel van een stad'],
        ['de agora', 'het plein waar mensen kopen, verkopen en praten'],
        ['de aristocratie', 'een kleine groep rijke mensen die de macht heeft'],
      ],
      explanation: 'Polis is een ander woord voor stadstaat.',
      goal: 'G3.1',
    },
    {
      type: 'mc',
      question: 'Welke gewassen kweken de Griekse boeren vooral?',
      answers: [
        'gerst, olijven en druiven',
        'rijst, bananen en cacao',
        'aardappelen en wortelen',
        'maïs en tomaten',
      ],
      explanation: 'Gerst, olijven en druiven groeien goed met weinig water.',
      goal: 'G3.1',
    },
    {
      type: 'mc',
      question: 'Waarom kweken de Griekse boeren juist gerst, olijven en druiven?',
      answers: [
        'Er valt weinig regen, en die gewassen hebben weinig water nodig.',
        'Ze houden niet van andere groenten.',
        'De goden verbieden andere gewassen.',
        'Het regent er heel veel.',
      ],
      explanation: 'Griekenland is warm en droog, met veel bergen.',
      goal: 'G3.1',
    },
    {
      type: 'order',
      question: 'Waarom worden veel boeren steeds armer? Zet in volgorde.',
      items: [
        'Een boer sterft.',
        'Zijn land wordt verdeeld onder zijn zonen.',
        'De stukken land worden steeds kleiner.',
        'De boeren worden armer, en sommigen worden slaafgemaakt.',
      ],
      explanation: 'Met een klein stukje land kun je niet genoeg voedsel kweken.',
      goal: 'G3.1',
    },
    {
      type: 'pyramid',
      question: 'Wie heeft de meeste macht in het oude Griekenland? Bouw de piramide.',
      items: ['aristocraten', 'mannen', 'vrouwen', 'slaafgemaakten en vreemdelingen'],
      top: 'veel rechten',
      bottom: 'geen rechten',
      explanation:
        'Bovenaan staan de rijke aristocraten. Onderaan staan de mensen die bijna geen rechten hebben.',
      goal: 'G3.1',
    },
    {
      type: 'mc',
      question: 'Wat betekent democratie?',
      answers: [
        'Het volk is de baas.',
        'De koning is de baas.',
        'De soldaten zijn de baas.',
        'De goden zijn de baas.',
      ],
      explanation: 'Democratie is een Grieks woord.',
      goal: 'G3.2',
    },
    {
      type: 'mc',
      question: 'Wie is Solon?',
      answers: [
        'een leider van Athene die eerlijkere wetten maakt',
        'de koning van Sparta',
        'een Romeinse keizer',
        'een Griekse god',
      ],
      explanation: 'Dankzij Solon mogen meer mensen meebeslissen.',
      goal: 'G3.3',
    },
    {
      type: 'cause',
      question: 'Wat is het gevolg?',
      pairs: [
        [
          'Solon maakt nieuwe, eerlijkere wetten.',
          'Meer mensen mogen meebeslissen. Athene wordt een democratie.',
        ],
      ],
      options: [
        'Meer mensen mogen meebeslissen. Athene wordt een democratie.',
        'Alleen de rijken mogen nog beslissen.',
        'Athene krijgt een koning.',
      ],
      explanation: 'Zo legt Solon de basis van de democratie.',
      goal: 'G3.3',
    },
    {
      type: 'mc',
      question: 'Wie mag meedoen aan de volksvergadering in Athene?',
      answers: [
        'vrije, volwassen mannen',
        'iedereen, ook kinderen',
        'alleen vrouwen',
        'slaafgemaakten en vreemdelingen',
      ],
      explanation: 'Vrouwen, slaafgemaakten en vreemdelingen mogen niet meedoen.',
      goal: 'G3.2',
    },
    {
      type: 'mc',
      question: 'Hoe stemmen de mannen in de volksvergadering?',
      answers: [
        'door hun hand op te steken',
        'met een briefje in een computer',
        'door te zingen',
        'door hard te roepen',
      ],
      explanation: 'Soms zijn er wel 8000 mannen tegelijk.',
      goal: 'G3.2',
    },
    {
      type: 'order',
      question: 'Hoe wordt Athene een democratie? Zet in volgorde.',
      items: [
        'Een kleine groep rijke mensen (de aristocratie) beslist alles.',
        'Veel boeren worden armer en sommigen worden slaafgemaakt.',
        'Solon maakt nieuwe, eerlijkere wetten.',
        'Alle vrije, volwassen mannen mogen meebeslissen: democratie.',
      ],
      explanation: 'Van de macht voor een paar rijken naar meebeslissen voor veel meer mensen.',
      goal: 'G3.3',
    },
    {
      type: 'cloze',
      question: 'Vul aan.',
      text: 'Solon maakt wetten die {0} zijn. Nu mogen meer mensen {1}. In de {2} mogen alleen volwassen {3} stemmen.',
      bank: [
        'eerlijker',
        'meebeslissen',
        'volksvergadering',
        'mannen',
        'strenger',
        'zwemmen',
        'vrouwen',
        'agora',
      ],
      answers: ['eerlijker', 'meebeslissen', 'volksvergadering', 'mannen'],
      explanation: 'Dat is het begin van de democratie.',
      goal: 'G3.3',
    },
    {
      type: 'tf',
      question: 'In een democratie bij ons mogen mannen én vrouwen stemmen.',
      value: true,
      explanation: 'In het oude Athene mochten alleen mannen stemmen. Nu mag iedereen die volwassen is.',
      goal: 'G3.2',
    },
  ],
  open: [
    {
      question: 'Waarom liggen Athene en Sparta daar? Denk aan water, voedsel en veiligheid.',
      model:
        'Steden ontstaan waar er water is (een rivier of de zee), waar er voedsel is (grond om te boeren) en waar het veilig is (op een heuvel of rots).',
      keys: ['water', 'voedsel', 'veiligheid'],
      goal: 'G3.1',
    },
    {
      question: 'Leg uit wat een stadstaat is. Gebruik de woorden stad en bestuur.',
      model:
        'Een stadstaat is een stad met het land eromheen. Ze heeft een eigen bestuur met eigen wetten en regels.',
      keys: ['stad', 'land eromheen', 'eigen bestuur', 'wetten'],
      goal: 'G3.1',
    },
    {
      question: 'Leg in je eigen woorden uit wat democratie is.',
      model:
        'Democratie betekent: het volk is de baas. De mensen mogen meebeslissen en stemmen, zoals bij de gemeenteraadsverkiezingen.',
      keys: ['volk', 'baas', 'meebeslissen', 'stemmen'],
      goal: 'G3.2',
    },
    {
      question: 'Wie is Solon? Hoe zorgen zijn wetten ervoor dat meer mensen inspraak krijgen?',
      model:
        'Solon is een leider van Athene. Hij maakt eerlijkere wetten. Daardoor mogen alle vrije, volwassen mannen meebeslissen in de volksvergadering. Zo begint de democratie.',
      keys: ['leider van Athene', 'eerlijkere wetten', 'meebeslissen', 'volksvergadering'],
      goal: 'G3.3',
    },
  ],
};
