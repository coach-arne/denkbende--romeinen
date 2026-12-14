import { useState } from 'react';
import { cx } from '@/lib/classNames';
import type { ChoiceOption } from '@/lib/presentation';
import styles from './Quiz.module.css';

type Props = {
  options: ChoiceOption[];
  roman?: boolean;
  /** Wordt één keer aangeroepen met de gekozen optie. */
  onChoose: (option: ChoiceOption) => void;
};

/** Een rij antwoordknoppen waarvan je er één kiest; het juiste wordt groen, een foute rood. */
export const ChoiceButtons = ({ options, roman, onChoose }: Props) => {
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;

  const choose = (index: number) => {
    const option = options[index];
    if (answered || !option) return;
    setChosen(index);
    onChoose(option);
  };

  return (
    <div className={styles.opts}>
      {options.map((option, i) => (
        <button
          key={option.label}
          type="button"
          className={cx(
            styles.opt,
            roman && styles.rom,
            answered && option.correct && styles.ok,
            chosen === i && !option.correct && styles.bad,
          )}
          disabled={answered}
          onClick={() => choose(i)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
