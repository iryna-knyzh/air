import styles from './Expertise.module.scss';
import { expertiseItems } from '../../data/landing';
import { ExpertiseCard } from './ExpertiseCard';

export const Expertise = () => (
  <section className={styles.section} id="expertise">
    <div className="container">
      <h2 className={styles.heading}>Our expertise</h2>
      <div className={styles.grid}>
        {expertiseItems.map((item) => (
          <ExpertiseCard key={item.title} {...item} />
        ))}
      </div>
    </div>
  </section>
);
