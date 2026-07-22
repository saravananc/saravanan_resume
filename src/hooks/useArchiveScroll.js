import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../store/useStore.js';
import { exhibits } from '../lib/exhibits.js';

gsap.registerPlugin(ScrollTrigger);

/**
 * Wires native page scroll to the scene via GSAP ScrollTrigger.
 * A single scrubbed trigger spanning the document feeds normalised progress
 * (0..1) into the store — the CameraDirector and Core read it every frame.
 * Gentle snapping settles the camera onto each exhibit when the user pauses.
 */
export function useArchiveScroll(enabled) {
  const setProgress = useStore((s) => s.setProgress);

  useEffect(() => {
    if (!enabled) return;
    const setup = () => {
      const st = ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        snap: {
          snapTo: (v) => Math.round(v * (exhibits.length - 1)) / (exhibits.length - 1),
          duration: { min: 0.2, max: 0.6 },
          delay: 0.08,
          ease: 'power1.inOut',
        },
        onUpdate: (self) => setProgress(self.progress),
      });
      return st;
    };

    const st = setup();
    // Recompute after fonts/layout settle.
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(t);
      st.kill();
    };
  }, [enabled, setProgress]);
}
