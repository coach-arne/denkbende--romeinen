import type { LessonIconName } from '@/types/content';
import { lessonIconArt } from './lessonIconArt';

export const LessonIcon = ({ name, className }: { name: LessonIconName; className?: string }) => (
  <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
    {lessonIconArt[name]}
  </svg>
);
