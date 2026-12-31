import { SectionHeading } from '../../components/ui/SectionHeading';
import { profile } from '../../data/profile';
import styles from './ContactSection.module.css';

const email = profile.contacts.find((contact) => contact.id === 'email')
const github = profile.contacts.find((contact) => contact.id === 'github')
const telegram = profile.contacts.find((contact) => contact.id === 'telegram')
const instagram = profile.contacts.find((contact) => contact.id === 'instagram')
const discord = profile.contacts.find((contact) => contact.id === 'discord')
const whatsapp = profile.contacts.find((contact) => contact.id === 'whatsapp')

export function ContactSection() {
  return (
    <section id="contact" className={styles.section} aria-label="Contato — última página">
      <div className={`container ${styles.inner}`}>
        <div className={styles.documentHeader}>
          <span className={styles.archiveCode}>FILE_000</span>
          <span className={styles.classification}>REGISTRO PÚBLICO</span>
        </div>

        <SectionHeading
          code="04 / ÚLTIMA PÁGINA"
          title="Contato"
          description="Canais diretos para comunicação. Registro aberto."
        />

        <div className={styles.contactBlock}>
          <div className={styles.contactColumn}>
            {email && (
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>CORRESPONDÊNCIA</span>
                <a href={email.href} className={styles.contactValue}>
                  {email.value}
                </a>
              </div>
            )}
            {github && (
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>ARQUIVO PÚBLICO</span>
                <a href={github.href} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                  {github.value}
                </a>
              </div>
            )}
            {telegram && (
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>TELEGRAM</span>
                <a href={telegram.href} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                  {telegram.value}
                </a>
              </div>
            )}
            {instagram && (
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>INSTAGRAM</span>
                <a href={instagram.href} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                  {instagram.value}
                </a>
              </div>
            )}
            {discord && (
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>DISCORD</span>
                <a href={discord.href} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                  {discord.value}
                </a>
              </div>
            )}
            {whatsapp && (
              <div className={styles.contactItem}>
                <span className={styles.contactLabel}>DIRETO</span>
                <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                  {whatsapp.value}
                </a>
              </div>
            )}
          </div>

          <div className={styles.colophon}>
            <p className={styles.colophonLine}>
              {profile.fullName} <span aria-hidden="true">·</span> © {new Date().getFullYear()}
            </p>
            <p className={styles.colophonPhrase}>
              NOT ALL WHO WANDER ARE LOST.
            </p>
          </div>
        </div>

        <div className={styles.ruleBlock}>
          <span className={styles.ruleMark}>—</span>
          <span className={styles.archiveMark}>CAPELLA — THE FORGOTTEN ARCHIVE</span>
          <span className={styles.ruleMark}>—</span>
        </div>
      </div>
    </section>
  );
}
