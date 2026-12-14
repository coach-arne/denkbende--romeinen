import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/classNames';
import { isMultiCorrect } from '@/lib/grading';
import type { ChoiceOption } from '@/lib/presentation';
import type { MultiQuestion } from '@/types/content';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = { question: MultiQuestion; options: ChoiceOption[]; onAnswer: (outcome: AnswerOutcome) => void };

/** Meerdere juiste antwoorden: vink er precies `n` aan en tik op "Klaar". */
export const MultiChoice = ({ question, options, onAnswer }: Props) => {
  const [selected, setSelected] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const toggle = (index: number) => {
    if (done) return;
    setSelected((current) =>
      current.includes(index) ? current.filter((i) => i !== index) : [...current, index],
    );
  };

  const finish = () => {
    setDone(true);
    onAnswer({ ok: isMultiCorrect(selected, options) });
  };

  return (
    <>
      <p className={styles.hint}>Kies er {question.n} en tik dan op "Klaar".</p>
      <div className={styles.opts}>
        {options.map((option, i) => {
          const isSelected = selected.includes(i);
          return (
            <button
              key={option.label}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              className={cx(
                styles.opt,
                styles.check,
                done && option.correct && styles.ok,
                done && isSelected && !option.correct && styles.bad,
                !done && isSelected && styles.chosen,
              )}
              disabled={done}
              onClick={() => toggle(i)}
            >
              <span className={styles.box} aria-hidden="true">
                {isSelected ? '✓' : ''}
              </span>
              {option.label}
            </button>
          );
        })}
      </div>
      {!done && (
        <Button className={styles.next} disabled={selected.length === 0} onClick={finish}>
          Klaar
        </Button>
      )}
    </>
  );
};
