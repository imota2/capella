import { NAV_ITEMS } from '../../data/navigation';
import { PROJECTS } from '../../data/projects';
import styles from './IndexSection.module.css';

const INDEX_LABELS: Record<string, { code: string; label: string; description: string }> = {
  home: { code: '00', label: 'ENTRADA', description: 'Entrada do arquivo' },
  index: { code: '00', label: 'ÍNDICE', description: 'Índice de seções do arquivo' },
  profile: { code: '01', label: 'PERFIL', description: 'Registro documental do sujeito' },
  archive: { code: '02', label: 'ARQUIVO', description: 'Registros recuperados do trabalho' },
  capabilities: { code: '03', label: 'EXPERIÊNCIA', description: 'Capacidades técnicas registradas' },
  lastpage: { code: '04', label: 'ÚLTIMA PÁGINA', description: 'Canais diretos para comunicação' },
};

export function IndexSection() {
  return (
    <section id="index" className={styles.section} aria-label="Índice do arquivo">
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.documentHeader}>
          <span className={styles.archiveCode}>FILE_000</span>
          <span className={styles.classification}>REGISTRO PÚBLICO</span>
          <span className={styles.coordinates}>23°33′S 46°38′W</span>
        </div>

        <div className={styles.wordmarkBlock}>
          <h1 className={styles.title}>CAPELLA</h1>
          <div className={styles.rule}>
            <span className={styles.ruleLeft} />
            <span className={styles.ruleRight} />
          </div>
          <p className={styles.subtitle}>THE FORGOTTEN ARCHIVE</p>
        </div>

        <div className={styles.annotationBlock}>
          <p className={styles.annotation}>
            Um arquivo digital recuperado. Projetos, identidade e capacidades de Miguel Mota.
          </p>
          <p className={styles.handleLine}>
            rmotkka <span aria-hidden="true">/</span> Desenvolvedor e criador
          </p>
        </div>

        <nav className={styles.navIndex} aria-label="Índice de seções do arquivo">
          <ol className={styles.indexList}>
            {NAV_ITEMS.map((item) => {
              const index = INDEX_LABELS[item.id];
              return (
                <li key={item.id} className={styles.indexItem}>
                  <a
                    href={`#${item.id}`}
                    className={styles.indexLink}
                  >
                    <span className={styles.indexNumber}>{index.code}</span>
                    <span className={styles.indexLabel}>{index.label}</span>
                    <span className={styles.indexDescription}>{index.description}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className={styles.projectsLedger}>
          <p className={styles.ledgerTitle}>PROJETOS REGISTRADOS</p>
          <div className={styles.projectsGrid}>
            {PROJECTS.map((project) => (
              <div className={styles.projectItem} key={project.id}>
                <span className={styles.projectNumber}>{project.id}</span>
                <span className={styles.projectName}>{project.name}</span>
                <span className={styles.projectStatus}>{project.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.entryHint}>
          <span className={styles.entryMarker}>▸</span>
          <span className={styles.entryText}>Selecionar uma seção</span>
        </div>
      </div>
    </section>
  );
}
