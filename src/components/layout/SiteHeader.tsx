import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MobileMenu } from '../navigation/MobileMenu';
import styles from './SiteHeader.module.css';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const INDEX_LABELS: Record<string, { code: string; label: string }> = {
  home: { code: '00', label: 'ENTRADA' },
  index: { code: '00', label: 'ÍNDICE' },
  profile: { code: '01', label: 'PERFIL' },
  archive: { code: '02', label: 'ARQUIVO' },
  capabilities: { code: '03', label: 'EXPERIÊNCIA' },
  lastpage: { code: '04', label: 'ÚLTIMA PÁGINA' },
};

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (wasOpenRef.current && !menuOpen) {
      if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
        menuButtonRef.current?.focus();
      }
    }
    wasOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia('(min-width: 768px)');
    const handleChange = (event: MediaQueryListEvent | MediaQueryList) => {
      if (event.matches) setMenuOpen(false);
    };
    handleChange(mql);
    const onChange = (event: MediaQueryListEvent) => handleChange(event);
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <a href="#main" className={`sr-only ${styles.skipLink}`}>
        Pular para o conteúdo
      </a>

      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <a className={styles.brand} href="#home" aria-label="CAPELLA, ir para a entrada">
            <span className={styles.brandMark}>CAPELLA</span>
            <span className={styles.brandSub}>THE FORGOTTEN ARCHIVE</span>
          </a>

          <nav className={styles.desktopNav} aria-label="Índice do arquivo">
            <ul className={styles.desktopList}>
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === activeId;
                const index = INDEX_LABELS[item.id];
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={[styles.desktopLink, isActive ? styles.desktopLinkActive : '']
                        .filter(Boolean)
                        .join(' ')}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      <span className={styles.indexCode}>{index.code}</span>
                      <span className={styles.indexName}>{index.label}</span>
                      <span className={styles.sectionLabel}>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.controls}>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-label={menuOpen ? 'Fechar índice' : 'Abrir índice'}
              aria-expanded={menuOpen}
              aria-controls="site-mobile-nav"
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className={styles.menuButtonLines} aria-hidden="true">
                <span />
                <span />
              </span>
              <span className={styles.menuButtonText}>
                {menuOpen ? 'Fechar índice' : 'Índice'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} activeId={activeId} onClose={closeMenu} />
    </>
  );
}
