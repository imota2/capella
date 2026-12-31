import { ActionLink } from '../../components/ui/ActionLink';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { profile } from '../../data/profile';
import styles from './ContactSection.module.css';

const email = profile.contacts.find((contact) => contact.id === 'email');
const whatsapp = profile.contacts.find((contact) => contact.id === 'whatsapp');
const otherContacts = profile.contacts.filter(
  (contact) => contact.id !== 'email' && contact.id !== 'whatsapp'
);

export function ContactSection() {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <SectionHeading
          code="EXTERNAL CONNECTION"
          title="Contato"
          cyrillic="ВНЕШНЯЯ СВЯЗЬ"
          description="Canais diretos para comunicação."
        />

        <address className={styles.address}>
          {whatsapp && (
            <div className={styles.primaryContact}>
              <p className={`label ${styles.contactLabel}`}>COMUNICAÇÃO DIRETA / WHATSAPP</p>
              <ActionLink
                href={whatsapp.href}
                external={/^https?:\/\//i.test(whatsapp.href)}
                variant="primary"
                className={styles.primaryCall}
              >
                {whatsapp.value}
              </ActionLink>
            </div>
          )}

          {email && (
            <div className={styles.emailBlock}>
              <p className={`label ${styles.emailLabel}`}>CORRESPONDÊNCIA DIRETA / EMAIL</p>
              <ActionLink href={email.href} variant="primary" className={styles.emailCall}>
                {email.value}
              </ActionLink>
            </div>
          )}

          {otherContacts.length > 0 && (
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
          )}
        </address>
      </div>
    </section>
  );
}
