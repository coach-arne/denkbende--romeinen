import { atom } from 'jotai';
import { countsForStars, type QuizMode, type QuizSetup } from '@/lib/quiz';
import { starsFor } from '@/lib/scoring';
import type { GoalCode, Question, Stars } from '@/types/content';
import { recordOutcomeAtom } from './progress';

export type QuizResult = { stars: Stars; correct: number; total: number };

export type QuizSession = {
  mode: QuizMode;
  title: string;
  questions: Question[];
  index: number;
  correct: number;
  wrong: Question[];
  /** Per les: [juist, totaal]. Gebruikt voor het overzicht na een grote toets. */
  perLesson: Record<string, [number, number]>;
  /** Per leerdoel: [juist, totaal]. Gebruikt voor het overzicht na een grote toets. */
  perGoal: Partial<Record<GoalCode, [number, number]>>;
  /** Pas gevuld als de laatste vraag is beantwoord. */
  result?: QuizResult;
};

export const quizAtom = atom<QuizSession | null>(null);

export const currentQuestionAtom = atom((get) => {
  const session = get(quizAtom);
  return session && !session.result ? (session.questions[session.index] ?? null) : null;
});

export const startQuizAtom = atom(null, (_get, set, setup: QuizSetup) => {
  set(quizAtom, { ...setup, index: 0, correct: 0, wrong: [], perLesson: {}, perGoal: {} });
});

export const endQuizAtom = atom(null, (_get, set) => {
  set(quizAtom, null);
});

/** Registreert het antwoord op de huidige vraag. */
export const answerQuestionAtom = atom(null, (get, set, isCorrect: boolean) => {
  const session = get(quizAtom);
  const question = session?.questions[session.index];
  if (!session || !question) return;
  const key = question.lessonId ?? 'x';
  const [right, total] = session.perLesson[key] ?? [0, 0];
  const [goalRight, goalTotal] = session.perGoal[question.goal] ?? [0, 0];
  set(quizAtom, {
    ...session,
    correct: session.correct + (isCorrect ? 1 : 0),
    wrong: isCorrect ? session.wrong : [...session.wrong, question],
    perLesson: { ...session.perLesson, [key]: [right + (isCorrect ? 1 : 0), total + 1] },
    perGoal: { ...session.perGoal, [question.goal]: [goalRight + (isCorrect ? 1 : 0), goalTotal + 1] },
  });
});

/** Gaat naar de volgende vraag, of rondt de quiz af en bewaart sterren en munten. */
export const advanceQuizAtom = atom(null, (get, set) => {
  const session = get(quizAtom);
  if (!session || session.result) return;
  if (session.index + 1 < session.questions.length) {
    set(quizAtom, { ...session, index: session.index + 1 });
    return;
  }
  const total = session.questions.length;
  const stars = starsFor(session.correct, total);
  set(recordOutcomeAtom, {
    id: session.mode.id,
    stars,
    coins: session.correct,
    countsForStars: countsForStars(session.mode),
  });
  set(quizAtom, { ...session, result: { stars, correct: session.correct, total } });
});
