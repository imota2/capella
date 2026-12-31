import { SectionHeading } from '../../components/ui/SectionHeading';
import { profile } from '../../data/profile';
import styles from './IdentitySection.module.css';

function asList(value: string | readonly string[]): string[] {
  if (Array.isArray(value)) return value.map((entry) => String(entry));
  return [String(value)];
}

function asText(value: string | readonly string[]): string {
  return asList(value).join(' / ');
}

const metadata = [
  { label: 'Localização', value: asText(profile.location) },
  { label: 'Idiomas', value: asText(profile.languages) },
  { label: 'Status', value: asText(profile.status) },
  { label: 'Arquivo', value: profile.documentMeta.archive },
]

const trajectory = asList(profile.trajectory)
const interests = asList(profile.interests)
const focus = asList(profile.focus)

export function IdentitySection() {
  return (
    <section id="identity" className={styles.section}>
      <div className="container">
        <SectionHeading
          code="SUBJECT RECORD"
          title="Identidade"
          description="Registro documental do sujeito."
        />

        <div className={styles.dossier}>
          <div className={styles.primary}>
            <div className={styles.recordBlock}>
              <span className={styles.recordNumber}>001</span>
              <p className={`label ${styles.recordStamp}`}>
                {profile.documentMeta.archive} / {profile.documentMeta.classification}
              </p>
              <h3 className={`display-title ${styles.name}`}>{profile.fullName}</h3>
              <p className={styles.publicMark}>
                {profile.publicName} <span aria-hidden="true">/</span> {profile.handle}
              </p>
              <p className={styles.role}>{profile.role}</p>
            </div>

            <ul className={styles.focusList} aria-label="Áreas de foco">
              {focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <dl className={styles.metadata}>
              {metadata.map((row) => (
                <div className={styles.metadataRow} key={row.label}>
                  <dt className="label">{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.aside}>
            <figure className={styles.portrait}>
              <div className={styles.portraitFrame}>
                <span className={styles.tick} aria-hidden="true" />
                <p className={styles.portraitText}>Fotografia do sujeito — não fornecida</p>
                <p className={`label ${styles.portraitCode}`}>RETRATO / PENDENTE</p>
              </div>
            </figure>
          </div>
        </div>

        <blockquote className={styles.manifesto}>
          <span className={styles.quoteMark}>“</span>
          <p>{profile.manifesto}</p>
        </blockquote>

        <p className={`lead-text ${styles.bio}`}>{profile.bio}</p>

        <div className={styles.editorial}>
          <div className={styles.block}>
            <h3 className={styles.blockTitle}>Trajetória declarada</h3>
            <ol className={styles.plainList}>
              {trajectory.map((item, index) => (
                <li key={item}>
                  <span className={styles.listNumber}>{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.block}>
            <h3 className={styles.blockTitle}>Formação declarada</h3>
            <ul className={styles.plainList}>
              {profile.formation.map((item) => (
                <li key={item.title}>
                  <span className={styles.formationTitle}>{item.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.interestsBlock}>
            <h3 className={styles.blockTitle}>Ambiente &amp; interesses</h3>
            <ul className={styles.tags}>
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
