import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import SectionNav from './components/SectionNav.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Loader from './components/Loader.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Experience from './components/sections/Experience.jsx';
import Projects from './components/sections/Projects.jsx';
import Education from './components/sections/Education.jsx';
import Contact from './components/sections/Contact.jsx';
import { useScrollSpy } from './hooks/useScrollSpy.js';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js';
import { useStore } from './store/useStore.js';
import { sections } from './data/resume.js';

// Heavy 3D stack is code-split so the UI paints before WebGL streams in.
const Background3D = lazy(() => import('./components/Background3D.jsx'));

/** Detects devices that should skip the expensive WebGL backdrop. */
function detectLowPower(reducedMotion) {
  if (reducedMotion) return true;
  if (typeof navigator === 'undefined') return false;
  const mem = navigator.deviceMemory || 8;
  const cores = navigator.hardwareConcurrency || 8;
  const small = window.matchMedia('(max-width: 600px)').matches;
  // Very small phones or clearly low-end hardware get the lightweight view.
  return mem <= 4 && (small || cores <= 4);
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion();
  const setLowPower = useStore((s) => s.setLowPower);
  const [booting, setBooting] = useState(true);
  const [enable3D, setEnable3D] = useState(false);

  const sectionIds = useMemo(() => sections.map((s) => s.id), []);
  useScrollSpy(sectionIds);

  const lowPower = useMemo(() => detectLowPower(reducedMotion), [reducedMotion]);

  useEffect(() => {
    setLowPower(lowPower);
    // Mount the canvas after first paint so it never blocks initial content.
    const id = requestAnimationFrame(() => setEnable3D(true));
    const t = setTimeout(() => setBooting(false), 900);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(t);
    };
  }, [lowPower, setLowPower]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {booting && <Loader hiding={!booting} />}

      {/* Reduced-motion / low-power users get a calm CSS gradient instead. */}
      {enable3D && !lowPower ? (
        <Suspense fallback={null}>
          <Background3D lowPower={lowPower} />
        </Suspense>
      ) : (
        <div className="bg-static" aria-hidden="true" />
      )}

      <ScrollProgress />
      <Navbar />
      <SectionNav />

      <main id="main" className="content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}
