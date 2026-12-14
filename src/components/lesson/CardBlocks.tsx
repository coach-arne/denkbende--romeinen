import { Fragment } from 'react';
import { YesNoIcon } from '@/components/icons/Icons';
import { RichText } from '@/components/ui/RichText';
import { cx } from '@/lib/classNames';
import type { Block, RightsGroup } from '@/types/content';
import styles from './CardBlocks.module.css';

const Steps = ({ items }: { items: string[] }) => (
  <div className={styles.steps}>
    {items.map((item, i) => (
      <Fragment key={item}>
        {i > 0 && <i aria-hidden="true">→</i>}
        <span>
          <RichText html={item} />
        </span>
      </Fragment>
    ))}
  </div>
);

const Groups = ({ groups }: { groups: RightsGroup[] }) => (
  <div className={styles.two}>
    {groups.map((g) => (
      <div key={g.name} className={styles.col}>
        <h3>{g.name}</h3>
        <p>
          <YesNoIcon yes={g.free} /> {g.free ? 'vrij' : 'niet vrij'} &nbsp; <YesNoIcon yes={g.vote} />{' '}
          {g.vote ? 'mag stemmen' : 'mag niet stemmen'}
        </p>
        <p>
          <b>Mag:</b> {g.may}
        </p>
        <p>
          <b>Moet:</b> {g.must}
        </p>
      </div>
    ))}
  </div>
);

/** Rendert één bouwsteen van een leerkaartje. */
export const CardBlock = ({ block }: { block: Block }) => {
  switch (block.kind) {
    case 'list':
      return (
        <ul className={styles.list}>
          {block.items.map((item) => (
            <RichText key={item} as="li" html={item} />
          ))}
        </ul>
      );
    case 'steps':
      return <Steps items={block.items} />;
    case 'columns':
      return (
        <div className={styles.two}>
          {block.columns.map((c) => (
            <div key={c.title} className={styles.col}>
              <h3>{c.title}</h3>
              <ul>
                {c.items.map((item) => (
                  <RichText key={item} as="li" html={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case 'groups':
      return <Groups groups={block.groups} />;
    case 'numerals':
      return (
        <div className={cx(styles.nums, block.greek && styles.greek)}>
          {block.items.map((item) => (
            <div key={item.symbol}>
              <b>{item.symbol}</b>
              {item.label}
            </div>
          ))}
        </div>
      );
  }
};
