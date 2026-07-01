"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Direction = "left" | "right" | "top" | "bottom";

const clipByDir: Record<Direction, { from: string; to: string }> = {
  left:   { from: "inset(0 100% 0 0)", to: "inset(0 0 0 0)" },
  right:  { from: "inset(0 0 0 100%)", to: "inset(0 0 0 0)" },
  top:    { from: "inset(0 0 100% 0)", to: "inset(0 0 0 0)" },
  bottom: { from: "inset(100% 0 0 0)", to: "inset(0 0 0 0)" },
};

interface ImageRevealProps {
  src: string;
  alt: string;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  imgClassName?: string;
  scaleFrom?: number;
  overlay?: React.ReactNode;
  priority?: boolean;
}

/**
 * Image with a clip-path reveal + inner zoom.
 *
 * Architecture (fixes the jitter issue):
 *   <div wrapper>           — receives the clip-path reveal animation
 *     <motion.img>          — receives the inner scale-zoom animation
 *     {overlay}             — overlays render on top, never clipped
 *   </div>
 *
 * Separating clip and scale onto different elements avoids the
 * compounding transform that caused visual stuttering.
 */
export function ImageReveal({
  src,
  alt,
  direction = "bottom",
  delay = 0,
  duration = 1.2,
  className = "",
  imgClassName = "",
  scaleFrom = 1.15,
  overlay,
  priority = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [prefersReduced]);

  const show = prefersReduced ? true : visible;
  const clip = clipByDir[direction];
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {/* Clip-path reveal wrapper */}
      <motion.div
        className="absolute inset-0 will-change-[clip-path]"
        initial={prefersReduced ? false : { clipPath: clip.from }}
        animate={show ? { clipPath: clip.to } : {}}
        transition={{ duration, delay, ease }}
        style={{ clipPath: prefersReduced ? clip.to : undefined }}
      >
        {/* Inner image with scale-zoom */}
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          draggable={false}
          initial={prefersReduced ? false : { scale: scaleFrom }}
          animate={show ? { scale: 1 } : {}}
          transition={{ duration: duration + 0.4, delay, ease }}
          className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
        />
      </motion.div>
      {overlay}
    </div>
  );
}
