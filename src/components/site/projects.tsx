"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal } from "./image-reveal";
import { SweepHeading } from "./sweep-heading";
import { useT } from "@/lib/i18n/language-context";

const PROJECT_IMAGES = [
  "/images/project-1.png",
  "/images/project-2.png",
  "/images/project-3.png",
  "/images/project-4.png",
  "/images/project-5.png",
  "/images/project-6.png",
];

export function Projects() {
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
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 lg:py-36 bg-[#ede3d8] overflow-hidden relative grain-overlay"
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 mb-16 lg:mb-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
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
              <p className="subheading-m text-muted-foreground">{t.projects.eyebrow}</p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <SweepHeading
              as="h2"
              className="heading-l text-foreground"
              text={t.projects.heading}
            />
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="flex gap-6 lg:gap-10 overflow-x-auto no-scrollbar px-6 lg:px-10 pb-8 snap-x snap-mandatory">
          {t.projects.items.map((p, i) => (
            <motion.article
              key={i}
              initial={prefersReduced ? false : { opacity: 0, x: 40 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.08, ease }}
              className="group snap-start flex-shrink-0 w-[78vw] sm:w-[54vw] md:w-[42vw] lg:w-[31vw] xl:w-[26vw] max-w-[460px]"
            >
              <ImageReveal
                src={PROJECT_IMAGES[i]}
                alt={p.title}
                direction="bottom"
                delay={i * 0.04}
                duration={1}
                scaleFrom={1.12}
                hoverScale={1.06}
                className="aspect-[5/6] mb-6 bg-muted"
                overlay={
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="eyebrow text-white/95 bg-black/35 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {p.type}
                    </span>
                    <span className="eyebrow text-white/95">{p.year}</span>
                  </div>
                }
              />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-muted-foreground/70 mb-2">{p.location}</p>
                  <h3 className="heading-s text-foreground leading-tight">{p.title}</h3>
                </div>
                <ArrowUpRight
                  className="w-5 h-5 text-muted-foreground mt-1 group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"
                  strokeWidth={1.3}
                />
              </div>
              <p className="mt-4 text-sm lg:text-base text-muted-foreground leading-relaxed">
                {p.description}
              </p>
            </motion.article>
          ))}
          <div className="flex-shrink-0 w-6 lg:w-10" aria-hidden />
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 mt-12 flex items-center justify-between relative">
        <p className="eyebrow text-muted-foreground/60">{t.projects.hint}</p>
        <a href="#contact" className="eyebrow text-foreground link-underline">
          {t.projects.startProject}
        </a>
      </div>
    </section>
  );
}
