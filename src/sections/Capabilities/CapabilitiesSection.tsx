import { SectionHeading } from '../../components/ui/SectionHeading';
import { CAPABILITY_CATEGORIES } from '../../data/capabilities';
import styles from './CapabilitiesSection.module.css';

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className={styles.section}>
      <div className="container">
        <SectionHeading
          code="TECHNICAL RECORD"
          title="Capacidades"
          cyrillic="ТЕХНИЧЕСКИЙ АРХИВ"
          description="Ferramentas, linguagens e ambientes registrados nos projetos."
        />

        <p className={styles.note}>
          Registro baseado em tecnologias efetivamente utilizadas nos projetos e ambientes
          documentados — sem níveis atribuídos.
        </p>

        <ol className={styles.ledger}>
          {CAPABILITY_CATEGORIES.map((category) => (
            <li className={styles.category} key={category.title}>
              <div className={styles.categoryHead}>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
                <span className={`cyrillic-accent ${styles.cyrillic}`}>{category.cyrillic}</span>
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
