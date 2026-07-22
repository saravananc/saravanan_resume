import { useEffect } from 'react';
import { useStore } from '../store/useStore.js';

/**
 * Observes section elements and (a) reports the active section to the store,
 * and (b) tracks overall scroll progress for the 3D scene. Uses
 * IntersectionObserver for the active section (cheap, no scroll handler)
 * and a passive rAF-throttled scroll listener for smooth progress.
 */
export function useScrollSpy(sectionIds) {
  const setActiveSection = useStore((s) => s.setActiveSection);
  const setScrollProgress = useStore((s) => s.setScrollProgress);

  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? window.scrollY / max : 0);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionIds, setActiveSection, setScrollProgress]);
}
