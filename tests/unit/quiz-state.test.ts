import { createStore } from 'jotai';
import { describe, expect, it } from 'vitest';
import { buildQuiz, buildRetryQuiz, countsForStars } from '@/lib/quiz';
import { progressAtom } from '@/state/progress';
import { advanceQuizAtom, answerQuestionAtom, quizAtom, startQuizAtom } from '@/state/quiz';

const playThrough = (store: ReturnType<typeof createStore>, correctCount: number) => {
  const total = store.get(quizAtom)?.questions.length ?? 0;
  for (let i = 0; i < total; i++) {
    store.set(answerQuestionAtom, i < correctCount);
    store.set(advanceQuizAtom);
  }
};

describe('quiz-state', () => {
  it('rondt een quiz af en bewaart sterren en munten', () => {
    const store = createStore();
    const setup = buildQuiz({ kind: 'lesson', id: 'g3' });
    expect(setup?.questions).toHaveLength(10);
    store.set(startQuizAtom, setup!);
    playThrough(store, 10);

    const session = store.get(quizAtom);
    expect(session?.result).toEqual({ stars: 3, correct: 10, total: 10 });
    expect(store.get(progressAtom)).toMatchObject({ coins: 10, stars: { g3: 3 } });
  });

  it('onthoudt foute vragen en telt een herhaling niet mee voor sterren', () => {
    const store = createStore();
    store.set(startQuizAtom, buildQuiz({ kind: 'lesson', id: 'g7' })!);
    playThrough(store, 4);
    const first = store.get(quizAtom)!;
    expect(first.wrong).toHaveLength(6);
    expect(first.result?.stars).toBe(1);
    expect(store.get(progressAtom).stars.g7).toBe(1);

    store.set(startQuizAtom, buildRetryQuiz(first.mode, first.wrong));
    playThrough(store, 6);
    expect(store.get(quizAtom)?.result?.stars).toBe(3);
    expect(store.get(progressAtom).stars.g7).toBe(1);
    expect(store.get(progressAtom).coins).toBe(4 + 6);
  });

  it('houdt de beste score per les', () => {
    const store = createStore();
    store.set(startQuizAtom, buildQuiz({ kind: 'lesson', id: 'l15' })!);
    playThrough(store, 10);
    store.set(startQuizAtom, buildQuiz({ kind: 'lesson', id: 'l15' })!);
    playThrough(store, 0);
    expect(store.get(progressAtom).stars.l15).toBe(3);
  });

  it('registreert scores per leerdoel bij een toets', () => {
    const store = createStore();
    store.set(startQuizAtom, buildQuiz({ kind: 'exam', id: 'toets-g' })!);
    playThrough(store, 13);
    const { perGoal } = store.get(quizAtom)!;
    expect(Object.keys(perGoal)).toHaveLength(12);
    expect(perGoal['G10.1']).toEqual([2, 2]);
    expect(Object.values(perGoal).every((score) => score?.[0] === score?.[1])).toBe(true);
  });

  it('geeft bij "Test het" geen sterren, maar wel munten', () => {
    const store = createStore();
    const setup = buildQuiz({ kind: 'goal', id: 'G3.2' });
    expect(setup?.questions.length).toBeGreaterThanOrEqual(1);
    store.set(startQuizAtom, setup!);
    playThrough(store, setup!.questions.length);
    const progress = store.get(progressAtom);
    expect(progress.stars).toEqual({});
    expect(progress.coins).toBe(setup!.questions.length);
    expect(setup!.questions.every((q) => q.goal === 'G3.2')).toBe(true);
  });

  it('oefent 10 woorden uit het woordenboek zonder sterren', () => {
    const setup = buildQuiz({ kind: 'words', id: 'woorden' });
    expect(setup?.questions).toHaveLength(10);
    expect(countsForStars(setup!.mode)).toBe(false);
  });

  it('geeft undefined voor een onbekende les', () => {
    expect(buildQuiz({ kind: 'lesson', id: 'bestaat-niet' })).toBeUndefined();
  });
});
