import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { cx } from '@/lib/classNames';
import { isOrderCorrect } from '@/lib/grading';
import type { PyramidQuestion as PyramidQuestionData } from '@/types/content';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = { question: PyramidQuestionData; pool: number[]; onAnswer: (outcome: AnswerOutcome) => void };

/** Piramide van macht: tik de woorden van boven naar onder, smal bovenaan en breed onderaan. */
export const PyramidQuestion = ({ question, pool, onAnswer }: Props) => {
  const { items, top, bottom } = question;
  const [picked, setPicked] = useState<number[]>([]);
  const done = picked.length === items.length;

  const pick = (index: number) => {
    if (done || picked.includes(index)) return;
    const next = [...picked, index];
    setPicked(next);
    if (next.length === items.length) onAnswer({ ok: isOrderCorrect(next) });
  };

  return (
    <>
      <p className={styles.hint}>Tik de woorden aan, van boven naar onder.</p>
      <div className={styles.pyramidWrap}>
        <p className={styles.pyramidLabel}>{top}</p>
        <ol className={styles.pyramid} aria-label="Jouw piramide">
          {items.map((_, position) => {
            const value = picked[position];
            const width = items.length > 1 ? 40 + (60 * position) / (items.length - 1) : 100;
            return (
              <li
                key={position}
                style={{ width: `${width}%` }}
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
        <p className={styles.pyramidLabel}>{bottom}</p>
      </div>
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
