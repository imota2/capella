import { SectionHeading } from '../../components/ui/SectionHeading';
import { CAPABILITY_CATEGORIES } from '../../data/capabilities';
import styles from './CapabilitiesSection.module.css';

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className={styles.section} aria-label="Experiência — Capacidades técnicas">
      <div className={`container ${styles.inner}`}>
        <div className={styles.documentHeader}>
          <span className={styles.archiveCode}>REG-01–08</span>
          <span className={styles.classification}>REGISTRO PÚBLICO</span>
        </div>

        <SectionHeading
          code="03 / EXPERIÊNCIA"
          title="Capacidades"
          description="Ferramentas, linguagens e ambientes registrados nos projetos."
        />

        <p className={styles.note}>
          Registro baseado em tecnologias efetivamente utilizadas nos projetos e ambientes
          documentados — sem níveis atribuídos.
        </p>

        <ol className={styles.ledger}>
          {CAPABILITY_CATEGORIES.map((category) => (
            <li className={styles.category} key={category.code}>
              <div className={styles.categoryHead}>
                <span className={styles.code}>{category.code}</span>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
              </div>

              <ul className={styles.items}>
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {category.note && <p className={styles.categoryNote}>{category.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
