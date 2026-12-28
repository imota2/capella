import { useEffect, useState } from 'react';

export function useActiveSection(ids: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(() => {
    if (typeof window === 'undefined') return ids[0] ?? '';
    const hash = window.location.hash.replace('#', '');
    if (hash && ids.includes(hash)) return hash;
    return ids[0] ?? '';
  });

  useEffect(() => {
    if (ids.length === 0) return;

    // Intentional navigation lock: when the user clicks a hash link / lands on a hash,
    // prefer that target over transient observer states during smooth scroll.
    let lockedId: string | null = null;
    let lockTimer: number | null = null;

    const clearLock = () => {
      lockedId = null;
      if (lockTimer !== null) {
        window.clearTimeout(lockTimer);
        lockTimer = null;
      }
    };

    const releaseLock = () => {
      clearLock();
      // Recompute after scroll settles to reflect actual position.
      syncFromScrollPosition();
    };

    const lockTo = (id: string) => {
      lockedId = id;
      setActiveId(id);
      if (lockTimer !== null) window.clearTimeout(lockTimer);
      // Fallback timeout; scrollend (when supported) releases earlier.
      lockTimer = window.setTimeout(releaseLock, 700);
    };

    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ids.includes(hash)) {
        lockTo(hash);
      }
    };

    const getReadingLine = () => window.innerHeight * 0.35;

    const syncFromScrollPosition = () => {
      if (lockedId) return;
      const readingLine = getReadingLine();
      let current = ids[0] ?? '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= readingLine) current = id;
      }
      if (current) setActiveId(current);
    };

    // Initial sync (hash wins, otherwise position).
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && ids.includes(initialHash)) {
      lockTo(initialHash);
    } else {
      syncFromScrollPosition();
    }

    const onHashChange = () => {
      syncFromHash();
    };

    const onScrollEnd = () => {
      if (lockedId) releaseLock();
    };

    window.addEventListener('hashchange', onHashChange);
    // `scrollend` is not in TS lib for all targets; feature-detect safely.
    const supportsScrollEnd = 'onscrollend' in window;
    if (supportsScrollEnd) {
      window.addEventListener('scrollend', onScrollEnd as EventListener);
    }

    if (typeof IntersectionObserver === 'undefined') {
      // Fallback: cheap scroll tracking when IO is unavailable.
      const onScroll = () => syncFromScrollPosition();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('hashchange', onHashChange);
        window.removeEventListener('scroll', onScroll);
        if (supportsScrollEnd) window.removeEventListener('scrollend', onScrollEnd as EventListener);
        clearLock();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockedId) return;
        // Only react to real visibility changes; choose based on reading line.
        const hasRelevant = entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top <= getReadingLine());
        if (hasRelevant) syncFromScrollPosition();
      },
      {
        root: null,
        // Reading line around 35% viewport: top boundary at 30%, bottom at 60% from bottom.
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0,
      },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    // Also keep in sync for programmatic jumps / fast scrolls outside IO callbacks.
    const onScroll = () => {
      if (!lockedId) syncFromScrollPosition();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) window.removeEventListener('scrollend', onScrollEnd as EventListener);
      observer.disconnect();
      clearLock();
    };
  }, [ids]);

  return activeId;
}
