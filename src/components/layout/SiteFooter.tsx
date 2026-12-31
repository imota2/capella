import { profile } from '../../data/profile';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  const year = new Date().getFullYear();
  const email = profile.contacts.find((contact) => contact.id === 'email');
  const github = profile.contacts.find((contact) => contact.id === 'github');

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.phrase}>NOT ALL WHO WANDER ARE LOST.</p>
        <p className={styles.transmission}>
          FINAL TRANSMISSION <span className={styles.separator}>/</span> CAPELLA
        </p>

        <div className={styles.colophon}>
          <p className={styles.author}>
            {profile.fullName} <span aria-hidden="true">·</span> © {year}
          </p>
          <nav className={styles.links} aria-label="Contato final">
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
            {email ? <a className={styles.link} href={email.href}>Email</a> : null}
          </nav>
        </div>
      </div>
    </footer>
  );
}
