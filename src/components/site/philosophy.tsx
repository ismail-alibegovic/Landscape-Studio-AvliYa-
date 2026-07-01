"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Philosophy() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.08, 1.15]);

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
      className="relative py-28 lg:py-44 bg-[#2a201d] text-secondary overflow-hidden"
    >
      {/* Parallax background image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute -inset-[12%]"
      >
        <img
          src="https://sfile.chatglm.cn/images-ppt/738bda417f84.jpg"
          alt="Italian formal garden with cypress and symmetrical hedges"
          className="h-full w-full object-cover drift-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a201d]/75 via-[#2a201d]/80 to-[#2a201d]/90" />
        <div className="absolute inset-0 bg-[#2a201d]/30" />
      </motion.div>

      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-secondary/40" />
              <p className="subheading-m text-secondary/60">Philosophy</p>
            </div>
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

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-secondary/15"
            >
              {[
                { v: "12+", l: "Years practice" },
                { v: "80+", l: "Projects realised" },
                { v: "2.1k", l: "Community" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.6 + i * 0.1 }}
                >
                  <p className="font-serif text-3xl lg:text-4xl text-secondary">{stat.v}</p>
                  <p className="eyebrow text-secondary/50 mt-2">{stat.l}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
