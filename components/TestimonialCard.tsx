"use client";

import { motion, useReducedMotion } from "framer-motion";

export function TestimonialCard({ quote, attribution }: { quote: string; attribution: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.figure
      className="rounded-lg border border-taupe/45 bg-white/64 p-7 shadow-[0_8px_30px_rgba(42,24,61,0.06)]"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <blockquote className="font-serif text-2xl leading-snug text-aubergine">“{quote}”</blockquote>
      <figcaption className="mt-5 text-sm font-semibold text-body">{attribution}</figcaption>
    </motion.figure>
  );
}
