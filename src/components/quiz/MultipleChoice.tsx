import { useState } from 'react';
import { cx } from '@/lib/classNames';
import type { ChoiceOption } from '@/lib/presentation';
import type { MultipleChoiceQuestion, TrueFalseQuestion } from '@/types/content';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = {
  question: MultipleChoiceQuestion | TrueFalseQuestion;
  options: ChoiceOption[];
  onAnswer: (outcome: AnswerOutcome) => void;
};

/** Meerkeuze en waar/niet waar. */
export const MultipleChoice = ({ question, options, onAnswer }: Props) => {
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const roman = question.type === 'mc' && question.roman;

  const choose = (index: number) => {
    if (answered) return;
    setChosen(index);
    onAnswer({ ok: options[index]?.correct ?? false });
  };

  return (
    <div className={styles.opts}>
      {options.map((option, i) => (
        <button
          key={option.label}
          type="button"
          className={cx(
            styles.opt,
            roman && styles.rom,
            answered && option.correct && styles.ok,
            chosen === i && !option.correct && styles.bad,
          )}
          disabled={answered}
          onClick={() => choose(i)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
