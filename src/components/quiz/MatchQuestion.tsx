import { useState } from 'react';
import { useFlash } from '@/hooks/useFlash';
import { useTone } from '@/hooks/useTone';
import { cx } from '@/lib/classNames';
import { withinMisses } from '@/lib/grading';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = {
  pairs: [string, string][];
  left: number[];
  right: number[];
  /** Koppen boven de twee kolommen, bv. Oorzaak en Gevolg. */
  headings?: [string, string];
  onAnswer: (outcome: AnswerOutcome) => void;
};

/** Koppelvraag: tik links een woord, dan rechts de uitleg. Eén fout mag nog voor "goed". */
export const MatchQuestion = ({ pairs, left, right, headings, onAnswer }: Props) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const { isFlashing, flash } = useFlash();
  const tone = useTone();
  const finished = matched.length === pairs.length;

  const selectLeft = (index: number) => {
    if (!finished) setSelected(index);
  };

  const chooseRight = (index: number) => {
    if (finished) return;
    if (selected === null) {
      // Geen woord gekozen: laat zien dat je eerst links moet tikken.
      flash(...left.filter((i) => !matched.includes(i)).map((i) => `l:${i}`));
      return;
    }
    if (index === selected) {
      const nextMatched = [...matched, index];
      setMatched(nextMatched);
      setSelected(null);
      if (nextMatched.length === pairs.length) onAnswer({ ok: withinMisses(misses), misses });
      else tone(true);
    } else {
      setMisses(misses + 1);
      flash(`r:${index}`);
      tone(false);
    }
  };

  return (
    <>
      {headings && (
        <div className={styles.matchHeads} aria-hidden="true">
          <span>{headings[0]}</span>
          <span>{headings[1]}</span>
        </div>
      )}
      <div className={styles.match}>
        <div>
          {left.map((i) => (
            <button
              key={i}
              type="button"
              className={cx(
                styles.mt,
                (selected === i || isFlashing(`l:${i}`)) && styles.sel,
                matched.includes(i) && styles.ok,
              )}
              disabled={matched.includes(i)}
              onClick={() => selectLeft(i)}
            >
              {pairs[i]?.[0]}
            </button>
          ))}
        </div>
        <div>
          {right.map((i) => (
            <button
              key={i}
              type="button"
              className={cx(styles.mt, matched.includes(i) && styles.ok, isFlashing(`r:${i}`) && styles.bad)}
              disabled={matched.includes(i)}
              onClick={() => chooseRight(i)}
            >
              {pairs[i]?.[1]}
            </button>
          ))}
        </div>
      </div>
      <p className={styles.hint}>Tik eerst links op een woord, en dan rechts op de juiste uitleg.</p>
    </>
  );
};
