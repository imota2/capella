import { Emblem } from '../../components/ui/Emblem';
import { profile } from '../../data/profile';
import styles from './HomeSection.module.css';

export function HomeSection() {
  return (
    <section id="home" className={styles.section} aria-label="Capella — arquivo digital">
      <div className={`container ${styles.inner}`}>
        <div className={styles.topStrip}>
          <span className={styles.documentMeta}>{profile.documentMeta.classification}</span>
          <span className={styles.coordinates}>{profile.documentMeta.coordinates}</span>
        </div>

        <div className={styles.body}>
          <div className={styles.identity}>
            <h1 className={`display-hero ${styles.title}`}>CAPELLA</h1>
            <p className={styles.subtitle}>THE LOST ARCHIVE</p>
            <p className={`lead ${styles.presentation}`}>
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
            <span className={`label ${styles.emblemCaption}`}>{profile.mark}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
