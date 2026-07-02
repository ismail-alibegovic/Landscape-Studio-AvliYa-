"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SweepHeading } from "./sweep-heading";
import { ScrollReveal } from "./scroll-reveal";

const STEPS = [
  {
    no: "01",
    title: "Consultation",
    period: "Week 1",
    description:
      "A first conversation at the site or in our studio. We listen to your daily rituals, your wishes, and the life you imagine inside the garden. We read the light, the soil, the views, and the boundaries.",
  },
  {
    no: "02",
    title: "Concept",
    period: "Weeks 2 – 4",
    description:
      "A design narrative emerges — the spatial idea, the planting palette, the materials. Sketches, mood imagery, and a planting strategy that responds to the rhythm of the Balkan seasons.",
  },
  {
    no: "03",
    title: "Design",
    period: "Weeks 4 – 8",
    description:
      "The concept becomes drawings: layout, levels, lighting, irrigation, and a detailed planting plan with woody species, perennials, and ornamental grasses selected for your microclimate.",
  },
  {
    no: "04",
    title: "Execution",
    period: "On site",
    description:
      "Our team builds the garden — soil preparation, hard landscaping, planting, and the first season of care. We work with trusted horticultural partners across Bosnia & Herzegovina.",
  },
  {
    no: "05",
    title: "Care",
    period: "Ongoing",
    description:
      "A garden is never finished. We offer seasonal maintenance, pruning, and replanting so the landscape matures with intention over the years.",
  },
];

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.3"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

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
    <section id="process" className="py-24 lg:py-36 bg-paper-texture relative">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 relative">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-20 lg:mb-28">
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
              <p className="subheading-m text-muted-foreground">Our Process</p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <SweepHeading
              as="h2"
              className="heading-l text-foreground"
              text="A living environment that is composed step by step."
            />
          </div>
        </div>

        {/* Timeline — ref on a positioned wrapper */}
        <div ref={ref} className="relative grid grid-cols-1 gap-y-16 lg:gap-y-24 pl-12 lg:pl-16">
          {/* Background line */}
          <div className="absolute left-[1.5rem] lg:left-[2rem] top-2 bottom-2 w-px bg-border" />
          {/* Animated progress line */}
          <motion.div
            style={{ height: prefersReduced ? "100%" : lineHeight }}
            className="absolute left-[1.5rem] lg:left-[2rem] top-2 w-px bg-foreground"
          />

          {STEPS.map((step, i) => (
            <ProcessStep
              key={step.no}
              step={step}
              index={i}
              prefersReduced={prefersReduced}
              ease={ease}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ProcessStepProps {
  step: typeof STEPS[number];
  index: number;
  prefersReduced: boolean | null;
  ease: readonly number[];
}

function ProcessStep({ step, index, prefersReduced }: ProcessStepProps) {
  const stepRef = useRef<HTMLDivElement>(null);

  // Each step's own scroll progress — reveal as it enters the viewport
  const { scrollYProgress } = useScroll({
    target: stepRef,
    offset: ["start 0.85", "start 0.35"],
  });

  // Number reveals first (early in scroll)
  const numberOpacity = useTransform(
    scrollYProgress,
    [0, 0.4],
    prefersReduced ? [1, 1] : [0, 1]
  );
  const numberY = useTransform(
    scrollYProgress,
    [0, 0.4],
    prefersReduced ? [0, 0] : [20, 0]
  );
  const numberScale = useTransform(
    scrollYProgress,
    [0, 0.5],
    prefersReduced ? [1, 1] : [0.9, 1]
  );

  // Period label reveals with the number
  const periodOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.5],
    prefersReduced ? [1, 1] : [0, 1]
  );

  // Title reveals next
  const titleOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.6],
    prefersReduced ? [1, 1] : [0, 1]
  );
  const titleY = useTransform(
    scrollYProgress,
    [0.2, 0.6],
    prefersReduced ? [0, 0] : [25, 0]
  );

  // Description reveals last (wordier, needs more time)
  const descOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.8],
    prefersReduced ? [1, 1] : [0, 1]
  );
  const descY = useTransform(
    scrollYProgress,
    [0.3, 0.8],
    prefersReduced ? [0, 0] : [20, 0]
  );

  // Node dot pops in
  const nodeScale = useTransform(
    scrollYProgress,
    [0, 0.3],
    prefersReduced ? [1, 1] : [0, 1]
  );

  return (
    <div
      ref={stepRef}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
    >
      {/* Node */}
      <motion.span
        style={{ scale: nodeScale }}
        className="absolute -left-12 lg:-left-16 top-1 flex items-center justify-center"
      >
        <span className="w-3 h-3 rounded-full bg-foreground ring-4 ring-background" />
      </motion.span>

      <div className="lg:col-span-3">
        <motion.p
          style={{ opacity: periodOpacity }}
          className="eyebrow text-muted-foreground/60 mb-2"
        >
          {step.period}
        </motion.p>
        <motion.p
          style={{ opacity: numberOpacity, y: numberY, scale: numberScale }}
          className="font-serif text-5xl lg:text-7xl text-foreground/15 tabular-nums leading-none"
        >
          {step.no}
        </motion.p>
      </div>
      <div className="lg:col-span-4">
        <motion.h3
          style={{ opacity: titleOpacity, y: titleY }}
          className="heading-m text-foreground"
        >
          {step.title}
        </motion.h3>
      </div>
      <div className="lg:col-span-5">
        <motion.p
          style={{ opacity: descOpacity, y: descY }}
          className="text-base lg:text-lg text-muted-foreground leading-relaxed"
        >
          {step.description}
        </motion.p>
      </div>
    </div>
  );
}
