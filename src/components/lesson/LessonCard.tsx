import { LessonIcon } from '@/components/icons/LessonIcon';
import { RichText } from '@/components/ui/RichText';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { cardSpeech, toParagraphs } from '@/lib/text';
import type { Card, LessonIconName } from '@/types/content';
import { CardBlock } from './CardBlocks';
import styles from './LessonCard.module.css';

type LessonCardProps = { card: Card; icon: LessonIconName; position: number; total: number };

export const LessonCard = ({ card, icon, position, total }: LessonCardProps) => (
  <article className={styles.card}>
    <div className={styles.head}>
      <LessonIcon name={icon} className={styles.icon} />
      <div className={styles.titles}>
        <small>
          Kaartje {position} van {total}
        </small>
        <h2>{card.title}</h2>
      </div>
      <SpeakButton text={cardSpeech(card)} />
    </div>
    {toParagraphs(card.text)
      .filter(Boolean)
      .map((paragraph) => (
        <RichText key={paragraph} as="p" className={styles.text} html={paragraph} />
      ))}
    {card.blocks?.map((block, i) => (
      <CardBlock key={i} block={block} />
    ))}
    {card.fact && (
      <div className={styles.fact}>
        <strong>Weetje!</strong>
        <RichText html={card.fact} />
      </div>
    )}
  </article>
);
