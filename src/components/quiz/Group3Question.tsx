import { useState } from 'react';
import { useFlash } from '@/hooks/useFlash';
import { useTone } from '@/hooks/useTone';
import { findMatchingGroup, withinMisses } from '@/lib/grading';
import { TapChip } from './TapChip';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

type Props = {
  groups: string[][];
  tiles: string[];
  onAnswer: (outcome: AnswerOutcome) => void;
};

const GROUP_SIZE = 3;
const tileColor = (index: number) => [styles.tile0, styles.tile1, styles.tile2][index % 3];

/** Welke drie woorden horen samen? Tik drie tegels; horen ze samen, dan krijgen ze een kleur en blijven ze staan. */
export const Group3Question = ({ groups, tiles, onAnswer }: Props) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const { isFlashing, flash } = useFlash();
  const tone = useTone();

  const groupOf = (word: string) => groups.findIndex((g, gi) => found.includes(gi) && g.includes(word));

  const tapTile = (word: string) => {
    if (groupOf(word) >= 0) return;
    if (selected.includes(word)) {
      setSelected(selected.filter((w) => w !== word));
      return;
    }
    const next = [...selected, word];
    if (next.length < GROUP_SIZE) {
      setSelected(next);
      return;
    }
    const match = findMatchingGroup(next, groups);
    setSelected([]);
    if (match < 0 || found.includes(match)) {
      setMisses(misses + 1);
      flash(...next);
      tone(false);
      return;
    }
    const nextFound = [...found, match];
    setFound(nextFound);
    if (nextFound.length === groups.length) onAnswer({ ok: withinMisses(misses), misses });
    else tone(true);
  };

  return (
    <>
      <p className={styles.hint}>Tik drie woorden die samen horen.</p>
      <div className={styles.tiles}>
        {tiles.map((word) => {
          const group = groupOf(word);
          return (
            <TapChip
              key={word}
              selected={selected.includes(word)}
              shaking={isFlashing(word)}
              disabled={group >= 0}
              className={group >= 0 ? tileColor(group) : undefined}
              onClick={() => tapTile(word)}
            >
              {word}
            </TapChip>
          );
        })}
      </div>
    </>
  );
};
