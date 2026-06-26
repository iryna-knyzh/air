import styles from './Header.module.scss';
import { asset } from '../../utils/asset';
import { navItems } from '../../data/landing';
import { HireButton } from '../HireButton';
import { BurgerMenu } from '../BurgerMenu';

export const Header = () => (
  <header className={styles.header}>
    <div className={`container ${styles.inner}`}>
      <a href="#top" className={styles.logo} aria-label="Air — home">
        <img src={asset('img/air/logo.svg')} alt="Air" />
      </a>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.label}>
              <a href={item.to} className={styles.navLink}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.actions}>
        <span className={styles.hire}>
          <HireButton />
        </span>
        <BurgerMenu items={navItems} />
      </div>
    </div>
  </header>
);
