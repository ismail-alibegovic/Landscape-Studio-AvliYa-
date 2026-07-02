"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SweepHeading } from "./sweep-heading";

const STEPS_META = [
  { no: "01", periodKey: "period" as const },
  { no: "02", periodKey: "period" as const },
  { no: "03", periodKey: "period" as const },
  { no: "04", periodKey: "period" as const },
  { no: "05", periodKey: "period" as const },
];

import { useT } from "@/lib/i18n/language-context";

export function ProcessTimeline() {
  const t = useT();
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
              <p className="subheading-m text-muted-foreground">{t.process.eyebrow}</p>
            </motion.div>
          </div>
          <div className="lg:col-span-8">
            <SweepHeading
              as="h2"
              className="heading-l text-foreground"
              text={t.process.heading}
            />
          </div>
        </div>

        <div ref={ref} className="relative grid grid-cols-1 gap-y-16 lg:gap-y-24 pl-12 lg:pl-16">
          <div className="absolute left-[1.5rem] lg:left-[2rem] top-2 bottom-2 w-px bg-border" />
          <motion.div
            style={{ height: prefersReduced ? "100%" : lineHeight }}
            className="absolute left-[1.5rem] lg:left-[2rem] top-2 w-px bg-foreground"
          />

          {t.process.steps.map((step, i) => (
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
  step: { no: string; title: string; period: string; description: string };
  index: number;
  prefersReduced: boolean | null;
  ease: readonly number[];
}

function ProcessStep({ step, prefersReduced }: ProcessStepProps) {
  const stepRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stepRef,
    offset: ["start 0.85", "start 0.35"],
  });

  const numberOpacity = useTransform(scrollYProgress, [0, 0.4], prefersReduced ? [1, 1] : [0, 1]);
  const numberY = useTransform(scrollYProgress, [0, 0.4], prefersReduced ? [0, 0] : [20, 0]);
  const numberScale = useTransform(scrollYProgress, [0, 0.5], prefersReduced ? [1, 1] : [0.9, 1]);
  const periodOpacity = useTransform(scrollYProgress, [0.1, 0.5], prefersReduced ? [1, 1] : [0, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0.2, 0.6], prefersReduced ? [1, 1] : [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.2, 0.6], prefersReduced ? [0, 0] : [25, 0]);
  const descOpacity = useTransform(scrollYProgress, [0.3, 0.8], prefersReduced ? [1, 1] : [0, 1]);
  const descY = useTransform(scrollYProgress, [0.3, 0.8], prefersReduced ? [0, 0] : [20, 0]);
  const nodeScale = useTransform(scrollYProgress, [0, 0.3], prefersReduced ? [1, 1] : [0, 1]);

  return (
    <div
      ref={stepRef}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
    >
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
