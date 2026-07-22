import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Curtain from './components/Curtain.jsx';
import Cursor from './components/Cursor.jsx';
import ExhibitIndex from './components/ExhibitIndex.jsx';
import Foyer from './components/exhibits/Foyer.jsx';
import About from './components/exhibits/About.jsx';
import Experience from './components/exhibits/Experience.jsx';
import Skills from './components/exhibits/Skills.jsx';
import Projects from './components/exhibits/Projects.jsx';
import Education from './components/exhibits/Education.jsx';
import Contact from './components/exhibits/Contact.jsx';
import { useLowPower } from './hooks/useLowPower.js';
import { useArchiveScroll } from './hooks/useArchiveScroll.js';
import { useStore } from './store/useStore.js';

// The WebGL room is code-split; it streams in behind the curtain.
const Canvas3D = lazy(() => import('./components/Canvas3D.jsx'));

export default function App() {
  const { lowPower } = useLowPower();
  const entered = useStore((s) => s.entered);
  const enter = useStore((s) => s.enter);
  const setLowPower = useStore((s) => s.setLowPower);
  const [ready, setReady] = useState(false);
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    setLowPower(lowPower);
    // Mount the canvas just after first paint; mark ready shortly after so
    // the entrance never reveals a half-lit room.
    const raf = requestAnimationFrame(() => setMount3D(true));
    const t = setTimeout(() => setReady(true), lowPower ? 350 : 1000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [lowPower, setLowPower]);

  // Lock the page behind the curtain; release on entry.
  useEffect(() => {
    document.body.classList.toggle('locked', !entered);
  }, [entered]);

  // Camera cinematography only runs once inside, at full fidelity.
  useArchiveScroll(entered && !lowPower);

  const handleEnter = () => {
    window.scrollTo({ top: 0 });
    enter();
  };

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <Cursor />

      {mount3D && (
        <Suspense fallback={null}>
          <Canvas3D lowPower={lowPower} />
        </Suspense>
      )}

      <AnimatePresence>
        {!entered && <Curtain key="curtain" onEnter={handleEnter} ready={ready} />}
      </AnimatePresence>

      {entered && <ExhibitIndex />}

      <main id="gallery" className="gallery" aria-hidden={!entered}>
        <Foyer />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}
