import { motion } from 'framer-motion';
import { profile } from '../data/resume.js';

/**
 * The cinematic entrance. A black curtain holds the visitor at the threshold
 * with the museum masthead; on "Enter", it lifts to reveal the lit room.
 * Doubles as the loading veil so the first thing seen is intentional, never
 * a half-built scene.
 */
export default function Curtain({ onEnter, ready }) {
  return (
    <motion.div
      className="curtain"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: 'easeInOut' } }}
    >
      <div className="curtain__frame">
        <motion.p
          className="curtain__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          An interactive exhibition
        </motion.p>

        <motion.h1
          className="curtain__title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 1 }}
        >
          <span className="curtain__the">The</span>
          <span className="curtain__archive">Archive</span>
        </motion.h1>

        <motion.p
          className="curtain__sub"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          The collected work of <strong>{profile.name}</strong>
          <span className="curtain__dot">·</span> {profile.title}
        </motion.p>

        <motion.button
          type="button"
          className="curtain__enter"
          data-cursor
          onClick={onEnter}
          disabled={!ready}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: ready ? 1 : 0.4, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          whileHover={{ y: -2 }}
        >
          <span className="curtain__enter-line" />
          {ready ? 'Enter the Archive' : 'Preparing the room…'}
          <span className="curtain__enter-line" />
        </motion.button>
      </div>

      <div className="curtain__credit">
        <span>Est. Chennai</span>
        <span>Full-Stack · React · Node · PostgreSQL</span>
      </div>
    </motion.div>
  );
}
