import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import styles from './Reveal.module.css';

type RevealTag = 'div' | 'li' | 'article';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: RevealTag;
}

function shouldRevealImmediately(): boolean {
  if (typeof window === 'undefined') return true;
  if (typeof window.matchMedia === 'function') {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  }
  if (!('IntersectionObserver' in window)) return true;
  return false;
}

export function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => shouldRevealImmediately());

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const reveal = () => {
      setVisible(true);
      observer.disconnect();
      node.removeEventListener('focusin', reveal);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const inRevealZone =
          entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.95;
        if (inRevealZone) reveal();
      },
      { threshold: 0, rootMargin: '0px 0px -5% 0px' },
    );

    observer.observe(node);
    // Keyboard navigation must never land on an invisible control.
    node.addEventListener('focusin', reveal);
    return () => {
      observer.disconnect();
      node.removeEventListener('focusin', reveal);
    };
  }, [visible]);

  const Tag = as;
  const classes = ['reveal', styles.reveal, visible ? 'is-visible' : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <Tag
      ref={ref as never}
      className={classes}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
