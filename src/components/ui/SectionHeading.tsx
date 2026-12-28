import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  code: string;
  title: string;
  cyrillic?: string;
  description?: string;
}

export function SectionHeading({ code, title, cyrillic, description }: SectionHeadingProps) {
  return (
    <header className={styles.header}>
      <div className={styles.eyebrow}>
        <p className={styles.fileRef}>
          <span className={styles.marker} aria-hidden="true" />
          <span className="label">{code}</span>
        </p>
        {cyrillic ? <span className="cyrillic-accent">{cyrillic}</span> : null}
      </div>

      <h2 className={`display-section ${styles.title}`}>{title}</h2>

      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
