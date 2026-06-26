import styles from './ServiceCard.module.scss';
import type { ServiceItem } from '../../types';
import { ArrowForward } from '../ui/Icons';

type Props = ServiceItem;

export const ServiceCard = ({ number, items }: Props) => (
  <article className={styles.card}>
    <span className={styles.number}>{number}</span>

    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>

    <button type="button" className={styles.more}>
      <span className={styles.icon}>
        <ArrowForward />
      </span>
      Learn more
    </button>
  </article>
);
