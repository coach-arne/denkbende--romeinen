import { describe, expect, it } from 'vitest';
import type { MultipleChoiceQuestion, OrderQuestion, TrueFalseQuestion } from '@/types/content';
import { createChoiceOptions, createPresentation, questionSpeech } from './presentation';

const mc: MultipleChoiceQuestion = {
  type: 'mc',
  question: 'Wat?',
  explanation: '',
  answers: ['juist', 'fout 1', 'fout 2', 'fout 3'],
};
const tf: TrueFalseQuestion = { type: 'tf', question: 'Klopt het?', explanation: '', value: false };
const order: OrderQuestion = { type: 'order', question: 'Volgorde', explanation: '', items: ['a', 'b', 'c'] };

describe('createChoiceOptions', () => {
  it('heeft precies één juist antwoord, het eerste uit de data', () => {
    const options = createChoiceOptions(mc);
    expect(options).toHaveLength(4);
    expect(options.filter((o) => o.correct).map((o) => o.label)).toEqual(['juist']);
  });
  it('houdt waar/niet waar in vaste volgorde', () => {
    expect(createChoiceOptions(tf)).toEqual([
      { label: 'Waar', correct: false },
      { label: 'Niet waar', correct: true },
    ]);
  });
});

describe('createPresentation', () => {
  it('geeft per vraagtype de juiste vorm', () => {
    expect(createPresentation(mc).type).toBe('choice');
    expect(createPresentation(order).type).toBe('order');
    const match = createPresentation({
      type: 'match',
      question: '',
      explanation: '',
      pairs: [
        ['a', '1'],
        ['b', '2'],
      ],
    });
    expect(match.type).toBe('match');
  });
});

describe('questionSpeech', () => {
  it('leest de antwoorden voor in de getoonde volgorde', () => {
    const presentation = {
      type: 'choice' as const,
      options: [
        { label: 'x', correct: true },
        { label: 'y', correct: false },
      ],
    };
    expect(questionSpeech(mc, presentation)).toBe('Wat? x. Of: y?');
  });
  it('spelt Romeinse antwoorden letter voor letter', () => {
    const presentation = { type: 'choice' as const, options: [{ label: 'XIV', correct: true }] };
    expect(questionSpeech({ ...mc, roman: true }, presentation)).toBe('Wat? X I V?');
  });
  it('vraagt bij waar/niet waar om een keuze', () => {
    expect(questionSpeech(tf, createPresentation(tf))).toBe('Klopt het? Waar of niet waar?');
  });
});
