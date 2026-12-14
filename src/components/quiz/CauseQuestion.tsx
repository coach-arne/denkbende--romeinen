import type { Presentation } from '@/lib/presentation';
import type { CauseQuestion as CauseQuestionData } from '@/types/content';
import { MatchQuestion } from './MatchQuestion';
import { MultipleChoice } from './MultipleChoice';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = {
  question: CauseQuestionData;
  presentation: Extract<Presentation, { type: 'choice' | 'match' }>;
  onAnswer: (outcome: AnswerOutcome) => void;
};

/** Oorzaak en gevolg: koppelen in twee kolommen, of bij één paar het gevolg kiezen uit drie opties. */
export const CauseQuestion = ({ question, presentation, onAnswer }: Props) => {
  if (presentation.type === 'choice') {
    return (
      <>
        <p className={styles.cause}>
          <b>Oorzaak:</b> {question.pairs[0]?.[0]}
        </p>
        <MultipleChoice options={presentation.options} onAnswer={onAnswer} />
      </>
    );
  }
  return (
    <MatchQuestion
      pairs={question.pairs}
      left={presentation.left}
      right={presentation.right}
      headings={['Oorzaak', 'Gevolg']}
      onAnswer={onAnswer}
    />
  );
};
