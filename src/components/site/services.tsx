"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal } from "./image-reveal";
import { SweepHeading } from "./sweep-heading";
import { useT } from "@/lib/i18n/language-context";

export function Services() {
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
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="services" ref={ref} className="py-24 lg:py-36 bg-paper-texture relative">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-24">
          <div className="lg:col-span-4">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease }}
              className="flex items-center gap-3"
            >
              <motion.span
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={visible ? { scaleX: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease }}
                className="w-8 h-px bg-foreground/40 origin-left"
              />
              <p className="subheading-m text-muted-foreground">{t.services.eyebrow}</p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <SweepHeading
              as="h2"
              className="heading-l text-foreground"
              text={t.services.heading}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-20 lg:mb-28">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="lg:col-span-5"
          >
            <ImageReveal
              src="/images/service-1.png"
              alt={t.services.list[0].title}
              direction="left"
              delay={0.1}
              duration={1.2}
              scaleFrom={1.15}
              hoverScale={1.06}
              parallax={prefersReduced ? 0 : -20}
              className="aspect-[4/6] lg:aspect-[5/6] bg-muted"
            />
          </motion.div>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.35, ease }}
            className="lg:col-span-7"
          >
            <ImageReveal
              src="/images/service-2.png"
              alt={t.services.list[1].title}
              direction="right"
              delay={0.2}
              duration={1.3}
              scaleFrom={1.15}
              hoverScale={1.06}
              parallax={prefersReduced ? 0 : 20}
              className="aspect-[3/2] bg-muted"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {t.services.list.map((s, i) => (
            <motion.article
              key={i}
              initial={prefersReduced ? false : { opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.12, ease }}
              className="group border-t border-border pt-6"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="eyebrow text-muted-foreground/60">0{i + 1}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                  strokeWidth={1.3}
                />
              </div>
              <h3 className="heading-s text-foreground mb-3 leading-snug">{s.title}</h3>
              <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
                {s.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease }}
          className="mt-20 lg:mt-28 pt-12 border-t border-border"
        >
          <p className="eyebrow text-muted-foreground/60 mb-6">{t.services.capabilitiesLabel}</p>
          <div className="flex flex-wrap gap-3 lg:gap-4">
            {t.services.capabilities.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 border border-border rounded-full text-sm text-foreground hover:bg-foreground hover:text-background transition-colors duration-300 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
