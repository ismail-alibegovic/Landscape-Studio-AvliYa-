"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-36 bg-background">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: heading + sales info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="subheading-m text-muted-foreground mb-8">Contact</p>
            <h2 className="heading-l sweep-fade leading-tight">
              Tell us about your site.
            </h2>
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
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:col-start-7"
          >
            {submitted ? (
              <div className="border border-border p-10 lg:p-14 rounded-sm bg-card flex flex-col justify-center min-h-[500px]">
                <p className="eyebrow text-muted-foreground/60 mb-4">Message sent</p>
                <h3 className="heading-m text-foreground mb-4">Thank you.</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your enquiry has reached the studio. We will be in touch within
                  two working days to schedule a first conversation.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 self-start eyebrow text-foreground link-underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="border border-border p-8 lg:p-12 rounded-sm bg-card space-y-8"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="eyebrow text-muted-foreground">
                      Name *
                    </label>
                    <Input
                      id="name"
                      required
                      className="border-0 border-b border-border rounded-none px-0 h-10 bg-transparent focus-visible:ring-0 focus-visible:border-foreground"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="eyebrow text-muted-foreground">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      required
                      className="border-0 border-b border-border rounded-none px-0 h-10 bg-transparent focus-visible:ring-0 focus-visible:border-foreground"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="eyebrow text-muted-foreground">
                    Phone
                  </label>
                  <Input
                    id="phone"
                    className="border-0 border-b border-border rounded-none px-0 h-10 bg-transparent focus-visible:ring-0 focus-visible:border-foreground"
                    placeholder="+387 ..."
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="location" className="eyebrow text-muted-foreground">
                      Site location
                    </label>
                    <Input
                      id="location"
                      className="border-0 border-b border-border rounded-none px-0 h-10 bg-transparent focus-visible:ring-0 focus-visible:border-foreground"
                      placeholder="Sarajevo, Mostar, ..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="size" className="eyebrow text-muted-foreground">
                      Approx. size (m²)
                    </label>
                    <Input
                      id="size"
                      className="border-0 border-b border-border rounded-none px-0 h-10 bg-transparent focus-visible:ring-0 focus-visible:border-foreground"
                      placeholder="e.g. 120"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="eyebrow text-muted-foreground">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    rows={4}
                    className="border-0 border-b border-border rounded-none px-0 py-2 bg-transparent focus-visible:ring-0 focus-visible:border-foreground resize-none"
                    placeholder="Hello! I'm interested in a landscape design for my garden and would appreciate more information."
                  />
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <Checkbox id="newsletter" className="mt-1 border-foreground/40" defaultChecked />
                  <label htmlFor="newsletter" className="text-xs text-muted-foreground leading-relaxed">
                    I would like to subscribe to the studio newsletter and receive
                    occasional updates about new projects and seasonal notes.
                  </label>
                </div>

                <Button
                  type="submit"
                  className="group w-full sm:w-auto px-10 py-6 rounded-full bg-foreground text-background hover:bg-primary transition-colors text-sm font-medium tracking-wide uppercase"
                >
                  Send
                  <ArrowRight
                    className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform"
                    strokeWidth={1.5}
                  />
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
