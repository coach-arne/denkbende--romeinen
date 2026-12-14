/** Inline-HTML (alleen <b>, <br>, &nbsp;): vaste, vertrouwde inhoud uit src/data. */
export type RichString = string;

export type LessonIconName =
  'acro' | 'amph' | 'mask' | 'bolt' | 'house' | 'arch' | 'helmet' | 'volcano' | 'temple' | 'tab' | 'laurel';

export type Period = 'greek' | 'roman';

export type RightsGroup = {
  name: string;
  free: boolean;
  vote: boolean;
  may: string;
  must: string;
};

export type Block =
  | { kind: 'steps'; items: RichString[] }
  | { kind: 'list'; items: RichString[] }
  | { kind: 'columns'; columns: { title: string; items: RichString[] }[] }
  | { kind: 'groups'; groups: RightsGroup[] }
  | { kind: 'numerals'; items: { symbol: string; label: string }[]; greek?: boolean };

export type Card = {
  title: string;
  /** Eén alinea of meerdere alinea's. */
  text: RichString | RichString[];
  blocks?: Block[];
  /** "Weetje!"-kader onderaan. */
  fact?: RichString;
  /** Volledige voorleestekst, als die moet afwijken van de afgeleide tekst. */
  speech?: string;
  /** Voorleestekst voor de blokken, als die moet afwijken van de afgeleide tekst. */
  blocksSpeech?: string;
};

type QuestionBase = {
  question: string;
  explanation: string;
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
};
export type TrueFalseQuestion = QuestionBase & { type: 'tf'; value: boolean };
export type MatchQuestion = QuestionBase & { type: 'match'; pairs: [string, string][] };
export type OrderQuestion = QuestionBase & { type: 'order'; items: string[] };

export type Question = MultipleChoiceQuestion | TrueFalseQuestion | MatchQuestion | OrderQuestion;

export type Lesson = {
  id: string;
  label: string;
  title: string;
  pages: string;
  icon: LessonIconName;
  period: Period;
  /** Vragen worden gegenereerd in plaats van uit `questions` gehaald. */
  generated?: boolean;
  cards: Card[];
  questions?: Question[];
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

export type Progress = {
  /** Behaalde sterren per les- of toets-id. */
  stars: Record<string, number>;
  /** Munten. */
  coins: number;
  /** Geluid aan (1) of uit (0). */
  sound: 0 | 1;
};
