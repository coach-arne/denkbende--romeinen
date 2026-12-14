import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Stage } from '@/components/layout/Page';
import { LessonCard } from '@/components/lesson/LessonCard';
import { LessonExtras } from '@/components/lesson/LessonExtras';
import { LessonNav } from '@/components/lesson/LessonNav';
import { findLesson } from '@/data/exams';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { usePageReset } from '@/hooks/usePageReset';
import { parseCardParam } from '@/lib/goals';
import type { Lesson } from '@/types/content';
import { NotFoundPage } from './NotFoundPage';

const LessonView = ({ lesson }: { lesson: Lesson }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [index, setIndex] = useState(() => parseCardParam(params.get('kaart'), lesson.cards.length));
  const card = lesson.cards[index];
  useDocumentTitle(lesson.title);
  usePageReset(index);

  if (!card) return <NotFoundPage />;
  return (
    <Stage>
      <Breadcrumb label={`${lesson.label} · ${lesson.pages}`} />
      <LessonCard card={card} icon={lesson.icon} position={index + 1} total={lesson.cards.length} />
      <LessonNav
        index={index}
        count={lesson.cards.length}
        onPrev={() => setIndex((i) => Math.max(0, i - 1))}
        onNext={() => setIndex((i) => Math.min(lesson.cards.length - 1, i + 1))}
        onQuiz={() => navigate(`/les/${lesson.id}/quiz`)}
      />
      <LessonExtras lesson={lesson} />
    </Stage>
  );
};

export const LessonPage = () => {
  const { id = '' } = useParams();
  const lesson = findLesson(id);
  return lesson ? <LessonView key={lesson.id} lesson={lesson} /> : <NotFoundPage />;
};
