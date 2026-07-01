"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

/**
 * Fixed scroll progress bar at the very top of the viewport.
 * Voltaskai-inspired — a thin line that fills as you scroll.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[80] h-[3px] bg-foreground origin-left shadow-sm"
      aria-hidden
    />
  );
}
