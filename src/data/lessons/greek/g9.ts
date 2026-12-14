import type { Lesson } from '@/types/content';

export const g9Lesson: Lesson = {
  id: 'g9',
  label: 'Les 9',
  title: 'Het houten paard',
  pages: 'blz. 20-23',
  icon: 'helmet',
  period: 'greek',
  supporting: true,
  cards: [
    {
      title: 'Wie is wie?',
      text: '',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>Odysseus</b>: koning van <b>Ithaka</b>, slim',
            '<b>Menelaos</b>: koning van <b>Sparta</b>',
            '<b>Helena</b>: koningin van Sparta',
            '<b>Paris</b>: prins van <b>Troje</b>',
            '<b>Sinon</b>: een Griekse soldaat',
          ],
        },
      ],
    },
    {
      title: 'Een slim plan',
      text: 'Helena en Paris worden verliefd en vluchten naar <b>Troje</b>. De Grieken vallen Troje <b>tien jaar</b> aan, maar ze raken de stad niet binnen. Dan bedenkt <b>Odysseus</b> een plan. De soldaten bouwen een groot <b>houten paard</b>. Odysseus en een paar soldaten <b>verstoppen zich</b> erin. De andere Grieken doen alsof ze wegvaren.',
    },
    {
      title: 'Een "geschenk"',
      text: '<b>Sinon</b> blijft achter. Hij liegt tegen de Trojanen: "Het paard is een <b>geschenk</b> voor de godin Athena." De Trojanen trekken het paard <b>de stad in</b> en vieren feest. \'s Nachts tikt Sinon drie keer op de poot van het paard. De soldaten sluipen naar buiten en <b>openen de poorten</b>. Het Griekse leger stormt binnen en verovert Troje. Menelaos neemt Helena mee terug naar Griekenland.',
      fact: 'Daarom zeggen we nog altijd: <b>"Pas op voor een Trojaans paard"</b>: iets wat er mooi uitziet, maar gevaarlijk is.',
    },
  ],
  questions: [
    {
      type: 'order',
      question: 'Zet het verhaal in de juiste volgorde.',
      items: [
        'Helena en Paris worden verliefd en vluchten naar Troje.',
        'De Grieken vallen Troje tien jaar lang aan.',
        'Odysseus bedenkt een plan en laat een houten paard bouwen.',
        'De Grieken verstoppen soldaten in het paard en doen alsof ze vertrekken.',
        'De Trojanen brengen het paard de stad in.',
        "De soldaten sluipen 's nachts uit het paard en openen de poorten.",
        'De Grieken veroveren en verwoesten de stad.',
        'Menelaos neemt Helena mee terug naar Griekenland.',
      ],
      explanation: 'Zo verovert de list van Odysseus Troje.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Wie bedenkt het plan van het houten paard?',
      answers: ['Odysseus', 'Paris', 'Menelaos', 'Theseus'],
      explanation: 'Odysseus is de slimme koning van Ithaka.',
      goal: 'G12.2',
    },
    {
      type: 'mc',
      question: 'Wat zegt Sinon over het paard?',
      answers: [
        'dat het een geschenk is voor de godin Athena',
        'dat het een gewoon speelgoedpaard is',
        'dat er soldaten in zitten',
        'dat het van de Romeinen komt',
      ],
      explanation: 'Sinon liegt, zodat de Trojanen het paard binnenhalen.',
      goal: 'G12.2',
    },
    {
      type: 'cause',
      question: 'Oorzaak en gevolg',
      pairs: [
        ['De Trojanen denken dat de oorlog voorbij is.', 'Ze vieren feest.'],
        ['De wachters aan de poort slapen diep.', 'De soldaten sluipen ongezien uit het paard.'],
        ['De Griekse soldaten openen de poorten.', 'Het Griekse leger stormt de stad binnen.'],
      ],
      explanation: 'Het plan lukt in stappen.',
      goal: 'G12.2',
    },
    {
      type: 'match',
      question: 'Wat betekent het woord?',
      pairs: [
        ['de legerdivisie', 'een grote groep soldaten die samen vechten'],
        ['het gevaarte', 'iets heel groots en indrukwekkends'],
        ['wantrouwig', 'iemand niet helemaal geloven'],
        ['de aanvoerder', 'de leider van een groep'],
        ['plunderen', 'spullen stelen tijdens een oorlog'],
      ],
      explanation: 'Die woorden staan in het verhaal.',
      goal: 'G12.2',
    },
    {
      type: 'match',
      question: 'Wie is wie?',
      pairs: [
        ['Odysseus', 'koning van Ithaka'],
        ['Menelaos', 'koning van Sparta'],
        ['Paris', 'prins van Troje'],
        ['Helena', 'koningin van Sparta'],
      ],
      explanation: 'Troje ligt in het huidige Turkije.',
      goal: 'G12.2',
      extra: true,
    },
  ],
};
