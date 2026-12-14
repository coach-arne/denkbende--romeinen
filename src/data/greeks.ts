import type { Lesson } from '@/types/content';
import { GROUPS_GREEK } from './groups';

export const greekLessons: Lesson[] = [
  {
    id: 'g3',
    label: 'Les 3',
    title: 'Leven in een stadstaat',
    pages: 'blz. 7-11',
    icon: 'acro',
    period: 'greek',
    cards: [
      {
        title: 'Een land van bergen en zee',
        text: '<b>Griekenland</b> ligt in het zuiden van Europa. Er zijn veel bergen en eilanden, en de zee is nooit ver weg. Steden ontstonden op plekken met:',
        blocks: [
          {
            kind: 'list',
            items: [
              '<b>water</b>: een bron, een rivier of de zee',
              '<b>voedsel</b>: goede grond om te boeren, of vis uit de zee',
              '<b>veiligheid</b>: bijvoorbeeld een heuvel waar je je kunt verdedigen',
            ],
          },
        ],
        fact: 'Op de heuvel van Athene ligt de Akropolis. Daar konden mensen schuilen als er gevaar was.',
      },
      {
        title: 'Wat is een stadstaat?',
        text: 'Een <b>stadstaat</b> is een stad met het land eromheen. Elke stadstaat had zijn <b>eigen bestuur</b>, eigen wetten, eigen leger en eigen geld. Het oude Griekenland was dus geen één land, maar bestond uit heel veel kleine stadstaten. De bekendste zijn <b>Athene</b> en <b>Sparta</b>.',
        fact: 'Het Griekse woord voor stadstaat is "polis". Daar komen onze woorden politiek en politie van!',
      },
      {
        title: 'Athene en Sparta',
        text: 'Athene en Sparta waren allebei stadstaten, maar ze waren heel verschillend.',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Athene',
                items: ['ligt dicht bij de zee', 'stad van handel, kunst en kennis', 'later een democratie'],
              },
              {
                title: 'Sparta',
                items: [
                  'ligt in het binnenland',
                  'alles draait om het leger',
                  'bestuurd door twee koningen en een raad van oude mannen',
                ],
              },
            ],
          },
        ],
        fact: 'In Sparta moesten ook meisjes veel sporten, zodat ze sterk werden.',
      },
      {
        title: 'Wie bestuurt Athene?',
        text: 'Eerst had Athene een <b>koning</b>. Daarna hadden enkele <b>rijke families</b> de macht. Gewone mensen en arme boeren hadden niets te zeggen. Wie zijn schulden niet kon betalen, werd zelfs slaafgemaakt. Daardoor was er veel ruzie in de stad.',
      },
      {
        title: 'Solon, de wijze wetgever',
        text: 'Ongeveer 2600 jaar geleden kreeg <b>Solon</b> de opdracht om nieuwe <b>wetten</b> te maken voor Athene. Zo zorgde hij ervoor dat <b>meer mensen inspraak</b> kregen:',
        blocks: [
          {
            kind: 'list',
            items: [
              'Niemand mocht nog slaafgemaakt worden omdat hij schulden had.',
              'Niet je familie, maar je rijkdom bepaalde wat je mocht doen.',
              'Alle burgers, ook arme, mochten naar de <b>volksvergadering</b>.',
              'Elke burger kon naar de rechtbank stappen.',
            ],
          },
        ],
        fact: 'De wetten van Solon waren een eerste stap op weg naar democratie.',
      },
      {
        title: 'Democratie: het volk bestuurt',
        text: '<b>Democratie</b> is een Grieks woord. "Demos" betekent volk en "kratos" betekent macht. Democratie betekent dus: <b>het volk bestuurt</b>. In Athene kwamen de burgers samen in de <b>volksvergadering</b>. Ze stemden met hun hand over wetten en over oorlog. Maar let op: alleen <b>mannen die burger waren</b> mochten stemmen. Vrouwen, slaafgemaakten en vreemdelingen niet.',
        blocks: [{ kind: 'steps', items: ['Koning', 'Rijke families', 'Wetten van Solon', 'Democratie'] }],
        fact: 'Bij ons mogen nu mannen én vrouwen stemmen, bijvoorbeeld bij de gemeenteraadsverkiezingen. Ook dat is democratie!',
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Waarom ontstonden de Griekse steden op die plekken?',
        explanation:
          'Steden ontstonden waar er water was, waar je voedsel kon vinden en waar het veilig was.',
        answers: [
          'Er was water, voedsel en veiligheid',
          'Er lag veel sneeuw',
          'Er woonde nog niemand',
          'Er lag goud op straat',
        ],
      },
      {
        type: 'mc',
        question: 'Wat is een stadstaat?',
        explanation: 'Elke stadstaat had zijn eigen bestuur, wetten, leger en geld.',
        answers: [
          'Een stad met het land eromheen, met een eigen bestuur',
          'Een heel groot land met één koning',
          'Een dorp zonder huizen',
          'Een tempel voor de goden',
        ],
      },
      {
        type: 'tf',
        question: 'Het oude Griekenland was één land met één koning.',
        explanation: 'Griekenland bestond uit veel stadstaten, elk met hun eigen bestuur.',
        value: false,
      },
      {
        type: 'mc',
        question: 'In welke stadstaat draaide alles om het leger?',
        explanation: 'In Sparta werden jongens vanaf jonge leeftijd opgeleid tot sterke soldaten.',
        answers: ['Sparta', 'Athene', 'Rome', 'Olympia'],
      },
      {
        type: 'mc',
        question: 'Welke stadstaat lag dicht bij de zee en werd later een democratie?',
        explanation: 'Athene was een stad van handel, kunst en kennis, en werd een democratie.',
        answers: ['Athene', 'Sparta', 'Carthago', 'Pompeï'],
      },
      {
        type: 'mc',
        question: 'Wat betekent democratie?',
        explanation: 'Demos is volk en kratos is macht: het volk bestuurt.',
        answers: ['Het volk bestuurt', 'De koning bestuurt', 'De soldaten besturen', 'De goden besturen'],
      },
      {
        type: 'mc',
        question: 'Wie was Solon?',
        explanation: 'Solon maakte nieuwe wetten, zodat meer mensen in Athene inspraak kregen.',
        answers: [
          'Een wijze man die nieuwe wetten maakte voor Athene',
          'De koning van Sparta',
          'Een Romeinse keizer',
          'Een Griekse god',
        ],
      },
      {
        type: 'mc',
        question: 'Hoe zorgden de wetten van Solon voor meer inspraak?',
        explanation: 'Dankzij Solon mochten alle burgers, ook de arme, naar de volksvergadering.',
        answers: [
          'Ook arme burgers mochten naar de volksvergadering',
          'Alleen de koning mocht nog beslissen',
          'Vrouwen werden de baas van de stad',
          'Niemand mocht nog stemmen',
        ],
      },
      {
        type: 'mc',
        question: 'Wie mocht stemmen in de democratie van Athene?',
        explanation:
          'Alleen mannen die burger waren, mochten stemmen. Vrouwen, slaafgemaakten en vreemdelingen niet.',
        answers: ['Mannen die burger waren', 'Iedereen, ook kinderen', 'Alleen vrouwen', 'Slaafgemaakten'],
      },
      {
        type: 'order',
        question: 'Hoe kwam Athene tot democratie? Zet in de juiste volgorde.',
        explanation: 'Van koning naar rijke families, dan de wetten van Solon en uiteindelijk democratie.',
        items: [
          'Athene heeft een koning',
          'Rijke families hebben de macht',
          'Solon maakt nieuwe wetten',
          'Het volk bestuurt: democratie',
        ],
      },
      {
        type: 'match',
        question: 'Koppel het woord aan de juiste uitleg.',
        explanation: 'Athene, Sparta, Solon en polis: die woorden ken je nu!',
        pairs: [
          ['Athene', 'stad van handel en democratie'],
          ['Sparta', 'stad van strenge soldaten'],
          ['Solon', 'maakte nieuwe wetten'],
          ['polis', 'Grieks woord voor stadstaat'],
        ],
      },
    ],
  },
  {
    id: 'g7',
    label: 'Les 7',
    title: 'Het dagelijks leven van de oude Grieken',
    pages: 'blz. 16-19',
    icon: 'amph',
    period: 'greek',
    cards: [
      {
        title: 'Wie had welke rechten?',
        text: 'In het oude Griekenland had niet iedereen dezelfde rechten. Kijk maar naar deze vier groepen:',
        blocks: [{ kind: 'groups', groups: GROUPS_GREEK }],
        blocksSpeech:
          'Man (burger): vrij, mag stemmen. Mag: stemmen in de volksvergadering, land bezitten. Moet: in het leger vechten, belasting betalen. Vrouw: vrij, mag niet stemmen. Mag: naar feesten voor de goden gaan. Moet: thuis zorgen voor het huishouden en de kinderen. Vreemdeling: vrij, mag niet stemmen. Mag: in de stad wonen en handel drijven. Moet: extra belasting betalen, mee in het leger. Slaafgemaakte: niet vrij, mag niet stemmen. Mag: bijna niets zelf beslissen. Moet: werken voor de eigenaar, zonder loon.',
        fact: 'Een vreemdeling mocht in Athene geen land of huis kopen, ook al woonde hij er al heel lang.',
      },
      {
        title: 'Een jongen in Athene',
        text: 'Jongens gingen vanaf ongeveer 7 jaar naar <b>school</b>. Ze leerden lezen, schrijven en rekenen, maar ook muziek, gedichten en <b>sport</b>. Een slaafgemaakte bracht hen naar school en paste op hen. Als ze ouder waren, leerden ze vechten als soldaat. Later werden ze <b>burger</b> en mochten ze stemmen.',
        fact: 'Die begeleider heette een "paidagogos". Daar komt ons woord pedagoog van.',
      },
      {
        title: 'Een meisje in Athene',
        text: 'Meisjes gingen meestal <b>niet naar school</b>. Ze bleven thuis bij hun moeder en leerden weven, koken en het <b>huishouden</b> doen. Ze trouwden al heel jong, rond 14 jaar, met een man die hun vader koos.',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Jongen',
                items: ['gaat naar school', 'doet aan sport', 'wordt soldaat', 'mag later stemmen'],
              },
              {
                title: 'Meisje',
                items: ['blijft thuis', 'leert het huishouden', 'trouwt heel jong', 'mag nooit stemmen'],
              },
            ],
          },
        ],
        fact: 'In Sparta was het anders: daar deden meisjes ook aan sport, zoals lopen en worstelen.',
      },
      {
        title: 'Het Griekse alfabet',
        text: 'De oude Grieken hadden hun <b>eigen schrift</b>: het <b>Griekse alfabet</b>. Zo zien enkele letters eruit:',
        blocks: [
          {
            kind: 'numerals',
            items: [
              { symbol: 'Α α', label: 'alfa' },
              { symbol: 'Β β', label: 'bèta' },
              { symbol: 'Γ γ', label: 'gamma' },
              { symbol: 'Δ δ', label: 'delta' },
              { symbol: 'Π π', label: 'pi' },
              { symbol: 'Ω ω', label: 'omega' },
            ],
            greek: true,
          },
        ],
        blocksSpeech: 'alfa, bèta, gamma, delta, pi en omega.',
        fact: 'Ons woord alfabet komt van de eerste twee Griekse letters: alfa en bèta!',
      },
      {
        title: 'Handel over zee',
        text: 'Griekenland heeft veel bergen en weinig goede grond. Daarom hadden de Grieken <b>niet genoeg graan</b>. Met hun schepen dreven ze veel <b>handel</b> met andere nederzettingen rond de zee.',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Dit verkochten ze',
                items: ['olijfolie', 'wijn', 'mooie beschilderde potten en vazen'],
              },
              { title: 'Dit kochten ze', items: ['graan', 'hout', 'metalen'] },
            ],
          },
        ],
        fact: 'Op de munten van Athene stond een uil, het dier van de godin Athena.',
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Welke groep had in het oude Griekenland de meeste rechten?',
        explanation:
          'Mannen die burger waren, mochten stemmen en land bezitten. Ze moesten wel in het leger vechten.',
        answers: ['Mannen die burger waren', 'Vrouwen', 'Vreemdelingen', 'Slaafgemaakten'],
      },
      {
        type: 'tf',
        question: 'Vreemdelingen in Athene mochten handel drijven, maar niet stemmen.',
        explanation:
          'Vreemdelingen waren vrij en dreven handel, maar mochten niet stemmen en geen land kopen.',
        value: true,
      },
      {
        type: 'mc',
        question: 'Wat moesten vrouwen in Athene vooral doen?',
        explanation: 'Vrouwen bleven meestal thuis en zorgden voor het huishouden en de kinderen.',
        answers: [
          'Thuis zorgen voor het huishouden en de kinderen',
          'De stad besturen',
          'Vechten in het leger',
          'Stemmen in de volksvergadering',
        ],
      },
      {
        type: 'tf',
        question: 'Slaafgemaakten in het oude Griekenland waren vrij en mochten stemmen.',
        explanation: 'Slaafgemaakten waren niet vrij. Ze moesten werken voor hun eigenaar.',
        value: false,
      },
      {
        type: 'mc',
        question: 'Wat is een verschil tussen een jongen en een meisje in Athene?',
        explanation:
          'Jongens leerden op school lezen, schrijven, muziek en sport. Meisjes leerden thuis het huishouden.',
        answers: [
          'Jongens gingen naar school, meisjes bleven thuis',
          'Meisjes gingen naar school, jongens bleven thuis',
          'Er was geen enkel verschil',
          'Alleen meisjes werden soldaat',
        ],
      },
      {
        type: 'mc',
        question: 'Hoe heet het schrift van de oude Grieken?',
        explanation: 'De Grieken hadden hun eigen schrift: het Griekse alfabet.',
        answers: ['Het Griekse alfabet', 'Romeinse cijfers', 'Hiërogliefen', 'Spijkerschrift'],
      },
      {
        type: 'mc',
        question: 'Van welke twee Griekse letters komt het woord alfabet?',
        explanation: 'Alfa en bèta zijn de eerste twee letters: alfa + bèta = alfabet.',
        answers: ['alfa en bèta', 'alfa en omega', 'gamma en delta', 'pi en bèta'],
      },
      {
        type: 'mc',
        question: 'Waarom dreven de Grieken veel handel?',
        explanation: 'Griekenland heeft veel bergen. Daarom moesten ze graan kopen bij andere volkeren.',
        answers: [
          'Ze hadden te weinig goede grond om genoeg graan te kweken',
          'Ze hadden te veel geld',
          'Ze moesten van de Romeinen',
          'Ze hielden niet van thuis',
        ],
      },
      {
        type: 'mc',
        question: 'Wat verkochten de Grieken aan andere volkeren?',
        explanation: 'Ze verkochten olijfolie, wijn en mooie potten. Graan en hout kochten ze juist.',
        answers: [
          'Olijfolie, wijn en beschilderde potten',
          'Chocolade en koffie',
          'Graan en hout',
          "Fietsen en auto's",
        ],
      },
      {
        type: 'match',
        question: 'Koppel de groep aan wat bij haar past.',
        explanation: 'Elke groep had andere rechten en plichten.',
        pairs: [
          ['man (burger)', 'mag stemmen'],
          ['vrouw', 'zorgt voor het huis'],
          ['vreemdeling', 'drijft handel, mag niet stemmen'],
          ['slaafgemaakte', 'is niet vrij'],
        ],
      },
    ],
  },
  {
    id: 'g10',
    label: 'Les 10',
    title: 'Hoe de oude Grieken bij ons nog verder leven',
    pages: 'blz. 24-26',
    icon: 'mask',
    period: 'greek',
    cards: [
      {
        title: 'Filosofie: nadenken over grote vragen',
        text: '<b>Filosofie</b> betekent "liefde voor wijsheid". Griekse denkers zoals <b>Socrates</b>, <b>Plato</b> en <b>Aristoteles</b> stelden grote vragen: Wat is goed? Wat is waar? Hoe werkt de wereld? Ze zochten antwoorden door na te denken en met elkaar te praten.',
        fact: 'Socrates gaf nooit zomaar een antwoord. Hij stelde altijd nieuwe vragen, zodat mensen zelf gingen nadenken. Dat doen we vandaag nog in de les!',
      },
      {
        title: 'Wetenschap en wiskunde',
        text: 'De Grieken keken heel goed naar de natuur en zochten uitleg zonder goden. Dat is <b>wetenschap</b>. <b>Pythagoras</b> en andere wiskundigen bedachten regels over getallen en driehoeken die we op school nog leren. <b>Archimedes</b> ontdekte waarom dingen drijven en hoe je met een hefboom zware dingen optilt.',
        fact: 'Archimedes zou in bad "Eureka!" geroepen hebben. Dat betekent: "Ik heb het gevonden!"',
      },
      {
        title: 'Geneeskunde',
        text: 'Vroeger dachten veel mensen dat ziek zijn een straf van de goden was. De Griekse arts <b>Hippocrates</b> zei: ziekte heeft een oorzaak in het lichaam of in de omgeving. Hij onderzocht zieken goed en schreef op wat hij zag. Zo werken dokters vandaag nog.',
        fact: 'Veel dokters leggen nog altijd een belofte af die naar Hippocrates genoemd is: de eed van Hippocrates.',
      },
      {
        title: 'Het Griekse theater',
        text: 'De Grieken bouwden <b>openluchttheaters</b> tegen een heuvel, in de vorm van een halve cirkel. Zo kon iedereen goed zien en horen. Acteurs droegen grote <b>maskers</b>, zodat je van ver zag wie ze speelden. Er waren grappige stukken (komedies) en droevige stukken (tragedies).',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Grieks theater',
                items: [
                  'buiten, tegen een heuvel',
                  'acteurs dragen maskers',
                  'alleen mannen spelen, ook de vrouwenrollen',
                  'een koor zingt en vertelt',
                ],
              },
              {
                title: 'Ons theater',
                items: [
                  'meestal binnen',
                  'meestal geen maskers',
                  'vrouwen én mannen spelen',
                  'licht, geluid en decor',
                ],
              },
            ],
          },
        ],
        fact: 'Het woord theater is Grieks. Het betekent: plaats om te kijken.',
      },
      {
        title: 'De Olympische Spelen',
        text: 'Ongeveer 2800 jaar geleden werden in <b>Olympia</b>, in Griekenland, de eerste <b>Olympische Spelen</b> gehouden, ter ere van de oppergod Zeus. Om de <b>vier jaar</b> kwamen sporters uit alle Griekse stadstaten. Ze liepen, sprongen, worstelden en reden met strijdwagens. Tijdens de spelen moest er vrede zijn. Alleen mannen mochten meedoen. De winnaar kreeg een <b>krans van olijftakken</b>.',
        fact: 'In 1896 begonnen de Olympische Spelen opnieuw, in Athene. Daarom noemen we ze een Griekse uitvinding.',
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Wat betekent filosofie?',
        explanation: 'Filosofen dachten na over grote vragen, zoals: wat is goed en wat is waar?',
        answers: [
          'Liefde voor wijsheid',
          'Liefde voor sport',
          'Schrik voor de goden',
          'De kunst van het koken',
        ],
      },
      {
        type: 'mc',
        question: 'Welke Griekse denker stelde altijd nieuwe vragen, zodat mensen zelf gingen nadenken?',
        explanation: 'Socrates was een filosoof. Hij liet mensen zelf nadenken door vragen te stellen.',
        answers: ['Socrates', 'Zeus', 'Hannibal', 'Augustus'],
      },
      {
        type: 'mc',
        question: 'Welke Griekse arts zei dat ziekte geen straf van de goden is?',
        explanation: 'Hippocrates zocht de oorzaak van ziekte in het lichaam of de omgeving.',
        answers: ['Hippocrates', 'Socrates', 'Solon', 'Poseidon'],
      },
      {
        type: 'mc',
        question: 'Wie ontdekte waarom dingen drijven?',
        explanation: 'Archimedes ontdekte waarom dingen drijven en hoe een hefboom werkt.',
        answers: ['Archimedes', 'Hippocrates', 'Solon', 'Hera'],
      },
      {
        type: 'mc',
        question: 'Waar werden de eerste Olympische Spelen gehouden?',
        explanation: 'De eerste Olympische Spelen waren in Olympia, ter ere van Zeus.',
        answers: ['In Olympia, in Griekenland', 'In Rome', 'In Brussel', 'In Carthago'],
      },
      {
        type: 'mc',
        question: 'Wat kreeg een winnaar van de Olympische Spelen in het oude Griekenland?',
        explanation: 'De winnaar kreeg een krans van olijftakken. Dat was een grote eer.',
        answers: ['Een krans van olijftakken', 'Een gouden medaille', 'Een auto', 'Een beker limonade'],
      },
      {
        type: 'tf',
        question: 'In het Griekse theater droegen de acteurs maskers.',
        explanation: 'Met grote maskers zag je van ver wie een acteur speelde.',
        value: true,
      },
      {
        type: 'mc',
        question: 'Wat is een verschil tussen het Griekse theater en ons theater?',
        explanation: 'In Griekenland speelden alleen mannen, buiten, met maskers.',
        answers: [
          'Bij de Grieken speelden alleen mannen, ook de vrouwenrollen',
          'Bij de Grieken was het theater altijd binnen',
          'Bij de Grieken was er geen publiek',
          'Bij de Grieken speelden alleen kinderen',
        ],
      },
      {
        type: 'match',
        question: 'Koppel het Griekse idee aan wat we er nu nog mee doen.',
        explanation: 'Al die Griekse ideeën leven vandaag nog verder.',
        pairs: [
          ['democratie', 'we kiezen wie ons bestuurt'],
          ['wiskunde', 'rekenen met getallen en driehoeken'],
          ['geneeskunde', 'dokters onderzoeken zieken'],
          ['Olympische Spelen', 'sportfeest om de vier jaar'],
        ],
      },
      {
        type: 'mc',
        question: 'Welk van deze dingen is GEEN idee van de oude Grieken?',
        explanation:
          'De computer bestond nog lang niet. Democratie, de Olympische Spelen en theater komen wel van de Grieken.',
        answers: ['De computer', 'Democratie', 'De Olympische Spelen', 'Theater'],
      },
    ],
  },
  {
    id: 'g12',
    label: 'Les 12',
    title: 'Griekse kunst en cultuur',
    pages: 'blz. 28-29',
    icon: 'bolt',
    period: 'greek',
    cards: [
      {
        title: 'Goden op de Olympos',
        text: 'De oude Grieken geloofden in <b>veel goden</b>. Volgens hen woonden de belangrijkste goden op de berg <b>Olympos</b>, de hoogste berg van Griekenland.',
        blocks: [
          {
            kind: 'list',
            items: [
              '<b>Zeus</b>: de oppergod, met de bliksem',
              '<b>Hera</b>: de vrouw van Zeus',
              '<b>Poseidon</b>: de god van de zee',
              '<b>Athena</b>: de godin van de wijsheid',
              '<b>Apollo</b>: de god van de muziek en het licht',
              '<b>Aphrodite</b>: de godin van de liefde',
            ],
          },
        ],
        fact: 'De Romeinen namen veel Griekse goden over, maar gaven hen een andere naam. Zeus werd Jupiter.',
      },
      {
        title: 'Tempels voor de goden',
        text: 'De Grieken wilden hun goden eren en tevreden houden. Daarom bouwden ze <b>tempels</b>: een huis voor een god. Binnen stond een groot beeld van de god. Buiten, bij het altaar, brachten mensen <b>offers</b> en baden ze. De bekendste tempel is het <b>Parthenon</b> op de Akropolis in Athene, voor de godin Athena.',
        fact: 'Griekse tempels hebben rijen zuilen. Ook bij ons hebben grote gebouwen nog zulke zuilen, zoals het Justitiepaleis in Brussel.',
      },
      {
        title: 'Verhalen over goden en helden',
        text: 'Het geloof in goden leidde ook tot heel veel <b>verhalen</b> over goden en <b>helden</b>. <b>Herakles</b> was supersterk en moest twaalf zware opdrachten uitvoeren. <b>Odysseus</b> was een slimme held die tien jaar over zee zwierf voor hij weer thuiskwam.',
        fact: 'Het verhaal van het Trojaanse paard komt ook uit die verhalen: soldaten verstopten zich in een groot houten paard.',
      },
      {
        title: 'Geschreven en ongeschreven bronnen',
        text: 'Alles wat ons iets vertelt over vroeger, is een <b>bron</b>. Een <b>geschreven bron</b> heeft tekst. Een <b>ongeschreven bron</b> heeft geen tekst.',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Geschreven bronnen',
                items: [
                  'boeken met verhalen, zoals over Odysseus',
                  'wetten die in steen gekrast zijn',
                  'brieven',
                ],
              },
              {
                title: 'Ongeschreven bronnen',
                items: [
                  'tempels, zoals het Parthenon',
                  'beelden van goden',
                  'beschilderde vazen',
                  'gereedschap en speelgoed',
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'Archeologen en historici',
        text: 'Twee soorten onderzoekers vertellen ons hoe mensen vroeger leefden.',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Archeoloog',
                items: ['graaft voorwerpen en gebouwen op', 'onderzoekt vooral ongeschreven bronnen'],
              },
              {
                title: 'Historicus',
                items: [
                  'leest en vergelijkt oude teksten',
                  'onderzoekt vooral geschreven bronnen',
                  'zet alles samen tot een verhaal',
                ],
              },
            ],
          },
        ],
        fact: 'Archeologen werken heel voorzichtig, soms met een penseeltje, zodat er niets breekt.',
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Waar woonden de Griekse goden volgens de oude Grieken?',
        explanation: 'De belangrijkste goden woonden volgens de Grieken op de berg Olympos.',
        answers: ['Op de berg Olympos', 'Onder de zee', 'In Rome', 'Op de maan'],
      },
      {
        type: 'mc',
        question: 'Wie was de oppergod van de Grieken?',
        explanation: 'Zeus was de oppergod. Zijn wapen was de bliksem.',
        answers: ['Zeus', 'Apollo', 'Poseidon', 'Hermes'],
      },
      {
        type: 'mc',
        question: 'Waarom bouwden de Grieken tempels?',
        explanation: 'In een tempel stond een beeld van de god. Bij het altaar brachten mensen offers.',
        answers: [
          'Om hun goden te eren: een tempel is een huis voor een god',
          'Om er zelf in te wonen',
          'Om er te sporten',
          'Om er graan te bewaren',
        ],
      },
      {
        type: 'tf',
        question: 'Herakles en Odysseus zijn helden uit Griekse verhalen.',
        explanation: 'Herakles was supersterk en Odysseus was heel slim.',
        value: true,
      },
      {
        type: 'mc',
        question: 'Welke bron is een GESCHREVEN bron?',
        explanation: 'Een geschreven bron heeft tekst, zoals een boek.',
        answers: ['Een oud boek met verhalen', 'Een beeld van Zeus', 'Een beschilderde vaas', 'Een tempel'],
      },
      {
        type: 'mc',
        question: 'Welke bron is een ONGESCHREVEN bron?',
        explanation: 'Een ongeschreven bron heeft geen tekst, zoals een tempel of een beeld.',
        answers: ['Een tempel', 'Een brief', 'Een boek', 'Een wet in steen gekrast'],
      },
      {
        type: 'mc',
        question: 'Wat doet een archeoloog?',
        explanation: 'Een archeoloog graaft voorzichtig dingen uit het verleden op.',
        answers: [
          'Voorwerpen en gebouwen van vroeger opgraven en onderzoeken',
          'Nieuwe wetten maken',
          'Zieke mensen genezen',
          'Tempels bouwen voor de goden',
        ],
      },
      {
        type: 'mc',
        question: 'Wat doet een historicus?',
        explanation: 'Een historicus leest en vergelijkt oude teksten en zet alles samen tot een verhaal.',
        answers: [
          'Het verleden onderzoeken, vooral met oude teksten',
          'Vulkanen onderzoeken',
          'Huizen bouwen',
          'Toneel spelen',
        ],
      },
      {
        type: 'match',
        question: 'Koppel de Griekse god aan wat bij hem of haar past.',
        explanation: 'Zo ken je al vier goden van de Olympos!',
        pairs: [
          ['Zeus', 'oppergod met de bliksem'],
          ['Poseidon', 'god van de zee'],
          ['Athena', 'godin van de wijsheid'],
          ['Hera', 'vrouw van Zeus'],
        ],
      },
    ],
  },
];
