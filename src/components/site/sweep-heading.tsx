"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";

interface SweepHeadingProps {
  text: string;
  className?: string;
  /** Words fade in from left-to-right as the section scrolls through viewport */
  as?: "h2" | "h3" | "h4" | "p";
}

/**
 * Voltaskai-style sweep-fade heading.
 * Each word transitions from muted/unrevealed to foreground color
 * as the element scrolls through the viewport — driven by scroll progress.
 *
 * Inspired by Voltaskai's `.last10` word-by-word color reveal.
 *
 * Note: do NOT combine with the `.sweep-fade` CSS class — that class
 * makes text transparent (gradient background-clip) which hides the
 * word-by-word opacity reveal. Use a solid color class instead.
 */
export function SweepHeading({ text, className = "", as = "h2" }: SweepHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });

  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={className}
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word
            key={i}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
            prefersReduced={prefersReduced}
          />
        );
      })}
    </Tag>
  );
}

function Word({
  word,
  range,
  progress,
  prefersReduced,
}: {
  word: string;
  range: [number, number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  prefersReduced: boolean | null;
}) {
  const opacity = useTransform(progress, range, prefersReduced ? [1, 1] : [0.18, 1]);
  const y = useTransform(progress, range, prefersReduced ? [0, 0] : [8, 0]);

  // padding-bottom + line-height padding prevents descender clipping
  // from the overflow-hidden wrapper during the y-translate reveal
  return (
    <span className="inline-block overflow-hidden pb-[0.15em] mr-[0.25em] align-top">
      <motion.span
        style={{ opacity, y }}
        className="inline-block"
      >
        {word}
      </motion.span>
    </span>
  );
}
