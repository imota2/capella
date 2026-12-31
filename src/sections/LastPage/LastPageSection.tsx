import { profile } from '../../data/profile';
import styles from './LastPageSection.module.css';

export function LastPageSection() {
  const year = new Date().getFullYear();
  const email = profile.contacts.find((contact) => contact.id === 'email');
  const github = profile.contacts.find((contact) => contact.id === 'github');

  return (
    <section id="lastpage" className={styles.section} aria-label="Última página — Contato">
      <div className={styles.grain} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.documentHeader}>
          <span className={styles.archiveCode}>FILE_000</span>
          <span className={styles.classification}>REGISTRO PÚBLICO</span>
        </div>

        <div className={styles.wordmarkBlock}>
          <h2 className={styles.contactTitle}>Última página</h2>
          <p className={styles.contactSubtitle}>
            Canais diretos para comunicação. Registro aberto.
          </p>
        </div>

        <div className={styles.contactBlock}>
          <div className={styles.contactColumn}>
            {email && (
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>CORRESPONDÊNCIA</span>
                <a href={email.href} className={styles.contactValue}>
                  {email.value}
                </a>
              </div>
            )}
            {github && (
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>ARQUIVO PÚBLICO</span>
                <a href={github.href} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                  {github.value}
                </a>
              </div>
            )}
            <div className={styles.contactItem}>
              <span className={styles.contactLabel}>DIRETO</span>
              <a href="https://wa.me/5513991956321" target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                +55 13 99195-6321
              </a>
            </div>
          </div>

          <div className={styles.colophon}>
            <p className={styles.colophonLine}>
              {profile.fullName} <span aria-hidden="true">·</span> © {year}
            </p>
            <p className={styles.colophonPhrase}>
              NOT ALL WHO WANDER ARE LOST.
            </p>
          </div>
        </div>

        <div className={styles.ruleBlock}>
          <span className={styles.ruleMark}>—</span>
          <span className={styles.archiveMark}>CAPELLA — THE FORGOTTEN ARCHIVE</span>
          <span className={styles.ruleMark}>—</span>
        </div>
      </div>
    </section>
  );
}
