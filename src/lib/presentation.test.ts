import { describe, expect, it } from 'vitest';
import type { MultipleChoiceQuestion, OrderQuestion, TrueFalseQuestion } from '@/types/content';
import {
  createChoiceOptions,
  createMultiOptions,
  createPresentation,
  createSourceOptions,
  questionSpeech,
} from './presentation';

const mc: MultipleChoiceQuestion = {
  type: 'mc',
  question: 'Wat?',
  explanation: '',
  goal: 'herhaling',
  answers: ['juist', 'fout 1', 'fout 2', 'fout 3'],
};
const tf: TrueFalseQuestion = {
  type: 'tf',
  question: 'Klopt het?',
  explanation: '',
  goal: 'herhaling',
  value: false,
};
const order: OrderQuestion = {
  type: 'order',
  question: 'Volgorde',
  explanation: '',
  goal: 'herhaling',
  items: ['a', 'b', 'c'],
};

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
      goal: 'herhaling' as const,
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

describe('nieuwe vraagtypes', () => {
  const base = { question: '?', explanation: '.', goal: 'herhaling' as const };

  it('zet bij meerdere juiste antwoorden de eerste n als juist', () => {
    const options = createMultiOptions({ ...base, type: 'multi', answers: ['a', 'b', 'c', 'd'], n: 2 });
    expect(
      options
        .filter((o) => o.correct)
        .map((o) => o.label)
        .sort(),
    ).toEqual(['a', 'b']);
    expect(options).toHaveLength(4);
  });

  it('zet bij een bronvraag het eerste bewijs als juist', () => {
    const options = createSourceOptions({
      ...base,
      type: 'source',
      source: 'een steen',
      kind: 'ongeschreven',
      proves: ['juist', 'fout 1', 'fout 2'],
    } as never);
    expect(options.filter((o) => o.correct).map((o) => o.label)).toEqual(['juist']);
  });

  it('maakt een presentatie voor elk nieuw type', () => {
    expect(createPresentation({ ...base, type: 'multi', answers: ['a', 'b', 'c'], n: 1 }).type).toBe('multi');
    expect(
      createPresentation({
        ...base,
        type: 'sort',
        bins: ['x', 'y'],
        items: [
          ['a', 0],
          ['b', 1],
        ],
      }).type,
    ).toBe('sort');
  });
});
