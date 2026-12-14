import { useState } from 'react';
import { useFlash } from '@/hooks/useFlash';
import { useTone } from '@/hooks/useTone';
import { cx } from '@/lib/classNames';
import { firstEmptyBlank, splitCloze } from '@/lib/cloze';
import { withinMisses } from '@/lib/grading';
import type { ClozeQuestion as ClozeQuestionData } from '@/types/content';
import { TapChip } from './TapChip';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = { question: ClozeQuestionData; bank: string[]; onAnswer: (outcome: AnswerOutcome) => void };

/** Zin aanvullen: tik een vakje (het eerste lege staat al aan) en dan het juiste woord uit de bank. */
export const ClozeQuestion = ({ question, bank, onAnswer }: Props) => {
  const { answers } = question;
  const [filled, setFilled] = useState<(string | null)[]>(() => answers.map(() => null));
  const [chosenBlank, setChosenBlank] = useState<number | null>(null);
  const [misses, setMisses] = useState(0);
  const { isFlashing, flash } = useFlash();
  const tone = useTone();
  const activeBlank =
    chosenBlank !== null && filled[chosenBlank] === null ? chosenBlank : firstEmptyBlank(filled);

  const chooseWord = (word: string) => {
    if (activeBlank === null) return;
    if (answers[activeBlank] !== word) {
      setMisses(misses + 1);
      flash(`w:${word}`);
      tone(false);
      return;
    }
    const next = filled.map((value, i) => (i === activeBlank ? word : value));
    setFilled(next);
    setChosenBlank(null);
    if (firstEmptyBlank(next) === null) onAnswer({ ok: withinMisses(misses), misses });
    else tone(true);
  };

  return (
    <>
      <p className={styles.hint}>Tik een vakje, en dan het woord dat erin past.</p>
      <p className={styles.cloze}>
        {splitCloze(question.text).map((part, i) =>
          part.kind === 'text' ? (
            <span key={i}>{part.text}</span>
          ) : (
            <button
              key={i}
              type="button"
              className={cx(
                styles.blank,
                activeBlank === part.index && styles.sel,
                filled[part.index] !== null && styles.ok,
              )}
              onClick={() => setChosenBlank(part.index)}
            >
              {filled[part.index] ?? '\u00a0'}
            </button>
          ),
        )}
      </p>
      <div className={styles.chips}>
        {bank.map((word) => (
          <TapChip
            key={word}
            shaking={isFlashing(`w:${word}`)}
            disabled={filled.includes(word)}
            onClick={() => chooseWord(word)}
          >
            {word}
          </TapChip>
        ))}
      </div>
    </>
  );
};
