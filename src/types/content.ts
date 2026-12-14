/** Inline-HTML (alleen <b>, <br>, &nbsp;): vaste, vertrouwde inhoud uit src/data. */
export type RichString = string;

export type LessonIconName =
  'acro' | 'amph' | 'mask' | 'bolt' | 'house' | 'arch' | 'helmet' | 'volcano' | 'temple' | 'tab' | 'laurel';

export type Period = 'greek' | 'roman' | 'review';

/** Leerdoelcodes uit de toetswijzer Wereld (blz. 70-71), plus 'herhaling' voor losse herhalingsvragen. */
export type GoalCode =
  | 'G3.1'
  | 'G3.2'
  | 'G3.3'
  | 'G7.1'
  | 'G7.2'
  | 'G7.3'
  | 'G7.4'
  | 'G10.1'
  | 'G12.1'
  | 'G12.2'
  | 'G12.3'
  | 'G12.4'
  | 'R15.1'
  | 'R15.2'
  | 'R18.1'
  | 'R18.2'
  | 'R18.3'
  | 'R18.4'
  | 'R18.5'
  | 'R20.1'
  | 'R20.2'
  | 'R20.3'
  | 'R20.4'
  | 'R20.5'
  | 'R20.6'
  | 'R20.7'
  | 'R26.1'
  | 'R26.2'
  | 'R29.1'
  | 'R29.2'
  | 'herhaling';

export type RightsGroup = {
  name: string;
  free: boolean;
  /** Niet elke leerkaart toont het stemrecht. */
  vote?: boolean;
  may: string;
  must: string;
};

export type Block =
  | { kind: 'steps'; items: RichString[] }
  | { kind: 'list'; items: RichString[] }
  | { kind: 'columns'; columns: { title: string; items: RichString[] }[] }
  | { kind: 'groups'; groups: RightsGroup[] }
  | { kind: 'table'; headers: string[]; rows: RichString[][] }
  | { kind: 'numerals'; items: { symbol: string; label: string }[]; greek?: boolean };

export type Card = {
  title: string;
  /** Eén alinea of meerdere alinea's. Mag leeg zijn als het kaartje alleen blokken heeft. */
  text: RichString | RichString[];
  blocks?: Block[];
  /** "Weetje!"-kader onderaan. */
  fact?: RichString;
  /** Leerdoelen die op dit kaartje aan bod komen. */
  goals?: GoalCode[];
  /** Volledige voorleestekst, als die moet afwijken van de afgeleide tekst. */
  speech?: string;
  /** Voorleestekst voor de blokken, als die moet afwijken van de afgeleide tekst. */
  blocksSpeech?: string;
};

type QuestionBase = {
  question: string;
  explanation: string;
  /** Leerdoel waartoe de vraag hoort. */
  goal: GoalCode;
  /** Klopt historisch, maar staat niet in het werkboek: nooit in een grote toets. */
  extra?: boolean;
  /** Les-id waartoe de vraag hoort (voor het overzicht per les bij toetsen). */
  lessonId?: string;
  /** Voorleesversie van de vraag, als die moet afwijken. */
  speech?: string;
  /** Voorleesversie van het antwoord, als die moet afwijken. */
  spokenFeedback?: string;
  /** Toon de antwoorden in Romeinse letters (Cinzel). */
  roman?: boolean;
};

export type MultipleChoiceQuestion = QuestionBase & {
  type: 'mc';
  /** Het eerste antwoord is het juiste; de volgorde wordt bij tonen geschud. */
  answers: string[];
  /** "Wie ben ik?": de mascotte stelt de vraag. */
  mascot?: boolean;
};
export type TrueFalseQuestion = QuestionBase & { type: 'tf'; value: boolean };
export type MatchQuestion = QuestionBase & { type: 'match'; pairs: [string, string][] };
export type OrderQuestion = QuestionBase & { type: 'order'; items: string[] };

