import type { GoalCode } from '@/types/content';

/** Een leerdoel uit de toetswijzer Wereld (blz. 70-71), in kindertaal. */
export type Goal = {
  code: Exclude<GoalCode, 'herhaling'>;
  /** Les waarin het doel wordt uitgelegd. */
  lessonId: string;
  /** "Ik kan …"- of "Ik weet …"-zin. */
  text: string;
};

export const GOALS: Goal[] = [
  {
    code: 'G3.1',
    lessonId: 'g3',
    text: 'Ik weet hoe stadstaten zoals Athene en Sparta ontstaan en bestuurd worden.',
  },
  { code: 'G3.2', lessonId: 'g3', text: 'Ik kan uitleggen wat democratie is.' },
  { code: 'G3.3', lessonId: 'g3', text: 'Ik kan uitleggen hoe de wetten van Solon tot democratie leiden.' },
  {
    code: 'G7.1',
    lessonId: 'g7',
    text: 'Ik weet welke rechten mannen, vrouwen, slaafgemaakten en vreemdelingen hadden.',
  },
  { code: 'G7.2', lessonId: 'g7', text: 'Ik kan vertellen hoe Griekse jongens en meisjes leefden.' },
  { code: 'G7.3', lessonId: 'g7', text: 'Ik weet wat het Griekse alfabet is.' },
  {
    code: 'G7.4',
    lessonId: 'g7',
    text: 'Ik kan uitleggen waarom de Grieken handel dreven met andere nederzettingen.',
  },
  {
    code: 'G10.1',
    lessonId: 'g10',
    text: 'Ik weet welke Griekse ideeën nog verder leven: democratie, filosofie, wetenschap, wiskunde, geneeskunde, theater en de Olympische Spelen.',
  },
  { code: 'G12.1', lessonId: 'g12', text: 'Ik weet dat er veel goden op de Olympos wonen.' },
  {
    code: 'G12.2',
    lessonId: 'g12',
    text: 'Ik kan uitleggen dat geloof leidt tot tempels en verhalen over goden en helden.',
  },
  { code: 'G12.3', lessonId: 'g12', text: 'Ik kan geschreven en ongeschreven bronnen herkennen.' },
  { code: 'G12.4', lessonId: 'g12', text: 'Ik weet wat een archeoloog en een historicus doen.' },
  { code: 'R15.1', lessonId: 'l15', text: 'Ik kan vertellen hoe Rome groeit van stadstaat tot wereldrijk.' },
  { code: 'R15.2', lessonId: 'l15', text: 'Ik kan vertellen hoe Romeinen wonen en hoe een kind leeft.' },
  {
    code: 'R18.1',
    lessonId: 'l18',
    text: 'Ik weet dat niet iedereen dezelfde rechten had: dat is een standenmaatschappij.',
  },
  { code: 'R18.2', lessonId: 'l17', text: 'Ik kan uitleggen waarom Cornelia Africana bijzonder is.' },
  {
    code: 'R18.3',
    lessonId: 'l18',
    text: 'Ik kan uitleggen hoe het werk van slaafgemaakten het rijk groter en sterker maakt.',
  },
  { code: 'R18.4', lessonId: 'l18', text: 'Ik kan uitleggen waarom landbouw zo belangrijk is.' },
  {
    code: 'R18.5',
    lessonId: 'l18',
    text: 'Ik ken Romeinse bouwwerken, ideeën en uitvindingen: wegen, bruggen, beton, geld en Romeinse cijfers.',
  },
  { code: 'R20.1', lessonId: 'l20', text: 'Ik kan uitleggen hoe de Romeinen veroveren met een sterk leger.' },
  { code: 'R20.2', lessonId: 'l20', text: 'Ik kan vertellen hoe Rome wint van Carthago en Hannibal.' },
  { code: 'R20.3', lessonId: 'l20', text: 'Ik weet hoe Julius Caesar Gallië verovert.' },
  { code: 'R20.4', lessonId: 'l20', text: 'Ik weet dat Augustus de eerste keizer is.' },
  { code: 'R20.5', lessonId: 'l20', text: 'Ik kan uitleggen wat de Pax Romana is.' },
  {
    code: 'R20.6',
    lessonId: 'l20',
    text: 'Ik kan uitleggen waarom de limes ontstaan door de strijd met de Germanen.',
  },
  {
    code: 'R20.7',
    lessonId: 'l20',
    text: 'Ik weet hoe de Romeinen overwonnen volkeren aanmoedigen om bij het rijk te horen.',
  },
  { code: 'R26.1', lessonId: 'l26', text: 'Ik kan vertellen hoe Pompeï onder vulkanische as bedolven werd.' },
  {
    code: 'R26.2',
    lessonId: 'l26',
    text: 'Ik kan uitleggen wat bronnen uit Pompeï vertellen over het dagelijks leven.',
  },
  { code: 'R29.1', lessonId: 'l29', text: 'Ik weet dat de Romeinen eerst veel goden vereren.' },
  { code: 'R29.2', lessonId: 'l29', text: 'Ik kan vertellen hoe het christendom ontstaat en groeit.' },
];

export const GOAL_CODES: GoalCode[] = GOALS.map((g) => g.code);
