import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

/** Shared scroll reveal for exhibit content. No-ops under reduced motion. */
export default function Fade({ children, delay = 0, y = 26, className, as = 'div', ...rest }) {
  const reduced = usePrefersReducedMotion();
  const Tag = motion[as] || motion.div;
  if (reduced) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.19, 1, 0.22, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
