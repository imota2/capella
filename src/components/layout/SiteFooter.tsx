import { profile } from '../../data/profile';
import { Emblem } from '../ui/Emblem';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  const year = new Date().getFullYear();
  const email = profile.contacts.find((contact) => contact.id === 'email');
  const github = profile.contacts.find((contact) => contact.id === 'github');

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {/* Main phrase - centered */}
        <div className={styles.phraseBlock}>
          <h1 className={styles.phrase}>NOT ALL WHO WANDER ARE LOST.</h1>
          <p className={styles.transmission}>
            FINAL TRANSMISSION <span className={styles.separator}>/</span> CAPELLA
          </p>
        </div>

        {/* Divider line */}
        <div className={styles.divider} />

        {/* Lower area - single row */}
        <div className={styles.lowerArea}>
          {/* Left: Emblem and brand */}
          <div className={styles.leftGroup}>
            <Emblem size="sm" decorative className={styles.emblem} />
            <p className={styles.title}>CAPELLA</p>
            <p className={styles.subtitle}>THE LOST ARCHIVE</p>
          </div>

          {/* Center: Links */}
          <nav className={styles.links} aria-label="Contato">
            {github ? (
              <a
                className={styles.link}
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            ) : null}
            {email ? (
              <a className={styles.link} href={email.href} target="_blank" rel="noopener noreferrer">
                Email
              </a>
            ) : null}
          </nav>

          {/* Right: Author info */}
          <div className={styles.authorInfo}>
            <p className={styles.author}>{profile.fullName}</p>
            <p className={styles.copy}>© {year}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}