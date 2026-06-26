import { useEffect, useState } from 'react';
import styles from './BurgerMenu.module.scss';
import type { NavItem } from '../../types';
import { BurgerIcon, CloseIcon } from '../ui/Icons';
import { HireButton } from '../HireButton';

type Props = {
  items: NavItem[];
};

export const BurgerMenu = ({ items }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <div className={styles.burger}>
      <button
        type="button"
        className={styles.trigger}
        aria-label="Open menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <BurgerIcon />
      </button>

      <div className={`${styles.overlay} ${isOpen ? styles.open : ''}`}>
        <button
          type="button"
          className={styles.close}
          aria-label="Close menu"
          onClick={() => setIsOpen(false)}
        >
          <CloseIcon />
        </button>

        <nav>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.to}
                  className={styles.link}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <HireButton onClick={() => setIsOpen(false)} />
      </div>
    </div>
  );
};
