import { Button } from '@/components/ui/Button';
import styles from './LessonNav.module.css';

type LessonNavProps = {
  index: number;
  count: number;
  onPrev: () => void;
  onNext: () => void;
  onQuiz: () => void;
};

export const LessonNav = ({ index, count, onPrev, onNext, onQuiz }: LessonNavProps) => {
  const isLast = index === count - 1;
  return (
    <>
      <div className={styles.dots} aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <i key={i} className={i === index ? styles.on : undefined} />
        ))}
      </div>
      <div className={styles.nav}>
        {index > 0 && (
          <Button variant="secondary" onClick={onPrev}>
            Vorige
          </Button>
        )}
        <Button className={styles.next} onClick={isLast ? onQuiz : onNext}>
          {isLast ? 'Start de quiz!' : 'Volgende'}
        </Button>
      </div>
      {!isLast && (
        <Button variant="ghost" className={styles.skip} onClick={onQuiz}>
          Ik ken het al, meteen naar de quiz
        </Button>
      )}
    </>
  );
};
