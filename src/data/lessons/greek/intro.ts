import type { Lesson } from '@/types/content';

export const introLesson: Lesson = {
  id: 'intro',
  label: 'Les 1',
  title: 'De oudheid in de tijd',
  pages: 'blz. 2-3',
  icon: 'tab',
  period: 'greek',
  supporting: true,
  cards: [
    {
      title: 'De grote tijdlijn',
      text: 'De geschiedenis delen we op in <b>periodes</b>. Van oud naar nieuw: de <b>prehistorie</b>, de <b>oudheid</b>, de <b>middeleeuwen</b>, de <b>moderne tijd</b> en de <b>hedendaagse tijd</b> (nu). De oude Grieken en de Romeinen leven in <b>de oudheid</b>. In die periode leven ook de Egyptenaren met hun piramiden.',
      blocks: [
        {
          kind: 'steps',
          items: ['prehistorie', 'oudheid', 'middeleeuwen', 'moderne tijd', 'hedendaagse tijd'],
        },
      ],
    },
    {
      title: 'Eerst de Grieken, dan de Romeinen',
      text: 'Eerst zijn de <b>oude Grieken</b> heel belangrijk. Ongeveer 2500 jaar geleden zijn ze op hun hoogtepunt. Daarna worden de <b>Romeinen</b> het machtigste volk, ongeveer 2000 jaar geleden. De Romeinen nemen veel over van de Grieken, zoals hun goden.',
    },
  ],
  questions: [
    {
      type: 'order',
      question: 'Zet de periodes in de juiste volgorde, van oud naar nieuw.',
      items: ['de prehistorie', 'de oudheid', 'de middeleeuwen', 'de moderne tijd', 'de hedendaagse tijd'],
      explanation: 'De Grieken en Romeinen leven in de oudheid.',
      goal: 'G3.1',
    },
    {
      type: 'mc',
      question: 'In welke periode leven de oude Grieken en de Romeinen?',
      answers: ['in de oudheid', 'in de prehistorie', 'in de middeleeuwen', 'in de hedendaagse tijd'],
      explanation: 'De oudheid is de periode van de Egyptenaren, de Grieken en de Romeinen.',
      goal: 'G3.1',
    },
  ],
};
