import { useEffect, useState } from 'react';
import styles from './Confetti.module.css';

const COLORS = ['#f2b33d', '#a02c25', '#3f7d3a', '#1f5f8b'];
const PIECES = 28;
const LIFETIME_MS = 3500;

type Piece = { left: number; delay: number; color: string };

const createPieces = (): Piece[] =>
  Array.from({ length: PIECES }, (_, k) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.7,
    color: COLORS[k % COLORS.length] ?? '#f2b33d',
  }));

/** Een korte regen van confetti bij drie sterren. Ruimt zichzelf op. */
export const Confetti = () => {
  const [pieces] = useState(createPieces);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), LIFETIME_MS);
    return () => window.clearTimeout(id);
  }, []);

  if (!visible) return null;
  return (
    <div className={styles.conf} aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: `${p.left.toFixed(1)}%`,
            background: p.color,
            animationDelay: `${p.delay.toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
};
