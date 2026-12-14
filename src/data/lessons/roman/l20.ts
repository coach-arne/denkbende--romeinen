import type { Lesson } from '@/types/content';

export const l20Lesson: Lesson = {
  id: 'l20',
  label: 'Les 20 en 21',
  title: 'De Romeinen zijn de baas',
  pages: 'blz. 44-49',
  icon: 'helmet',
  period: 'roman',
  cards: [
    {
      title: 'Een sterk leger',
      text: 'De Romeinen bouwen hun grote rijk op dankzij een <b>sterk en goed georganiseerd leger</b>. De soldaten <b>werken heel goed samen</b> en gebruiken <b>slimme technieken</b>. Ze houden hun schilden vóór, naast en boven zich. Zo zijn ze bijna helemaal beschermd. Dat noemen ze <b>"een schildpad maken"</b>. Dankzij de <b>rechte, goede wegen</b> kunnen soldaten ook <b>snel</b> overal naartoe.',
      goals: ['R20.1'],
    },
    {
      title: 'Bouwen en blijven',
      text: "Romeinse soldaten maken lange reizen om gebieden te veroveren, en ze <b>blijven</b> er. Ze bouwen <b>steden, wegen en bruggen</b>. Soms bouwen ze op een belangrijke plek een <b>legerkamp</b>. Zo'n kamp wordt later vaak een <b>fort</b> of zelfs een <b>stad</b>, zoals <b>Tongeren</b>.",
      fact: '<b>"Heir"</b> is een oud Nederlands woord voor <b>leger</b>. Daarom noemen we de Romeinse wegen <b>heirbanen</b> of <b>heirwegen</b>. Over sommige heirbanen kun je nu nog lopen of fietsen.',
      goals: ['R20.1', 'R20.7'],
    },
    {
      title: 'Hannibal en zijn olifanten',
      text: '<b>Carthago</b> is een machtige stad in Noord-Afrika, in het huidige <b>Tunesië</b>. Rome en Carthago voeren vaak oorlog om de macht rond de <b>Middellandse Zee</b>. De generaal van Carthago heet <b>Hannibal</b>. Hij trekt met zijn leger en <b>37 olifanten</b> via <b>Spanje</b> en <b>Frankrijk</b> over de <b>Alpen</b> naar <b>Italië</b>, om Rome aan te vallen. Bijna geen enkel dier overleeft de tocht. Uiteindelijk <b>wint Rome</b> de oorlog en wordt het een <b>grote macht</b>.',
      blocks: [
        {
          kind: 'steps',
          items: ['Carthago', 'Spanje', 'Frankrijk', 'de Alpen', 'Italië (Rome)'],
        },
      ],
      goals: ['R20.2'],
    },
    {
      title: 'Een olifantenbot als bewijs',
      text: "In <b>2020</b> vinden archeologen in de buurt van <b>Córdoba</b>, in Spanje, een <b>olifantenbot</b> van zo'n 2300 jaar oud. Ze vinden er ook <b>potten (keramiek)</b>, <b>munten</b> en <b>stenen kogels</b>. In Europa vind je bijna nooit olifantenbotten uit die tijd. Die bronnen tonen dat het leger van Hannibal met olifanten door Spanje trok.",
      goals: ['R20.2'],
    },
    {
      title: 'Caesar verovert Gallië',
      text: '<b>Julius Caesar</b> verovert met zijn leger <b>Gallië</b>: dat is nu <b>Frankrijk</b>, <b>België</b> en stukken van Nederland, Duitsland en Zwitserland. Daar wonen de <b>Kelten</b>. Ze leven in verschillende <b>stammen</b>. De Romeinen noemen hen ook <b>Galliërs</b>. Caesar is een <b>dictator</b>: een leider die <b>alle macht</b> heeft en <b>alles alleen beslist</b>.',
      goals: ['R20.3'],
    },
    {
      title: 'Augustus en de Pax Romana',
      text: '<b>Augustus</b> is de <b>eerste keizer</b> van het Romeinse Rijk. Met hem begint de <b>Pax Romana</b>: de <b>Romeinse vrede</b>, een lange periode van vrede en orde binnen het rijk. Mensen kunnen veilig reizen en handel drijven.',
      goals: ['R20.4', 'R20.5'],
    },
    {
      title: 'Migratie',
      text: 'Door de goede wegen kunnen mensen zich makkelijk door het rijk verplaatsen. Veel mensen gaan op een <b>nieuwe plaats wonen</b>. Dat heet <b>migratie</b>. Zo verspreiden <b>kennis</b>, <b>gewoontes</b> en <b>producten</b> zich over het hele rijk. De gebieden raken met elkaar verbonden, en het Romeinse Rijk wordt <b>steeds sterker</b>.',
      blocks: [
        {
          kind: 'steps',
          items: [
            'De Romeinen bouwen nieuwe, rechte wegen',
            'migratie: mensen gaan op nieuwe plaatsen wonen',
            'het Romeinse Rijk wordt steeds groter en sterker',
          ],
        },
      ],
      goals: ['R20.7'],
    },
    {
      title: 'Geven en nemen',
      text: 'Zo ontstaat een <b>mengeling van culturen</b>: Romeinse en plaatselijke gewoontes smelten samen.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Wat de Romeinen meebrengen',
              items: [
                '<b>munten</b> om te betalen, de <b>Latijnse taal</b>, gebouwen zoals <b>badhuizen, tempels en theaters</b>',
              ],
            },
            {
              title: 'Wat de Romeinen overnemen',
              items: ['<b>nieuwe goden</b>, <b>eten</b>, ideeën over <b>kunst en wetenschap</b>'],
            },
          ],
        },
      ],
      goals: ['R20.7'],
    },
    {
      title: 'Romeinen bij ons: Tongeren en Velzeke',
      text: 'Ook in Vlaanderen vind je nog sporen van de Romeinen. <b>Tongeren</b> (in Limburg) en <b>Velzeke</b> (in Oost-Vlaanderen) waren belangrijke Romeinse nederzettingen.',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>Tongeren:</b> stukken van de Romeinse <b>stadsmuur</b>, een <b>tempel</b> en gebruiksvoorwerpen',
            '<b>Velzeke:</b> resten van een Romeins <b>legerkamp</b>, <b>wegen</b> en voorwerpen',
          ],
        },
        {
          kind: 'list',
          items: [
            '<b>een Romeinse munt</b>: de Romeinen betaalden overal in het rijk met munten',
            '<b>een kookpot</b>: hier woonden mensen en ze kookten er eten',
            '<b>wastabletten en schrijfstiften</b>: de mensen schreven',
          ],
        },
      ],
      goals: ['R20.7'],
    },
    {
      title: 'De muntschat van Ambiorix',
      text: 'Ongeveer 25 jaar geleden vindt een fruitteler in zijn boomgaard in <b>Heers</b>, vlak bij Tongeren, een schat van <b>gouden munten</b> uit de tijd van <b>Ambiorix</b>. Deze munten werden geslagen voor de strijd tegen <b>Julius Caesar</b> en in allerijl <b>begraven</b>. De schat ligt nu in het <b>Gallo-Romeins Museum</b> in Tongeren.',
      fact: '<b>Ambiorix</b> was een leider van de Kelten die tegen Caesar vocht. Op de markt van Tongeren staat zijn standbeeld.',
      goals: ['R20.3'],
    },
    {
      title: 'De limes en de Rijn',
      text: 'De grenzen van het Romeinse Rijk heten de <b>limes</b>. <b>Soldaten</b> bewaken ze, zodat vijanden niet zomaar binnenkomen. Ze bouwen sterke <b>forten</b> en <b>wachttorens</b> langs de grens. In het noorden vormt de rivier <b>de Rijn</b> een belangrijke grens.',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>Ten noorden van de Rijn:</b> de <b>Germanen</b>, sterk en dapper, moeilijk te verslaan',
            '<b>De Rijn:</b> de grens (limes), met forten en wachttorens',
            '<b>Ten zuiden van de Rijn:</b> <b>Gallië</b>, waar de <b>Kelten (Galliërs)</b> wonen; veroverd door de Romeinen',
          ],
        },
      ],
      goals: ['R20.6'],
    },
    {
      title: 'Twee soorten limes',
      text: [
        'Een grens kan gemaakt zijn <b>door de natuur</b> of <b>door de mens</b>:',
        'Later wordt het Romeinse Rijk <b>zwakker</b>. Dan steken de <b>Germanen</b> de Rijn over. Ze plunderen en veroveren steeds meer land.',
      ],
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>door de natuur:</b> de <b>woestijn</b> in Afrika, de rivier <b>de Rijn</b>',
            '<b>door de mens:</b> een hoge, dikke <b>muur</b>',
          ],
        },
      ],
      fact: 'De Rijn is ook nu nog belangrijk, bijvoorbeeld voor water voor de <b>landbouw</b> en voor <b>drinkwater</b>.',
      goals: ['R20.6'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Waarom is het Romeinse leger zo sterk?',
      answers: [
        'De soldaten werken goed samen en gebruiken slimme technieken.',
        'Ze hebben kanonnen en geweren.',
        'Ze hebben de meeste olifanten.',
        'Ze vechten nooit.',
      ],
      explanation: 'En dankzij de rechte wegen zijn ze snel overal.',
      goal: 'R20.1',
    },
    {
      type: 'mc',
      question: 'Wat is "een schildpad maken"?',
      answers: [
        'De soldaten houden hun schilden vóór, naast en boven zich.',
        'Ze verstoppen zich onder de grond.',
        'Ze rijden op schildpadden.',
        'Ze bouwen een tempel.',
      ],
      explanation: 'Zo zijn ze bijna helemaal beschermd.',
      goal: 'R20.1',
    },
    {
      type: 'mc',
      question: 'Wat wordt een Romeins legerkamp later vaak?',
      answers: [
        'een fort of zelfs een stad, zoals Tongeren',
        'een amfitheater',
        'een vulkaan',
        'een tempel voor Zeus',
      ],
      explanation: 'De Romeinen blijven in de veroverde gebieden.',
      goal: 'R20.1',
    },
    {
      type: 'mc',
      question: 'Waar ligt Carthago?',
      answers: ['in Noord-Afrika, in het huidige Tunesië', 'in Griekenland', 'in België', 'in Spanje'],
      explanation: 'Carthago en Rome vechten om de macht rond de Middellandse Zee.',
      goal: 'R20.2',
    },
    {
      type: 'mc',
      question: 'Met welke dieren trekt Hannibal over de Alpen?',
      answers: ['olifanten', 'kamelen', 'paarden met vleugels', 'leeuwen'],
      explanation: 'Hij neemt 37 olifanten mee. Bijna geen enkel dier overleeft het.',
      goal: 'R20.2',
    },
    {
      type: 'order',
      question: 'Welke weg neemt Hannibal? Zet in volgorde.',
      items: ['Carthago', 'Spanje', 'Frankrijk', 'de Alpen', 'Italië'],
      explanation: 'Zo wil hij Rome aanvallen.',
      goal: 'R20.2',
    },
    {
      type: 'source',
      question: 'Bron: een olifantenbot van 2300 jaar oud, gevonden bij Córdoba in Spanje',
      kind: 'ongeschreven',
      proves: [
        'Het leger van Hannibal trok met olifanten door Spanje.',
        'In Spanje leven nu nog wilde olifanten.',
        'De Romeinen aten olifanten.',
      ],
      explanation: 'Archeologen vonden er ook potten, munten en stenen kogels.',
      goal: 'R20.2',
    },
    {
      type: 'mc',
      question: 'Wie wint de oorlog tussen Rome en Carthago?',
      answers: ['Rome', 'Carthago', 'niemand', 'Sparta'],
      explanation: 'Daardoor wordt Rome een grote macht.',
      goal: 'R20.2',
    },
    {
      type: 'mc',
      question: 'Wie wonen er in Gallië?',
      answers: ['de Kelten, ook Galliërs genoemd', 'de Germanen', 'de Grieken', 'de Egyptenaren'],
      explanation: 'Ze leven in verschillende stammen.',
      goal: 'R20.3',
    },
    {
      type: 'mc',
      question: 'Wat is een dictator?',
      answers: [
        'een leider die alle macht heeft en alles alleen beslist',
        'een leider die samen met anderen beslist',
        'een leider van het leger die niets mag beslissen',
        'een priester in de tempel',
      ],
      explanation: 'Julius Caesar was een dictator.',
      goal: 'R20.3',
    },
    {
      type: 'source',
      question: 'Bron: een schat met gouden munten, gevonden in een boomgaard in Heers',
      kind: 'ongeschreven',
      proves: [
        'De Kelten moesten hun geld verstoppen tijdens de strijd tegen de Romeinen.',
        'De Kelten hadden geen geld.',
        'De munten zijn vorig jaar gemaakt.',
      ],
      explanation: 'Het is de muntschat uit de tijd van Ambiorix.',
      goal: 'R20.3',
    },
    {
      type: 'mc',
      question: 'Wie is de eerste keizer van het Romeinse Rijk?',
      answers: ['Augustus', 'Julius Caesar', 'Hannibal', 'Ambiorix'],
      explanation: 'Julius Caesar was dictator, maar geen keizer.',
      goal: 'R20.4',
    },
    {
      type: 'match',
      question: 'Belangrijke personen: waarom is hij belangrijk?',
      pairs: [
        ['Hannibal', 'generaal van Carthago, trekt met olifanten over de Alpen'],
        ['Julius Caesar', 'verovert Gallië'],
        ['Augustus', 'eerste keizer, zorgt voor vrede'],
      ],
      explanation: 'Hannibal, Caesar en Augustus: drie namen om te onthouden.',
      goal: 'R20.4',
    },
    {
      type: 'mc',
      question: 'Wat is de Pax Romana?',
      answers: [
        'een lange periode van vrede en orde in het Romeinse Rijk',
        'een Romeins gerecht',
        'een fort aan de grens',
        'de oorlog tegen Carthago',
      ],
      explanation: 'Pax Romana betekent Romeinse vrede.',
      goal: 'R20.5',
    },
    {
      type: 'tf',
      question: 'Tijdens de Pax Romana is er een lange tijd van vrede en orde in het Romeinse Rijk.',
      value: true,
      explanation: 'Ze begint onder keizer Augustus.',
      goal: 'R20.5',
    },
    {
      type: 'mc',
      question: 'Wat betekent "limes"?',
      answers: ['grenzen (van het Romeinse Rijk)', 'citroenen', 'soldaten', 'wegen'],
      explanation: 'Langs de limes staan forten en wachttorens.',
      goal: 'R20.6',
    },
    {
      type: 'mc',
      question: 'Welke rivier is in het noorden een belangrijke grens van het Romeinse Rijk?',
      answers: ['de Rijn', 'de Tiber', 'de Schelde', 'de Nijl'],
      explanation: 'Ten noorden van de Rijn wonen de Germanen.',
      goal: 'R20.6',
    },
    {
      type: 'sort',
      question: 'Waar wonen ze?',
      bins: ['ten noorden van de Rijn', 'ten zuiden van de Rijn'],
      items: [
        ['de Germanen', 0],
        ['de Kelten (Galliërs)', 1],
        ['de Romeinen, na de verovering van Gallië', 1],
      ],
      explanation: 'De Rijn is de grens. Gallië is veroverd door de Romeinen.',
      goal: 'R20.6',
    },
    {
      type: 'mc',
      question: 'Waarom ontstaan de limes?',
      answers: [
        'De Romeinen willen hun rijk beschermen tegen vijanden, zoals de Germanen.',
        'De Romeinen willen er markt houden.',
        'De Romeinen willen er zwemmen.',
        'De keizer wil een mooi uitzicht.',
      ],
      explanation: 'De Germanen zijn sterk en dapper, en moeilijk te verslaan.',
      goal: 'R20.6',
    },
    {
      type: 'sort',
      question: 'Twee soorten limes',
      bins: ['door de natuur', 'door de mens'],
      items: [
        ['een rivier, zoals de Rijn', 0],
        ['een woestijn in Afrika', 0],
        ['een hoge, dikke muur', 1],
        ['forten en wachttorens', 1],
      ],
      explanation: 'Een grens kan een rivier zijn, of iets wat mensen bouwen.',
      goal: 'R20.6',
    },
    {
      type: 'tf',
      question: 'Later, als het Romeinse Rijk zwakker wordt, steken de Germanen de Rijn over.',
      value: true,
      explanation: 'Ze plunderen en veroveren steeds meer land.',
      goal: 'R20.6',
    },
    {
      type: 'mc',
      question: 'Wat is migratie?',
      answers: [
        'Mensen gaan op een nieuwe plaats wonen.',
        'Mensen gaan op reis en komen meteen terug.',
        'Soldaten vechten tegen elkaar.',
        'Boeren oogsten graan.',
      ],
      explanation: 'Door migratie verspreiden kennis, gewoontes en producten zich.',
      goal: 'R20.7',
    },
    {
      type: 'cause',
      question: 'Oorzaak en gevolg',
      pairs: [
        [
          'De Romeinen bouwen nieuwe, rechte wegen.',
          'Mensen verplaatsen zich makkelijk en gaan op nieuwe plaatsen wonen.',
        ],
        [
          'Er is veel migratie.',
          'Kennis, gewoontes en producten verspreiden zich, en het rijk wordt sterker.',
        ],
      ],
      explanation: 'Wegen verbinden het hele rijk.',
      goal: 'R20.7',
    },
    {
      type: 'sort',
      question: 'Meebrengen of overnemen?',
      bins: ['de Romeinen brengen mee', 'de Romeinen nemen over'],
      items: [
        ['munten om te betalen', 0],
        ['de Latijnse taal', 0],
        ['badhuizen, tempels en theaters', 0],
        ['nieuwe goden', 1],
        ['nieuw eten', 1],
        ['ideeën over kunst en wetenschap', 1],
      ],
      explanation: 'Zo ontstaat een mengeling van culturen.',
      goal: 'R20.7',
    },
    {
      type: 'mc',
      question: 'Hoe gaan de Romeinen om met overwonnen volkeren?',
      answers: [
        'Ze brengen hun manier van leven mee en nemen ook gewoontes over.',
        'Ze laten de mensen helemaal alleen.',
        'Ze verbieden alle gebouwen.',
        'Ze sturen iedereen naar Rome.',
      ],
      explanation: 'Zo worden die volkeren een deel van het Romeinse Rijk.',
      goal: 'R20.7',
    },
    {
      type: 'source',
      question: 'Bron: wastabletten en schrijfstiften, gevonden in Velzeke',
      kind: 'ongeschreven',
      proves: [
        'De mensen in Velzeke schreven.',
        'De mensen in Velzeke konden niet lezen.',
        'Er woonde niemand in Velzeke.',
      ],
      explanation: 'Velzeke ligt in Oost-Vlaanderen.',
      goal: 'R20.7',
    },
    {
      type: 'mc',
      question: 'Wat is een heirbaan?',
      answers: [
        'een Romeinse weg (heir = leger)',
        'een Romeins badhuis',
        'een grens met torens',
        'een Romeinse munt',
      ],
      explanation: 'Over sommige heirbanen kun je nu nog lopen of fietsen.',
      goal: 'R20.1',
    },
    {
      type: 'match',
      question: 'Wat betekent het begrip?',
      pairs: [
        ['de dictator', 'een leider die alles alleen beslist'],
        ['de heirbaan', 'een Romeinse weg'],
        ['de migratie', 'op een nieuwe plaats gaan wonen'],
        ['de limes', 'de grenzen van het Romeinse Rijk'],
        ['de keizer', 'de leider van het hele Romeinse Rijk'],
      ],
      explanation: 'Dit zijn de begrippen uit de leertip.',
      goal: 'R20.7',
    },
  ],
  open: [
    {
      question: 'Leg uit waarom een sterk leger belangrijk is voor de Romeinen.',
      model:
        'Met een sterk leger kunnen de Romeinen gebieden veroveren en hun rijk groter maken. Het leger bewaakt ook de grenzen.',
      keys: ['veroveren', 'groter', 'grenzen bewaken'],
      goal: 'R20.1',
    },
    {
      question: 'Maak een schema: Hannibal, Caesar, Augustus. Waarom is elk van hen belangrijk?',
      model:
        'Hannibal is de generaal van Carthago die met olifanten over de Alpen trekt, maar Rome wint. Caesar verovert Gallië. Augustus is de eerste keizer en zorgt voor vrede (Pax Romana).',
      keys: ['Hannibal', 'olifanten', 'Caesar', 'Gallië', 'Augustus', 'eerste keizer'],
      goal: 'R20.4',
    },
    {
      question: 'Wat betekent Pax Romana? Leg uit in je eigen woorden.',
      model:
        'Pax Romana betekent Romeinse vrede. Onder keizer Augustus is er een lange tijd van vrede en orde in het rijk.',
      keys: ['Romeinse vrede', 'Augustus', 'lange tijd'],
      goal: 'R20.5',
    },
    {
      question: 'Wat zijn limes en waarom ontstaan ze? Waar wonen de Germanen en de Kelten?',
      model:
        'Limes zijn de grenzen van het Romeinse Rijk, met forten en wachttorens. Ze beschermen tegen vijanden. De Germanen wonen ten noorden van de Rijn, de Kelten ten zuiden, in Gallië.',
      keys: ['grenzen', 'beschermen', 'Rijn', 'Germanen noorden', 'Kelten zuiden'],
      goal: 'R20.6',
    },
    {
      question: 'Vertel hoe de Romeinen omgaan met overwonnen volkeren.',
      model:
        'De Romeinen bouwen er steden, wegen, badhuizen en tempels. Ze brengen munten en het Latijn mee. Ze nemen ook nieuwe goden, eten en ideeën over.',
      keys: ['bouwen', 'munten', 'Latijn', 'overnemen'],
      goal: 'R20.7',
    },
    {
      question: 'Wat als Hannibal Rome wel had verslagen? Bedenk wat er anders zou zijn.',
      model:
        'Er is geen fout antwoord. Bijvoorbeeld: dan was Carthago misschien de baas geworden, en spraken we hier nu geen woorden die van het Latijn komen.',
      keys: [],
      goal: 'R20.2',
    },
  ],
};
