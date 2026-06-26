import styles from './Services.module.scss';
import { serviceItems } from '../../data/landing';
import { ServiceCard } from './ServiceCard';

export const Services = () => (
  <section className={styles.section} id="services">
    <div className={`container ${styles.inner}`}>
      <div className={styles.intro}>
        <span className={styles.eyebrow}>Services</span>
        <h2 className={styles.heading}>Air is a full service creative agency</h2>
        <p className={styles.text}>
          Deep analytics, strong strategy and bright creative ideas. We are sure
          that first-rate job is possible only if all three components are
          united.
        </p>
      </div>

      <div className={styles.cards}>
        {serviceItems.map((item) => (
          <ServiceCard key={item.number} {...item} />
        ))}
      </div>
    </div>
  </section>
);
