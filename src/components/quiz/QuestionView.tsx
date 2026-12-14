import { useSetAtom } from 'jotai';
import { useState } from 'react';
import { Pullus } from '@/components/icons/Pullus';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Stage } from '@/components/layout/Page';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { usePageReset } from '@/hooks/usePageReset';
import { useTone } from '@/hooks/useTone';
import { createPresentation, questionSpeech } from '@/lib/presentation';
import { advanceQuizAtom, answerQuestionAtom, type QuizSession } from '@/state/quiz';
import type { Question } from '@/types/content';
import { Feedback } from './Feedback';
import { QuestionBody } from './QuestionBody';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = { session: QuizSession; question: Question };

/** Eén vraag met voortgangsbalk, antwoordmogelijkheden en feedback. Wordt per vraag opnieuw opgebouwd (key). */
export const QuestionView = ({ session, question }: Props) => {
  const total = session.questions.length;
  const number = session.index + 1;
  const [presentation] = useState(() => createPresentation(question));
  const [outcome, setOutcome] = useState<AnswerOutcome | null>(null);
  const playTone = useTone();
  const recordAnswer = useSetAtom(answerQuestionAtom);
  const advance = useSetAtom(advanceQuizAtom);
  usePageReset(session.index);

  const handleAnswer = (result: AnswerOutcome) => {
    if (outcome) return;
    playTone(result.ok);
    recordAnswer(result.ok);
    setOutcome(result);
  };

  return (
    <Stage>
      <Breadcrumb label={session.title} />
      <div
        className={styles.bar}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={session.index}
        aria-label="Voortgang"
      >
        <i style={{ width: `${(session.index / total) * 100}%` }} />
      </div>
      <div className={styles.qhead}>
        <span>
          Vraag {number} van {total}
        </span>
        <SpeakButton text={questionSpeech(question, presentation)} />
      </div>
      {question.type === 'mc' && question.mascot && <Pullus className={styles.mascot} />}
      <h2 className={styles.question}>{question.question}</h2>

      <QuestionBody question={question} presentation={presentation} onAnswer={handleAnswer} />

      <div aria-live="polite">
        {outcome && (
          <Feedback
            question={question}
            outcome={outcome}
            isLast={number === total}
            onNext={() => advance()}
          />
        )}
      </div>
    </Stage>
  );
};
