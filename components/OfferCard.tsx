"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/Button";
import { cn } from "@/lib/utils";

export function OfferCard({
  title,
  copy,
  cta,
  href,
  eyebrow,
  id,
  children,
  featured = false
}: {
  title: string;
  copy: string;
  cta: string;
  href: string;
  eyebrow?: string;
  id?: string;
  children?: ReactNode;
  featured?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      id={id}
      className={cn(
        "flex h-full flex-col rounded-lg border bg-white/62 p-6 shadow-[0_8px_30px_rgba(42,24,61,0.06)] transition-colors md:p-8",
        featured ? "border-plum/35" : "border-taupe/45"
      )}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {eyebrow ? <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-lavender">{eyebrow}</p> : null}
      <h3 className="font-serif text-3xl font-semibold leading-tight text-aubergine">{title}</h3>
      <p className="mt-5 whitespace-pre-line text-base leading-7 text-body">{copy}</p>
      {children ? <div className="mt-6">{children}</div> : null}
      <div className="mt-auto pt-8">
        <ButtonLink href={href} variant={featured ? "primary" : "secondary"}>
          {cta}
        </ButtonLink>
      </div>
    </motion.article>
  );
}
