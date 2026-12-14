import { useSetAtom } from 'jotai';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Stage } from '@/components/layout/Page';
import { CoinIcon, StarRow } from '@/components/icons/Icons';
import { Pullus } from '@/components/icons/Pullus';
import { Button, ButtonLink } from '@/components/ui/Button';
import { usePageReset } from '@/hooks/usePageReset';
import { buildQuiz, buildRetryQuiz, quizBackPath } from '@/lib/quiz';
import { startQuizAtom, type QuizSession } from '@/state/quiz';
import { Confetti } from './Confetti';
import { GoalBreakdown } from './GoalBreakdown';
import styles from './Results.module.css';

const MESSAGES = [
  'Niet erg! Lees de kaartjes nog eens rustig en probeer opnieuw.',
  'Goed bezig! Nog een beetje oefenen en je kent het.',
  'Heel goed gedaan! Je weet al heel veel.',
  'Perfect! Jij bent een echte kenner!',
] as const;

export const Results = ({ session }: { session: QuizSession }) => {
  const startQuiz = useSetAtom(startQuizAtom);
  usePageReset('results');
  if (!session.result) return null;

  const { stars, correct, total } = session.result;
  const { mode, wrong } = session;
  const back = quizBackPath(mode);

  const playAgain = () => {
    const setup = buildQuiz({ kind: mode.kind, id: mode.id, level: mode.level });
    if (setup) startQuiz(setup);
  };

  return (
    <Stage className={styles.res}>
      <Breadcrumb label={session.title} />
      <Pullus className={styles.mascot} />
      <h2>{MESSAGES[stars]}</h2>
      <div className={styles.bigStars} role="img" aria-label={`${stars} van 3 sterren`}>
        <StarRow count={stars} />
      </div>
      <p className={styles.score}>
        Je had er {correct} van de {total} juist.
      </p>
      <div className={styles.earn}>
        <CoinIcon />+{correct} munten
      </div>
      {(mode.kind === 'exam' || mode.kind === 'goal') && <GoalBreakdown perGoal={session.perGoal} />}
      <div className={styles.btns}>
        {wrong.length > 0 && (
          <Button onClick={() => startQuiz(buildRetryQuiz(mode, wrong))}>
            Oefen je foutjes ({wrong.length})
          </Button>
        )}
        <Button variant={wrong.length > 0 ? 'secondary' : 'primary'} onClick={playAgain}>
          Nog eens spelen
        </Button>
        <ButtonLink to={back.to} variant="secondary">
          {back.label}
        </ButtonLink>
      </div>
      {stars === 3 && <Confetti />}
    </Stage>
  );
};
