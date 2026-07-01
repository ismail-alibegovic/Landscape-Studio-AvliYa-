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
  /** Hover zoom amount (e.g. 1.06). Set to 1 to disable. */
  hoverScale?: number;
  /** Parallax speed — image moves opposite to scroll. 0 = disabled. */
  parallax?: number;
}

/**
 * Image with clip-path reveal + inner zoom + hover + optional parallax.
 *
 * Architecture (each transform on its own element to avoid conflicts):
 *   <div wrapper className>           — relative overflow-hidden container, group
 *     <motion.div parallax-layer>     — receives scroll-driven translateY (parallax)
 *       <motion.div clip-layer>       — receives clip-path reveal
 *         <motion.img>                — receives entrance scale + whileHover scale
 *       </motion.div>
 *     </motion.div>
 *     {overlay}                       — overlays render on top, never clipped
 *   </div>
 *
 * Why three layers? Framer Motion's `whileHover` and `animate` both write to
 * `style.transform`. If parallax also writes there, they clobber each other.
 * Separating them onto nested elements lets each transform compose cleanly.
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
  hoverScale = 1.06,
  parallax = 0,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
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

  // Parallax via scroll position — writes translateY to the parallax-layer
  useEffect(() => {
    if (prefersReduced || parallax === 0) return;
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!ref.current || !parallaxRef.current) return;
        const rect = ref.current.getBoundingClientRect();
        const viewportH = window.innerHeight;
        // Progress: -1 when image below viewport, 0 when centered, +1 when above
        const progress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
        const y = progress * parallax;
        parallaxRef.current.style.transform = `translateY(${y}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [parallax, prefersReduced]);

  const show = prefersReduced ? true : visible;
  const clip = clipByDir[direction];
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div ref={ref} className={`relative overflow-hidden group ${className}`}>
      {/* Parallax layer — translateY only, set via JS */}
      <div
        ref={parallaxRef}
        className="absolute inset-0"
        style={parallax !== 0 && !prefersReduced ? { willChange: "transform" } : undefined}
      >
        {/* Clip-path reveal layer */}
        <motion.div
          className="absolute inset-0 will-change-[clip-path]"
          initial={prefersReduced ? false : { clipPath: clip.from }}
          animate={show ? { clipPath: clip.to } : {}}
          transition={{ duration, delay, ease }}
          style={{ clipPath: prefersReduced ? clip.to : undefined }}
        >
          {/* Inner image — entrance scale + whileHover scale (compose on same element) */}
          <motion.img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            draggable={false}
            initial={prefersReduced ? false : { scale: scaleFrom }}
            animate={show ? { scale: 1 } : {}}
            whileHover={prefersReduced || hoverScale === 1 ? undefined : { scale: hoverScale }}
            transition={{
              scale: { duration: duration + 0.4, delay, ease },
            }}
            className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
          />
        </motion.div>
      </div>
      {overlay}
    </div>
  );
}
