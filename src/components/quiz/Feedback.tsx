import { useEffect, useRef, useState } from 'react';
import { NoIcon, YesIcon } from '@/components/icons/Icons';
import { Button } from '@/components/ui/Button';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { cx } from '@/lib/classNames';
import { pick } from '@/lib/random';
import { scrollIntoViewGently } from '@/lib/scroll';
import type { Question } from '@/types/content';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

const PRAISE = ['Goed zo!', 'Super!', 'Knap gedaan!', 'Helemaal juist!', 'Bravo!'];
const ENCOURAGEMENT = ['Oei, net niet.', 'Bijna!', 'Niet helemaal.'];

type Props = { question: Question; outcome: AnswerOutcome; isLast: boolean; onNext: () => void };

/** Extra uitleg bij een fout antwoord, afhankelijk van het vraagtype. */
const Correction = ({ question, outcome }: { question: Question; outcome: AnswerOutcome }) => {
  if (outcome.ok) return null;
  switch (question.type) {
    case 'order':
      return (
        <>
          <p>
            <b>Zo is het juist:</b>
          </p>
          <ol>
            {question.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </>
      );
    case 'tf':
      return (
        <p>
          Het juiste antwoord is: <b>{question.value ? 'Waar' : 'Niet waar'}</b>.
        </p>
      );
    case 'match':
      return <p>Je koos {outcome.misses ?? 0} keer verkeerd. Probeer het straks nog eens!</p>;
    case 'mc':
      return null;
  }
};

export const Feedback = ({ question, outcome, isLast, onNext }: Props) => {
  const [heading] = useState(() => pick(outcome.ok ? PRAISE : ENCOURAGEMENT));
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => scrollIntoViewGently(ref.current), 60);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div ref={ref} className={cx(styles.fb, outcome.ok ? styles.ok : styles.bad)}>
      <div className={styles.fbHead}>
        {outcome.ok ? <YesIcon /> : <NoIcon />}
        <b>{heading}</b>
        <SpeakButton text={`${heading} ${question.spokenFeedback ?? question.explanation}`} />
      </div>
      <p>{question.explanation}</p>
      <Correction question={question} outcome={outcome} />
      <Button className={styles.next} onClick={onNext}>
        {isLast ? 'Bekijk je score' : 'Volgende vraag'}
      </Button>
    </div>
  );
};
