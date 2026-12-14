import type { Lesson } from '@/types/content';
import { g2Lesson } from './greek/g2';
import { g3Lesson } from './greek/g3';
import { g5Lesson } from './greek/g5';
import { g7Lesson } from './greek/g7';
import { g9Lesson } from './greek/g9';
import { g10Lesson } from './greek/g10';
import { g12Lesson } from './greek/g12';
import { introLesson } from './greek/intro';
import { l15Lesson } from './roman/l15';
import { l17Lesson } from './roman/l17';
import { l18Lesson } from './roman/l18';
import { l19Lesson } from './roman/l19';
import { l20Lesson } from './roman/l20';
import { l25Lesson } from './roman/l25';
import { l26Lesson } from './roman/l26';
import { l29Lesson } from './roman/l29';
import { h23Lesson } from './review/h23';
import { h31Lesson } from './review/h31';

export const greekLessons: Lesson[] = [
  introLesson,
  g2Lesson,
  g3Lesson,
  g5Lesson,
  g7Lesson,
  g9Lesson,
  g10Lesson,
  g12Lesson,
];

/** De Romeinse lessen; het cijferspel (`num`) wordt apart toegevoegd in `exams.ts`. */
export const romanLessons: Lesson[] = [
  l15Lesson,
  l17Lesson,
  l18Lesson,
  l19Lesson,
  l20Lesson,
  l25Lesson,
  l26Lesson,
  l29Lesson,
];

export const reviewLessons: Lesson[] = [h23Lesson, h31Lesson];
