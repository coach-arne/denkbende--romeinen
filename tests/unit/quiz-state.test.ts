import { createStore } from 'jotai';
import { describe, expect, it } from 'vitest';
import { buildQuiz, buildRetryQuiz } from '@/lib/quiz';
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

  it('registreert scores per les bij een toets', () => {
    const store = createStore();
    store.set(startQuizAtom, buildQuiz({ kind: 'exam', id: 'toets-g' })!);
    playThrough(store, 12);
    const perLesson = store.get(quizAtom)!.perLesson;
    expect(Object.keys(perLesson).sort()).toEqual(['g10', 'g12', 'g3', 'g7']);
    expect(Object.values(perLesson).every(([right, total]) => right === total && total === 3)).toBe(true);
  });

  it('geeft undefined voor een onbekende les', () => {
    expect(buildQuiz({ kind: 'lesson', id: 'bestaat-niet' })).toBeUndefined();
  });
});
