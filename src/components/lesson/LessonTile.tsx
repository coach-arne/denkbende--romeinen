import { useAtomValue } from 'jotai';
import { Link } from 'react-router-dom';
import { StarRow } from '@/components/icons/Icons';
import { LessonIcon } from '@/components/icons/LessonIcon';
import { cx } from '@/lib/classNames';
import { starsByIdAtom } from '@/state/progress';
import type { LessonIconName } from '@/types/content';
import styles from './LessonTile.module.css';

export type TileItem = {
  id: string;
  label: string;
  title: string;
  pages: string;
  icon: LessonIconName;
  /** Ondersteunende les: krijgt het label "extra oefening". */
  supporting?: boolean;
};

type LessonTileProps = {
  item: TileItem;
  to: string;
  variant?: 'greek' | 'exam';
  /** Tegels zonder sterren (woordenboek, zelfcontrole). */
  hideStars?: boolean;
};

export const LessonTile = ({ item, to, variant, hideStars }: LessonTileProps) => {
  const stars = useAtomValue(starsByIdAtom)[item.id] ?? 0;
  return (
    <Link to={to} className={cx(styles.tile, variant && styles[variant])}>
      <LessonIcon name={item.icon} className={styles.icon} />
      <span className={styles.text}>
        <small className={styles.label}>
          {item.supporting ? 'extra oefening' : item.label}
          {item.pages && ` · ${item.pages}`}
        </small>
        <span className={styles.title}>{item.title}</span>
        {!hideStars && (
          <span className={styles.stars} role="img" aria-label={`${stars} van 3 sterren`}>
            <StarRow count={stars} />
          </span>
        )}
      </span>
    </Link>
  );
};
