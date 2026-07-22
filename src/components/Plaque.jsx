import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

/**
 * The museum-plaque header shared by every exhibit: a roman numeral, a kicker
 * ("The Corridor"), and the exhibit title, with a hairline rule. Gives the
 * whole archive a consistent, curated typographic voice.
 */
export default function Plaque({ numeral, kicker, title, id }) {
  const reduced = usePrefersReducedMotion();
  const anim = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-90px' },
        transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
      };

  return (
    <motion.header className="plaque" {...anim}>
      <div className="plaque__meta">
        <span className="plaque__num">{numeral}</span>
        <span className="plaque__kicker">{kicker}</span>
      </div>
      <h2 className="plaque__title" id={id}>
        {title}
      </h2>
      <span className="plaque__rule" aria-hidden="true" />
    </motion.header>
  );
}
