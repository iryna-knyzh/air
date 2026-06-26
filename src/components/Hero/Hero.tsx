import styles from './Hero.module.scss';
import { introSlides } from '../../data/landing';
import { IntroSlider } from '../IntroSlider';

export const Hero = () => (
  <section className={styles.hero} id="top">
    <div className={`container ${styles.inner}`}>
      <div className={styles.title}>
        <h1 className={styles.heading}>Strategic Agency</h1>
        <p className={styles.subtitle}>
          We believe in the power of bold ideas that can solve business
          challenges.
        </p>
        <a href="#services" className={styles.button}>
          Learn more
        </a>
      </div>

      <div className={styles.media}>
        <IntroSlider slides={introSlides} />
      </div>
    </div>
  </section>
);
