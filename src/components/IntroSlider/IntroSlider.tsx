import { useState } from 'react';
import styles from './IntroSlider.module.scss';
import type { IntroSlide } from '../../types';
import { ChevronLeft, ChevronRight } from '../ui/Icons';

type Props = {
  slides: IntroSlide[];
};

export const IntroSlider = ({ slides }: Props) => {
  const [index, setIndex] = useState(0);
  const current = slides[index];

  const move = (step: number) => {
    setIndex((prev) => (prev + step + slides.length) % slides.length);
  };

  return (
    <div className={styles.slider}>
      <img className={styles.photo} src={current.image} alt={current.caption} />

      <div className={styles.panel}>
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Previous"
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Next"
            onClick={() => move(1)}
          >
            <ChevronRight />
          </button>
        </div>

        <div className={styles.description}>
          <span className={styles.caption}>{current.caption}</span>
          <p className={styles.text}>{current.text}</p>
        </div>
      </div>
    </div>
  );
};
