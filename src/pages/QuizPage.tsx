import { useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { QuizScreen } from '@/components/quiz/QuizScreen';
import { findExam, findLesson } from '@/data/exams';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { buildQuiz } from '@/lib/quiz';
import { endQuizAtom, startQuizAtom } from '@/state/quiz';
import { NotFoundPage } from './NotFoundPage';

type QuizPageProps = { kind: 'lesson' | 'exam' };

/** Start bij het openen van de pagina een nieuwe quiz en ruimt hem op bij het verlaten. */
export const QuizPage = ({ kind }: QuizPageProps) => {
  const { id = '' } = useParams();
  const startQuiz = useSetAtom(startQuizAtom);
  const endQuiz = useSetAtom(endQuizAtom);
  const exists = kind === 'lesson' ? Boolean(findLesson(id)) : Boolean(findExam(id));
  useDocumentTitle('Quiz');

  useEffect(() => {
    const setup = buildQuiz({ kind, id });
    if (setup) startQuiz(setup);
    return () => endQuiz();
  }, [kind, id, startQuiz, endQuiz]);

  return exists ? <QuizScreen /> : <NotFoundPage />;
};
