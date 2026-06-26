import styles from './Testimonials.module.scss';
import { testimonials } from '../../data/landing';
import { TestimonialCard } from './TestimonialCard';

export const Testimonials = () => (
  <section className={styles.section} id="testimonials">
    <div className="container">
      <div className={styles.header}>
        <span className={styles.eyebrow}>Testimonials</span>
        <h2 className={styles.heading}>What people say</h2>
      </div>

      <div className={styles.grid}>
        {testimonials.map((item) => (
          <TestimonialCard key={item.name} {...item} />
        ))}
      </div>
    </div>
  </section>
);
