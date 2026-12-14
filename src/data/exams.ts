import { createNumeralQuestions } from '@/lib/roman';
import { takeQuestions } from '@/lib/scoring';
import type { Exam, Lesson } from '@/types/content';
import { greekLessons } from './greeks';
import { numeralsLesson } from './numerals';
import { romanLessons } from './romans';

export const exams: Exam[] = [
  {
    id: 'toets-g',
    label: 'Grote toets',
    title: 'De oude Grieken',
    pages: '12 vragen',
    icon: 'laurel',
    make: () => takeQuestions(greekLessons, 3),
  },
  {
    id: 'toets',
    label: 'Grote toets',
    title: 'De Romeinen',
    pages: '16 vragen',
    icon: 'laurel',
    make: () => [...takeQuestions(romanLessons, 3), ...createNumeralQuestions(1)],
  },
  {
    id: 'toets-all',
    label: 'Grote toets',
    title: 'Grieken én Romeinen',
    pages: '19 vragen',
    icon: 'laurel',
    make: () => [...takeQuestions([...greekLessons, ...romanLessons], 2), ...createNumeralQuestions(1)],
  },
];

/** Lessen in de volgorde waarin ze op de kaart staan: Grieken, Romeinen, cijferspel. */
export const allLessons: Lesson[] = [...greekLessons, ...romanLessons, numeralsLesson];

export const findLesson = (id: string): Lesson | undefined => allLessons.find((l) => l.id === id);
export const findExam = (id: string): Exam | undefined => exams.find((e) => e.id === id);
