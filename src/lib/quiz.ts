import { findExam, findLesson } from '@/data/exams';
import { shuffle } from './random';
import { lessonQuizQuestions } from './scoring';
import type { Question } from '@/types/content';

export type QuizMode = { kind: 'lesson' | 'exam'; id: string; retry?: boolean };

export type QuizSetup = { mode: QuizMode; title: string; questions: Question[] };

/** Bouwt een nieuwe quiz voor een les of toets; `undefined` als het id niet bestaat. */
export const buildQuiz = (mode: QuizMode): QuizSetup | undefined => {
  if (mode.kind === 'lesson') {
    const lesson = findLesson(mode.id);
    return lesson && { mode, title: `${lesson.label} · quiz`, questions: lessonQuizQuestions(lesson) };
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
