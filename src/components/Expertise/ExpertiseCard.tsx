import styles from './ExpertiseCard.module.scss';
import type { ExpertiseItem } from '../../types';

type Props = ExpertiseItem;

export const ExpertiseCard = ({ image, title, text }: Props) => (
  <article className={styles.card}>
    <div className={styles.photo}>
      <img src={image} alt={title} />
    </div>
    <h3 className={styles.title}>{title}</h3>
    <p className={styles.text}>{text}</p>
  </article>
);
