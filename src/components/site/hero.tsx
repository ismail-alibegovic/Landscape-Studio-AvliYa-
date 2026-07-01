"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

const HERO_IMG =
  "https://sfile.chatglm.cn/images-ppt/86543e96d758.jpg"; // Cypress-lined road to farmhouse — Italian/Mediterranean garden

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 600], [1, 1.08]);
  const contentY = useTransform(scrollY, [0, 500], [0, 80]);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" className="relative h-screen min-h-[680px] w-full overflow-hidden">
      {/* Background image with Ken Burns drift + scroll parallax */}
      <motion.div
        style={{ scale: heroScale }}
        className="absolute inset-0"
      >
        <motion.img
          src={HERO_IMG}
          alt="Italian garden — cypress-lined road leading toward a distant farmhouse"
          className="h-full w-full object-cover ken-burns"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={mounted ? { scale: 1.05, opacity: 1 } : {}}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Cinematic gradients */}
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
        style={{ opacity: heroOpacity, y: contentY }}
        className="relative h-full mx-auto max-w-[1600px] px-6 lg:px-10 flex flex-col justify-end pb-20 lg:pb-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <div className="flex items-center gap-4 mb-6 lg:mb-8">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={mounted ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.6 }}
              className="w-12 h-px bg-white/60 origin-left"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={mounted ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="eyebrow text-white/80"
            >
              Avliya Landscape Studio — Sarajevo
            </motion.p>
          </div>

          <h1 className="heading-xl text-white">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={mounted ? { y: 0 } : {}}
                transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Gardens with
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={mounted ? { y: 0 } : {}}
                transition={{ duration: 1.1, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                a sense of
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={mounted ? { y: 0 } : {}}
                transition={{ duration: 1.1, delay: 0.74, ease: [0.16, 1, 0.3, 1] }}
                className="block italic font-light text-white/90"
              >
                future.
              </motion.span>
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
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
              className="w-4 h-4 group-hover:translate-y-1 transition-transform"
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
