"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal } from "./image-reveal";

const PROJECTS = [
  {
    title: "Courtyard in the Old Town",
    location: "Sarajevo, BA",
    year: "2024",
    type: "Exterior",
    image:
      "https://sfile.chatglm.cn/images-ppt/2fbec1b03085.jpg",
    description:
      "A sheltered courtyard for a restored townhouse — limestone, hornbeam, and a fountain that marks the hours.",
  },
  {
    title: "Terrace above the Miljacka",
    location: "Sarajevo, BA",
    year: "2024",
    type: "Exterior",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=80",
    description:
      "A long terrace planted with ornamental grasses that move with the river wind and hold their form through winter.",
  },
  {
    title: "Green Interior, Residential",
    location: "Sarajevo, BA",
    year: "2023",
    type: "Interior",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1600&q=80",
    description:
      "A double-height living wall composed of ferns, pothos, and philodendrons — a small forest inside the home.",
  },
  {
    title: "Hillside Garden, Bjelašnica",
    location: "Bjelašnica, BA",
    year: "2023",
    type: "Exterior",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1600&q=80",
    description:
      "A mountain garden of native shrubs, stone, and perennials — designed to disappear under snow and return each spring.",
  },
  {
    title: "Cypress Walk, Mostar",
    location: "Mostar, BA",
    year: "2022",
    type: "Exterior",
    image:
      "https://sfile.chatglm.cn/images-ppt/93060afb36da.jpg",
    description:
      "A gravel allée of Italian cypress underplanted with lavender and santolina — Mediterranean form against Herzegovinian stone.",
  },
  {
    title: "Pergola & Rose Walk",
    location: "Ilidža, BA",
    year: "2022",
    type: "Exterior",
    image:
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1600&q=80",
    description:
      "A walk of climbing roses and wisteria under a steel pergola, underplanted with salvia and catmint.",
  },
];

export function Projects() {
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
    <section
      id="projects"
      ref={ref}
      className="py-24 lg:py-36 bg-[#ede3d8] overflow-hidden relative grain-overlay"
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 mb-16 lg:mb-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <span className="w-8 h-px bg-foreground/40" />
              <p className="subheading-m text-muted-foreground">Selected Projects</p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="heading-l sweep-fade"
            >
              A selection of gardens, courtyards, and green interiors across
              Bosnia &amp; Herzegovina.
            </motion.h2>
          </div>
        </div>
      </div>

      {/* Horizontal scroll */}
      <div className="relative">
        <div className="flex gap-6 lg:gap-10 overflow-x-auto no-scrollbar px-6 lg:px-10 pb-8 snap-x snap-mandatory">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, x: 40 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group snap-start flex-shrink-0 w-[85vw] sm:w-[60vw] md:w-[48vw] lg:w-[36vw] xl:w-[30vw] max-w-[520px]"
            >
              <ImageReveal
                src={p.image}
                alt={p.title}
                direction="bottom"
                delay={i * 0.05}
                duration={1.1}
                scaleFrom={1.15}
                className="aspect-[4/5] mb-6 bg-muted img-zoom"
                imgClassName="transition-transform duration-[1.4s] group-hover:scale-[1.06]"
                overlay={
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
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
                  className="w-5 h-5 text-muted-foreground mt-1 group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                  strokeWidth={1.3}
                />
              </div>
              <p className="mt-4 text-sm lg:text-base text-muted-foreground leading-relaxed">
                {p.description}
              </p>
            </motion.article>
          ))}
          {/* spacer for end */}
          <div className="flex-shrink-0 w-6 lg:w-10" aria-hidden />
        </div>
      </div>

      {/* Hint */}
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 mt-12 flex items-center justify-between relative">
        <p className="eyebrow text-muted-foreground/60">
          Drag horizontally to explore →
        </p>
        <a href="#contact" className="eyebrow text-foreground link-underline">
          Start a project
        </a>
      </div>
    </section>
  );
}
