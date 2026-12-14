import { useAtomValue } from 'jotai';
import { Results } from '@/components/results/Results';
import { quizAtom } from '@/state/quiz';
import { QuestionView } from './QuestionView';

/** Toont de lopende vraag, of het resultaat als de quiz klaar is. */
export const QuizScreen = () => {
  const session = useAtomValue(quizAtom);
  if (!session) return null;
  if (session.result) return <Results session={session} />;
  const question = session.questions[session.index];
  if (!question) return null;
  return <QuestionView key={session.index} session={session} question={question} />;
};
