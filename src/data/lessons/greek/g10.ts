import type { Lesson } from '@/types/content';

export const g10Lesson: Lesson = {
  id: 'g10',
  label: 'Les 10',
  title: 'Hoe de oude Grieken bij ons nog verder leven',
  pages: 'blz. 24-26',
  icon: 'mask',
  period: 'greek',
  cards: [
    {
      title: 'Socrates, de filosoof',
      text: [
        '<b>Socrates</b> is een Griekse <b>filosoof</b>: iemand die nadenkt over het leven en zich afvraagt wat écht waar is. Socrates stelt heel veel <b>vragen</b>. Zijn ideeën: <b>denk zelf na</b>, <b>geloof niet zomaar alles</b>, en door vragen te stellen begrijp je het beter.',
        '<b>Vandaag nog:</b> We stellen vragen om na te gaan of iets echt waar is, bijvoorbeeld of een nieuwsbericht klopt.',
      ],
      goals: ['G10.1'],
    },
    {
      title: 'Hippocrates, de vader van de geneeskunde',
      text: [
        '<b>Hippocrates</b> is een Griekse <b>arts</b>. Hij heet "de vader van de <b>geneeskunde</b>". Zijn ideeën: ziektes komen <b>niet door magie</b> en zijn <b>geen straf van de goden</b>; <b>gezond leven</b> is belangrijk; en dokters moeten mensen <b>helpen</b>.',
        '<b>Vandaag nog:</b> Dokters moeten mensen helpen, op hygiëne letten en heel nauwkeurig werken.',
      ],
      goals: ['G10.1'],
    },
    {
      title: 'Archimedes, wetenschapper en uitvinder',
      text: [
        '<b>Archimedes</b> is een Griekse <b>wetenschapper</b>, <b>wiskundige</b> en <b>uitvinder</b>. Hij ontdekt waarom dingen <b>drijven of zinken</b> (de wet van Archimedes). Hij bedenkt de <b>schroef van Archimedes</b>, waarmee je <b>water omhoog</b> kunt pompen, en <b>katrollen</b> om zware dingen op te tillen.',
        '<b>Vandaag nog:</b> Schepen en machines gebruiken zijn ideeën nog altijd.',
      ],
      fact: 'Archimedes zou in bad "<b>Eureka!</b>" geroepen hebben: "Ik heb het gevonden!"',
      goals: ['G10.1'],
    },
    {
      title: 'Het Grieks theater',
      text: 'De Grieken zijn dol op toneel, muziek en dans. Hun <b>theaters</b> worden <b>tegen een heuvel</b> gebouwd, in een <b>halve cirkel</b>. Het publiek zit op <b>stenen bankjes</b>. Door die vorm kan iedereen goed <b>horen</b>. Toneelstukken worden gespeeld <b>ter ere van de goden</b>. Er zijn <b>tragedies</b> (droevige stukken) en <b>komedies</b> (grappige stukken). Alle rollen worden door <b>mannen</b> gespeeld.',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>het podium</b>: hoogstens 3 acteurs tegelijk, een beetje hoger',
            '<b>het orchestra</b>: het ronde stuk in het midden, waar het <b>koor</b> (12 tot 15 spelers) zingt en soms een stuk van het verhaal vertelt',
            '<b>het masker</b>: daaraan zie je welke rol iemand speelt; de mond is groot, zodat je de acteur ook achteraan hoort',
            '<b>de toegang</b>: een letter op je toegangsbewijs toont waar je moet zitten',
          ],
        },
      ],
      goals: ['G10.1'],
    },
    {
      title: 'Theater toen en nu',
      text: '',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Hetzelfde',
              items: [
                'een verhoogd podium met acteurs',
                'droevige en grappige stukken',
                'een toegangsbewijs dat zegt waar je zit',
              ],
            },
            {
              title: 'Anders',
              items: [
                'tegen een heuvel, in een halve cirkel',
                'stenen bankjes',
                'ter ere van de goden',
                'alleen mannen spelen',
                'een koor op het orchestra',
                'maskers',
              ],
            },
          ],
        },
      ],
      goals: ['G10.1'],
    },
    {
      title: 'De Olympische Spelen',
      text: 'De oude Grieken organiseren <b>om de vier jaar</b> de <b>Olympische Spelen</b> in <b>Olympia</b>. De eerste sport is een <b>hardloopwedstrijd</b>. Later komen er andere sporten bij: boksen, speerwerpen, verspringen, worstelen, discuswerpen en paardenrennen. De <b>winnaars</b> zijn helden. Ze krijgen een <b>krans van olijfbladeren</b> en linten om hun armen. Alleen <b>mannen</b> mogen meedoen.',
      fact: 'De sporters doen meestal mee <b>zonder kleren</b>, zodat ze vrij kunnen bewegen. Bij de <b>wapenloop</b> lopen ze juist met hun hele soldatenuitrusting aan.',
      goals: ['G10.1'],
    },
    {
      title: 'Olympische Spelen toen en nu',
      text: '<b>Waarom een Griekse uitvinding?</b> De oude Grieken organiseren de allereerste Olympische Spelen, in Olympia.',
      blocks: [
        {
          kind: 'columns',
          columns: [
            {
              title: 'Hetzelfde',
              items: ['om de vier jaar', 'verschillende sporten'],
            },
            {
              title: 'Anders',
              items: [
                'altijd in Olympia',
                'sporters zonder kleren',
                'een krans van olijfbladeren in plaats van een medaille',
                'alleen mannen',
                'getrouwde vrouwen mogen meestal niet eens kijken',
              ],
            },
          ],
        },
      ],
      fact: 'In 1896 begonnen de moderne Olympische Spelen, in Athene.',
      goals: ['G10.1'],
    },
    {
      title: 'Wat we nog gebruiken',
      text: 'Veel ideeën van de Grieken leven nog: <b>democratie</b>, <b>filosofie</b>, <b>wetenschap</b>, <b>wiskunde</b>, <b>geneeskunde</b>, <b>theater</b> en de <b>Olympische Spelen</b>.',
      goals: ['G10.1'],
    },
  ],
  questions: [
    {
      type: 'mc',
      question: 'Wat doet een filosoof?',
      answers: [
        'Hij denkt na over het leven en vraagt zich af wat echt waar is.',
        'Hij bouwt tempels.',
        'Hij geneest zieken.',
        'Hij wint de Olympische Spelen.',
      ],
      explanation: 'Socrates is een bekende Griekse filosoof.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question: 'Wie ben ik? "Ik stel heel veel vragen. Denk zelf na en geloof niet zomaar alles!"',
      answers: ['Socrates', 'Hippocrates', 'Archimedes', 'Solon'],
      mascot: true,
      explanation: 'Socrates zet mensen aan het denken door vragen te stellen.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question: 'Wie ben ik? "Ik ben arts. Ziekte is geen straf van de goden."',
      answers: ['Hippocrates', 'Socrates', 'Archimedes', 'Zeus'],
      mascot: true,
      explanation: 'Hippocrates is de vader van de geneeskunde.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question:
        'Wie ben ik? "Ik ontdek waarom dingen drijven of zinken, en ik bedenk een schroef om water op te pompen."',
      answers: ['Archimedes', 'Socrates', 'Hippocrates', 'Odysseus'],
      mascot: true,
      explanation: 'Archimedes is wetenschapper, wiskundige en uitvinder.',
      goal: 'G10.1',
    },
    {
      type: 'match',
      question: 'Hoe leven hun ideeën vandaag nog verder?',
      pairs: [
        ['Socrates', 'we stellen vragen om na te gaan of iets waar is'],
        ['Hippocrates', 'dokters moeten mensen helpen'],
        ['Archimedes', 'schepen en machines gebruiken zijn ideeën'],
      ],
      explanation: 'Hun ideeën zijn meer dan 2000 jaar oud.',
      goal: 'G10.1',
    },
    {
      type: 'tf',
      question: 'Volgens Hippocrates komen ziektes door magie.',
      value: false,
      explanation: 'Hippocrates zegt: ziekte is geen magie en geen straf van de goden.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question: 'Waarom heeft een Grieks theater een halfronde vorm?',
      answers: [
        'Zo kan iedereen goed horen wat er op het podium gezegd wordt.',
        'Zo past het in een tempel.',
        'Omdat de goden van cirkels houden.',
        'Zodat het niet regent.',
      ],
      explanation: 'Het theater wordt tegen een heuvel gebouwd, met stenen bankjes.',
      goal: 'G10.1',
    },
    {
      type: 'match',
      question: 'Wat hoort bij het Griekse theater?',
      pairs: [
        ['de tragedie', 'een droevig toneelstuk'],
        ['de komedie', 'een grappig toneelstuk'],
        ['het koor', 'zingt op het orchestra'],
        ['het masker', 'toont welke rol een acteur speelt'],
      ],
      explanation: 'Alle rollen worden door mannen gespeeld.',
      goal: 'G10.1',
    },
    {
      type: 'sort',
      question: 'Grieks theater en ons theater: wat is hetzelfde, wat is anders?',
      bins: ['hetzelfde', 'anders'],
      items: [
        ['een verhoogd podium met acteurs', 0],
        ['droevige en grappige stukken', 0],
        ['je hebt een toegangsbewijs', 0],
        ['alleen mannen spelen', 1],
        ['de acteurs dragen maskers', 1],
        ['gebouwd tegen een heuvel', 1],
        ['gespeeld ter ere van de goden', 1],
      ],
      explanation: 'Het Griekse theater lijkt al een beetje op het onze.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question: 'Waarom hebben de maskers een heel grote mond?',
      answers: [
        'zodat de mensen op de achterste banken de acteurs ook horen',
        'om veel te kunnen eten',
        'om de goden bang te maken',
        'omdat het mode is',
      ],
      explanation: 'Aan het masker zie je ook meteen welke rol iemand speelt.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question: 'Waar worden de Olympische Spelen in het oude Griekenland gehouden?',
      answers: ['in Olympia', 'op de Olympos', 'in Rome', 'in Sparta'],
      explanation: 'De goden wonen op de Olympos, maar de Spelen zijn in Olympia.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question: 'Wat krijgt een winnaar van de Olympische Spelen?',
      answers: ['een krans van olijfbladeren en linten', 'een gouden medaille', 'een auto', 'een zak geld'],
      explanation: 'De winnaars zijn helden.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question: 'Wat is de eerste sport op de Olympische Spelen?',
      answers: ['een hardloopwedstrijd', 'voetbal', 'zwemmen', 'tennis'],
      explanation: 'Later komen er boksen, speerwerpen, verspringen en worstelen bij.',
      goal: 'G10.1',
    },
    {
      type: 'sort',
      question: 'Olympische Spelen toen en nu: wat is hetzelfde, wat is anders?',
      bins: ['hetzelfde', 'anders'],
      items: [
        ['om de vier jaar', 0],
        ['verschillende sporten', 0],
        ['altijd in Olympia', 1],
        ['alleen mannen mogen meedoen', 1],
        ['een krans van olijfbladeren', 1],
      ],
      explanation: 'Bij ons doen vrouwen en mannen mee, en de winnaars krijgen een medaille.',
      goal: 'G10.1',
    },
    {
      type: 'tf',
      question: 'De Olympische Spelen zijn een Griekse uitvinding.',
      value: true,
      explanation: 'De oude Grieken hielden de eerste Olympische Spelen, in Olympia.',
      goal: 'G10.1',
    },
    {
      type: 'mc',
      question: 'Welk van deze dingen is GEEN idee van de oude Grieken?',
      answers: ['de computer', 'de democratie', 'de Olympische Spelen', 'het theater'],
      explanation:
        'Democratie, filosofie, wetenschap, wiskunde, geneeskunde, theater en de Olympische Spelen komen wel van de Grieken.',
      goal: 'G10.1',
    },
    {
      type: 'sort',
      question: 'Wat komt van de oude Grieken?',
      bins: ['Griekse uitvinding', 'niet van de Grieken'],
      items: [
        ['de democratie', 0],
        ['de filosofie', 0],
        ['de geneeskunde', 0],
        ['de Olympische Spelen', 0],
        ['de heirbaan', 1],
        ['het amfitheater', 1],
      ],
      explanation: 'Heirbanen en amfitheaters zijn Romeins.',
      goal: 'G10.1',
    },
  ],
  open: [
    {
      question: 'Noem een Griekse denker. Hoe leven zijn ideeën vandaag nog verder?',
      model:
        'Hippocrates: dokters moeten mensen helpen. Socrates: we stellen vragen om te weten of iets waar is. Archimedes: schepen en machines gebruiken zijn ideeën.',
      keys: ['Socrates', 'Hippocrates', 'Archimedes'],
      goal: 'G10.1',
    },
    {
      question: 'Noem een kenmerk van het Grieks theater en vergelijk met het theater van nu.',
      model:
        'Bij de Grieken spelen alleen mannen, met maskers, in een theater tegen een heuvel. Nu spelen mannen en vrouwen, meestal zonder maskers en binnen.',
      keys: ['mannen', 'maskers', 'heuvel'],
      goal: 'G10.1',
    },
    {
      question: 'Waarom zijn de Olympische Spelen een Griekse uitvinding?',
      model: 'De oude Grieken organiseren de eerste Olympische Spelen, om de vier jaar in Olympia.',
      keys: ['Grieken', 'Olympia', 'vier jaar'],
      goal: 'G10.1',
    },
  ],
};
