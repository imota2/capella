import { Emblem } from '../../components/ui/Emblem';
import { profile } from '../../data/profile';
import styles from './HomeSection.module.css';

export function HomeSection() {
  return (
    <section id="home" className={styles.section} aria-label="Capella — arquivo digital">
      <div className={styles.haze} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.topStrip}>
          <span className={styles.documentMeta}>{profile.documentMeta.classification}</span>
          <span className={styles.coordinates}>{profile.documentMeta.coordinates}</span>
        </div>

        <div className={styles.body}>
          <div className={styles.identity}>
            <div className={styles.wordmarkGroup}>
              <span className={styles.fileRef}>FILE_000</span>
              <h1 className={`display-hero ${styles.title}`}>CAPELLA</h1>
              <span className={styles.seal} aria-hidden="true">АРХИВ</span>
            </div>
            <p className={styles.subtitle}>THE LOST ARCHIVE</p>
            <p className={`lead-text ${styles.presentation}`}>
              Um arquivo digital pessoal. Projetos, identidade e capacidades técnicas de Miguel
              Mota.
            </p>
            <p className={styles.signature}>
              {profile.handle} <span aria-hidden="true">/</span> {profile.role}
            </p>
          </div>

          <div className={styles.emblemWrap}>
            <Emblem
              size="lg"
              decorative={false}
              className={styles.emblem}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 300px, (min-width: 768px) 32vw, min(68vw, 280px)"
            />
            <span className={styles.emblemCaption}>{profile.mark}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
