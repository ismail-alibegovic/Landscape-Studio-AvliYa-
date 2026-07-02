"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Start/end of the reveal as the element scrolls through viewport.
   *  Default: reveal when element enters from bottom to ~40% down. */
  offset?: ["start" | "end" | "center", string][];
  /** Translate Y distance in px (default 30) */
  y?: number;
  /** Delay within the reveal (0-1) */
  delay?: number;
}

/**
 * Generic scroll-triggered text/content reveal.
 * As the element scrolls into view, opacity goes 0 → 1 and y goes +30 → 0.
 * Driven by scroll position (not IntersectionObserver), so the reveal
 * is tied to scroll progress — pausing mid-scroll pauses mid-reveal.
 *
 * Inspired by Voltaskai's fade-in-from-left / fade-in-down scroll animations.
 */
export function ScrollReveal({
  children,
  className = "",
  y = 30,
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.45"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0 + delay, 1],
    prefersReduced ? [1, 1] : [0, 1]
  );
  const translateY = useTransform(
    scrollYProgress,
    [0 + delay, 1],
    prefersReduced ? [0, 0] : [y, 0]
  );

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y: translateY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
