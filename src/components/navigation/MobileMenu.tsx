import { useEffect, useRef } from 'react';
import { NAV_ITEMS } from '../../data/navigation';
import styles from './MobileMenu.module.css';

const INDEX_LABELS: Record<string, { code: string; label: string }> = {
  home: { code: '00', label: 'ENTRADA' },
  index: { code: '00', label: 'ÍNDICE' },
  profile: { code: '01', label: 'PERFIL' },
  archive: { code: '02', label: 'ARQUIVO' },
  capabilities: { code: '03', label: 'EXPERIÊNCIA' },
  lastpage: { code: '04', label: 'ÚLTIMA PÁGINA' },
};

interface MobileMenuProps {
  open: boolean;
  activeId: string;
  onClose: () => void;
}

export function MobileMenu({ open, activeId, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const menuRoot = rootRef.current;
    const restored: Array<{
      el: HTMLElement;
      ariaHidden: string | null;
      hadInert: boolean;
    }> = [];
    const isolate = (node: HTMLElement) => {
      restored.push({
        el: node,
        ariaHidden: node.getAttribute('aria-hidden'),
        hadInert: node.hasAttribute('inert'),
      });
      node.setAttribute('aria-hidden', 'true');
      node.setAttribute('inert', '');
    };

    let branch: HTMLElement | null = menuRoot;
    while (branch && branch !== document.body) {
      const parent = branch.parentElement;
      if (!parent) break;
      Array.from(parent.children).forEach((node) => {
        if (node instanceof HTMLElement && node !== branch) isolate(node);
      });
      branch = parent;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;
      const root = panelRef.current;
      if (!root) return;
      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute('disabled'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !root.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      restored.forEach(({ el, ariaHidden, hadInert }) => {
        if (ariaHidden === null) el.removeAttribute('aria-hidden');
        else el.setAttribute('aria-hidden', ariaHidden);
        if (hadInert) el.setAttribute('inert', '');
        else el.removeAttribute('inert');
      });
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={[styles.root, open ? styles.open : ''].filter(Boolean).join(' ')}
      aria-hidden={!open}
      inert={!open ? true : undefined}
    >
      <div className={styles.backdrop} aria-hidden="true" onClick={() => onCloseRef.current()} />
      <div
        ref={panelRef}
        id="site-mobile-nav"
        className={styles.panel}
        role={open ? 'dialog' : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? 'Navegação' : undefined}
      >
        <div className={styles.panelInner}>
          <div className={styles.top}>
            <p className={styles.menuLabel}>
              <span className={styles.marker} aria-hidden="true" />
              <span className="label">ÍNDICE / NAVEGAÇÃO</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              className={styles.close}
              onClick={() => onCloseRef.current()}
              tabIndex={open ? 0 : -1}
            >
              <span className={styles.closeLine} aria-hidden="true" />
              <span className="label">Fechar</span>
            </button>
          </div>

          <nav className={styles.nav} aria-label="Seções">
            <ol className={styles.list}>
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                const index = INDEX_LABELS[item.id];
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={[styles.link, isActive ? styles.active : '']
                        .filter(Boolean)
                        .join(' ')}
                      aria-current={isActive ? 'location' : undefined}
                      tabIndex={open ? 0 : -1}
                      onClick={() => onCloseRef.current()}
                    >
                      <span className={styles.indexCode}>{index.code}</span>
                      <span className={styles.indexName}>{index.label}</span>
                      <span className={styles.sectionLabel}>{item.label}</span>
                      <span className={styles.rule} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className={styles.bottom}>
            <p className="meta">CAPELLA / THE FORGOTTEN ARCHIVE</p>
            <p className={styles.bottomNote}>Registro pessoal · arquivo recuperado</p>
          </div>
        </div>
      </div>
    </div>
  );
}
