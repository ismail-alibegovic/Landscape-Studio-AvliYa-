"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ImageReveal } from "./image-reveal";
import { SweepHeading } from "./sweep-heading";
import { useT } from "@/lib/i18n/language-context";

const IMAGES = [
  { src: "/images/gallery-1.png", span: "lg:col-span-7", aspect: "aspect-[16/11]", direction: "left" as const, parallax: -20 },
  { src: "/images/gallery-2.png", span: "lg:col-span-5", aspect: "aspect-[4/4] lg:aspect-auto lg:h-full", direction: "right" as const, parallax: 20 },
  { src: "/images/gallery-3.png", span: "lg:col-span-4", aspect: "aspect-[5/4]", direction: "bottom" as const, parallax: -15 },
  { src: "/images/gallery-4.png", span: "lg:col-span-8", aspect: "aspect-[16/10]", direction: "top" as const, parallax: 15 },
  { src: "/images/gallery-5.png", span: "lg:col-span-12", aspect: "aspect-[16/7]", direction: "bottom" as const, parallax: -25 },
];

export function Gallery() {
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
    <section id="gallery" ref={ref} className="py-24 lg:py-36 bg-stone-texture relative">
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
              <p className="subheading-m text-muted-foreground">{t.gallery.eyebrow}</p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <SweepHeading
              as="h2"
              className="heading-l text-foreground"
              text={t.gallery.heading}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {IMAGES.map((img, i) => (
            <motion.figure
              key={i}
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.05, ease }}
              className={`bg-muted ${img.span}`}
            >
              <ImageReveal
                src={img.src}
                alt={t.gallery.images[i]?.alt || ""}
                direction={img.direction}
                delay={0.1 + i * 0.08}
                duration={1.2}
                scaleFrom={1.15}
                hoverScale={1.05}
                parallax={prefersReduced ? 0 : img.parallax}
                className={img.aspect}
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
