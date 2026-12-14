import { Hero } from '@/components/layout/Hero';
import { LessonMap } from '@/components/lesson/LessonMap';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { usePageReset } from '@/hooks/usePageReset';

export const HomePage = () => {
  useDocumentTitle();
  usePageReset('home');
  return (
    <>
      <Hero />
      <LessonMap />
    </>
  );
};
