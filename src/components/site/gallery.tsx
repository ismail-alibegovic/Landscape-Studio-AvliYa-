"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ImageReveal } from "./image-reveal";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1800&q=80",
    alt: "Stone path through perennial garden",
    span: "lg:col-span-7",
    aspect: "aspect-[16/11]",
    direction: "left" as const,
  },
  {
    src: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80",
    alt: "Indoor green wall",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5] lg:aspect-auto lg:h-full",
    direction: "right" as const,
  },
  {
    src: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1400&q=80",
    alt: "Garden in autumn light",
    span: "lg:col-span-4",
    aspect: "aspect-[4/5]",
    direction: "bottom" as const,
  },
  {
    src: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1400&q=80",
    alt: "Designed planting composition",
    span: "lg:col-span-8",
    aspect: "aspect-[16/10]",
    direction: "top" as const,
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/7004537d2a48.jpg",
    alt: "Italian garden — stone staircase with cypress",
    span: "lg:col-span-12",
    aspect: "aspect-[21/9]",
    direction: "bottom" as const,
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
    <section id="gallery" ref={ref} className="py-24 lg:py-36 bg-stone-texture relative">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 relative">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-24">
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <span className="w-8 h-px bg-foreground/40" />
              <p className="subheading-m text-muted-foreground">Gallery</p>
            </motion.div>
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
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`img-zoom bg-muted ${img.span}`}
            >
              <ImageReveal
                src={img.src}
                alt={img.alt}
                direction={img.direction}
                delay={0.1 + i * 0.1}
                duration={1.3}
                scaleFrom={1.18}
                className={img.aspect}
                imgClassName="transition-transform duration-[1.6s] hover:scale-[1.05]"
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
