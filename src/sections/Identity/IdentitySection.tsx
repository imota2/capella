import { SectionHeading } from '../../components/ui/SectionHeading';
import { profile } from '../../data/profile';
import styles from './IdentitySection.module.css';

function asList(value: string | readonly string[]): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item));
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
    <section id="identity" className={styles.section} aria-label="Perfil — Identidade">
      <div className={styles.grain} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.documentHeader}>
          <span className={styles.archiveCode}>FILE_001</span>
          <span className={styles.classification}>
            {profile.documentMeta.archive} / {profile.documentMeta.classification}
          </span>
        </div>

        <SectionHeading
          code="01 / PERFIL"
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
              <h2 className={styles.name}>{profile.fullName}</h2>
              <p className={styles.publicMark}>
                {profile.publicName} <span aria-hidden="true">/</span> {profile.handle}
              </p>
              <p className={styles.role}>{profile.role}</p>
              <p className={styles.manifesto}>
                <span className={styles.quoteMark}>“</span>{profile.manifesto}
              </p>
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
            <div className={styles.bioBlock}>
              <p className={styles.bioLead}>Sobre</p>
              <p className={styles.bioText}>{profile.bio}</p>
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

        <div className={styles.trajectoryBlock}>
          <h3 className={styles.blockTitle}>Trajetória declarada</h3>
          <ol className={styles.trajectoryList}>
            {trajectory.map((item, index) => (
              <li key={item}>
                <span className={styles.listNumber}>{index + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.formationBlock}>
          <h3 className={styles.blockTitle}>Formação declarada</h3>
          <ul className={styles.formationList}>
            {profile.formation.map((item) => (
              <li key={item.title}>
                <span className={styles.formationTitle}>{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
