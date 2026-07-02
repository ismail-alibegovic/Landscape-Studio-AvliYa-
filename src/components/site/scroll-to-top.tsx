"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useT } from "@/lib/i18n/language-context";

export function ScrollToTop() {
  const t = useT();
  const [show, setShow] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (prefersReduced) {
    return show ? (
      <button
        onClick={() => window.scrollTo({ top: 0 })}
        className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-40 w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-primary transition-colors shadow-lg"
        aria-label={t.scrollToTop}
      >
        <ArrowUp className="w-5 h-5" strokeWidth={1.5} />
      </button>
    ) : null;
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-40 w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-primary transition-colors duration-300 shadow-lg"
          aria-label={t.scrollToTop}
        >
          <ArrowUp className="w-5 h-5" strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
