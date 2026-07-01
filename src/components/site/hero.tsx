"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative h-screen min-h-[680px] w-full overflow-hidden">
      {/* Background image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=2400&q=80"
          alt="Lush designed garden with stone path and perennials"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </motion.div>

      {/* Top fade for header legibility */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative h-full mx-auto max-w-[1600px] px-6 lg:px-10 flex flex-col justify-end pb-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <p className="eyebrow text-white/70 mb-6 lg:mb-8">
            Avliya Landscape Studio — Sarajevo
          </p>
          <h1 className="heading-xl text-white">
            Gardens with
            <br />
            a sense of
            <br />
            <span className="italic font-light text-white/90">future.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 lg:mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-8"
        >
          <div className="max-w-md">
            <p className="text-white/85 text-base lg:text-lg leading-relaxed font-light">
              Exterior and interior landscape design — a fusion of functionality,
              aesthetics, and sustainability, composed of woody species, perennials,
              and ornamental grasses.
            </p>
          </div>

          <a
            href="#studio"
            className="group inline-flex items-center gap-3 text-white text-sm font-medium tracking-wide uppercase link-underline self-start sm:self-auto"
          >
            <span>Discover the studio</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>

      {/* Bottom corner markers */}
      <div className="absolute bottom-8 left-6 lg:left-10 hidden lg:flex items-center gap-3 text-white/50 text-xs tracking-wider uppercase">
        <span className="w-8 h-px bg-white/30" />
        <span>01 / Studio</span>
      </div>
      <div className="absolute bottom-8 right-6 lg:right-10 hidden lg:flex items-center gap-3 text-white/50 text-xs tracking-wider uppercase">
        <span>Est. Sarajevo</span>
        <span className="w-8 h-px bg-white/30" />
      </div>
    </section>
  );
}
