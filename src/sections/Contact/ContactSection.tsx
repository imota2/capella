import { SectionHeading } from '../../components/ui/SectionHeading';
import { profile } from '../../data/profile';
import styles from './ContactSection.module.css';

const email = profile.contacts.find((contact) => contact.id === 'email')
const whatsapp = profile.contacts.find((contact) => contact.id === 'whatsapp')
const otherContacts = profile.contacts.filter(
  (contact) => contact.id !== 'email' && contact.id !== 'whatsapp'
)

export function ContactSection() {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <SectionHeading
          code="EXTERNAL CONNECTION"
          title="Contato"
          description="Canais diretos para comunicação."
        />

        <address className={styles.address}>
          {whatsapp && (
            <div className={styles.primaryContact}>
              <p className={`label ${styles.contactLabel}`}>COMUNICAÇÃO DIRETA / WHATSAPP</p>
              <a
                href={whatsapp.href}
                className={styles.primaryCall}
              >
                {whatsapp.value}
              </a>
            </div>
          )}

          {email && (
            <div className={styles.emailBlock}>
              <p className={`label ${styles.emailLabel}`}>CORRESPONDÊNCIA DIRETA / EMAIL</p>
              <a href={email.href} className={styles.primaryCall}>
                {email.value}
              </a>
            </div>
          )}

          {otherContacts.length > 0 && (
            <ul className={styles.contactList}>
              {otherContacts.map((contact) => (
                <li key={contact.id}>
                  <a
                    href={contact.href}
                    className={styles.contactLink}
                  >
                    <span className={styles.contactContent}>
                      <span className={styles.contactLabel}>{contact.label}</span>
                      <span className={styles.contactValue}>{contact.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </address>
      </div>
    </section>
  );
}
