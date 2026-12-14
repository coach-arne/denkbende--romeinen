import type { ElementType, ReactNode } from 'react';
import { cx } from '@/lib/classNames';
import styles from './Page.module.css';

/** Brede sectie met zijmarges (startpagina en voettekst). */
export const Band = ({
  as: Tag = 'section',
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) => <Tag className={cx(styles.band, className)}>{children}</Tag>;

export const Wrap = ({ as: Tag = 'div', children }: { as?: ElementType; children: ReactNode }) => (
  <Tag className={styles.wrap}>{children}</Tag>
);

/** Smalle kolom voor lessen en quizzen. */
export const Stage = ({ className, children }: { className?: string; children: ReactNode }) => (
  <div className={cx(styles.stage, className)}>{children}</div>
);
