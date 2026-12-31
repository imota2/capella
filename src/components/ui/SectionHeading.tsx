import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  code: string;
  title: string;
  description?: string;
}

export function SectionHeading({ code, title, description }: SectionHeadingProps) {
  return (
    <header className={styles.header}>
      <div className={styles.eyebrow}>
        <p className="label">{code}</p>
      </div>

      <h2 className={`display-section ${styles.title}`}>{title}</h2>

      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
