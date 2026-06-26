import styles from './TestimonialCard.module.scss';
import type { Testimonial } from '../../types';
import { QuoteMark } from '../ui/Icons';

type Props = Testimonial;

export const TestimonialCard = ({ photo, quote, name, company }: Props) => (
  <article className={styles.card}>
    <div className={styles.avatar}>
      <span className={`${styles.shape} ${styles.shapeTop}`} />
      <span className={`${styles.shape} ${styles.shapeBottom}`} />
      <img className={styles.photo} src={photo} alt={name} />
    </div>

    <QuoteMark className={styles.quoteIcon} />
    <p className={styles.quote}>{quote}</p>

    <div className={styles.meta}>
      <span className={styles.name}>{name}</span>
      <span className={styles.company}>{company}</span>
    </div>
  </article>
);
