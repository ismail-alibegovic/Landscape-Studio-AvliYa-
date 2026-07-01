"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

export function Booking() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Gentler parallax — y-drift only, no scale
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      ref={ref}
      className="relative py-32 lg:py-48 bg-[#2a201d] text-secondary overflow-hidden"
    >
      {/* Parallax background image — y-drift only */}
      <motion.div
        style={{ y: prefersReduced ? 0 : bgY }}
        className="absolute -inset-[10%]"
      >
        <img
          src="/images/booking-bg.png"
          alt=""
          className="h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a201d] via-[#2a201d]/85 to-[#2a201d]/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a201d]/60 via-transparent to-[#2a201d]/70" />
      </motion.div>

      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-8">
              <motion.span
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={visible ? { scaleX: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease }}
                className="w-8 h-px bg-secondary/40 origin-left"
              />
              <p className="subheading-m text-secondary/60">Book a consultation</p>
            </div>

            <h2 className="heading-xl sweep-fade-light leading-[0.95]">
              <span className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  initial={prefersReduced ? false : { y: "110%" }}
                  animate={visible ? { y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.1, ease }}
                  className="block"
                >
                  Let&apos;s compose
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  initial={prefersReduced ? false : { y: "110%" }}
                  animate={visible ? { y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.22, ease }}
                  className="block italic font-light"
                >
                  your garden.
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4, ease }}
              className="mt-10 text-lg lg:text-xl text-secondary/80 leading-relaxed max-w-xl font-light"
            >
              Book a first conversation with our studio. We will read the site
              together and explore what the garden could become — over the next
              season, and over the next decade.
            </motion.p>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="lg:col-span-5 lg:col-start-8 space-y-8"
          >
            <div>
              <p className="eyebrow text-secondary/50 mb-3">Studio</p>
              <p className="font-serif text-xl text-secondary">Sarajevo, Bosnia &amp; Herzegovina</p>
              <p className="text-secondary/70 mt-1">By appointment only</p>
            </div>

            <div className="pt-8 border-t border-secondary/15 space-y-3">
              <p className="eyebrow text-secondary/50 mb-3">Direct</p>
              <a
                href="mailto:mirna.krpo.la@gmail.com"
                className="block font-serif text-lg text-secondary link-underline"
              >
                mirna.krpo.la@gmail.com
              </a>
              <a
                href="https://www.instagram.com/avliya_landscape_studio"
                target="_blank"
                rel="noopener noreferrer"
                className="block font-serif text-lg text-secondary link-underline"
              >
                @avliya_landscape_studio
              </a>
            </div>

            <motion.a
              href="#contact"
              whileHover={prefersReduced ? undefined : { scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-3 mt-6 px-7 py-4 bg-secondary text-[#2a201d] rounded-full text-sm font-medium tracking-wide uppercase hover:bg-white transition-colors duration-300"
            >
              <span>Start a project</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                strokeWidth={1.5}
              />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
