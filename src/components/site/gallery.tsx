"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ImageReveal } from "./image-reveal";

const IMAGES = [
  {
    src: "/images/gallery-1.png",
    alt: "Stone path through perennial garden",
    span: "lg:col-span-7",
    aspect: "aspect-[16/11]",
    direction: "left" as const,
  },
  {
    src: "/images/gallery-2.png",
    alt: "Indoor green wall",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5] lg:aspect-auto lg:h-full",
    direction: "right" as const,
  },
  {
    src: "/images/gallery-3.png",
    alt: "Garden in autumn light",
    span: "lg:col-span-4",
    aspect: "aspect-[4/5]",
    direction: "bottom" as const,
  },
  {
    src: "/images/gallery-4.png",
    alt: "Designed planting composition",
    span: "lg:col-span-8",
    aspect: "aspect-[16/10]",
    direction: "top" as const,
  },
  {
    src: "/images/gallery-5.png",
    alt: "Italian garden — cypress allée with parterre hedges",
    span: "lg:col-span-12",
    aspect: "aspect-[21/9]",
    direction: "bottom" as const,
  },
];

export function Gallery() {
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
    <section id="gallery" ref={ref} className="py-24 lg:py-36 bg-stone-texture relative">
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
              <p className="subheading-m text-muted-foreground">Gallery</p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <motion.h2
              initial={prefersReduced ? false : { opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease }}
              className="heading-l sweep-fade"
            >
              Moments from the studio — light, season, and a slow conversation
              with the site.
            </motion.h2>
          </div>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {IMAGES.map((img, i) => (
            <motion.figure
              key={i}
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.05, ease }}
              className={`img-zoom bg-muted ${img.span}`}
            >
              <ImageReveal
                src={img.src}
                alt={img.alt}
                direction={img.direction}
                delay={0.1 + i * 0.08}
                duration={1.2}
                scaleFrom={1.15}
                className={img.aspect}
                imgClassName="transition-transform duration-[1.6s] ease-out hover:scale-[1.05]"
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
