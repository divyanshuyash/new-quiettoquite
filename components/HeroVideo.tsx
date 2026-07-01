"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CTAButtons } from "@/components/CTAButtons";

export function HeroVideo() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[720px] items-end overflow-hidden bg-aubergine text-white md:min-h-[780px]">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={shouldReduceMotion ? false : { scale: 1.04 }}
        animate={shouldReduceMotion ? undefined : { scale: 1.1 }}
        transition={{ duration: 16, ease: "easeOut" }}
      >
        <Image
          src="/images/jayita-hero.png"
          alt="Executive coach seated in a warm leadership coaching setting"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-aubergine/88 via-aubergine/64 to-aubergine/16" />
      <div className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-aubergine/70 to-transparent" />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[minmax(0,0.98fr)_minmax(220px,0.42fr)] lg:px-10 lg:pb-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-lavender-pale">
            Promotion readiness for quiet women leaders
          </p>
          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[0.98] text-balance sm:text-6xl lg:text-7xl">
            Quiet should never cost you a promotion.
          </h1>
          <p className="mt-6 font-serif text-3xl leading-tight text-white/92 sm:text-4xl">
            But too often, it does.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/86">
            I help capable mid-career women leaders who are perceived as quiet be seen as ready for promotion,
            bigger roles, and senior leadership opportunities — without changing who they are.
          </p>
          <CTAButtons
            className="mt-9"
            primary={{ label: "Book a Discovery Call", href: "/contact" }}
            secondary={{ label: "Explore How I Work", href: "#how-i-work" }}
          />
        </motion.div>

        <motion.div
          className="hidden justify-self-end lg:block"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/35 bg-white/16 shadow-soft backdrop-blur">
            <motion.span
              className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-plum"
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.07, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-plum" />
            </motion.span>
          </div>
          <p className="mt-4 max-w-36 text-center text-sm leading-5 text-white/78">
            Watch Jayita’s introduction
          </p>
        </motion.div>
      </div>
    </section>
  );
}
