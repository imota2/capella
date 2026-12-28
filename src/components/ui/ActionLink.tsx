import type { ReactNode } from 'react';
import styles from './ActionLink.module.css';

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  variant?: 'primary' | 'ghost';
  className?: string;
}

function ArrowIcon() {
  return (
    <svg
      className={styles.arrow}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7 17L17 7M7 7H17V17"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ActionLink({
  href,
  children,
  external = false,
  variant = 'ghost',
  className,
}: ActionLinkProps) {
  const classes = [styles.link, styles[variant], className ?? ''].filter(Boolean).join(' ');
  const externalProps = external
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {};

  return (
    <a href={href} className={classes} {...externalProps}>
      <span className={styles.label}>{children}</span>
      {external ? <ArrowIcon /> : <span className={styles.internal} aria-hidden="true" />}
    </a>
  );
}
