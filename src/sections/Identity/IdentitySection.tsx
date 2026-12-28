import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { profile } from '../../data/profile'
import styles from './IdentitySection.module.css'

function asList(value: string | readonly string[]): string[] {
  if (Array.isArray(value)) return value.map((entry) => String(entry))
  return [String(value)]
}

function asText(value: string | readonly string[]): string {
  return asList(value).join(' / ')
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
        <Reveal>
          <SectionHeading
            code="SUBJECT RECORD"
            title="Identidade"
            cyrillic="ЛИЧНОЕ ДЕЛО"
            description="Registro documental do sujeito."
          />
        </Reveal>

        <div className={styles.dossier}>
          <Reveal className={styles.primary}>
            <p className={`label ${styles.recordStamp}`}>
              {profile.documentMeta.archive} / {profile.documentMeta.classification}
            </p>
            <h3 className={`display-title ${styles.name}`}>{profile.fullName}</h3>
            <p className={styles.publicMark}>
              {profile.publicName}
              <span aria-hidden="true"> / </span>
              {profile.handle}
            </p>
            <p className={styles.role}>{profile.role}</p>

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
          </Reveal>

          <Reveal delay={100} className={styles.aside}>
            <figure className={styles.portrait}>
              <div
                className={styles.portraitFrame}
                role="img"
                aria-label="Fotografia do sujeito — não fornecida"
              >
                <span className={`${styles.tick} ${styles.tickTL}`} aria-hidden="true" />
                <span className={`${styles.tick} ${styles.tickTR}`} aria-hidden="true" />
                <span className={`${styles.tick} ${styles.tickBL}`} aria-hidden="true" />
                <span className={`${styles.tick} ${styles.tickBR}`} aria-hidden="true" />
                <span className={`cyrillic-accent ${styles.portraitCyrillic}`}>ФОТОГРАФИЯ</span>
                <span className={styles.portraitText}>Fotografia do sujeito — não fornecida</span>
                <span className={`label ${styles.portraitCode}`}>RETRATO / PENDENTE</span>
              </div>
              <figcaption className={`label ${styles.portraitCaption}`}>
                {profile.handle} — {profile.documentMeta.seal}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <blockquote className={styles.manifesto}>
            <p>{profile.manifesto}</p>
          </blockquote>
        </Reveal>

        <Reveal delay={120}>
          <p className={`body-text ${styles.bio}`}>{profile.bio}</p>
        </Reveal>

        <div className={styles.editorial}>
          <Reveal className={styles.block}>
            <h3 className={styles.blockTitle}>Trajetória declarada</h3>
            <ul className={styles.plainList}>
              {trajectory.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className={styles.block}>
            <h3 className={styles.blockTitle}>Formação declarada</h3>
            <ul className={styles.plainList}>
              {profile.formation.map((item) => (
                <li key={item.title}>
                  <span className={styles.formationTitle}>{item.title}</span>
                  {item.detail && <span className={styles.formationDetail}>{item.detail}</span>}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={140} className={styles.interestsBlock}>
            <h3 className={styles.blockTitle}>Ambiente &amp; interesses</h3>
            <ul className={styles.tags}>
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default IdentitySection
