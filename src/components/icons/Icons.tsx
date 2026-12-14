import { cx } from '@/lib/classNames';
import styles from './icons.module.css';

export const StarIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg className={cx(styles.star, filled && styles.on)} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.5L12 17.3l-5.9 3.2 1.3-6.5-4.9-4.6 6.6-.8z" />
  </svg>
);

/** Drie sterren, waarvan er `count` gevuld zijn. */
export const StarRow = ({ count }: { count: number }) => (
  <>
    {[0, 1, 2].map((i) => (
      <StarIcon key={i} filled={i < count} />
    ))}
  </>
);

export const CoinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#f2b33d" />
    <circle cx="12" cy="12" r="6.6" fill="none" stroke="#b9801c" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="2.2" fill="#b9801c" />
  </svg>
);

export const SpeakerIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
    <path
      d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export const MuteIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
    <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const YesIcon = () => (
  <svg viewBox="0 0 24 24" role="img" aria-label="ja">
    <circle cx="12" cy="12" r="11" fill="#2e8b3a" />
    <path
      d="M7 12.5l3.2 3.2L17 9"
      stroke="#fff"
      strokeWidth="2.6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const NoIcon = () => (
  <svg viewBox="0 0 24 24" role="img" aria-label="nee">
    <circle cx="12" cy="12" r="11" fill="#c62f2a" />
    <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const YesNoIcon = ({ yes }: { yes: boolean }) => (yes ? <YesIcon /> : <NoIcon />);
