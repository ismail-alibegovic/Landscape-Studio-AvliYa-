"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, Check } from "lucide-react";
import { SweepHeading } from "./sweep-heading";

export function ContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-36 bg-paper-texture relative">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: heading + sales info */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-8">
              <motion.span
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={visible ? { scaleX: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1, ease }}
                className="w-8 h-px bg-foreground/40 origin-left"
              />
              <p className="subheading-m text-muted-foreground">Contact</p>
            </div>
            <SweepHeading
              as="h2"
              className="heading-l text-foreground leading-tight"
              text="Tell us about your site."
            />
            <p className="mt-8 text-base lg:text-lg text-muted-foreground leading-relaxed max-w-md">
              Share the location, the size, and a few words about how you live
              in the space. We reply to every enquiry within two working days.
            </p>

            <div className="mt-12 pt-12 border-t border-border space-y-8">
              <div>
                <p className="eyebrow text-muted-foreground/60 mb-2">Studio lead</p>
                <p className="font-serif text-2xl text-foreground">Mirna Krpo</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Landscape architect &amp; horticulturist
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="eyebrow text-muted-foreground/60 mb-2">Email</p>
                  <a
                    href="mailto:mirna.krpo.la@gmail.com"
                    className="text-sm text-foreground link-underline break-all"
                  >
                    mirna.krpo.la@gmail.com
                  </a>
                </div>
                <div>
                  <p className="eyebrow text-muted-foreground/60 mb-2">Location</p>
                  <p className="text-sm text-foreground">
                    Sarajevo
                    <br />
                    Bosnia &amp; Herzegovina
                  </p>
                </div>
              </div>

              <div>
                <p className="eyebrow text-muted-foreground/60 mb-2">Follow</p>
                <div className="flex flex-col gap-1">
                  <a
                    href="https://www.instagram.com/avliya_landscape_studio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground link-underline"
                  >
                    Instagram — @avliya_landscape_studio
                  </a>
                  <a
                    href="https://www.facebook.com/landscapestudioavliya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground link-underline"
                  >
                    Facebook — AvliYa Landscape
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="lg:col-span-6 lg:col-start-7"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative border border-border p-10 lg:p-14 bg-stone-texture overflow-hidden flex flex-col justify-center min-h-[560px]"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.7, delay: 0.2, type: "spring", stiffness: 180 }}
                  className="w-16 h-16 rounded-full bg-foreground text-background flex items-center justify-center mb-8"
                >
                  <Check className="w-7 h-7" strokeWidth={1.5} />
                </motion.div>
                <p className="eyebrow text-muted-foreground/60 mb-4">Message sent</p>
                <h3 className="heading-m text-foreground mb-4">Thank you.</h3>
                <p className="text-muted-foreground leading-relaxed max-w-md">
                  Your enquiry has reached the studio. We will be in touch within
                  two working days to schedule a first conversation.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 self-start eyebrow text-foreground link-underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative border border-border p-8 lg:p-12 bg-stone-texture space-y-10"
              >
                {/* Decorative corner marks — Italian garden geometry */}
                <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-foreground/30" />
                <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-foreground/30" />
                <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-foreground/30" />
                <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-foreground/30" />

                <div className="text-center pb-2 border-b border-border/60">
                  <p className="font-serif text-2xl lg:text-3xl text-foreground">Enquiry</p>
                  <p className="eyebrow text-muted-foreground/60 mt-2">Avliya Landscape Studio</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  <FloatingInput id="name" label="Name *" />
                  <FloatingInput id="email" label="Email *" type="email" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  <FloatingInput id="phone" label="Phone" />
                  <FloatingInput id="location" label="Site location" />
                </div>

                <FloatingInput id="size" label="Approx. size (m²)" />

                <div className="avliya-input-wrap">
                  <textarea
                    id="message"
                    rows={4}
                    placeholder=" "
                    className="resize-none"
                    defaultValue="Hello! I'm interested in a landscape design for my garden and would appreciate more information."
                  />
                  <label htmlFor="message">Message</label>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <Checkbox id="newsletter" className="mt-1 border-foreground/40" defaultChecked />
                  <label htmlFor="newsletter" className="text-xs text-muted-foreground leading-relaxed">
                    I would like to subscribe to the studio newsletter and receive
                    occasional updates about new projects and seasonal notes.
                  </label>
                </div>

                <motion.button
                  type="submit"
                  whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="group w-full sm:w-auto px-12 py-5 rounded-full bg-foreground text-background hover:bg-primary transition-colors duration-300 text-sm font-medium tracking-wide uppercase flex items-center justify-center gap-3"
                >
                  <span>Send</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    strokeWidth={1.5}
                  />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* Floating-label input — underlined, Italian garden elegance.
 * Always uses placeholder=" " so the :placeholder-shown selector works
 * correctly for the floating label effect. */
function FloatingInput({
  id,
  label,
  type = "text",
}: {
  id: string;
  label: string;
  type?: string;
}) {
  return (
    <div className="avliya-input-wrap">
      <input id={id} type={type} placeholder=" " autoComplete="off" />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
