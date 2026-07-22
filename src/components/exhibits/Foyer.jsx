import { motion } from 'framer-motion';
import { profile, stats } from '../../data/resume.js';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.js';

/**
 * Exhibit 00 — The Foyer. The masthead of the archive: the visitor's name
 * engraved beside the spotlit Core, with the essential credentials and a cue
 * to descend into the collection.
 */
export default function Foyer() {
  const reduced = usePrefersReducedMotion();
  const stagger = reduced
    ? {}
    : { initial: 'hidden', animate: 'show', variants: { show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } } };
  const item = reduced
    ? {}
    : { variants: { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] } } } };

  return (
    <section id="foyer" className="exhibit foyer" aria-labelledby="foyer-title">
      <motion.div className="foyer__inner" {...stagger}>
        <motion.p className="foyer__kicker" {...item}>
          <span className="foyer__accession">No. 00</span> The Foyer
        </motion.p>

        <motion.h1 id="foyer-title" className="foyer__name" {...item}>
          <span>C.</span>
          <span className="foyer__name-strong">Saravanan</span>
        </motion.h1>

        <motion.p className="foyer__role" {...item}>
          {profile.title} — {profile.location}
        </motion.p>

        <motion.p className="foyer__tagline" {...item}>
          {profile.tagline}
        </motion.p>

        <motion.div className="foyer__meta" {...item}>
          {stats.map((s) => (
            <div key={s.label} className="foyer__stat">
              <span className="foyer__stat-val">
                {s.value}
                <em>{s.suffix}</em>
              </span>
              <span className="foyer__stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div className="foyer__cue" {...item}>
          <span className="foyer__cue-line" />
          Begin the tour · drag the sculpture to turn it
        </motion.div>
      </motion.div>
    </section>
  );
}
