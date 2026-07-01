"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/Button";
import { LogoWordmark } from "@/components/LogoWordmark";
import { navItems } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-taupe/30 bg-ivory/82 backdrop-blur-xl transition duration-300",
        scrolled && "shadow-[0_8px_30px_rgba(42,24,61,0.08)]"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
        <LogoWordmark />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-aubergine/82 transition hover:text-plum"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href="/contact" className="min-h-10 px-5 py-2.5">
            Book a Call
          </ButtonLink>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-taupe/50 bg-ivory/70 text-aubergine lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          <span className="grid gap-1.5" aria-hidden="true">
            <span className={cn("block h-0.5 w-5 bg-current transition", open && "translate-y-2 rotate-45")} />
            <span className={cn("block h-0.5 w-5 bg-current transition", open && "opacity-0")} />
            <span className={cn("block h-0.5 w-5 bg-current transition", open && "-translate-y-2 -rotate-45")} />
          </span>
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="border-t border-taupe/35 bg-ivory/96 px-5 pb-6 shadow-soft backdrop-blur-xl lg:hidden"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <nav className="mx-auto grid max-w-7xl gap-1 py-4" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-base font-semibold text-aubergine hover:bg-white/70"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <ButtonLink href="/contact" className="w-full" onClick={() => setOpen(false)}>
              Book a Call
            </ButtonLink>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
