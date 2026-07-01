"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1800&q=80",
    alt: "Stone path through perennial garden",
    span: "lg:col-span-7",
    aspect: "aspect-[16/11]",
  },
  {
    src: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80",
    alt: "Indoor green wall",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5] lg:aspect-auto lg:h-full",
  },
  {
    src: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1400&q=80",
    alt: "Garden in autumn light",
    span: "lg:col-span-4",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1400&q=80",
    alt: "Designed planting composition",
    span: "lg:col-span-8",
    aspect: "aspect-[16/10]",
  },
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1800&q=80",
    alt: "Perennial border in summer",
    span: "lg:col-span-12",
    aspect: "aspect-[21/9]",
  },
];

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="gallery" ref={ref} className="py-24 lg:py-36 bg-background">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-24">
          <div className="lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="subheading-m text-muted-foreground"
            >
              Gallery
            </motion.p>
          </div>
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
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
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`img-zoom bg-muted ${img.span}`}
            >
              <div className={`relative ${img.aspect}`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
