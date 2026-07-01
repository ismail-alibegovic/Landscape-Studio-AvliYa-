"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

const HERO_IMG = "/images/hero.png";

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollY } = useScroll();
  // Gentler parallax — opacity fades over 500px, content drifts up slightly
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const contentY = useTransform(scrollY, [0, 500], [0, 60]);
  // Subtle image parallax (separate from entrance animation)
  const imgY = useTransform(scrollY, [0, 700], [0, 80]);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="top" className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#2a201d]">
      {/* Background image layer — handles entrance + scroll parallax */}
      <motion.div style={{ y: prefersReduced ? 0 : imgY }} className="absolute inset-0">
        <motion.img
          src={HERO_IMG}
          alt="Italian garden — cypress-lined road leading toward a distant farmhouse"
          className="h-full w-full object-cover"
          initial={prefersReduced ? false : { scale: 1.12, opacity: 0 }}
          animate={mounted ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.8, ease, opacity: { duration: 1.2, ease } }}
        />
        {/* Cinematic gradients — keep as static layers for stability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </motion.div>

      {/* Top fade for header legibility */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

      {/* Side rules — Italian garden symmetry */}
      <div className="absolute left-6 lg:left-10 top-0 bottom-0 w-px bg-white/15 pointer-events-none hidden md:block" />
      <div className="absolute right-6 lg:right-10 top-0 bottom-0 w-px bg-white/15 pointer-events-none hidden md:block" />

      {/* Content */}
      <motion.div
        style={{ opacity: prefersReduced ? 1 : heroOpacity, y: prefersReduced ? 0 : contentY }}
        className="relative h-full mx-auto max-w-[1600px] px-6 lg:px-10 flex flex-col justify-end pb-20 lg:pb-28"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 30 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease }}
          className="max-w-5xl"
        >
          <div className="flex items-center gap-4 mb-6 lg:mb-8">
            <motion.span
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={mounted ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.6, ease }}
              className="w-12 h-px bg-white/60 origin-left"
            />
            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={mounted ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="eyebrow text-white/80"
            >
              Avliya Landscape Studio — Sarajevo
            </motion.p>
          </div>

          <h1 className="heading-xl text-white">
            {["Gardens with", "a sense of", "future."].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  initial={prefersReduced ? false : { y: "110%" }}
                  animate={mounted ? { y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1, ease }}
                  className={`block ${i === 2 ? "italic font-light text-white/90" : ""}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.95, ease }}
          className="mt-12 lg:mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-8"
        >
          <div className="max-w-md">
            <p className="text-white/85 text-base lg:text-lg leading-relaxed font-light">
              Exterior and interior landscape design — a fusion of functionality,
              aesthetics, and sustainability, composed of woody species,
              perennials, and ornamental grasses.
            </p>
          </div>

          <a
            href="#studio"
            className="group inline-flex items-center gap-3 text-white text-sm font-medium tracking-wide uppercase link-underline self-start sm:self-auto"
          >
            <span>Discover the studio</span>
            <ArrowDown
              className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300"
              strokeWidth={1.5}
            />
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom corner markers */}
      <div className="absolute bottom-8 left-6 lg:left-10 hidden lg:flex items-center gap-3 text-white/55 text-xs tracking-wider uppercase">
        <span className="w-8 h-px bg-white/30" />
        <span>01 / Studio</span>
      </div>
      <div className="absolute bottom-8 right-6 lg:right-10 hidden lg:flex items-center gap-3 text-white/55 text-xs tracking-wider uppercase">
        <span>Est. Sarajevo</span>
        <span className="w-8 h-px bg-white/30" />
      </div>
    </section>
  );
}
