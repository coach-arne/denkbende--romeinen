import { useState } from 'react';
import { withinMisses } from '@/lib/grading';
import type { ChoiceOption } from '@/lib/presentation';
import type { FicheQuestion as FicheQuestionData } from '@/types/content';
import { ChoiceButtons } from './ChoiceButtons';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = {
  question: FicheQuestionData;
  fields: ChoiceOption[][];
  onAnswer: (outcome: AnswerOutcome) => void;
};

/** Infofiche van een god: vier kleine vragen die samen één fiche invullen. */
export const FicheQuestion = ({ question, fields, onAnswer }: Props) => {
  const [answered, setAnswered] = useState<(boolean | null)[]>(() => question.fields.map(() => null));
  const complete = answered.every((a) => a !== null);

  const choose = (fieldIndex: number, option: ChoiceOption) => {
    const next = answered.map((a, i) => (i === fieldIndex ? option.correct : a));
    setAnswered(next);
    if (next.every((a) => a !== null)) {
      const misses = next.filter((a) => a === false).length;
      onAnswer({ ok: withinMisses(misses), misses });
    }
  };

  return (
    <>
      {question.fields.map((field, i) => (
        <section key={field.label} className={styles.fieldCard}>
          <p className={styles.fieldLabel}>{field.label}</p>
          <p className={styles.stepTitle}>{field.question}</p>
          <ChoiceButtons options={fields[i] ?? []} onChoose={(option) => choose(i, option)} />
        </section>
      ))}
      {complete && (
        <section className={styles.fiche} aria-label={`Infofiche ${question.god}`}>
          <h3>{question.god}</h3>
          <dl>
            {question.fields.map((field) => (
              <div key={field.label}>
                <dt>{field.label}:</dt>
                <dd>{field.answers[0]}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </>
  );
};
