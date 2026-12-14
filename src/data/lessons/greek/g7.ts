import type { Lesson } from '@/types/content';

export const g7Lesson: Lesson = {
  id: 'g7',
  label: 'Les 7',
  title: 'Het dagelijks leven van de oude Grieken',
  pages: 'blz. 16-19',
  icon: 'amph',
  period: 'greek',
  cards: [
    {
      title: 'Wie heeft welke rechten?',
      text: 'Mannen die in de stadstaat <b>geboren</b> zijn, heten <b>burgers</b>. Zij hebben <b>stemrecht</b>. <b>Vrouwen</b>, <b>vreemdelingen</b> en <b>slaafgemaakten</b> hebben bijna geen rechten. Ze mogen niet stemmen en moeten het <b>gezinshoofd</b> gehoorzamen.',
      blocks: [
        {
          kind: 'groups',
          groups: [
            {
              name: 'Man (burger)',
              free: true,
              vote: true,
              may: 'meebeslissen in de volksvergadering',
              must: 'als soldaat het land verdedigen',
            },
            {
              name: 'Vrouw',
              free: true,
              vote: false,
              may: '',
              must: 'het gezinshoofd gehoorzamen en zorgen voor het huishouden en de kinderen',
            },
            {
              name: 'Vreemdeling',
              free: true,
              vote: false,
              may: 'in de stad wonen en handel drijven, maar heeft bijna geen rechten',
              must: '',
            },
            {
              name: 'Slaafgemaakte',
              free: false,
              vote: false,
              may: 'niets zelf beslissen',
              must: 'werken voor een meester',
            },
          ],
        },
      ],
      fact: 'De Grieken vonden toen dat mannen meer waard waren dan vrouwen. Nu vinden we dat iedereen evenveel waard is en dezelfde rechten heeft.',
      goals: ['G7.1'],
    },
    {
      title: 'Rijke en arme vrouwen',
      text: 'De meeste vrouwen blijven <b>thuis</b> en regelen het <b>huishouden</b>.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Rijke vrouw',
              items: [
                'woont in een apart deel van het huis, zorgt voor de kinderen en geeft bevelen aan <b>slaafgemaakten</b> die helpen',
              ],
            },
            {
              title: 'Arme vrouw',
              items: [
                'heeft geen hulp en doet alles zelf',
                'Ze <b>spint wol</b> en <b>weeft</b> stoffen',
                'Vaak werkt ze ook nog op het veld of op de markt',
              ],
            },
          ],
        },
      ],
      goals: ['G7.1', 'G7.2'],
    },
    {
      title: 'Een jongen in Athene',
      text: [
        'Vanaf ongeveer <b>7 jaar</b> gaan jongens in Athene <b>naar school</b>. Ze leren:',
        'Ze schrijven op een <b>wastablet</b>. Is het vol, dan vegen ze het uit en beginnen ze opnieuw.',
      ],
      blocks: [
        {
          kind: 'list',
          items: [
            'het <b>Griekse alfabet</b> lezen en schrijven, en <b>rekenen</b>',
            'lange <b>gedichten</b> uit het hoofd, over helden en de geschiedenis van Griekenland',
            'over de <b>sterren</b> aan de hemel en over de <b>natuur</b> (planten en dieren)',
            '<b>muziek</b>: zingen en dansen',
            '<b>sport</b>: elke dag trainen, want winnen is belangrijk',
          ],
        },
      ],
      goals: ['G7.2'],
    },
    {
      title: 'Een meisje in Athene',
      text: 'De meeste meisjes gaan <b>niet naar school</b>. Ze blijven bij hun <b>moeder</b> en leren helpen in het <b>huishouden</b>: spinnen, weven, kleding en dekens maken. Een enkel meisje leert lezen. In Sparta is het anders: daar gaan ook meisjes naar school. De meeste Griekse kinderen moeten <b>snel volwassen</b> zijn.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Jongen',
              items: ['gaat naar school, sport elke dag, wordt later burger en mag stemmen'],
            },
            {
              title: 'Meisje',
              items: ['blijft thuis bij de moeder, leert het huishouden, mag later niet stemmen'],
            },
          ],
        },
      ],
      goals: ['G7.2'],
    },
    {
      title: 'Het Griekse alfabet',
      text: "De oude Grieken hebben hun <b>eigen schrift</b>: het <b>Griekse alfabet</b>. Het lijkt een beetje op ons alfabet, maar sommige letters zien er anders uit. Ze gebruiken <b>geen spaties</b> tussen de woorden, en <b>punten en komma's</b> bestaan nog niet.",
      blocks: [
        {
          kind: 'numerals',
          greek: true,
          items: [
            {
              symbol: 'Α α',
              label: 'Alpha',
            },
            {
              symbol: 'Β β',
              label: 'Beta',
            },
            {
              symbol: 'Γ γ',
              label: 'Gamma',
            },
            {
              symbol: 'Δ δ',
              label: 'Delta',
            },
            {
              symbol: 'Ε ε',
              label: 'Epsilon',
            },
            {
              symbol: 'Ζ ζ',
              label: 'Zeta',
            },
            {
              symbol: 'Η η',
              label: 'Eta',
            },
            {
              symbol: 'Θ θ',
              label: 'Theta',
            },
            {
              symbol: 'Ι ι',
              label: 'Iota',
            },
            {
              symbol: 'Κ κ',
              label: 'Kappa',
            },
            {
              symbol: 'Λ λ',
              label: 'Lambda',
            },
            {
              symbol: 'Μ μ',
              label: 'Mu',
            },
            {
              symbol: 'Ν ν',
              label: 'Nu',
            },
            {
              symbol: 'Ξ ξ',
              label: 'Xi',
            },
            {
              symbol: 'Ο ο',
              label: 'Omicron',
            },
            {
              symbol: 'Π π',
              label: 'Pi',
            },
            {
              symbol: 'Ρ ρ',
              label: 'Rho',
            },
            {
              symbol: 'Σ σ',
              label: 'Sigma',
            },
            {
              symbol: 'Τ τ',
              label: 'Tau',
            },
            {
              symbol: 'Υ υ',
              label: 'Upsilon',
            },
            {
              symbol: 'Φ φ',
              label: 'Phi',
            },
            {
              symbol: 'Χ χ',
              label: 'Chi',
            },
            {
              symbol: 'Ψ ψ',
              label: 'Psi',
            },
            {
              symbol: 'Ω ω',
              label: 'Omega',
            },
          ],
        },
      ],
      fact: 'Ons woord <b>alfabet</b> komt van de eerste twee letters: <b>alpha</b> en <b>beta</b>.',
      goals: ['G7.3'],
    },
    {
      title: 'Handel over zee',
      text: [
        'De Grieken zijn goede <b>zeevaarders</b>. Ze gaan ook buiten Griekenland wonen en bouwen nieuwe dorpen en steden: <b>nederzettingen</b>. Die liggen rond de <b>Middellandse Zee</b> en de <b>Egeïsche Zee</b>, in landen die nu Italië, Spanje, Turkije en Libië heten. De nederzettingen drijven <b>handel</b> met elkaar.',
        '<b>Waarom?</b> Het warme, droge Griekenland is niet goed voor landbouw. Alleen gerst, druiven en olijven groeien er goed. Van druiven maken ze <b>wijn</b>, van olijven <b>olijfolie</b>, en van gerst brood, pap en bier.',
      ],
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Dit verkopen ze',
              items: ['wijn, olijfolie (in grote kruiken), olijven, druiven'],
            },
            {
              title: 'Dit kopen ze',
              items: ['metalen, graan, hout'],
            },
          ],
        },
      ],
      goals: ['G7.4'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Wie heeft stemrecht in een Griekse stadstaat?',
      answers: [
        'mannen die in de stadstaat geboren zijn (burgers)',
        'alle vrouwen',
        'vreemdelingen',
        'slaafgemaakten',
      ],
      explanation: 'Vrouwen, vreemdelingen en slaafgemaakten mogen niet stemmen.',
      goal: 'G7.1',
    },
    {
      type: 'sort',
      question: 'Mag deze persoon stemmen?',
      bins: ['mag stemmen', 'mag niet stemmen'],
      items: [
        ['een man die burger is', 0],
        ['een vrouw', 1],
        ['een vreemdeling', 1],
        ['een slaafgemaakte', 1],
      ],
      explanation: 'Alleen burgers, en dat zijn mannen, hebben stemrecht.',
      goal: 'G7.1',
    },
    {
      type: 'tf',
      question: 'Vrouwen, vreemdelingen en slaafgemaakten moeten het gezinshoofd gehoorzamen.',
      value: true,
      explanation: 'Ze hebben bijna geen rechten.',
      goal: 'G7.1',
    },
    {
      type: 'match',
      question: 'Welke rechten heeft deze groep?',
      pairs: [
        ['man (burger)', 'mag stemmen'],
        ['vrouw', 'zorgt voor het huishouden, mag niet stemmen'],
        ['vreemdeling', 'woont in de stad, mag niet stemmen'],
        ['slaafgemaakte', 'is niet vrij en werkt voor een meester'],
      ],
      explanation: 'Elke groep heeft andere rechten.',
      goal: 'G7.1',
    },
    {
      type: 'sort',
      question: 'Rijke of arme vrouw?',
      bins: ['rijke vrouw', 'arme vrouw'],
      items: [
        ['geeft bevelen aan slaafgemaakten', 0],
        ['doet al het werk zelf', 1],
        ['woont in een apart deel van het huis', 0],
        ['werkt ook op het veld of de markt', 1],
      ],
      explanation: 'Wat ze gemeen hebben: de meeste vrouwen regelen het huishouden.',
      goal: 'G7.1',
    },
    {
      type: 'mc',
      question: 'Wat doen de meeste Griekse vrouwen?',
      answers: [
        'Ze blijven thuis en regelen het huishouden.',
        'Ze besturen de stad.',
        'Ze vechten in het leger.',
        'Ze stemmen in de volksvergadering.',
      ],
      explanation: 'Ze maken ook kleding en dekens en zorgen voor de kinderen.',
      goal: 'G7.2',
    },
    {
      type: 'sort',
      question: 'Jongen of meisje in Athene?',
      bins: ['jongen', 'meisje'],
      items: [
        ['gaat vanaf 7 jaar naar school', 0],
        ['leert lange gedichten uit het hoofd', 0],
        ['leert spinnen en weven', 1],
        ['blijft thuis bij de moeder', 1],
        ['traint elke dag om te winnen', 0],
        ['helpt in het huishouden', 1],
      ],
      explanation: 'Noem minstens twee verschillen: naar school of niet, en sport of huishouden.',
      goal: 'G7.2',
    },
    {
      type: 'mc',
      question: 'Waarop oefenen Griekse schoolkinderen met schrijven?',
      answers: [
        'op een wastablet',
        'op een tablet met een scherm',
        'in een schrift met een balpen',
        'op een krijtbord',
      ],
      explanation: 'Is het wastablet vol, dan vegen ze het uit en beginnen ze opnieuw.',
      goal: 'G7.2',
    },
    {
      type: 'mc',
      question: 'Wat leren jongens in Athene NIET op school?',
      answers: [
        'autorijden',
        'lezen en schrijven',
        'muziek, zingen en dansen',
        'over de sterren aan de hemel',
      ],
      explanation: 'Ze leren ook rekenen, gedichten en sport.',
      goal: 'G7.2',
    },
    {
      type: 'mc',
      question: 'Hoe heet het schrift van de oude Grieken?',
      answers: ['het Griekse alfabet', 'de Romeinse cijfers', 'de hiërogliefen', 'het spijkerschrift'],
      explanation: 'Sommige letters lijken op de onze, andere zien er heel anders uit.',
      goal: 'G7.3',
    },
    {
      type: 'tf',
      question: 'De oude Grieken zetten spaties tussen hun woorden.',
      value: false,
      explanation: "Ze gebruiken geen spaties en ook geen punten of komma's.",
      goal: 'G7.3',
    },
    {
      type: 'mc',
      question: 'Welke letter is een Griekse letter?',
      answers: ['Ω (Omega)', '&', '€', '@'],
      explanation: 'Ω is de laatste letter van het Griekse alfabet.',
      goal: 'G7.3',
    },
    {
      type: 'mc',
      question: 'Wat is een nederzetting?',
      answers: [
        'een nieuw dorp of nieuwe stad die de Grieken buiten Griekenland bouwen',
        'een soort schip',
        'een tempel voor Zeus',
        'een markt in Athene',
      ],
      explanation: 'In de nederzettingen drijven de Grieken handel.',
      goal: 'G7.4',
    },
    {
      type: 'mc',
      question: 'Waarom drijven de Grieken veel handel?',
      answers: [
        'Griekenland is niet goed voor landbouw, dus moeten ze graan en andere dingen kopen.',
        'Ze hebben te veel geld.',
        'Ze houden niet van hun eigen land.',
        'De Romeinen verplichten het.',
      ],
      explanation: 'Ze ruilen wijn en olijfolie voor metalen, graan en hout.',
      goal: 'G7.4',
    },
    {
      type: 'sort',
      question: 'Wat verkopen de Grieken en wat kopen ze?',
      bins: ['verkopen', 'kopen'],
      items: [
        ['wijn', 0],
        ['olijfolie', 0],
        ['graan', 1],
        ['hout', 1],
        ['metalen', 1],
      ],
      explanation: 'De Grieken ruilen hun eigen producten voor wat ze tekortkomen.',
      goal: 'G7.4',
    },
    {
      type: 'match',
      question: 'Wat maken de Grieken van hun oogst?',
      pairs: [
        ['druiven', 'wijn'],
        ['olijven', 'olijfolie'],
        ['gerst', 'brood, pap en bier'],
      ],
      explanation: 'Gerst, druiven en olijven groeien goed in het droge Griekenland.',
      goal: 'G7.4',
    },
    {
      type: 'tf',
      question: 'De Grieken zijn goede zeevaarders.',
      value: true,
      explanation: 'Met hun schepen varen ze naar nederzettingen rond de Middellandse Zee.',
      goal: 'G7.4',
    },
  ],
  open: [
    {
      question: 'Maak een schema: mannen, vrouwen, slaafgemaakten, vreemdelingen. Welke rechten hebben ze?',
      model:
        'Mannen die burger zijn, mogen stemmen. Vrouwen, vreemdelingen en slaafgemaakten mogen niet stemmen. Slaafgemaakten zijn ook niet vrij.',
      keys: ['mannen stemmen', 'vrouwen niet', 'vreemdelingen niet', 'slaafgemaakten niet vrij'],
      goal: 'G7.1',
    },
    {
      question: 'Vergelijk een jongen en een meisje in het oude Griekenland. Noem twee verschillen.',
      model:
        'Een jongen gaat naar school en sport elke dag. Een meisje blijft thuis en leert het huishouden. Een jongen mag later stemmen, een meisje niet.',
      keys: ['school', 'thuis', 'huishouden', 'stemmen'],
      goal: 'G7.2',
    },
    {
      question: 'Waarom drijven de Grieken veel handel? Noem producten die ze kopen of verkopen.',
      model:
        'In Griekenland groeit niet genoeg, omdat het er droog en bergachtig is. Ze verkopen wijn en olijfolie en kopen graan, hout en metalen.',
      keys: ['droog', 'bergen', 'wijn', 'olijfolie', 'graan', 'hout', 'metalen'],
      goal: 'G7.4',
    },
  ],
};
