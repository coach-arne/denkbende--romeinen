import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Stage } from '@/components/layout/Page';
import { LessonCard } from '@/components/lesson/LessonCard';
import { LessonNav } from '@/components/lesson/LessonNav';
import { findLesson } from '@/data/exams';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { usePageReset } from '@/hooks/usePageReset';
import type { Lesson } from '@/types/content';
import { NotFoundPage } from './NotFoundPage';

const LessonView = ({ lesson }: { lesson: Lesson }) => {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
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
    </Stage>
  );
};

export const LessonPage = () => {
  const { id = '' } = useParams();
  const lesson = findLesson(id);
  return lesson ? <LessonView key={lesson.id} lesson={lesson} /> : <NotFoundPage />;
};