/** Kaartjes in bakjes leggen. `timeline` toont twee bakjes als tijdlijn rond jaar 1. */
export type SortQuestion = QuestionBase & {
  type: 'sort';
  bins: string[];
  /** [kaartje, index van het juiste bakje] */
  items: [string, number][];
  look?: 'bins' | 'timeline';
};

/** Piramide van macht: `items` staan van boven (veel rechten) naar onder (geen rechten). */
export type PyramidQuestion = QuestionBase & {
  type: 'pyramid';
  items: string[];
  top: string;
  bottom: string;
};

/** Oorzaak en gevolg. Met één paar en `options` wordt het een meerkeuzevraag (eerste optie = juist). */
export type CauseQuestion = QuestionBase & {
  type: 'cause';
  pairs: [string, string][];
  options?: string[];
};

export type Group3Question = QuestionBase & { type: 'group3'; words: string[]; groups: string[][] };

/** Bron-detective: eerst geschreven of ongeschreven, dan wat de bron bewijst (eerste = juist). */
export type SourceQuestion = QuestionBase & {
  type: 'source';
  kind: 'geschreven' | 'ongeschreven';
  /** Zet op false om stap 1 over te slaan. */
  askKind?: boolean;
  proves: string[];
};

/** Zin aanvullen: `text` heeft vakjes {0}, {1}, … */
export type ClozeQuestion = QuestionBase & {
  type: 'cloze';
  text: string;
  bank: string[];
  answers: string[];
};

/** Meerkeuze met meer dan één juist antwoord: de eerste `n` antwoorden zijn juist. */
export type MultiQuestion = QuestionBase & { type: 'multi'; answers: string[]; n: number };

export type FicheField = { label: string; question: string; answers: string[] };
/** Infofiche van een god: vier kleine meerkeuzevragen (eerste antwoord = juist). */
export type FicheQuestion = QuestionBase & { type: 'fiche'; god: string; fields: FicheField[] };

export type Question =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | MatchQuestion
  | OrderQuestion
  | SortQuestion
  | PyramidQuestion
  | CauseQuestion
  | Group3Question
  | SourceQuestion
  | ClozeQuestion
  | MultiQuestion
  | FicheQuestion;

export type QuestionType = Question['type'];

/** Open oefenvraag ("Leg uit …"): geen score, het kind kijkt zelf na. */
export type OpenPrompt = {
  question: string;
  model: string;
  /** Kernwoorden om aan te vinken; leeg als er geen fout antwoord bestaat. */
  keys: string[];
  goal: GoalCode;
};

export type Lesson = {
  id: string;
  label: string;
  title: string;
  pages: string;
  icon: LessonIconName;
  period: Period;
  /** Ondersteunende les (taalles of herhaling): krijgt het label "extra oefening". */
  supporting?: boolean;
  /** Vragen worden gegenereerd in plaats van uit `questions` gehaald. */
  generated?: boolean;
  cards: Card[];
  questions?: Question[];
  open?: OpenPrompt[];
};

export type Exam = {
  id: string;
  label: string;
  title: string;
  pages: string;
  icon: LessonIconName;
  make: () => Question[];
};

export type Stars = 0 | 1 | 2 | 3;

/** Zelfcontrole per leerdoel: 0 nog niet, 1 een beetje, 2 ja! */
export type SelfCheckLevel = 0 | 1 | 2;
export type SelfCheck = Partial<Record<GoalCode, SelfCheckLevel>>;

export type NumeralLevel = 1 | 2 | 3;

export type Progress = {
  /** Behaalde sterren per les- of toets-id. */
  stars: Record<string, number>;
  /** Munten. */
  coins: number;
  /** Geluid aan (1) of uit (0). */
  sound: 0 | 1;
  /** "Ken of kan ik het?": hoe goed het kind elk leerdoel kent. */
  selfCheck: SelfCheck;
  /** Gekozen niveau van het cijferspel. */
  numeralLevel: NumeralLevel;
};
