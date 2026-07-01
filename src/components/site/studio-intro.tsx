"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ImageReveal } from "./image-reveal";

const ARGUMENTS = [
  {
    title:
      "A studio where horticulture meets architectural precision at every scale",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1400&q=80",
    caption: "Planting composition",
    direction: "bottom" as const,
  },
  {
    title:
      "Exterior landscapes shaped by light, season, and the rhythm of the site",
    image:
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1400&q=80",
    caption: "Garden in autumn light",
    direction: "bottom" as const,
  },
  {
    title:
      "Interior landscapes that bring living greenery into the daily rhythm of a home",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1400&q=80",
    caption: "Indoor greenery",
    direction: "bottom" as const,
  },
  {
    title:
      "A practice rooted in Sarajevo, designed for the climate of the Balkans",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1400&q=80",
    caption: "Native perennials",
    direction: "bottom" as const,
  },
];

export function StudioIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="studio" ref={ref} className="py-24 lg:py-36 bg-stone-texture relative">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 relative">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-24">
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <span className="w-8 h-px bg-foreground/40" />
              <p className="subheading-m text-muted-foreground">
                Avliya Landscape Studio
              </p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="heading-l sweep-fade"
            >
              A studio at the intersection of nature, architecture, and the
              quiet rhythm of the seasons.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-8 text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              We design and build exterior and interior landscapes — gardens,
              courtyards, terraces, and green interiors — composed with
              perennials, ornamental grasses, and woody species chosen for the
              Balkan climate and the life of the people who inhabit them.
            </motion.p>
          </div>
        </div>

        {/* Argument grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 lg:gap-x-12 lg:gap-y-24">
          {ARGUMENTS.map((arg, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`group ${i % 2 === 1 ? "md:mt-24" : ""}`}
            >
              <ImageReveal
                src={arg.image}
                alt={arg.caption}
                direction={arg.direction}
                delay={0.1 + i * 0.05}
                duration={1.2}
                scaleFrom={1.2}
                className="aspect-[4/5] mb-6 bg-muted img-zoom"
                imgClassName="transition-transform duration-[1.4s] group-hover:scale-105"
                overlay={
                  <div className="absolute top-4 left-4 text-white/90 eyebrow mix-blend-difference">
                    0{i + 1}
                  </div>
                }
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={visible ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.12 }}
                className="eyebrow text-muted-foreground/70 mb-3"
              >
                {arg.caption}
              </motion.p>
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.12 }}
                className="heading-s text-foreground max-w-md leading-snug"
              >
                {arg.title}
              </motion.h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
