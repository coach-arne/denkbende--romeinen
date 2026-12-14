import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { QuizScreen } from '@/components/quiz/QuizScreen';
import { findExam, findLesson } from '@/data/exams';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { findGoal } from '@/lib/goals';
import { buildQuiz, type QuizMode } from '@/lib/quiz';
import { numeralLevelAtom } from '@/state/progress';
import { endQuizAtom, startQuizAtom } from '@/state/quiz';
import { NotFoundPage } from './NotFoundPage';

type QuizPageProps = { kind: QuizMode['kind'] };

const exists = (kind: QuizMode['kind'], id: string): boolean => {
  if (kind === 'lesson') return Boolean(findLesson(id));
  if (kind === 'goal') return Boolean(findGoal(id));
  if (kind === 'words') return true;
  return Boolean(findExam(id));
};

/** Start bij het openen van de pagina een nieuwe quiz en ruimt hem op bij het verlaten. */
export const QuizPage = ({ kind }: QuizPageProps) => {
  const params = useParams();
  const id = kind === 'words' ? 'woorden' : (params.id ?? '');
  const level = useAtomValue(numeralLevelAtom);
  const startQuiz = useSetAtom(startQuizAtom);
  const endQuiz = useSetAtom(endQuizAtom);
  useDocumentTitle('Quiz');

  useEffect(() => {
    const setup = buildQuiz({ kind, id, level });
    if (setup) startQuiz(setup);
    return () => endQuiz();
  }, [kind, id, level, startQuiz, endQuiz]);

  return exists(kind, id) ? <QuizScreen /> : <NotFoundPage />;
};
