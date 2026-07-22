import { motion } from 'framer-motion';
import { profile, stats } from '../../data/resume.js';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.js';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.6, 0.35, 1] } },
};

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const mv = reduced ? {} : { variants: container, initial: 'hidden', animate: 'show' };
  const iv = reduced ? {} : { variants: item };

  return (
    <section id="hero" className="hero section" aria-labelledby="hero-title">
      <motion.div className="hero__inner" {...mv}>
        <motion.p className="hero__eyebrow" {...iv}>
          <span className="hero__status-dot" /> Available for opportunities
        </motion.p>

        <motion.h1 id="hero-title" className="hero__title" {...iv}>
          <span className="gradient-text">{profile.name}</span>
        </motion.h1>

        <motion.p className="hero__role" {...iv}>
          {profile.title} <span className="hero__sep">·</span> {profile.location}
        </motion.p>

        <motion.p className="hero__tagline" {...iv}>
          {profile.tagline}
        </motion.p>

        <motion.div className="hero__actions" {...iv}>
          <a className="btn btn--primary" href="#projects">
            View my work
          </a>
          <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </motion.div>

        <motion.dl className="hero__stats" {...iv}>
          {stats.map((s) => (
            <div className="hero__stat" key={s.label}>
              <dt>
                {s.value}
                <span>{s.suffix}</span>
              </dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to about">
        <span className="hero__scroll-mouse" />
        Scroll
      </a>
    </section>
  );
}
