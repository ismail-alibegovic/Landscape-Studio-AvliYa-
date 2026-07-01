"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal } from "./image-reveal";

const SERVICES = [
  {
    title: "Spacious floor-to-ceiling planting",
    description:
      "Layered compositions of trees, shrubs, and perennials that frame views and create depth from every window.",
  },
  {
    title: "Ceiling heights of mature woody species",
    description:
      "Hornbeam, amelanchier, and parrotia trained as living architecture — structure that holds the garden through every season.",
  },
  {
    title: "Enchanting perennial & grass borders",
    description:
      "Long-season borders of salvia, nepeta, calamagrostis, and miscanthus — composed for movement, light, and pollinators.",
  },
];

export function Services() {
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
        {/* Header */}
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
              <p className="subheading-m text-muted-foreground">Interior &amp; Exterior</p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <motion.h2
              initial={prefersReduced ? false : { opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease }}
              className="heading-l sweep-fade"
            >
              Gardens, courtyards, and green interiors — designed for the life
              that flows through them.
            </motion.h2>
          </div>
        </div>

        {/* Two image section — asymmetric with directional reveals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-20 lg:mb-28">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="lg:col-span-5"
          >
            <ImageReveal
              src="/images/service-1.png"
              alt="Mature woody species in a designed garden"
              direction="left"
              delay={0.1}
              duration={1.2}
              scaleFrom={1.15}
              className="aspect-[3/4] bg-muted img-zoom"
              imgClassName="transition-transform duration-[1.4s] ease-out hover:scale-[1.05]"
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
              alt="Perennial border in summer"
              direction="right"
              delay={0.2}
              duration={1.3}
              scaleFrom={1.15}
              className="aspect-[3/4] lg:aspect-[16/11] bg-muted img-zoom"
              imgClassName="transition-transform duration-[1.4s] ease-out hover:scale-[1.05]"
            />
          </motion.div>
        </div>

        {/* Services list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {SERVICES.map((s, i) => (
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

        {/* Service tags */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease }}
          className="mt-20 lg:mt-28 pt-12 border-t border-border"
        >
          <p className="eyebrow text-muted-foreground/60 mb-6">Capabilities</p>
          <div className="flex flex-wrap gap-3 lg:gap-4">
            {[
              "Exterior landscape design",
              "Interior green design",
              "Horticulture & planting",
              "Courtyards & terraces",
              "Living walls",
              "Lighting design",
              "Irrigation systems",
              "Seasonal maintenance",
              "Native plant communities",
              "Garden architecture",
            ].map((tag) => (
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
