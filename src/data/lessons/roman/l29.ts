import type { Lesson } from '@/types/content';

export const l29Lesson: Lesson = {
  id: 'l29',
  label: 'Les 29',
  title: 'De Romeinen en het christendom',
  pages: 'blz. 59-61',
  icon: 'temple',
  period: 'roman',
  cards: [
    {
      title: 'Veel goden en de keizer',
      text: [
        'Eerst geloven de Romeinen in <b>veel goden</b> (zie de godentabel van les 19). Wie in het Romeinse Rijk woont:',
        'De Romeinen geloven ook dat keizers na hun dood goden worden.',
      ],
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>mag</b> geloven in zijn <b>eigen goden</b>',
            '<b>moet</b> geloven dat de <b>Romeinse keizer</b> een <b>god</b> is',
          ],
        },
      ],
      goals: ['R29.1'],
    },
    {
      title: 'Het verhaal van Jezus van Nazareth',
      text: 'Ongeveer <b>2000 jaar geleden</b> wordt in <b>Bethlehem</b> een jongen geboren: <b>Jezus</b>. Later woont hij in <b>Nazareth</b>, daarom heet hij <b>Jezus van Nazareth</b>. Als volwassene trekt hij rond en praat hij met mensen. Hij vertelt dat mensen <b>goed en lief</b> voor elkaar moeten zijn, elkaar moeten <b>helpen</b> en <b>vergeven</b>. Hij vertelt ook over het <b>rijk van God</b>. Zijn vrienden die hem overal volgen, heten zijn <b>leerlingen</b>.',
      goals: ['R29.2'],
    },
    {
      title: 'Voorstanders en tegenstanders',
      text: 'Op een dag maakt Jezus ruzie in de tempel van <b>Jeruzalem</b>. De leiders laten hem gevangennemen. De Romeinse leider <b>Pilatus</b> laat hem <b>kruisigen</b>. Na zijn dood vertellen zijn leerlingen iets heel bijzonders: ze zeggen dat <b>Jezus weer leeft</b>.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Voorstanders',
              items: [
                'de mensen die Jezus volgen',
                'Ze luisteren graag naar zijn verhalen, omdat die <b>hoop</b> geven',
              ],
            },
            {
              title: 'Tegenstanders',
              items: [
                'de <b>Joodse en Romeinse leiders</b> van de streek',
                'Ze vinden hem <b>gevaarlijk</b>, omdat hij zegt dat er maar <b>één God</b> is',
              ],
            },
          ],
        },
      ],
      goals: ['R29.2'],
    },
    {
      title: 'Het christendom groeit',
      text: 'Waarom laten de Romeinse keizers christenen oppakken? Christenen geloven <b>niet</b> dat de keizer een god is. Ze geloven in <b>één God</b>.',
      blocks: [
        {
          kind: 'steps',
          items: [
            'De verhalen van Jezus worden in veel landen verteld',
            'christenen worden gestraft, gevangengezet of zelfs gedood',
            'toch horen steeds meer mensen bij de christenen',
          ],
        },
      ],
      goals: ['R29.2'],
    },
    {
      title: 'De droom van keizer Constantijn',
      text: 'Ongeveer <b>300 jaar</b> na Jezus is het Romeinse Rijk niet meer zo sterk. Er zijn veel ruzies, soms zelfs <b>vier keizers tegelijk</b>. De <b>Germanen</b> steken de grenzen over. Keizer <b>Constantijn</b> wil weer één sterk rijk. Voor een grote veldslag heeft hij een <b>droom</b>: engelen zeggen dat zijn soldaten het teken van Jezus Christus op hun <b>schilden</b> moeten tekenen. Constantijn laat een <b>kruis</b> op de schilden zetten, en hij <b>wint</b>.',
      goals: ['R29.2'],
    },
    {
      title: 'Twee grote veranderingen',
      text: [
        'Als dank wordt Constantijn <b>zelf christen</b>. Daarna:',
        'Daarna <b>groeit</b> het christendom snel.',
      ],
      blocks: [
        {
          kind: 'list',
          items: [
            'Hij <b>laat het christendom toe</b>: christenen worden niet meer gedood.',
            '<b>Iedereen mag zelf kiezen</b> in welke god hij gelooft.',
          ],
        },
      ],
      fact: 'Dit gebeurt in het jaar 313.',
      goals: ['R29.2'],
    },
    {
      title: 'Hoe tellen we de jaren?',
      text: [
        'In de middeleeuwen maakt de monnik <b>Dionysius Exiguus</b> een kalender. Hij kiest de <b>geboorte van Jezus</b> als <b>jaar 1</b>. Zo tellen we nog altijd:',
        'Nu leven we in het jaar 2026 (o.t.).',
      ],
      blocks: [
        {
          kind: 'list',
          items: [
            'alle jaren <b>vóór</b> jaar 1: <b>voor onze tijd(rekening)</b>, kort <b>v.o.t.</b>',
            'vanaf jaar 1 tot nu: <b>onze tijd(rekening)</b>, kort <b>o.t.</b>',
          ],
        },
        {
          kind: 'columns',
          columns: [
            {
              title: 'Voor onze tijd',
              items: ['de piramiden van Egypte', 'het paard van Troje'],
            },
            {
              title: 'Onze tijd',
              items: ['de groei van het christendom', 'de eerste maanlanding'],
            },
          ],
        },
      ],
      goals: ['R29.2'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Waarin geloven de Romeinen eerst?',
      answers: ['in veel goden', 'in één God', 'in geen enkele god', 'alleen in de zon'],
      explanation: 'Ze vereren goden zoals Jupiter, Mars en Venus.',
      goal: 'R29.1',
    },
    {
      type: 'sort',
      question: 'Wat mag en wat moet je in het Romeinse Rijk?',
      bins: ['je mag', 'je moet'],
      items: [
        ['geloven in je eigen goden', 0],
        ['geloven dat de keizer een god is', 1],
      ],
      explanation: 'Daarom komen de christenen in de problemen.',
      goal: 'R29.1',
    },
    {
      type: 'mc',
      question: 'Waar wordt Jezus geboren?',
      answers: ['in Bethlehem', 'in Rome', 'in Athene', 'in Pompeï'],
      explanation: 'Later woont hij in Nazareth.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Waarom noemen we hem Jezus van Nazareth?',
      answers: [
        'omdat hij later in de stad Nazareth woont',
        'omdat hij er koning is',
        'omdat hij er een tempel bouwt',
        'omdat het een god is',
      ],
      explanation: 'Hij wordt geboren in Bethlehem.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Wat vertelt Jezus aan de mensen?',
      answers: [
        'dat ze goed en lief voor elkaar moeten zijn, elkaar moeten helpen en vergeven',
        'dat ze veel oorlog moeten voeren',
        'dat de keizer een god is',
        'dat ze naar het badhuis moeten',
      ],
      explanation: 'Hij vertelt ook over het rijk van God.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Hoe noemen we de vrienden van Jezus die hem overal volgen?',
      answers: ['zijn leerlingen', 'zijn soldaten', 'zijn slaafgemaakten', 'zijn gladiatoren'],
      explanation: 'Zij vertellen later zijn verhalen verder.',
      goal: 'R29.2',
    },
    {
      type: 'sort',
      question: 'Voorstander of tegenstander van Jezus?',
      bins: ['voorstander', 'tegenstander'],
      items: [
        ['de mensen die naar zijn verhalen luisteren', 0],
        ['zijn leerlingen', 0],
        ['de Joodse en Romeinse leiders van de streek', 1],
      ],
      explanation: 'De leiders vinden hem gevaarlijk.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Waarom vinden de leiders Jezus gevaarlijk?',
      answers: [
        'Hij zegt dat er maar één God is.',
        'Hij wil keizer worden.',
        'Hij steelt graan.',
        'Hij spreekt geen Latijn.',
      ],
      explanation: 'De Romeinen geloven in veel goden, en in de keizer als god.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Welke Romeinse leider laat Jezus kruisigen?',
      answers: ['Pilatus', 'Augustus', 'Constantijn', 'Julius Caesar'],
      explanation: 'Na zijn dood zeggen zijn leerlingen dat Jezus weer leeft.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Waarom laten Romeinse keizers christenen oppakken?',
      answers: [
        'Christenen geloven niet dat de keizer een god is; ze geloven in één God.',
        'Christenen betalen geen belasting.',
        'Christenen zijn allemaal soldaten.',
        'Christenen wonen in Gallië.',
      ],
      explanation: 'Toch worden het er steeds meer.',
      goal: 'R29.2',
    },
    {
      type: 'order',
      question: 'Hoe groeit het christendom? Zet in volgorde.',
      items: [
        'Jezus trekt rond en vertelt over God.',
        'Zijn leerlingen vertellen zijn verhalen in veel landen.',
        'Christenen worden gestraft en gevangengezet.',
        'Keizer Constantijn wordt christen en laat het christendom toe.',
        'Het christendom groeit snel.',
      ],
      explanation: 'Van een kleine groep tot een groot geloof.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Wat moet er volgens de droom van Constantijn op de schilden van zijn soldaten?',
      answers: [
        'het teken van Jezus Christus, een kruis',
        'een adelaar',
        'een olifant',
        'een bliksem van Jupiter',
      ],
      explanation: 'Constantijn wint daarna de grote veldslag.',
      goal: 'R29.2',
    },
    {
      type: 'sort',
      question: 'Wat verandert er onder keizer Constantijn?',
      bins: ['klopt', 'klopt niet'],
      items: [
        ['Constantijn wordt zelf christen.', 0],
        ['Christenen worden niet meer gedood.', 0],
        ['Iedereen mag zelf kiezen in welke god hij gelooft.', 0],
        ['Iedereen moet in Jupiter geloven.', 1],
      ],
      explanation: 'Daarna groeit het christendom snel.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question:
        'Wie ben ik? "Ik ben een Romeinse keizer. Na een droom laat ik het christendom toe, en ik word zelf christen."',
      answers: ['Constantijn', 'Augustus', 'Julius Caesar', 'Pilatus'],
      mascot: true,
      explanation: 'Constantijn wil weer één groot en sterk Romeins Rijk.',
      goal: 'R29.2',
    },
    {
      type: 'sort',
      question: 'Voor onze tijd of onze tijd?',
      bins: ['voor onze tijd', 'onze tijd'],
      items: [
        ['de piramiden van het oude Egypte', 0],
        ['het paard van Troje', 0],
        ['Julius Caesar wordt vermoord (44)', 0],
        ['de Vesuvius barst uit (79)', 1],
        ['de groei van het christendom', 1],
        ['de eerste maanlanding', 1],
      ],
      look: 'timeline',
      explanation: 'Jaar 1 is de geboorte van Jezus.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Welk moment kiest Dionysius Exiguus als jaar 1?',
      answers: [
        'de geboorte van Jezus',
        'de bouw van Rome',
        'de eerste Olympische Spelen',
        'de uitbarsting van de Vesuvius',
      ],
      explanation: 'Zo tellen we de jaren nog altijd.',
      goal: 'R29.2',
    },
    {
      type: 'mc',
      question: 'Wat betekent "v.o.t."?',
      answers: ['voor onze tijd(rekening)', 'volgens oude teksten', 'van oude tempels', 'vandaag ook toen'],
      explanation: 'Alle jaren vóór jaar 1 zijn "voor onze tijd".',
      goal: 'R29.2',
    },
  ],
  open: [
    {
      question:
        'Maak een schema over het geloof van de Romeinen: veel goden en de keizer → het christendom ontstaat → het christendom verspreidt zich.',
      model:
        'Eerst geloven de Romeinen in veel goden en in de keizer als god. Dan vertelt Jezus over één God; zijn leerlingen vertellen zijn verhalen verder. Christenen worden eerst gestraft, maar Constantijn laat het christendom toe. Daarna groeit het snel.',
      keys: ['veel goden', 'keizer', 'Jezus', 'leerlingen', 'Constantijn', 'groeit'],
      goal: 'R29.2',
    },
    {
      question: 'Leg in je eigen woorden uit wie Jezus Christus is.',
      model:
        'Jezus wordt ongeveer 2000 jaar geleden geboren in Bethlehem en woont in Nazareth. Hij vertelt dat mensen goed voor elkaar moeten zijn en over één God. Het christendom is gebaseerd op zijn ideeën.',
      keys: ['Bethlehem', 'Nazareth', 'goed voor elkaar', 'één God', 'christendom'],
      goal: 'R29.2',
    },
    {
      question: 'Waarom zorgt keizer Constantijn ervoor dat het christendom kan groeien?',
      model:
        'Constantijn wordt zelf christen. Hij zorgt ervoor dat christenen niet meer gedood worden en dat iedereen mag kiezen in welke god hij gelooft.',
      keys: ['christen', 'niet meer gedood', 'zelf kiezen'],
      goal: 'R29.2',
    },
  ],
};
