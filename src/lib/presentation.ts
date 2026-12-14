import type {
  CauseQuestion,
  MultiQuestion,
  MultipleChoiceQuestion,
  Question,
  SourceQuestion,
  TrueFalseQuestion,
} from '@/types/content';
import { shuffle, shuffledIndexes } from './random';
import { spellOut } from './text';

export type ChoiceOption = { label: string; correct: boolean };

/** Hoeveel groepen een groepeervraag tegelijk toont (3 x 3 tegels past op een smal scherm). */
export const GROUPS_PER_QUESTION = 3;

/** Hoe een vraag op het scherm staat: de (geschudde) volgorde die de leerling te zien krijgt. */
export type Presentation =
  | { type: 'choice'; options: ChoiceOption[] }
  | { type: 'match'; left: number[]; right: number[] }
  | { type: 'order'; pool: number[] }
  | { type: 'sort'; pool: number[] }
  | { type: 'pyramid'; pool: number[] }
  | { type: 'group3'; groups: string[][]; tiles: string[] }
  | { type: 'source'; options: ChoiceOption[] }
  | { type: 'cloze'; bank: string[] }
  | { type: 'multi'; options: ChoiceOption[] }
  | { type: 'fiche'; fields: ChoiceOption[][] };

/** Eerste antwoord is juist; de rest zijn afleiders. Alles wordt geschud. */
const firstIsCorrect = (answers: readonly string[]): ChoiceOption[] =>
  shuffle(answers.map((label, i) => ({ label, correct: i === 0 })));

/** Antwoordknoppen in willekeurige volgorde (waar/niet waar blijft altijd in dezelfde volgorde). */
export const createChoiceOptions = (
  q: MultipleChoiceQuestion | TrueFalseQuestion | (CauseQuestion & { options: string[] }),
): ChoiceOption[] =>
  q.type === 'tf'
    ? [
        { label: 'Waar', correct: q.value },
        { label: 'Niet waar', correct: !q.value },
      ]
    : firstIsCorrect(q.type === 'cause' ? q.options : q.answers);

export const createMultiOptions = (q: MultiQuestion): ChoiceOption[] =>
  shuffle(q.answers.map((label, i) => ({ label, correct: i < q.n })));

export const createSourceOptions = (q: SourceQuestion): ChoiceOption[] => firstIsCorrect(q.proves);

/** Een willekeurige volgorde, bij meer dan één item nooit meteen de goede. */
export const shuffledNonTrivial = (length: number): number[] => {
  let order = shuffledIndexes(length);
  while (length > 1 && order.every((value, position) => value === position)) {
    order = shuffledIndexes(length);
  }
  return order;
};

const hasOptions = (q: CauseQuestion): q is CauseQuestion & { options: string[] } =>
  q.pairs.length === 1 && (q.options?.length ?? 0) > 1;

export const createPresentation = (q: Question): Presentation => {
  switch (q.type) {
    case 'mc':
    case 'tf':
      return { type: 'choice', options: createChoiceOptions(q) };
    case 'cause':
      return hasOptions(q)
        ? { type: 'choice', options: createChoiceOptions(q) }
        : { type: 'match', left: shuffledIndexes(q.pairs.length), right: shuffledIndexes(q.pairs.length) };
    case 'match':
      return { type: 'match', left: shuffledIndexes(q.pairs.length), right: shuffledIndexes(q.pairs.length) };
    case 'order':
      return { type: 'order', pool: shuffledNonTrivial(q.items.length) };
    case 'pyramid':
      return { type: 'pyramid', pool: shuffledNonTrivial(q.items.length) };
    case 'sort':
      return { type: 'sort', pool: shuffledIndexes(q.items.length) };
    case 'group3': {
      const groups = shuffle(q.groups).slice(0, GROUPS_PER_QUESTION);
      return { type: 'group3', groups, tiles: shuffle(groups.flat()) };
    }
    case 'source':
      return { type: 'source', options: createSourceOptions(q) };
    case 'cloze':
      return { type: 'cloze', bank: shuffle(q.bank) };
    case 'multi':
      return { type: 'multi', options: createMultiOptions(q) };
    case 'fiche':
      return { type: 'fiche', fields: q.fields.map((f) => firstIsCorrect(f.answers)) };
  }
};

const joinOptions = (options: readonly ChoiceOption[], roman = false): string =>
  options.map((o) => (roman ? spellOut(o.label) : o.label)).join('. Of: ');

/** Wat er bij een vraag wordt voorgelezen: de vraag plus de mogelijkheden zoals ze op het scherm staan. */
export const questionSpeech = (q: Question, presentation: Presentation): string => {
  const base = q.speech ?? q.question;
  switch (presentation.type) {
    case 'match':
      if (q.type === 'match' || q.type === 'cause') {
        return `${base} ${presentation.left.map((i) => q.pairs[i]?.[0]).join(', ')}. En: ${presentation.right
          .map((i) => q.pairs[i]?.[1])
          .join(', ')}.`;
      }
      return base;
    case 'order':
    case 'pyramid':
      return q.type === 'order' || q.type === 'pyramid'
        ? `${base} ${presentation.pool.map((i) => q.items[i]).join('. ')}.`
        : base;
    case 'sort':
      return q.type === 'sort'
        ? `${base} Bakjes: ${q.bins.join(', ')}. Kaartjes: ${presentation.pool.map((i) => q.items[i]?.[0]).join('. ')}.`
        : base;
    case 'group3':
      return `${base} Woorden: ${presentation.tiles.join(', ')}. Zoek drie woorden die samen horen.`;
    case 'source':
      return `${base}. Is dit een geschreven of een ongeschreven bron? Wat bewijst deze bron? ${joinOptions(presentation.options)}?`;
    case 'cloze':
      return q.type === 'cloze'
        ? `${base} ${q.text.replace(/\{\d+\}/g, 'puntjes')} Woorden: ${presentation.bank.join(', ')}.`
        : base;
    case 'multi':
      return q.type === 'multi' ? `${base} Kies er ${q.n}. ${joinOptions(presentation.options)}.` : base;
    case 'fiche':
      return q.type === 'fiche'
        ? `${base}. ${q.fields
            .map((f, i) => `${f.question} ${joinOptions(presentation.fields[i] ?? [])}?`)
            .join(' ')}`
        : base;
    case 'choice':
      if (q.type === 'tf') return `${base} Waar of niet waar?`;
      if (q.type === 'mc') return `${base} ${joinOptions(presentation.options, q.roman)}?`;
      return `${base} ${joinOptions(presentation.options)}?`;
  }
};
