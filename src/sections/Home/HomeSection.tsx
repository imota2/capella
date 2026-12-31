import { Emblem } from '../../components/ui/Emblem';
import { profile } from '../../data/profile';
import styles from './HomeSection.module.css';

export function HomeSection() {
  return (
    <section id="home" className={styles.section} aria-label="Entrada — CAPELLA">
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.documentHeader}>
          <span className={styles.archiveCode}>FILE_000</span>
          <span className={styles.classification}>
            {profile.documentMeta.classification}
          </span>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.wordmarkCol}>
            <h1 className={styles.title}>CAPELLA</h1>
            <div className={styles.rule}>
              <span className={styles.ruleLeft} />
              <span className={styles.ruleRight} />
            </div>
          </div>

          <div className={styles.annotationCol}>
            <p className={styles.annotation}>
              Um arquivo digital pessoal. Projetos, identidade e capacidades técnicas de{' '}
              <span className={styles.annotationName}>{profile.fullName}</span>.
            </p>
            <p className={styles.handleLine}>
              rmotkka <span aria-hidden="true">/</span> {profile.role}
            </p>
          </div>

          <div className={styles.emblemCol}>
            <Emblem
              size="md"
              decorative={false}
              className={styles.emblem}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 240px, (min-width: 768px) 28vw, min(70vw, 220px)"
            />
            <span className={styles.emblemCaption}>{profile.mark}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
