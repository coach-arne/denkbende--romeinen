import { pickExam, pickMixedGoals, questionsByGoal } from '@/lib/exams';
import { isGreekGoal, isRomanGoal } from '@/lib/goals';
import { createNumeralQuestions } from '@/lib/roman';
import type { Exam, Lesson } from '@/types/content';
import { GOAL_CODES } from './goals';
import { greekLessons, reviewLessons, romanLessons } from './lessons';
import { numeralsLesson } from './numerals';

/** Lessen in de volgorde waarin ze op de kaart staan: Grieken, Romeinen (met cijferspel), herhaling. */
export const allLessons: Lesson[] = [...greekLessons, ...romanLessons, numeralsLesson, ...reviewLessons];

/** Alle vragen per leerdoel: de bron voor de grote toetsen en de snelle "Test het"-vragen. */
export const goalQuestionPool = questionsByGoal(allLessons);
const pool = goalQuestionPool;
const GREEK_GOALS = GOAL_CODES.filter(isGreekGoal);
const ROMAN_GOALS = GOAL_CODES.filter(isRomanGoal);

/** Aantal doelen in de gemengde toets, met minstens 8 Griekse en 8 Romeinse. */
export const MIXED_EXAM_GOALS = 20;
export const MIXED_MIN_PER_PERIOD = 8;

export const exams: Exam[] = [
  {
    id: 'toets-g',
    label: 'Grote toets',
    title: 'De oude Grieken',
    pages: '13 vragen',
    icon: 'laurel',
    make: () => pickExam(pool, GREEK_GOALS, { perGoal: { 'G10.1': 2 } }),
  },
  {
    id: 'toets',
    label: 'Grote toets',
    title: 'De Romeinen',
    pages: '19 vragen',
    icon: 'laurel',
    make: () => [...pickExam(pool, ROMAN_GOALS), ...createNumeralQuestions(1)],
  },
  {
    id: 'toets-all',
    label: 'Grote toets',
    title: 'Grieken én Romeinen',
    pages: '20 vragen',
    icon: 'laurel',
    make: () =>
      pickExam(
        pool,
        pickMixedGoals(GOAL_CODES, MIXED_EXAM_GOALS, MIXED_MIN_PER_PERIOD, MIXED_MIN_PER_PERIOD),
      ),
  },
];

export const findLesson = (id: string): Lesson | undefined => allLessons.find((l) => l.id === id);
export const findExam = (id: string): Exam | undefined => exams.find((e) => e.id === id);
