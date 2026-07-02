"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/i18n/language-context";

export function Quote() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={ref}
      className="py-28 lg:py-44 bg-stone-texture border-y border-border/40 relative"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 text-center relative">
        <motion.div
          initial={prefersReduced ? false : { scaleY: 0 }}
          animate={visible ? { scaleY: 1 } : {}}
          transition={{ duration: 1, ease }}
          className="leaf-divider text-foreground/50 mx-auto mb-10 origin-top"
        />

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease }}
          className="font-serif font-light text-foreground text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-tight"
        >
          <span className="text-muted-foreground/40">&ldquo;</span>
          {t.quote.part1}
          <span className="italic"> {t.quote.word1}</span>,
          <span className="italic"> {t.quote.word2}</span>, and the
          <span className="italic"> {t.quote.word3}</span>.{t.quote.part2}
          <span className="text-muted-foreground/40">&rdquo;</span>
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5, ease }}
          className="mt-12 flex items-center justify-center gap-4"
        >
          <span className="w-12 h-px bg-foreground/40" />
          <p className="eyebrow text-muted-foreground">{t.quote.attribution}</p>
          <span className="w-12 h-px bg-foreground/40" />
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { scaleY: 0 }}
          animate={visible ? { scaleY: 1 } : {}}
          transition={{ duration: 1, delay: 0.6, ease }}
          className="leaf-divider text-foreground/50 mx-auto mt-10 origin-bottom"
        />
      </div>
    </section>
  );
}
