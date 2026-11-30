'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin bar under the navigation showing how far through the article you are. */
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-[var(--nav-h)] z-50 h-[2px] origin-left bg-ink"
    />
  );
}
