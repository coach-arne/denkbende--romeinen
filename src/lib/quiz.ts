import { findExam, findLesson, goalQuestionPool } from '@/data/exams';
import { createDictionaryQuestions, DICTIONARY_QUIZ_SIZE } from './dictionary';
import { findGoal } from './goals';
import { pickExam } from './exams';
import { shuffle } from './random';
import { lessonQuizQuestions } from './scoring';
import type { NumeralLevel, Question } from '@/types/content';

export type QuizMode = {
  kind: 'lesson' | 'exam' | 'goal' | 'words';
  id: string;
  retry?: boolean;
  /** Niveau van het cijferspel. */
  level?: NumeralLevel;
};

/** Aantal vragen bij "Test het" voor één leerdoel. */
export const GOAL_TEST_QUESTIONS = 2;

export type QuizSetup = { mode: QuizMode; title: string; questions: Question[] };

/** Bouwt een nieuwe quiz voor een les of toets; `undefined` als het id niet bestaat. */
export const buildQuiz = (mode: QuizMode): QuizSetup | undefined => {
  if (mode.kind === 'lesson') {
    const lesson = findLesson(mode.id);
    return (
      lesson && { mode, title: `${lesson.label} · quiz`, questions: lessonQuizQuestions(lesson, mode.level) }
    );
  }
  if (mode.kind === 'goal') {
    const goal = findGoal(mode.id);
    return (
      goal && {
        mode,
        title: `Test het (${goal.code})`,
        questions: shuffle(
          pickExam(goalQuestionPool, [goal.code], { perGoal: { [goal.code]: GOAL_TEST_QUESTIONS } }),
        ),
      }
    );
  }
  if (mode.kind === 'words') {
    return {
      mode,
      title: 'Woordenboek · oefen 10 woorden',
      questions: createDictionaryQuestions(DICTIONARY_QUIZ_SIZE),
    };
  }
  const exam = findExam(mode.id);
  return exam && { mode, title: `${exam.label}: ${exam.title}`, questions: shuffle(exam.make()) };
};

/** Quiz met alleen de vragen die fout gingen. */
export const buildRetryQuiz = (mode: QuizMode, wrong: Question[]): QuizSetup => ({
  mode: { ...mode, retry: true },
  title: 'Je foutjes oefenen',
  questions: shuffle(wrong),
});

/** Alleen lessen en grote toetsen leveren sterren op, en alleen bij de eerste ronde. */
export const countsForStars = (mode: QuizMode): boolean =>
  (mode.kind === 'lesson' || mode.kind === 'exam') && !mode.retry;

/** Waar de knop "Terug" na een quiz heen gaat. */
export const quizBackPath = (mode: QuizMode): { to: string; label: string } => {
  if (mode.kind === 'goal') return { to: '/ken-ik-het', label: 'Terug naar Ken of kan ik het?' };
  if (mode.kind === 'words') return { to: '/woordenboek', label: 'Terug naar het woordenboek' };
  return { to: '/', label: 'Terug naar de kaart' };
};
