import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/classNames';
import type { OrderQuestion as OrderQuestionData } from '@/types/content';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = {
  question: OrderQuestionData;
  pool: number[];
  onAnswer: (outcome: AnswerOutcome) => void;
};

/** Volgordevraag: tik de zinnen aan in de juiste volgorde. */
export const OrderQuestion = ({ question, pool, onAnswer }: Props) => {
  const { items } = question;
  const [picked, setPicked] = useState<number[]>([]);
  const done = picked.length === items.length;

  const pick = (index: number) => {
    if (done || picked.includes(index)) return;
    const next = [...picked, index];
    setPicked(next);
    if (next.length === items.length) onAnswer({ ok: next.every((value, position) => value === position) });
  };

  return (
    <>
      <p className={styles.hint}>Tik de zinnen aan: eerst wat het eerst gebeurde.</p>
      <ol className={styles.slots} aria-label="Jouw volgorde">
        {items.map((_, position) => {
          const value = picked[position];
          return (
            <li
              key={position}
              className={cx(
                value !== undefined && styles.filled,
                done && (value === position ? styles.ok : styles.bad),
              )}
            >
              {value !== undefined ? items[value] : null}
            </li>
          );
        })}
      </ol>
      <div className={styles.pool}>
        {pool
          .filter((i) => !picked.includes(i))
          .map((i) => (
            <button key={i} type="button" onClick={() => pick(i)}>
              {items[i]}
            </button>
          ))}
      </div>
      {!done && (
        <Button variant="ghost" onClick={() => setPicked([])}>
          Opnieuw beginnen
        </Button>
      )}
    </>
  );
};
