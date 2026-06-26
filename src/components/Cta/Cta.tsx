import styles from './Cta.module.scss';

const SHAPES = Array.from({ length: 10 });

export const Cta = () => (
  <section className={styles.cta}>
    <div className={styles.shapes} aria-hidden="true">
      {SHAPES.map((_, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <span key={i} className={styles.shape} />
      ))}
    </div>

    <div className={`container ${styles.content}`}>
      <h2 className={styles.heading}>Vision, Passion, Results</h2>
      <p className={styles.text}>
        We are sure that first-rate job is possible only if all three components
        are united.
      </p>
      <button type="button" className={styles.button}>
        Apply
      </button>
    </div>
  </section>
);
