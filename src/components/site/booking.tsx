"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

export function Booking() {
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
      ref={ref}
      className="relative py-32 lg:py-48 bg-[#2a201d] text-secondary overflow-hidden"
    >
      {/* Decorative background image */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a201d] via-[#2a201d]/80 to-[#2a201d]/40" />
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="subheading-m text-secondary/60 mb-8">Book a consultation</p>
            <h2 className="heading-xl sweep-fade-light leading-[0.95]">
              Let&apos;s compose
              <br />
              <span className="italic font-light">your garden.</span>
            </h2>
            <p className="mt-10 text-lg lg:text-xl text-secondary/80 leading-relaxed max-w-xl font-light">
              Book a first conversation with our studio. We will read the site
              together and explore what the garden could become — over the next
              season, and over the next decade.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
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

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 mt-6 px-7 py-4 bg-secondary text-[#2a201d] rounded-full text-sm font-medium tracking-wide uppercase hover:bg-white transition-colors"
            >
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
