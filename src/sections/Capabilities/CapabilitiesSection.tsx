import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { CAPABILITY_CATEGORIES } from '../../data/capabilities'
import styles from './CapabilitiesSection.module.css'

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className={styles.section}>
      <div className="container">
        <Reveal>
          <SectionHeading
            code="TECHNICAL RECORD"
            title="Capacidades"
            cyrillic="ТЕХНИЧЕСКИЙ АРХИВ"
            description="Ferramentas, linguagens e ambientes registrados nos projetos."
          />
        </Reveal>

        <Reveal delay={80}>
          <p className={styles.note}>
            Registro baseado em tecnologias efetivamente utilizadas nos projetos e ambientes
            documentados — sem níveis atribuídos.
          </p>
        </Reveal>

        <ol className={styles.ledger}>
          {CAPABILITY_CATEGORIES.map((category) => (
            <li className={styles.category} key={category.code}>
              <Reveal>
                <div className={styles.categoryHead}>
                  <span className={styles.code} aria-hidden="true">
                    <span className={styles.seal} />
                  </span>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                  <span className={`cyrillic-accent ${styles.cyrillic}`}>{category.cyrillic}</span>
                </div>

                <ul className={styles.items}>
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {category.note && <p className={styles.categoryNote}>{category.note}</p>}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default CapabilitiesSection
