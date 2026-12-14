import { useState } from 'react';
import { isSourceCorrect } from '@/lib/grading';
import type { ChoiceOption } from '@/lib/presentation';
import type { SourceQuestion as SourceQuestionData } from '@/types/content';
import { ChoiceButtons } from './ChoiceButtons';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = {
  question: SourceQuestionData;
  options: ChoiceOption[];
  onAnswer: (outcome: AnswerOutcome) => void;
};

const KINDS: ChoiceOption[] = [
  { label: 'geschreven bron', correct: false },
  { label: 'ongeschreven bron', correct: false },
];

/** Bron-detective in twee stappen: eerst de soort bron, dan wat de bron bewijst. */
export const SourceQuestion = ({ question, options, onAnswer }: Props) => {
  const askKind = question.askKind !== false;
  const kindOptions = KINDS.map((k) => ({ ...k, correct: k.label.startsWith(question.kind) }));
  const [kindCorrect, setKindCorrect] = useState<boolean | null>(askKind ? null : true);

  return (
    <>
      {askKind && (
        <>
          <p className={styles.stepTitle}>1. Is dit een geschreven of een ongeschreven bron?</p>
          <ChoiceButtons options={kindOptions} onChoose={(option) => setKindCorrect(option.correct)} />
        </>
      )}
      {kindCorrect !== null && (
        <>
          <p className={styles.stepTitle}>{askKind ? '2. ' : ''}Wat bewijst deze bron?</p>
          <ChoiceButtons
            options={options}
            onChoose={(option) => onAnswer({ ok: isSourceCorrect(kindCorrect, option.correct) })}
          />
        </>
      )}
    </>
  );
};
