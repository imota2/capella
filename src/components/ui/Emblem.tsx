import type { ImgHTMLAttributes } from 'react';
import styles from './Emblem.module.css';

interface EmblemProps {
  size?: 'sm' | 'md' | 'lg';
  decorative?: boolean;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
}

const SIZES: Record<NonNullable<EmblemProps['size']>, string> = {
  sm: '(max-width: 480px) 64px, 80px',
  md: '(max-width: 480px) 120px, 280px',
  lg: '(max-width: 480px) 180px, 340px',
};

export function Emblem({
  size = 'md',
  decorative = true,
  className,
  loading = 'lazy',
  fetchPriority,
  sizes,
}: EmblemProps) {
  const classes = [styles.emblem, styles[size], className ?? ''].filter(Boolean).join(' ');
  const resolvedSizes = sizes ?? SIZES[size];
  const imgProps = {
    src: '/emblem.png',
    sizes: resolvedSizes,
    width: 570,
    height: 570,
    alt: decorative
      ? ''
      : 'Emblema circular CAPELLA com bússola ritualística e a inscrição NOT ALL WHO WANDER ARE LOST',
    loading,
    decoding: 'async' as const,
    draggable: false,
    className: styles.image,
    ...(fetchPriority ? { fetchPriority } : {}),
  } as ImgHTMLAttributes<HTMLImageElement> & { fetchPriority?: 'high' | 'low' | 'auto' };

  return (
    <picture className={classes}>
      <source type="image/webp" srcSet="/emblem-320.webp 320w, /emblem.webp 570w" sizes={resolvedSizes} />
      <img {...imgProps} />
    </picture>
  );
}
