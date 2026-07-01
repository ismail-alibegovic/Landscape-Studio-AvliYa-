"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative py-24 lg:py-40 bg-[#2a201d] text-secondary overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 opacity-25">
        <img
          src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a201d]/60 via-[#2a201d]/80 to-[#2a201d]" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="subheading-m text-secondary/60 mb-8">Philosophy</p>
            <h2 className="heading-l sweep-fade-light leading-tight">
              Green space is a fusion of functionality, aesthetics, and
              sustainability.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:col-start-7 space-y-6"
          >
            <p className="text-lg lg:text-xl text-secondary/85 leading-relaxed font-light">
              Through the considered selection of woody species, perennials, and
              ornamental grasses, we shape spaces that change with the seasons —
              spaces that hold their structure through winter and bloom with
              intention in spring.
            </p>
            <p className="text-base lg:text-lg text-secondary/70 leading-relaxed">
              Every project begins with a reading of the site: its light, its
              soil, its microclimate, and the daily rituals of the people who
              will live within it. The garden is then composed as a slow
              conversation between architecture and nature — never finished,
              always becoming.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-secondary/15">
              <div>
                <p className="font-serif text-3xl lg:text-4xl text-secondary">12+</p>
                <p className="eyebrow text-secondary/50 mt-2">Years practice</p>
              </div>
              <div>
                <p className="font-serif text-3xl lg:text-4xl text-secondary">80+</p>
                <p className="eyebrow text-secondary/50 mt-2">Projects realised</p>
              </div>
              <div>
                <p className="font-serif text-3xl lg:text-4xl text-secondary">2.1k</p>
                <p className="eyebrow text-secondary/50 mt-2">Community</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
