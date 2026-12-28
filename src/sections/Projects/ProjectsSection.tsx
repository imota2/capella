import { ActionLink } from '../../components/ui/ActionLink'
import { FileTag } from '../../components/ui/FileTag'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { PROJECTS, type ProjectRecord } from '../../data/projects'
import styles from './ProjectsSection.module.css'

type Variant = ProjectRecord['layout']

type Row =
  | { kind: 'single'; project: ProjectRecord; index: number }
  | { kind: 'pair'; projects: [ProjectRecord, ProjectRecord]; indexes: [number, number] }

const rows: Row[] = []
PROJECTS.forEach((project, index) => {
  const last = rows[rows.length - 1]
  if (
    project.layout === 'compact' &&
    last?.kind === 'single' &&
    last.project.layout === 'compact'
  ) {
    rows[rows.length - 1] = {
      kind: 'pair',
      projects: [last.project, project],
      indexes: [last.index, index],
    }
  } else {
    rows.push({ kind: 'single', project, index })
  }
})

function variantClass(variant: Variant): string {
  if (variant === 'wide') return styles.wide
  if (variant === 'compact') return styles.compact
  return styles.standard
}

interface ProjectEntryProps {
  project: ProjectRecord
  index: number
  variant: Variant
}

function ProjectEntry({ project, index, variant }: ProjectEntryProps) {
  const hasLinks = Boolean(project.repository || project.demo)

  return (
    <article
      id={project.id}
      className={`${styles.record} ${variantClass(variant)} ${
        variant === 'standard' && index % 2 === 1 ? styles.reverse : ''
      }`}
    >
      <figure className={styles.plateFigure}>
        <img
          className={styles.plate}
          src={project.plate}
          alt={`Diagrama editorial do registro ${project.id}: ${project.name}`}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
        />
        <figcaption className={`label ${styles.plateCaption}`}>
          {project.id} / PRANCHA EDITORIAL
        </figcaption>
      </figure>

      <div className={styles.body}>
        <div className={styles.mainColumn}>
          <div className={styles.head}>
            <FileTag code={project.id} status={project.status} />
            {project.codename && (
              <span className={`label ${styles.codename}`}>{project.codename}</span>
            )}
          </div>

          <h3 className={styles.title}>{project.name}</h3>
          <p className={styles.description}>{project.description}</p>
        </div>

        <div className={styles.sideColumn}>
          <div className={styles.details}>
            <div className={styles.detailGroup}>
              <h4 className={`label ${styles.detailLabel}`}>Registro de função</h4>
              <ul className={styles.features}>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className={styles.detailGroup}>
              <h4 className={`label ${styles.detailLabel}`}>Tecnologias</h4>
              <ul className={styles.techTags}>
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>

          <dl className={styles.meta}>
            <div className={styles.metaItem}>
              <dt className="label">Origem</dt>
              <dd>{project.origin}</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className="label">Situação</dt>
              <dd>{project.status}</dd>
            </div>
          </dl>

          {hasLinks ? (
            <div className={styles.links}>
              {project.repository && (
                <ActionLink href={project.repository} external variant="ghost">
                  Repositório
                </ActionLink>
              )}
              {project.demo && (
                <ActionLink href={project.demo} external variant="ghost">
                  Demonstração
                </ActionLink>
              )}
            </div>
          ) : (
            <p className={`meta ${styles.access}`}>Acesso: registro local / links a confirmar</p>
          )}
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <Reveal>
          <SectionHeading
            code="RECOVERED FILES"
            title="Projetos"
            cyrillic="ВОССТАНОВЛЕННЫЕ ДЕЛА"
            description="Registros recuperados do trabalho em andamento e concluído."
          />
        </Reveal>

        <Reveal delay={80}>
          <nav className={styles.ledger} aria-label="Índice de registros recuperados">
            <p className={`label ${styles.ledgerTitle}`}>ÍNDICE DE REGISTROS</p>
            <ul className={styles.ledgerList}>
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a className={styles.ledgerLink} href={`#${project.id}`}>
                    {project.id}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <div className={styles.records}>
          {rows.map((row) =>
            row.kind === 'pair' ? (
              <div className={styles.pairRow} key={row.projects.map((p) => p.id).join('-')}>
                {row.projects.map((project, position) => (
                  <Reveal key={project.id} delay={position * 80} className={styles.pairCell}>
                    <ProjectEntry
                      project={project}
                      index={row.indexes[position]}
                      variant="compact"
                    />
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal key={row.project.id}>
                <ProjectEntry
                  project={row.project}
                  index={row.index}
                  variant={row.project.layout}
                />
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
