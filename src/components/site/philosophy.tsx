"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SweepHeading } from "./sweep-heading";
import { useT } from "@/lib/i18n/language-context";

export function Philosophy() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative py-28 lg:py-44 bg-[#2a201d] text-secondary overflow-hidden"
    >
      <motion.div
        style={{ y: prefersReduced ? 0 : bgY }}
        className="absolute -inset-[8%]"
      >
        <img
          src="/images/philosophy-bg.png"
          alt={t.philosophy.eyebrow}
          className="h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a201d]/80 via-[#2a201d]/75 to-[#2a201d]/90" />
        <div className="absolute inset-0 bg-[#2a201d]/40" />
      </motion.div>

      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-8">
              <motion.span
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={visible ? { scaleX: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease }}
                className="w-8 h-px bg-secondary/40 origin-left"
              />
              <p className="subheading-m text-secondary/60">{t.philosophy.eyebrow}</p>
            </div>
            <SweepHeading
              as="h2"
              className="heading-l text-secondary leading-tight"
              text={t.philosophy.heading}
            />
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.15, ease }}
            className="lg:col-span-6 lg:col-start-7 space-y-6"
          >
            <p className="text-lg lg:text-xl text-secondary/85 leading-relaxed font-light">
              {t.philosophy.p1}
            </p>
            <p className="text-base lg:text-lg text-secondary/70 leading-relaxed">
              {t.philosophy.p2}
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-secondary/15">
              {t.philosophy.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={prefersReduced ? false : { opacity: 0, y: 15 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.1, ease }}
                >
                  <p className="font-serif text-3xl lg:text-4xl text-secondary">{stat.v}</p>
                  <p className="eyebrow text-secondary/50 mt-2">{stat.l}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
