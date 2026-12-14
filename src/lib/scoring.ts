import type { Lesson, NumeralLevel, Question, Stars } from '@/types/content';
import { limitQuestion } from './limits';
import { createNumeralQuestions } from './roman';
import { shuffle } from './random';

export const QUESTIONS_PER_QUIZ = 10;
export const MAX_STARS = 3;

/** 100% = 3 sterren, vanaf 70% = 2, vanaf 40% = 1. */
export const starsFor = (correct: number, total: number): Stars => {
  const ratio = total === 0 ? 0 : correct / total;
  if (ratio === 1) return 3;
  if (ratio >= 0.7) return 2;
  if (ratio >= 0.4) return 1;
  return 0;
};

export const totalStars = (starsById: Record<string, number>, ids: readonly string[]): number =>
  ids.reduce((sum, id) => sum + (starsById[id] ?? 0), 0);

/** Neemt per les `perLesson` willekeurige vragen en onthoudt uit welke les ze komen. */
export const takeQuestions = (lessons: readonly Lesson[], perLesson: number): Question[] =>
  lessons.flatMap((lesson) =>
    shuffle(lesson.questions ?? [])
      .slice(0, perLesson)
      .map((q) => ({ ...limitQuestion(q), lessonId: lesson.id })),
  );

/** De vragen van één lesquiz: gegenereerd voor het cijferspel, anders 10 uit de reeks. */
export const lessonQuizQuestions = (lesson: Lesson, level: NumeralLevel = 1): Question[] =>
  lesson.generated
    ? createNumeralQuestions(QUESTIONS_PER_QUIZ, level)
    : takeQuestions([lesson], QUESTIONS_PER_QUIZ);
