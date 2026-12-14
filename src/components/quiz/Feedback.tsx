import { useEffect, useRef, useState } from 'react';
import { NoIcon, YesIcon } from '@/components/icons/Icons';
import { Button } from '@/components/ui/Button';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { cx } from '@/lib/classNames';
import { fillCloze } from '@/lib/cloze';
import { pick } from '@/lib/random';
import { scrollIntoViewGently } from '@/lib/scroll';
import type { Question } from '@/types/content';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

const PRAISE = ['Goed zo!', 'Super!', 'Knap gedaan!', 'Helemaal juist!', 'Bravo!'];
const ENCOURAGEMENT = ['Oei, net niet.', 'Bijna!', 'Niet helemaal.'];

type Props = { question: Question; outcome: AnswerOutcome; isLast: boolean; onNext: () => void };

const SolutionList = ({ items, ordered = false }: { items: string[]; ordered?: boolean }) => {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Tag>
  );
};

/** Extra uitleg bij een fout antwoord, afhankelijk van het vraagtype. */
const Correction = ({ question, outcome }: { question: Question; outcome: AnswerOutcome }) => {
  if (outcome.ok) return null;
  switch (question.type) {
    case 'order':
    case 'pyramid':
      return (
        <>
          <p>
            <b>Zo is het juist:</b>
          </p>
          <SolutionList items={question.items} ordered />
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
    case 'cause':
      return question.pairs.length > 1 ? (
        <>
          <p>
            <b>Zo hoort het:</b>
          </p>
          <SolutionList items={question.pairs.map(([cause, effect]) => `${cause} → ${effect}`)} />
        </>
      ) : (
        <p>
          Het juiste gevolg is: <b>{question.pairs[0]?.[1]}</b>
        </p>
      );
    case 'sort':
      return (
        <>
          <p>
            <b>Zo hoort het:</b>
          </p>
          <SolutionList
            items={question.bins.map(
              (bin, b) =>
                `${bin}: ${question.items
                  .filter(([, binIndex]) => binIndex === b)
                  .map(([label]) => label)
                  .join(', ')}`,
            )}
          />
        </>
      );
    case 'group3':
      return (
        <>
          <p>
            <b>Deze woorden horen samen:</b>
          </p>
          <SolutionList items={question.groups.map((group) => group.join(', '))} />
        </>
      );
    case 'source':
      return (
        <p>
          Dit is een <b>{question.kind} bron</b>. Ze bewijst: <b>{question.proves[0]}</b>
        </p>
      );
    case 'cloze':
      return (
        <p>
          Zo is de zin juist: <b>{fillCloze(question.text, question.answers)}</b>
        </p>
      );
    case 'multi':
      return (
        <>
          <p>
            <b>De juiste antwoorden zijn:</b>
          </p>
          <SolutionList items={question.answers.slice(0, question.n)} />
        </>
      );
    case 'fiche':
      return <SolutionList items={question.fields.map((f) => `${f.label}: ${f.answers[0]}`)} />;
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
