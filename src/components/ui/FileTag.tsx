import styles from './FileTag.module.css';

interface FileTagProps {
  code: string;
  status?: string;
  className?: string;
}

export function FileTag({ code, status, className }: FileTagProps) {
  return (
    <p className={[styles.tag, className ?? ''].filter(Boolean).join(' ')}>
      <span className={styles.marker} aria-hidden="true" />
      <span className={styles.code}>{code}</span>
      {status ? <span className={styles.status}>{status}</span> : null}
    </p>
  );
}
