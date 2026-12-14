import type { Lesson } from '@/types/content';
import { GROUPS_ROMAN } from './groups';

export const romanLessons: Lesson[] = [
  {
    id: 'l15',
    label: 'Les 15',
    title: 'Welkom bij de Romeinen',
    pages: 'blz. 31-34',
    icon: 'house',
    period: 'roman',
    cards: [
      {
        title: 'Van stadje tot wereldrijk',
        text: 'Lang geleden was <b>Rome</b> een klein stadje in <b>Italië</b>, aan de rivier de Tiber. Net als Athene en Sparta was het een <b>stadstaat</b>. Rome veroverde steeds meer land. Zo werd het een <b>wereldrijk</b>: een reusachtig rijk rond de Middellandse Zee.',
        blocks: [{ kind: 'steps', items: ['Klein stadje', 'Heel Italië', 'Wereldrijk'] }],
        fact: 'Volgens een oude legende stichtten de tweelingbroers Romulus en Remus de stad Rome. Een wolvin zou hen als baby gered hebben.',
      },
      {
        title: 'Wonen in een domus',
        text: 'Rijke families woonden in een groot huis: een <b>domus</b>. In het midden was een open ruimte, het <b>atrium</b>. Door een gat in het dak viel regenwater in een bassin. Achteraan lag vaak een tuin met zuilen. Op het platteland hadden rijke mensen een <b>villa</b>.',
        fact: 'De vloeren waren versierd met mozaïeken: prenten gemaakt van duizenden kleine steentjes.',
      },
      {
        title: 'Wonen in een insula',
        text: 'De meeste mensen in de stad waren niet rijk. Zij woonden in een <b>insula</b>: een hoog gebouw met veel kleine appartementen, zoals een flatgebouw. Er was meestal geen keuken en geen toilet. Water haalden ze aan een fontein op straat.',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Rijke Romein',
                items: ['groot huis: domus of villa', 'atrium en tuin', 'mozaïeken op de vloer'],
              },
              {
                title: 'Arme Romein',
                items: [
                  'klein appartement in een insula',
                  'geen keuken, geen toilet',
                  'water halen op straat',
                ],
              },
            ],
          },
        ],
        fact: 'Brand was een groot gevaar in een insula. Wie bovenaan woonde, was meestal het armst en kon het moeilijkst vluchten.',
      },
      {
        title: 'Een kind in Rome',
        text: 'De vader was de baas van het gezin. Jongens droegen een <b>bulla</b>: een hangertje om de hals dat hen moest beschermen. Kinderen van rijke ouders gingen vanaf ongeveer 7 jaar naar <b>school</b>. Ze schreven met een stift op een <b>plankje met was</b>. Arme kinderen moesten vaak werken.',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Romeinse jongen',
                items: ['draagt een bulla', 'leert lang op school', 'wordt later burger en mag stemmen'],
              },
              {
                title: 'Romeins meisje',
                items: ['leert thuis het huishouden', 'trouwt al heel jong', 'mag later niet stemmen'],
              },
            ],
          },
        ],
        fact: 'Romeinse kinderen speelden met poppen, een tol, een hoepel en knikkers. Hun knikkers waren vaak noten!',
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Waar ligt de stad Rome?',
        explanation: 'Rome ligt in Italië, aan de rivier de Tiber.',
        answers: ['In Italië', 'In Griekenland', 'In België', 'In Egypte'],
      },
      {
        type: 'mc',
        question: 'Rome begon als een klein stadje. Wat werd het later?',
        explanation: 'Rome veroverde steeds meer land en werd een wereldrijk rond de Middellandse Zee.',
        answers: ['Een wereldrijk', 'Een klein dorp', 'Een eiland', 'Een woestijn'],
      },
      {
        type: 'mc',
        question: 'Hoe heette het grote huis van een rijke Romeinse familie in de stad?',
        explanation: 'Rijke families woonden in een domus, met een atrium in het midden.',
        answers: ['Een domus', 'Een insula', 'Een tempel', 'Een tent'],
      },
      {
        type: 'tf',
        question: 'Arme Romeinen woonden vaak in een insula: een hoog gebouw met veel kleine appartementen.',
        explanation: 'Een insula was een soort flatgebouw. Er was meestal geen keuken en geen toilet.',
        value: true,
      },
      {
        type: 'mc',
        question: 'Wat is een verschil tussen een rijke en een arme Romein?',
        explanation:
          'Rijke Romeinen hadden een groot huis met atrium. Arme Romeinen woonden in een klein appartement.',
        answers: [
          'De rijke woonde in een domus, de arme in een insula',
          'De arme woonde in een villa, de rijke in een tent',
          'Er was geen verschil',
          'Arme Romeinen hadden een tuin met zuilen',
        ],
      },
      {
        type: 'mc',
        question: 'Wat is een bulla?',
        explanation: 'Jongens droegen een bulla om hun hals. Het moest hen beschermen tegen ongeluk.',
        answers: [
          'Een hangertje dat jongens droegen om beschermd te zijn',
          'Een Romeins brood',
          'Een Romeinse munt',
          'Een soort sandaal',
        ],
      },
      {
        type: 'mc',
        question: 'Wat is een verschil tussen een Romeinse jongen en een Romeins meisje?',
        explanation:
          'Meisjes leerden thuis het huishouden en trouwden jong. Jongens leerden langer en werden later burger.',
        answers: [
          'Jongens leerden langer op school, meisjes trouwden al heel jong',
          'Alleen meisjes droegen een bulla',
          'Alleen meisjes gingen in het leger',
          'Er was geen enkel verschil',
        ],
      },
      {
        type: 'mc',
        question: 'Waarop schreven Romeinse schoolkinderen?',
        explanation:
          'Ze krasten letters in een laagje was met een stift. Daarna konden ze de was weer glad maken.',
        answers: [
          'Op een plankje met was',
          'In een schrift met een balpen',
          'Op een tablet met een scherm',
          'Op een krijtbord',
        ],
      },
      {
        type: 'tf',
        question: 'Alle Romeinse kinderen gingen naar school.',
        explanation:
          'Alleen kinderen van ouders die het konden betalen, gingen naar school. Arme kinderen moesten vaak al werken.',
        value: false,
      },
      {
        type: 'match',
        question: 'Koppel het woord aan de juiste uitleg.',
        explanation: 'Domus, insula, atrium en bulla: nu ken je vier Latijnse woorden!',
        pairs: [
          ['domus', 'huis van een rijke familie'],
          ['insula', 'flatgebouw voor arme mensen'],
          ['atrium', 'open ruimte in het huis'],
          ['bulla', 'hangertje voor jongens'],
        ],
      },
    ],
  },
  {
    id: 'l18',
    label: 'Les 18',
    title: 'Leven in het Romeinse Rijk',
    pages: 'blz. 39-42',
    icon: 'arch',
    period: 'roman',
    cards: [
      {
        title: 'Rechten en plichten',
        text: 'In het Romeinse Rijk was niet iedereen gelijk. Elke groep had andere <b>rechten</b> (wat je mag) en <b>plichten</b> (wat je moet):',
        blocks: [{ kind: 'groups', groups: GROUPS_ROMAN }],
        blocksSpeech:
          'Romeinse burger (man): vrij, mag stemmen. Mag: stemmen, eigen land en spullen hebben, naar de rechtbank stappen. Moet: in het leger dienen, belasting betalen. Vrouw (burger): vrij, mag niet stemmen. Mag: eigen spullen hebben, naar de badhuizen en feesten gaan. Moet: zorgen voor het huishouden en de kinderen. Vreemdeling: vrij, mag niet stemmen. Mag: werken en handel drijven. Moet: belasting betalen. Slaafgemaakte: niet vrij, mag niet stemmen. Mag: bijna niets zelf beslissen. Moet: werken voor de eigenaar, zonder loon.',
        fact: 'Een slaafgemaakte kon soms vrijgelaten worden. Die persoon noemde je dan een vrijgelatene.',
      },
      {
        title: 'Wie was Cornelia Africana?',
        text: 'Cornelia leefde meer dan 2000 jaar geleden in Rome. Haar vader was de generaal die Hannibal versloeg. Ze trouwde en kreeg veel kinderen. Twee van haar zonen werden later belangrijke mannen in de politiek van Rome.',
        fact: 'Een rijke vrouw toonde ooit trots haar juwelen aan Cornelia. Cornelia wees naar haar kinderen en zei: "Dit zijn mijn juwelen."',
      },
      {
        title: 'Waarom was Cornelia bijzonder?',
        text: 'Cornelia deed dingen die toen heel uitzonderlijk waren voor een vrouw:',
        blocks: [
          {
            kind: 'list',
            items: [
              'Ze was heel <b>slim</b> en goed opgeleid. Ze kende Grieks en schreef mooie brieven.',
              'Toen haar man stierf, voedde ze haar kinderen <b>alleen</b> op.',
              'Ze wilde zelfs niet trouwen met een <b>koning van Egypte</b>.',
              'Ze kreeg een <b>standbeeld</b> in Rome. Dat gebeurde bijna nooit voor een vrouw.',
            ],
          },
        ],
      },
      {
        title: 'Het werk van slaafgemaakten',
        text: 'Heel veel mensen werden slaafgemaakt. Vaak waren het gevangenen uit veroverde gebieden. Ze moesten werken <b>zonder loon</b>: op het land, in mijnen, in huizen en bij het bouwen van wegen en gebouwen. Omdat zij zoveel werk deden voor niets, werd het Romeinse Rijk <b>groter, rijker en sterker</b>.',
        fact: 'We zeggen "slaafgemaakten": het waren gewone mensen die door anderen tot slaaf gemaakt werden.',
      },
      {
        title: 'Landbouw: eten voor het hele rijk',
        text: 'De meeste mensen in het rijk werkten op het land. Ze kweekten <b>graan</b> voor brood, <b>olijven</b> voor olijfolie en <b>druiven</b> voor wijn. De grote steden en het leger hadden heel veel eten nodig. Zonder landbouw geen eten, en zonder eten geen sterk leger.',
        fact: 'Rome haalde ook graan uit Egypte, met grote schepen. Arme mensen in Rome kregen soms gratis graan.',
      },
      {
        title: 'Romeinse ideeën die we nog gebruiken',
        text: 'De Romeinen waren knappe bouwers en uitvinders. Veel van hun ideeën gebruiken we vandaag nog:',
        blocks: [
          {
            kind: 'list',
            items: [
              '<b>Wegen</b>: lange, rechte wegen van steen.',
              '<b>Bruggen</b> en <b>aquaducten</b>: bruggen die water naar de stad brengen.',
              '<b>Beton</b>: om sterke gebouwen te maken.',
              '<b>Geld</b>: munten met het hoofd van de keizer.',
              '<b>Romeinse cijfers</b>: I, V, X, L, C, D en M.',
            ],
          },
        ],
        fact: 'Het Pantheon in Rome heeft een koepel van beton. Die staat er al bijna 1900 jaar!',
      },
      {
        title: 'Romeinse bouwwerken',
        text: 'Hoe heet het bouwwerk, en waarvoor dient het?',
        blocks: [
          {
            kind: 'list',
            items: [
              '<b>Aquaduct</b>: brengt water naar de stad.',
              '<b>Heirbaan</b>: een stenen weg, voor soldaten en handelaars.',
              '<b>Amfitheater</b>, zoals het Colosseum: om naar gladiatoren en spelen te kijken.',
              '<b>Thermen</b>: een groot badhuis om te baden, te sporten en bij te praten.',
              '<b>Forum</b>: het plein met markt, rechtbank en vergaderzaal.',
              '<b>Tempel</b>: een huis voor een god.',
            ],
          },
        ],
        fact: 'In het Colosseum in Rome konden ongeveer 50.000 mensen tegelijk kijken.',
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Wie mocht stemmen in Rome?',
        explanation:
          'Alleen mannen die Romeins burger waren, mochten stemmen. Vrouwen en slaafgemaakten niet.',
        answers: [
          'Mannen die Romeins burger waren',
          'Alle vrouwen',
          'Slaafgemaakten',
          'Iedereen die in het rijk woonde',
        ],
      },
      {
        type: 'mc',
        question: 'Welke plicht had een Romeinse burger?',
        explanation:
          'Burgers hadden rechten, zoals stemmen, maar ook plichten: in het leger dienen en belasting betalen.',
        answers: [
          'In het leger dienen en belasting betalen',
          'Elke dag een tempel bouwen',
          'Gladiator worden',
          'Geen enkele, hij had alleen rechten',
        ],
      },
      {
        type: 'tf',
        question: 'In het Romeinse Rijk had iedereen dezelfde rechten.',
        explanation: 'Burgers, vrouwen, vreemdelingen en slaafgemaakten hadden niet dezelfde rechten.',
        value: false,
      },
      {
        type: 'mc',
        question: 'Waarom was Cornelia Africana een bijzondere vrouw?',
        explanation:
          'Cornelia was goed opgeleid, schreef mooie brieven en voedde haar kinderen alleen op. Ze kreeg een standbeeld: heel uitzonderlijk voor een vrouw.',
        answers: [
          'Ze was heel slim en kreeg zelfs een standbeeld in Rome',
          'Ze was de eerste keizerin van Rome',
          'Ze won een wagenrace',
          'Ze was de baas van het leger',
        ],
      },
      {
        type: 'mc',
        question: 'Cornelia zei: "Dit zijn mijn juwelen." Waar wees ze naar?',
        explanation: 'Voor Cornelia waren haar kinderen meer waard dan alle juwelen.',
        answers: ['Naar haar kinderen', 'Naar haar gouden ringen', 'Naar haar munten', 'Naar haar huis'],
      },
      {
        type: 'mc',
        question: 'Hoe maakten slaafgemaakten het Romeinse Rijk groter en sterker?',
        explanation:
          'Slaafgemaakten werkten op het land, in mijnen, in huizen en bij het bouwen. Ze kregen geen loon. Zo werd het rijk rijker.',
        answers: [
          'Ze deden veel zwaar werk zonder loon',
          'Ze kozen de keizer',
          'Ze betaalden veel belastingen',
          'Ze schreven alle wetten',
        ],
      },
      {
        type: 'mc',
        question: 'Waarom was landbouw zo belangrijk voor het Romeinse Rijk?',
        explanation: 'Zonder graan, olijven en druiven was er geen eten voor de vele mensen en soldaten.',
        answers: [
          'Het gaf eten aan de steden en aan het leger',
          'Boeren maakten de wapens',
          'Boeren bouwden de wegen',
          'Het was een sport voor de keizer',
        ],
      },
      {
        type: 'match',
        question: 'Koppel de Romeinse uitvinding aan waarvoor ze diende.',
        explanation: 'Veel van die Romeinse ideeën gebruiken we vandaag nog steeds.',
        pairs: [
          ['aquaduct', 'water naar de stad brengen'],
          ['weg', 'snel reizen, ook voor soldaten'],
          ['munt', 'iets betalen'],
          ['beton', 'sterke gebouwen maken'],
        ],
      },
      {
        type: 'match',
        question: 'Koppel het bouwwerk aan waarvoor het dient.',
        explanation: 'Zo weet je hoe de bouwwerken heten en waarvoor ze dienen.',
        pairs: [
          ['amfitheater', 'kijken naar gladiatoren'],
          ['thermen', 'baden en bijpraten'],
          ['forum', 'plein met markt'],
          ['tempel', 'huis voor een god'],
        ],
      },
      {
        type: 'mc',
        question: 'Welk van deze dingen kenden de Romeinen NOG NIET?',
        explanation: 'De fiets bestond nog lang niet. Beton, wegen en munten kenden de Romeinen wel.',
        answers: ['De fiets', 'Beton', 'Stenen wegen', 'Munten'],
      },
    ],
  },
  {
    id: 'l20',
    label: 'Les 20 en 21',
    title: 'De Romeinen zijn de baas',
    pages: 'blz. 44-49',
    icon: 'helmet',
    period: 'roman',
    cards: [
      {
        title: 'Een sterk leger',
        text: 'Het Romeinse leger was het sterkste van zijn tijd. De soldaten heetten <b>legionairs</b>. Ze trainden elke dag en luisterden goed naar hun leiders. Ze hadden een helm, een groot schild, een kort zwaard en een speer. Zo <b>veroverden</b> ze het ene gebied na het andere.',
        fact: 'Soms vormden soldaten een "schildpad": ze hielden hun schilden boven en rond zich. Zo waren ze beschermd tegen pijlen en stenen.',
      },
      {
        title: 'Rome tegen Carthago',
        text: '<b>Carthago</b> was een rijke stad in Noord-Afrika. Rome en Carthago wilden allebei de baas zijn rond de Middellandse Zee. Ze voerden lang oorlog. De generaal van Carthago heette <b>Hannibal</b>. Hij trok met olifanten over de Alpen naar Italië! Toch <b>won Rome</b>. Daardoor werd Rome een grote macht.',
        fact: 'De Romeinse generaal die Hannibal versloeg, was de vader van Cornelia Africana.',
      },
      {
        title: 'Caesar verovert Gallië',
        text: '<b>Julius Caesar</b> was een beroemde Romeinse generaal. Met zijn leger veroverde hij <b>Gallië</b>: zo noemden de Romeinen het gebied waar nu Frankrijk en België liggen. Daar woonden de <b>Kelten</b>. Ze vochten hard terug, maar Caesar won. Later liet Caesar zich <b>dictator</b> noemen: hij had alleen alle macht.',
        fact: 'Caesar schreef dat de Belgen de dapperste van alle Galliërs waren! In Tongeren staat een standbeeld van Ambiorix, die tegen Caesar vocht.',
      },
      {
        title: 'Augustus, de eerste keizer',
        text: 'Na Caesar werd <b>Augustus</b> de baas. Hij werd de <b>eerste keizer</b> van het Romeinse Rijk. Een keizer heeft de macht over het hele rijk. Let op: Julius Caesar was een generaal en dictator, maar <b>geen keizer</b>.',
        fact: 'De maand juli is genoemd naar Julius Caesar, en de maand augustus naar Augustus.',
      },
      {
        title: 'Drie belangrijke personen',
        text: 'Waarom zijn deze drie mannen zo belangrijk?',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Hannibal',
                items: [
                  'generaal van Carthago',
                  'trok met olifanten over de Alpen',
                  'verloor uiteindelijk van Rome',
                ],
              },
              {
                title: 'Julius Caesar',
                items: ['Romeinse generaal', 'veroverde Gallië', 'liet zich dictator noemen'],
              },
              { title: 'Augustus', items: ['eerste keizer van Rome', 'begin van de Pax Romana'] },
            ],
          },
        ],
      },
      {
        title: 'De Pax Romana',
        text: '<b>Pax Romana</b> betekent "Romeinse vrede". Vanaf keizer Augustus was het ongeveer <b>200 jaar</b> rustig binnen het rijk. Mensen konden veilig reizen over de wegen en over zee. Er werd veel handel gedreven en de steden groeiden.',
        fact: 'Aan de grenzen werd nog wel gevochten, maar binnen het rijk was het rustig.',
      },
      {
        title: 'De Germanen en de limes',
        text: 'De rivier de <b>Rijn</b> werd de grens. Ten westen ervan, in Gallië, woonden de <b>Kelten</b>: zij hoorden nu bij het Romeinse Rijk. Ten oosten van de Rijn woonden de <b>Germanen</b>. De Romeinen konden hen niet verslaan. Daarom maakten ze een sterke grens: de <b>limes</b>. Langs die grens stonden forten, wachttorens en muren, en soldaten hielden er de wacht.',
        blocks: [{ kind: 'steps', items: ['Kelten (Gallië)', 'de Rijn + de limes', 'Germanen'] }],
        fact: 'In een groot bos, het Teutoburgerwoud, verloren de Romeinen een zware veldslag tegen de Germanen.',
      },
      {
        title: 'Iedereen mag Romein worden',
        text: 'De Romeinen wilden dat overwonnen volkeren <b>deel werden van het rijk</b>. Ze bouwden steden met badhuizen, tempels en wegen. Mensen leerden <b>Latijn</b> en mochten vaak hun eigen goden houden. Wie lang in het leger diende, kon <b>Romeins burger</b> worden. Zo voelden veel volkeren zich na een tijd ook Romein.',
        fact: 'Ook bij ons bouwden de Romeinen steden, zoals Tongeren en Aarlen.',
      },
      {
        title: 'Belangrijke woorden',
        text: 'Deze woorden moet je kunnen uitleggen:',
        blocks: [
          {
            kind: 'list',
            items: [
              '<b>Dictator</b>: iemand die alleen alle macht heeft.',
              '<b>Keizer</b>: de baas van het hele Romeinse Rijk.',
              '<b>Heirbaan</b>: een Romeinse weg voor het leger. "Heir" is een oud woord voor leger.',
              '<b>Limes</b>: de grens van het rijk, met forten en wachttorens.',
              '<b>Migratie</b>: met een groep naar een ander gebied trekken om daar te gaan wonen.',
            ],
          },
        ],
        fact: 'Door onze streek liep een heirbaan van Bavay over Tongeren naar Keulen.',
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Waarom konden de Romeinen zoveel gebieden veroveren?',
        explanation: 'Romeinse soldaten trainden elke dag, waren goed uitgerust en werkten heel goed samen.',
        answers: [
          'Ze hadden een sterk en goed getraind leger',
          'Ze hadden kanonnen en geweren',
          'Ze vroegen het gewoon heel vriendelijk',
          'Ze hadden de meeste olifanten',
        ],
      },
      {
        type: 'mc',
        question: 'Hoe heette de generaal van Carthago die met olifanten over de Alpen trok?',
        explanation: 'Hannibal trok met zijn leger en olifanten over de bergen naar Italië.',
        answers: ['Hannibal', 'Julius Caesar', 'Augustus', 'Romulus'],
      },
      {
        type: 'mc',
        question: 'Wie won de oorlog tussen Rome en Carthago?',
        explanation: 'Rome won. Daardoor werd Rome een grote macht rond de Middellandse Zee.',
        answers: ['Rome', 'Carthago', 'Niemand', 'Sparta'],
      },
      {
        type: 'mc',
        question: 'Welk gebied veroverden de Romeinen onder leiding van Julius Caesar?',
        explanation: 'Caesar veroverde Gallië. Ook ons land hoorde daarbij!',
        answers: ['Gallië, waar nu Frankrijk en België liggen', 'Egypte', 'China', 'Amerika'],
      },
      {
        type: 'mc',
        question: 'Wie was de eerste keizer van het Romeinse Rijk?',
        explanation:
          'Augustus was de eerste keizer. Let op: Julius Caesar was een generaal, maar geen keizer.',
        answers: ['Augustus', 'Julius Caesar', 'Hannibal', 'Romulus'],
      },
      {
        type: 'match',
        question: 'Koppel de persoon aan waarom hij belangrijk is.',
        explanation: 'Hannibal, Caesar en Augustus: drie namen die je moet kennen.',
        pairs: [
          ['Hannibal', 'generaal van Carthago met olifanten'],
          ['Julius Caesar', 'veroverde Gallië'],
          ['Augustus', 'eerste keizer van Rome'],
        ],
      },
      {
        type: 'mc',
        question: 'Wat is de Pax Romana?',
        explanation:
          'Pax betekent vrede. Ongeveer 200 jaar was het rustig in het rijk, dus mensen konden veilig reizen en handel drijven.',
        answers: [
          'Een lange tijd van vrede in het Romeinse Rijk',
          'Een Romeins gerecht met pasta',
          'Een groot fort aan de grens',
          'De oorlog tegen Carthago',
        ],
      },
      {
        type: 'mc',
        question: 'Wat is de limes?',
        explanation: 'De limes was de grens van het rijk. Soldaten hielden er de wacht.',
        answers: [
          'De grens van het Romeinse Rijk, met forten en wachttorens',
          'Een soort fruit',
          'Een Romeins zwaard',
          'Een badhuis',
        ],
      },
      {
        type: 'mc',
        question: 'Waarom bouwden de Romeinen de limes?',
        explanation: 'Ze konden de Germanen niet verslaan. Daarom maakten ze een sterke grens.',
        answers: [
          'Om het rijk te beschermen tegen de Germanen',
          'Om er markt te houden',
          'Om tegen Hannibal te vechten',
          'Om er spelen te houden',
        ],
      },
      {
        type: 'mc',
        question: 'Welke rivier werd de grens tussen het Romeinse Rijk en de Germanen?',
        explanation: 'Ten oosten van de Rijn woonden de Germanen. Daar liep de limes.',
        answers: ['De Rijn', 'De Tiber', 'De Schelde', 'De Nijl'],
      },
      {
        type: 'mc',
        question: 'Welk volk woonde in Gallië, ten westen van de Rijn?',
        explanation: 'In Gallië woonden de Kelten. Ten oosten van de Rijn woonden de Germanen.',
        answers: ['De Kelten', 'De Germanen', 'De Spartanen', 'De Egyptenaren'],
      },
      {
        type: 'mc',
        question: 'Wat is een dictator?',
        explanation: 'Een dictator beslist alles alleen. Julius Caesar liet zich dictator noemen.',
        answers: [
          'Iemand die alleen alle macht heeft',
          'Een soldaat aan de grens',
          'Iemand die tempels bouwt',
          'Een Romeinse god',
        ],
      },
      {
        type: 'mc',
        question: 'Wat is een heirbaan?',
        explanation: '"Heir" is een oud woord voor leger. Een heirbaan is een Romeinse legerweg.',
        answers: [
          'Een Romeinse weg voor het leger',
          'Een badhuis',
          'Een Romeinse munt',
          'Een muur aan de grens',
        ],
      },
      {
        type: 'mc',
        question: 'Wat betekent migratie?',
        explanation: 'Bij migratie verhuizen mensen naar een ander gebied om er te gaan wonen.',
        answers: [
          'Met een groep naar een ander gebied trekken om er te wonen',
          'Een oorlog winnen',
          'Een weg aanleggen',
          'Belasting betalen',
        ],
      },
      {
        type: 'order',
        question: 'Zet in de juiste volgorde.',
        explanation:
          'Eerst was Rome klein. Daarna versloeg het Carthago, veroverde Caesar Gallië en werd Augustus keizer.',
        items: [
          'Rome is een klein stadje',
          'Rome verslaat Carthago en Hannibal',
          'Caesar verovert Gallië',
          'Augustus wordt de eerste keizer',
        ],
      },
      {
        type: 'tf',
        question: 'De Romeinen moedigden overwonnen volkeren aan om ook Romein te worden.',
        explanation:
          'Ze bouwden steden, wegen en badhuizen. Mensen leerden Latijn en konden zelfs Romeins burger worden.',
        value: true,
      },
    ],
  },
  {
    id: 'l26',
    label: 'Les 26',
    title: 'Pompeï, stad onder de as',
    pages: 'blz. 56-58',
    icon: 'volcano',
    period: 'roman',
    cards: [
      {
        title: 'Een stad onder de as',
        text: '<b>Pompeï</b> was een Romeinse stad in Italië, vlak bij de vulkaan <b>Vesuvius</b>. In het jaar 79 barstte de vulkaan uit. Een dikke laag <b>as</b> en steentjes viel op de stad. Pompeï werd helemaal bedolven en verdween.',
        fact: "Pas zo'n 1700 jaar later begonnen mensen de stad weer op te graven.",
      },
      {
        title: 'Waarom is Pompeï zo belangrijk?',
        text: 'De as bedekte alles, en daardoor bleef veel <b>bewaard</b>: huizen, straten, schilderingen op de muren, potten en pannen, zelfs brood in een oven! Voor <b>archeologen</b> en <b>historici</b> is dat een schat: ze zien er hoe de Romeinen <b>elke dag leefden</b>.',
        fact: 'Op de muren staan nog berichtjes van toen: reclame, grapjes en namen van mensen.',
      },
      {
        title: 'Bronnen uit Pompeï',
        text: 'Alles wat ons iets vertelt over vroeger, is een <b>bron</b>. Er zijn twee soorten:',
        blocks: [
          {
            kind: 'columns',
            columns: [
              {
                title: 'Geschreven bronnen (met tekst)',
                items: ['berichtjes en reclame op de muren', 'een brief van Plinius, die de uitbarsting zag'],
              },
              {
                title: 'Ongeschreven bronnen (zonder tekst)',
                items: [
                  'huizen en straten met stapstenen',
                  'muurschilderingen en mozaïeken',
                  'een bakkerij met verkoold brood',
                  'potten, pannen en munten',
                ],
              },
            ],
          },
        ],
        fact: 'Er was zelfs een mozaïek van een hond met de woorden CAVE CANEM. Dat betekent: "Pas op voor de hond!"',
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Wat gebeurde er met de stad Pompeï?',
        explanation: 'In het jaar 79 barstte de Vesuvius uit. Pompeï verdween onder een dikke laag as.',
        answers: [
          'Ze werd bedolven onder as van een vulkaan',
          'Ze werd overspoeld door de zee',
          'Ze werd veroverd door Hannibal',
          'Ze werd bedekt door sneeuw',
        ],
      },
      {
        type: 'mc',
        question: 'Hoe heet de vulkaan bij Pompeï?',
        explanation:
          'De Vesuvius ligt vlak bij Pompeï, in Italië. De Olympos is de berg van de Griekse goden.',
        answers: ['De Vesuvius', 'De Olympos', 'De Tiber', 'De Alpen'],
      },
      {
        type: 'tf',
        question: 'Door de as bleef veel van Pompeï bewaard: huizen, schilderingen en zelfs brood.',
        explanation: 'De as bedekte alles. Daardoor kunnen archeologen nu zien hoe de Romeinen leefden.',
        value: true,
      },
      {
        type: 'mc',
        question: 'Waarom is Pompeï zo belangrijk voor archeologen en historici?',
        explanation: 'Omdat zoveel bewaard bleef, zien we hoe een gewone Romeinse stad eruitzag.',
        answers: [
          'De stad bleef onder de as bijna helemaal bewaard',
          'Er wonen nog altijd Romeinen',
          'Het was de hoofdstad van het rijk',
          'Hannibal woonde er',
        ],
      },
      {
        type: 'mc',
        question: 'Welke bron uit Pompeï is een GESCHREVEN bron?',
        explanation: 'Een geschreven bron is een tekst. Plinius schreef een brief over de uitbarsting.',
        answers: [
          'Een brief over de uitbarsting',
          'Een pot uit een keuken',
          'Een verkoold brood',
          'Een straat met stapstenen',
        ],
      },
      {
        type: 'mc',
        question: 'Welke bron is een ONGESCHREVEN bron?',
        explanation: 'Ongeschreven bronnen zijn voorwerpen, gebouwen en tekeningen zonder tekst.',
        answers: [
          'Een verkoold brood uit een bakkerij',
          'Een brief',
          'Een boek',
          'Een berichtje op een muur',
        ],
      },
      {
        type: 'mc',
        question: 'Wat leren we vooral uit Pompeï?',
        explanation: 'Pompeï is als een foto van een gewone Romeinse stad, bijna 2000 jaar geleden.',
        answers: [
          'Hoe de Romeinen elke dag leefden',
          'Hoe dinosaurussen leefden',
          'Hoe je een vulkaan bouwt',
          'Hoe de Olympische Spelen begonnen',
        ],
      },
      {
        type: 'mc',
        question: 'Wie graven oude steden zoals Pompeï op?',
        explanation: 'Archeologen zoeken en onderzoeken spullen uit het verleden.',
        answers: ['Archeologen', 'Astronauten', 'Brandweerlui', 'Bakkers'],
      },
    ],
  },
  {
    id: 'l29',
    label: 'Les 29',
    title: 'De Romeinen en het christendom',
    pages: 'blz. 59-61',
    icon: 'temple',
    period: 'roman',
    cards: [
      {
        title: 'Veel goden en de keizer',
        text: 'Eerst geloofden de Romeinen in <b>veel goden</b>. <b>Jupiter</b> was de oppergod. Mars was de god van de oorlog, Venus de godin van de liefde en Neptunus de god van de zee. Veel goden namen ze over van de Grieken, met een andere naam: Zeus werd Jupiter. Ook de <b>keizer</b> werd vereerd als een god. Voor hun goden bouwden ze <b>tempels</b> en brachten ze offers.',
        fact: 'Planeten zijn genoemd naar Romeinse goden: Mars, Venus, Jupiter en Neptunus!',
      },
      {
        title: 'Wie is Jezus Christus?',
        text: '<b>Jezus</b> leefde ongeveer 2000 jaar geleden in Judea, een gebied in het oosten van het Romeinse Rijk. Hij was een Jood. Hij vertelde over God en over liefde voor alle mensen, ook voor armen en zieken. De Romeinen lieten hem doden aan een kruis. Zijn volgelingen geloofden dat hij de <b>zoon van God</b> is. Zij werden <b>christenen</b> genoemd.',
        fact: 'Wij tellen de jaren vanaf de geboorte van Jezus. Daarom zeggen we "voor Christus" en "na Christus".',
      },
      {
        title: 'Een nieuw geloof groeit',
        text: 'Christenen geloven in <b>één God</b>. Ze reisden rond en vertelden over hun geloof. Dankzij de goede Romeinse <b>wegen</b> en de <b>vrede</b> in het rijk verspreidde het christendom zich snel.',
        fact: 'Christenen gebruikten soms een vis als geheim teken.',
      },
      {
        title: 'Eerst verboden, later vrij',
        text: 'Christenen wilden geen offers brengen aan de Romeinse goden en de keizer. Daarom werden ze soms <b>vervolgd</b> en gestraft. Toch werden het er steeds meer. In het jaar 313 gaf keizer <b>Constantijn</b> hen de vrijheid om hun geloof te beleven. Hij koos zelf voor het christendom en liet kerken bouwen. Later werd het christendom het <b>belangrijkste geloof</b> van het rijk.',
        blocks: [
          {
            kind: 'steps',
            items: [
              'Veel goden en de keizer',
              'Jezus en de eerste christenen',
              'Christendom verspreidt zich',
              'Constantijn geeft vrijheid',
            ],
          },
        ],
      },
    ],
    questions: [
      {
        type: 'mc',
        question: 'Waarin geloofden de Romeinen eerst?',
        explanation: 'Eerst vereerden de Romeinen veel goden, zoals Jupiter, Mars en Venus.',
        answers: ['In veel goden', 'In één God', 'In geen enkele god', 'Alleen in de zon'],
      },
      {
        type: 'tf',
        question: 'De Romeinen vereerden ook hun keizer als een god.',
        explanation: 'Naast de vele goden werd ook de keizer vereerd als een god.',
        value: true,
      },
      {
        type: 'match',
        question: 'Koppel de Romeinse god aan wat hij of zij doet.',
        explanation: 'Planeten in ons zonnestelsel dragen nog steeds deze namen!',
        pairs: [
          ['Jupiter', 'oppergod, baas van de goden'],
          ['Mars', 'god van de oorlog'],
          ['Neptunus', 'god van de zee'],
          ['Venus', 'godin van de liefde'],
        ],
      },
      {
        type: 'mc',
        question: 'Wie is Jezus Christus?',
        explanation:
          'Jezus leefde ongeveer 2000 jaar geleden in het Romeinse Rijk. Zijn volgelingen werden christenen.',
        answers: [
          'Iemand uit Judea die vertelde over God. Christenen geloven dat hij de zoon van God is.',
          'Een Romeinse keizer',
          'Een Griekse god',
          'Een generaal van Carthago',
        ],
      },
      {
        type: 'mc',
        question: 'Christenen geloven in...',
        explanation: 'Christenen geloven in één God. Dat was nieuw voor veel Romeinen.',
        answers: ['één God', 'veel goden', 'de keizer als god', 'Jupiter'],
      },
      {
        type: 'mc',
        question: 'Hoe kon het christendom zich snel verspreiden in het Romeinse Rijk?',
        explanation:
          'Dankzij de goede wegen en de Pax Romana konden mensen veilig reizen en over hun geloof vertellen.',
        answers: [
          'Via de Romeinse wegen en dankzij de vrede in het rijk',
          'Via het internet',
          'Met vliegtuigen',
          'Omdat Hannibal erover vertelde',
        ],
      },
      {
        type: 'tf',
        question:
          'Christenen werden eerst soms vervolgd, omdat ze geen offers wilden brengen aan de Romeinse goden en de keizer.',
        explanation: 'Daarom werden ze soms gestraft. Toch werden het er steeds meer.',
        value: true,
      },
      {
        type: 'mc',
        question: 'Hoe zorgde keizer Constantijn ervoor dat het christendom kon groeien?',
        explanation: 'In het jaar 313 kregen christenen vrijheid. Constantijn liet ook kerken bouwen.',
        answers: [
          'Hij gaf christenen de vrijheid om hun geloof te beleven',
          'Hij verbood de christenen',
          'Hij versloeg Hannibal',
          'Hij bouwde de limes',
        ],
      },
      {
        type: 'order',
        question: 'Zet in de juiste volgorde.',
        explanation: 'Van veel goden naar het christendom: zo veranderde het geloof in het Romeinse Rijk.',
        items: [
          'De Romeinen geloven in veel goden',
          'Jezus leeft en krijgt volgelingen',
          'Christenen worden soms vervolgd',
          'Constantijn geeft christenen vrijheid',
        ],
      },
    ],
  },
];
