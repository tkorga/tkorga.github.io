'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from './Reveal';

/** A single hairline that draws across the top of the page on load, then fades. */
export default function Loader() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px origin-left bg-ink"
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: 1, opacity: 0 }}
      transition={{ scaleX: { duration: 1.1, ease: EASE }, opacity: { duration: 0.5, delay: 1.1 } }}
    />
  );
}
