import styles from './Footer.module.scss';
import { asset } from '../../utils/asset';
import { footerNavItems } from '../../data/landing';
import { Facebook, Twitter, Instagram } from '../ui/Icons';

export const Footer = () => (
  <footer className={styles.footer} id="contact">
    <div className="container">
      <div className={styles.top}>
        <form
          className={styles.form}
          onSubmit={(event) => event.preventDefault()}
        >
          <h2 className={styles.title}>Send us a message</h2>
          <input className={styles.input} type="email" placeholder="Email" />
          <input className={styles.input} type="text" placeholder="Your name" />
          <input
            className={styles.input}
            type="text"
            placeholder="Your message"
          />
          <button type="submit" className={styles.send}>
            Send
          </button>
        </form>

        <div className={styles.contact}>
          <h2 className={styles.title}>Contact us</h2>

          <div className={styles.block}>
            <span className={styles.label}>Call us</span>
            <p className={styles.value}>654 321 987</p>
          </div>

          <div className={styles.block}>
            <span className={styles.label}>Visit us</span>
            <p className={styles.value}>2905 West Drive, Buffalo Grove</p>
          </div>

          <div className={styles.block}>
            <span className={styles.label}>Our socials</span>
            <div className={styles.socials}>
              <a href="#" aria-label="Facebook" className={styles.social}>
                <Facebook />
              </a>
              <a href="#" aria-label="Twitter" className={styles.social}>
                <Twitter />
              </a>
              <a href="#" aria-label="Instagram" className={styles.social}>
                <Instagram />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <a href="#top" className={styles.logo} aria-label="Air — home">
          <img src={asset('img/air/logo.svg')} alt="Air" />
        </a>

        <nav>
          <ul className={styles.nav}>
            {footerNavItems.map((item) => (
              <li key={item.label}>
                <a href={item.to} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  </footer>
);
