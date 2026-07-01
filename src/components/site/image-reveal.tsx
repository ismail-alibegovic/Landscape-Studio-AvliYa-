"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Direction = "left" | "right" | "top" | "bottom";

const clipByDir: Record<Direction, { from: string; to: string }> = {
  left:   { from: "inset(0 100% 0 0)",   to: "inset(0 0 0 0)" },
  right:  { from: "inset(0 0 0 100%)",   to: "inset(0 0 0 0)" },
  top:    { from: "inset(0 0 100% 0)",   to: "inset(0 0 0 0)" },
  bottom: { from: "inset(100% 0 0 0)",   to: "inset(0 0 0 0)" },
};

interface ImageRevealProps {
  src: string;
  alt: string;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  imgClassName?: string;
  /** Inner image scale-from value (1.18 default for stronger zoom) */
  scaleFrom?: number;
  /** Optional overlay element rendered on top of the image */
  overlay?: React.ReactNode;
  priority?: boolean;
}

/**
 * Image with a clip-path reveal + inner zoom.
 * The container clips from one edge to reveal the image,
 * while the image itself zooms from scaleFrom → 1.
 * Combined with optional overlay content.
 */
export function ImageReveal({
  src,
  alt,
  direction = "bottom",
  delay = 0,
  duration = 1.3,
  className = "",
  imgClassName = "",
  scaleFrom = 1.18,
  overlay,
  priority = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      // Skip intersection observer; render visible state directly.
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [prefersReduced]);

  const effectiveVisible = prefersReduced ? true : visible;

  const clip = clipByDir[direction];

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        initial={prefersReduced ? false : { clipPath: clip.from, scale: scaleFrom }}
        animate={
          effectiveVisible
            ? prefersReduced
              ? { clipPath: clip.to, scale: 1 }
              : { clipPath: clip.to, scale: 1 }
            : {}
        }
        transition={{
          clipPath: { duration, delay, ease: [0.16, 1, 0.3, 1] },
          scale: { duration: duration + 0.6, delay, ease: [0.16, 1, 0.3, 1] },
        }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {overlay}
    </div>
  );
}
