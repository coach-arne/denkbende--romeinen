import type { MultipleChoiceQuestion, Question, TrueFalseQuestion } from '@/types/content';
import { shuffle, shuffledIndexes } from './random';
import { spellOut } from './text';

export type ChoiceOption = { label: string; correct: boolean };

/** Hoe een vraag op het scherm staat: de (geschudde) volgorde die de leerling te zien krijgt. */
export type Presentation =
  | { type: 'choice'; options: ChoiceOption[] }
  | { type: 'match'; left: number[]; right: number[] }
  | { type: 'order'; pool: number[] };

/** Antwoordknoppen in willekeurige volgorde (waar/niet waar blijft altijd in dezelfde volgorde). */
export const createChoiceOptions = (q: MultipleChoiceQuestion | TrueFalseQuestion): ChoiceOption[] =>
  q.type === 'tf'
    ? [
        { label: 'Waar', correct: q.value },
        { label: 'Niet waar', correct: !q.value },
      ]
    : shuffle(q.answers.map((label, i) => ({ label, correct: i === 0 })));

/** Een willekeurige volgorde, bij meer dan één item nooit meteen de goede. */
export const shuffledNonTrivial = (length: number): number[] => {
  let order = shuffledIndexes(length);
  while (length > 1 && order.every((value, position) => value === position)) {
    order = shuffledIndexes(length);
  }
  return order;
};

export const createPresentation = (q: Question): Presentation => {
  switch (q.type) {
    case 'mc':
    case 'tf':
      return { type: 'choice', options: createChoiceOptions(q) };
    case 'match':
      return { type: 'match', left: shuffledIndexes(q.pairs.length), right: shuffledIndexes(q.pairs.length) };
    case 'order':
      return { type: 'order', pool: shuffledNonTrivial(q.items.length) };
  }
};

/** Wat er bij een vraag wordt voorgelezen: de vraag plus de mogelijkheden zoals ze op het scherm staan. */
export const questionSpeech = (q: Question, presentation: Presentation): string => {
  const base = q.speech ?? q.question;
  if (q.type === 'match' && presentation.type === 'match') {
    return `${base} ${presentation.left.map((i) => q.pairs[i]?.[0]).join(', ')}.`;
  }
  if (q.type === 'order' && presentation.type === 'order') {
    return `${base} ${presentation.pool.map((i) => q.items[i]).join('. ')}.`;
  }
  if (q.type === 'tf') return `${base} Waar of niet waar?`;
  if (q.type === 'mc' && presentation.type === 'choice') {
    return `${base} ${presentation.options.map((o) => (q.roman ? spellOut(o.label) : o.label)).join('. Of: ')}?`;
  }
  return base;
};
