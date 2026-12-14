import { useAtomValue, useSetAtom } from 'jotai';
import { Link } from 'react-router-dom';
import { CoinIcon, MuteIcon, SpeakerIcon, StarIcon } from '@/components/icons/Icons';
import { cx } from '@/lib/classNames';
import {
  MAX_TOTAL_STARS,
  coinsAtom,
  soundEnabledAtom,
  toggleSoundAtom,
  totalStarsAtom,
} from '@/state/progress';
import styles from './TopBar.module.css';

export const TopBar = () => {
  const coins = useAtomValue(coinsAtom);
  const stars = useAtomValue(totalStarsAtom);
  const soundOn = useAtomValue(soundEnabledAtom);
  const toggleSound = useSetAtom(toggleSoundAtom);

  return (
    <header className={styles.top}>
      <Link to="/" className={styles.brand} aria-label="Naar de kaart">
        Wereld
      </Link>
      <span className={styles.pill} title="Munten">
        <CoinIcon />
        <b data-testid="coins">{coins}</b>
      </span>
      <span className={cx(styles.pill, styles.stars)} title="Sterren">
        <StarIcon filled />
        <b data-testid="stars">
          {stars} / {MAX_TOTAL_STARS}
        </b>
      </span>
      <button
        type="button"
        className={styles.pill}
        aria-label="Geluid aan of uit"
        aria-pressed={soundOn}
        onClick={() => toggleSound()}
      >
        {soundOn ? <SpeakerIcon /> : <MuteIcon />}
      </button>
    </header>
  );
};
