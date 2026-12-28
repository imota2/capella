import { ActionLink } from '../../components/ui/ActionLink'
import { Emblem } from '../../components/ui/Emblem'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { profile } from '../../data/profile'
import styles from './ContactSection.module.css'

const email = profile.contacts.find((contact) => contact.id === 'email')
const otherContacts = profile.contacts.filter((contact) => contact.id !== 'email')

export function ContactSection() {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <Reveal>
          <SectionHeading
            code="EXTERNAL CONNECTION"
            title="Contato"
            cyrillic="ВНЕШНЯЯ СВЯЗЬ"
            description="Canais diretos para comunicação."
          />
        </Reveal>

        <address className={styles.address}>
          {email && (
            <Reveal delay={80} className={styles.emailBlock}>
              <p className={`label ${styles.emailLabel}`}>CORRESPONDÊNCIA DIRETA / EMAIL</p>
              <ActionLink href={email.href} variant="primary" className={styles.emailCall}>
                {email.value}
              </ActionLink>
            </Reveal>
          )}

          <Reveal delay={140}>
            <ul className={styles.contactList}>
              {otherContacts.map((contact) => (
                <li key={contact.id}>
                  <ActionLink
                    href={contact.href}
                    external={/^https?:\/\//i.test(contact.href)}
                    variant="ghost"
                    className={styles.contactLink}
                  >
                    <span className={styles.contactContent}>
                      <span className={styles.contactLabel}>{contact.label}</span>
                      <span className={styles.contactValue}>{contact.value}</span>
                    </span>
                  </ActionLink>
                </li>
              ))}
            </ul>
          </Reveal>
        </address>

        
      </div>
    </section>
  )
}

export default ContactSection