"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button, ButtonLink } from "@/components/Button";
import { SectionLabel } from "@/components/SectionLabel";

const stockImages = {
  hero: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=2000&q=80",
  about: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1500&q=80",
  individual: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1500&q=80",
  corporate: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1500&q=80",
  scorecard: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1500&q=80"
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const stats = [
  ["20+", "Years of global HR leadership"],
  ["12", "Countries across APAC, Europe, and the Americas"],
  ["500+", "Talent and succession conversations"],
  ["1", "Proud introvert building a better leadership model"]
];

const problemCards = [
  {
    title: "Performance gets trusted.",
    copy: "You become the person people rely on to deliver, fix, stabilise, and follow through."
  },
  {
    title: "Readiness gets interpreted.",
    copy: "Promotion decisions are shaped by visibility, strategic presence, sponsorship, and confidence signals."
  },
  {
    title: "Quiet gets misread.",
    copy: "Thoughtful leadership can be mistaken for hesitation unless your value is positioned clearly."
  }
];

const transformationCards = [
  {
    title: "From strong performer to visible contender",
    copy: "Your work becomes easier for senior stakeholders to see, remember, and back."
  },
  {
    title: "From dependable delivery to leadership readiness",
    copy: "You learn to signal scope, judgement, influence, and next-role credibility."
  },
  {
    title: "From hesitation to clear presence",
    copy: "You speak about impact without becoming performative or self-promotional."
  }
];

const individualOffers = [
  {
    title: "Self-Paced Program",
    copy: "A practical starting point for understanding why you may be overlooked and what to shift in the next 30 days.",
    cta: "Explore the Program",
    href: "/individuals#self-paced-program"
  },
  {
    title: "Group Coaching",
    copy: "Guided cohort support for quiet women leaders who want visibility, accountability, and momentum.",
    cta: "Join Group Coaching",
    href: "/individuals#perception-reset"
  },
  {
    title: "1:1 Coaching",
    copy: "Private strategic coaching for promotion readiness, executive presence, senior stakeholder confidence, and role transitions.",
    cta: "Apply for 1:1 Coaching",
    href: "/contact"
  }
];

const corporateOffers = [
  {
    title: "Coaching",
    copy: "Cohort-based and 1:1 coaching for high-potential women leaders preparing for larger, more visible roles.",
    cta: "Explore Corporate Coaching",
    href: "/corporate#offerings"
  },
  {
    title: "Workshops / Training",
    copy: "Focused sessions for women leaders, managers, and sponsors on visibility, influence, sponsorship, and advancement.",
    cta: "Enquire About Workshops",
    href: "/corporate#offerings"
  }
];

const testimonials = [
  {
    quote:
      "Jayita helped me move from waiting to be noticed to communicating my value with clarity. The shift was immediate in senior meetings.",
    name: "Senior Technology Leader",
    role: "Individual coaching client"
  },
  {
    quote:
      "The work was practical, direct, and deeply relevant. Our cohort left with language, confidence, and a clearer way to show readiness.",
    name: "People Leader",
    role: "Corporate programme sponsor"
  },
  {
    quote:
      "I stopped trying to become louder and started becoming clearer. That changed how my leadership was received.",
    name: "Finance Director",
    role: "Group coaching participant"
  }
];

const authorityMarks = ["mid-day", "20+ years global HR", "Former Head of HR", "APAC / Europe / Americas", "Executive Coach"];

function AnimatedBlock({
  children,
  className = "",
  id
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.18 }}
      variants={fadeUp}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-aubergine pt-20 text-white md:min-h-[760px]">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={shouldReduceMotion ? false : { scale: 1.02 }}
        animate={shouldReduceMotion ? undefined : { scale: 1.08 }}
        transition={{ duration: 18, ease: "easeOut" }}
      >
        <Image
          src={stockImages.hero}
          alt="Professional women in a leadership conversation"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-aubergine/94 via-aubergine/72 to-aubergine/20" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-aubergine/92 to-transparent" />

      <div className="mx-auto grid min-h-[600px] max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:min-h-[680px] lg:grid-cols-[0.82fr_0.58fr] lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-lavender-pale">
            Leadership visibility for quiet women
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-[0.98] text-balance sm:text-6xl lg:text-7xl">
            Quiet should never cost you a promotion.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-white/86 sm:text-2xl">
            I help capable mid-career women leaders who are perceived as quiet be seen as ready for promotion,
            bigger roles, and senior leadership opportunities without changing who they are.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">
              Book a Discovery Call
            </ButtonLink>
            <ButtonLink href="#work-with-me" variant="secondary" className="border-white/50 bg-white/10 text-white hover:bg-white hover:text-plum">
              Explore How I Work
            </ButtonLink>
          </div>
        </motion.div>

        <motion.div
          className="max-w-sm justify-self-start rounded-lg border border-white/20 bg-white/10 p-5 shadow-soft backdrop-blur-md lg:justify-self-end"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
        >
          <div className="flex items-center gap-4">
            <Link
              href="#about"
              aria-label="Read Jayita Roy introduction"
              className="group flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/45 bg-white/12 text-white transition hover:bg-white hover:text-plum"
            >
              <span className="ml-1 h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-current" />
            </Link>
            <div>
              <p className="text-sm font-semibold text-white">Meet Jayita Roy</p>
              <p className="mt-1 text-sm leading-6 text-white/70">Start with the experience behind the work and the gap it solves.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutAuthority() {
  return (
    <AnimatedBlock id="about" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_0.78fr] lg:px-10">
        <div>
          <SectionLabel>I am Jayita Roy</SectionLabel>
          <h2 className="max-w-3xl font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
            I have been in the rooms where leadership potential is assessed, discussed, and advanced.
          </h2>
          <div className="mt-7 grid gap-5 text-lg leading-8 text-body">
            <p>
              I spent two decades as a global HR leader, gaining a first-hand view of how leadership potential is
              assessed, discussed, and advanced inside organisations.
            </p>
            <p>
              I built Quiet to Quite™ for women who are already delivering strongly, but are not always being seen as
              leadership-ready. As an introvert myself, I understand the pressure to fit a louder leadership mould.
            </p>
            <p>
              My work helps women strengthen visibility, sharpen positioning, and build a more credible leadership
              presence, so they can move towards promotion, bigger roles, and greater influence with clarity and confidence.
            </p>
          </div>
          <div className="mt-9 grid gap-0 overflow-hidden rounded-lg border border-taupe/35 bg-white/62 shadow-[0_8px_30px_rgba(22,11,34,0.05)] sm:grid-cols-4">
            {stats.map(([value, label], index) => (
              <div key={label} className={`p-5 ${index > 0 ? "border-t border-taupe/30 sm:border-l sm:border-t-0" : ""}`}>
                <p className="font-serif text-4xl font-semibold text-plum">{value}</p>
                <p className="mt-2 text-sm leading-5 text-body">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[440px] overflow-hidden rounded-lg border border-taupe/45 bg-lavender-pale shadow-soft sm:min-h-[560px]">
          <Image
            src={stockImages.about}
            alt="Leadership workshop with professionals in conversation"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-aubergine/28 via-transparent to-transparent" />
        </div>
      </div>
    </AnimatedBlock>
  );
}

function ProblemSection() {
  return (
    <AnimatedBlock className="border-y border-taupe/25 bg-white/42 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1fr]">
          <div>
            <SectionLabel>The Problem</SectionLabel>
            <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
              It is not a capability gap. It is a recognition gap.
            </h2>
          </div>
          <div className="grid gap-5 text-xl leading-9 text-body">
            <p>
              You are not being overlooked because you lack potential. You are being overlooked because strong
              performance is not always read as leadership readiness.
            </p>
            <p>
              You may be trusted to deliver, but not always considered ready for promotion, bigger roles, or greater
              influence.
            </p>
          </div>
        </div>
        <motion.div
          className="mt-12 grid gap-5 md:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {problemCards.map((card, index) => (
            <motion.article
              key={card.title}
              variants={fadeUp}
              className="rounded-lg border border-taupe/38 bg-ivory/82 p-6 shadow-[0_8px_30px_rgba(22,11,34,0.04)]"
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-plum">0{index + 1}</p>
              <h3 className="mt-6 font-serif text-3xl font-semibold text-aubergine">{card.title}</h3>
              <p className="mt-4 leading-7 text-body">{card.copy}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </AnimatedBlock>
  );
}

function WhoIHelp() {
  const cards = [
    {
      title: "Individuals",
      copy:
        "Quiet, high-performing mid-career women leaders who consistently deliver, but are too often overlooked for promotion, bigger roles, and strategic visibility.",
      href: "/individuals"
    },
    {
      title: "Organisations",
      copy:
        "Companies investing in women leaders, emerging leaders, leadership presence, and readiness, and seeking to strengthen how potential is identified and progressed.",
      href: "/corporate"
    }
  ];

  return (
    <AnimatedBlock className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <SectionLabel>Who This Is For</SectionLabel>
          <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
            I work with quiet women leaders ready for more, and with organisations ready to back them.
          </h2>
        </div>
        <div className="mt-11 grid gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-lg border border-taupe/45 bg-white/64 p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-plum/55"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[6px] bg-plum font-serif text-lg font-semibold text-white">
                {index + 1}
              </div>
              <h3 className="mt-6 font-serif text-4xl font-semibold text-aubergine">{card.title}</h3>
              <p className="mt-4 text-lg leading-8 text-body">{card.copy}</p>
              <p className="mt-7 text-sm font-bold uppercase tracking-[0.16em] text-plum">Explore path</p>
            </Link>
          ))}
        </div>
      </div>
    </AnimatedBlock>
  );
}

function Transformation() {
  return (
    <AnimatedBlock className="bg-lavender-pale/44 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.65fr_1fr]">
          <div>
            <SectionLabel>Results / Transformation</SectionLabel>
            <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
              The goal is not to change who you are.
            </h2>
          </div>
          <p className="max-w-3xl text-xl leading-9 text-body">
            It is to help your leadership be seen more clearly and rewarded more appropriately.
          </p>
        </div>
        <motion.div
          className="mt-11 grid gap-6 lg:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {transformationCards.map((card, index) => (
            <motion.article
              key={card.title}
              variants={fadeUp}
              className="rounded-lg border border-taupe/35 bg-ivory/82 p-7 shadow-[0_12px_40px_rgba(22,11,34,0.07)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[6px] bg-aubergine font-serif text-sm font-semibold text-white">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-7 font-serif text-3xl font-semibold leading-tight text-aubergine">{card.title}</h3>
              <p className="mt-4 leading-7 text-body">{card.copy}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </AnimatedBlock>
  );
}

function OfferCard({ title, copy, cta, href }: { title: string; copy: string; cta: string; href: string }) {
  return (
    <motion.article
      variants={fadeUp}
      className="group flex h-full flex-col rounded-lg border border-taupe/40 bg-white/68 p-6 shadow-[0_8px_30px_rgba(22,11,34,0.05)] transition duration-300 hover:-translate-y-1 hover:border-plum/55"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-[6px] bg-lavender-pale font-serif text-lg font-semibold text-plum">
        Q
      </div>
      <h3 className="mt-6 font-serif text-3xl font-semibold leading-tight text-aubergine">{title}</h3>
      <p className="mt-4 leading-7 text-body">{copy}</p>
      <div className="mt-auto pt-7">
        <ButtonLink href={href} variant="secondary" className="w-full">
          {cta}
        </ButtonLink>
      </div>
    </motion.article>
  );
}

function PathSelector() {
  const [active, setActive] = useState<"individuals" | "organisations">("individuals");
  const currentOffers = active === "individuals" ? individualOffers : corporateOffers;

  return (
    <AnimatedBlock id="work-with-me" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>How I Work</SectionLabel>
          <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine">Choose the path that fits.</h2>
          <p className="mt-5 text-lg leading-8 text-body">
            Individual coaching and programmes for women leaders. Corporate coaching and workshops for organisations.
          </p>
        </div>
        <div className="mx-auto mt-8 grid max-w-xl gap-3 rounded-lg border border-taupe/35 bg-white/60 p-2 sm:grid-cols-2">
          {[
            ["individuals", "Individuals"],
            ["organisations", "Corporate"]
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setActive(value as "individuals" | "organisations")}
              className={`min-h-12 rounded-[4px] px-5 text-sm font-bold transition ${
                active === value ? "bg-plum text-white shadow-soft" : "border border-taupe/40 text-aubergine hover:border-plum hover:text-plum"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mt-12"
          >
            {active === "individuals" ? (
              <div className="mb-8 max-w-4xl">
                <SectionLabel>How I Work With Individuals</SectionLabel>
                <h3 className="font-serif text-4xl font-semibold leading-tight text-aubergine text-balance">
                  For quiet, high-performing mid-career women leaders who are overlooked despite strong delivery.
                </h3>
              </div>
            ) : (
              <div className="mb-8 max-w-4xl">
                <SectionLabel>How I Work With Corporate Teams</SectionLabel>
                <h3 className="font-serif text-4xl font-semibold leading-tight text-aubergine text-balance">
                  Strengthening women leadership and succession pipelines.
                </h3>
                <p className="mt-4 max-w-3xl text-lg leading-8 text-body">
                  Helping organisations accelerate the readiness, visibility, and advancement of high-potential women leaders.
                </p>
              </div>
            )}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className={`grid gap-6 ${active === "individuals" ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
            >
              {currentOffers.map((offer) => (
                <OfferCard key={offer.title} {...offer} />
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </AnimatedBlock>
  );
}

function SpotlightSections() {
  return (
    <AnimatedBlock className="border-y border-taupe/25 bg-white/42 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <article className="overflow-hidden rounded-lg border border-taupe/40 bg-ivory shadow-soft">
          <div className="relative min-h-[320px]">
            <Image
              src={stockImages.individual}
              alt="Private leadership coaching conversation"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="p-7 sm:p-8">
            <SectionLabel>1:1 Coaching</SectionLabel>
            <h2 className="font-serif text-4xl font-semibold leading-tight text-aubergine">Private support for the moments that decide what comes next.</h2>
            <p className="mt-4 leading-7 text-body">
              Tailored coaching for visibility, positioning, senior stakeholder presence, promotion readiness, high-stakes
              conversations, and stepping into a bigger role with credibility.
            </p>
            <div className="mt-7">
              <ButtonLink href="/contact">Apply for 1:1 Coaching</ButtonLink>
            </div>
          </div>
        </article>
        <article className="overflow-hidden rounded-lg border border-taupe/40 bg-ivory shadow-soft">
          <div className="relative min-h-[320px]">
            <Image
              src={stockImages.corporate}
              alt="Corporate leadership workshop"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="p-7 sm:p-8">
            <SectionLabel>Corporate Programs</SectionLabel>
            <h2 className="font-serif text-4xl font-semibold leading-tight text-aubergine">Support that turns women leadership investment into progression.</h2>
            <p className="mt-4 leading-7 text-body">
              Coaching, workshops, and manager enablement designed to strengthen readiness, visibility, sponsorship, and
              advancement across the pipeline.
            </p>
            <div className="mt-7">
              <ButtonLink href="/corporate">Explore Corporate Support</ButtonLink>
            </div>
          </div>
        </article>
      </div>
    </AnimatedBlock>
  );
}

function Testimonials() {
  return (
    <AnimatedBlock id="proof" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>Testimonials / Proof</SectionLabel>
          <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
            Leaders come to this work when strong performance is no longer enough.
          </h2>
          <p className="mt-5 text-lg leading-8 text-body">
            The shift is practical: clearer positioning, stronger presence, and more confidence in the rooms that shape progression.
          </p>
        </div>
        <motion.div
          className="mt-10 grid gap-6 lg:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {testimonials.map((item) => (
            <motion.figure
              key={item.name}
              variants={fadeUp}
              className="rounded-lg border border-taupe/40 bg-white/66 p-7 shadow-[0_8px_30px_rgba(22,11,34,0.05)]"
            >
              <div className="font-serif text-6xl leading-none text-plum">“</div>
              <blockquote className="-mt-2 text-lg leading-8 text-aubergine">{item.quote}</blockquote>
              <figcaption className="mt-6 border-t border-taupe/30 pt-5">
                <p className="font-semibold text-aubergine">{item.name}</p>
                <p className="mt-1 text-sm text-body">{item.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </AnimatedBlock>
  );
}

function FeaturedIn() {
  return (
    <AnimatedBlock className="border-y border-taupe/25 bg-white/48 py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.35fr_1fr] lg:items-center">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-plum">As Featured In</h2>
            <p className="mt-3 text-sm leading-6 text-body">
              A media and authority snapshot from a career shaped across global leadership rooms.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {authorityMarks.map((name) => (
              <div
                key={name}
                className="flex min-h-16 items-center justify-center rounded-lg border border-taupe/30 bg-ivory/70 px-3 text-center font-serif text-lg font-semibold text-aubergine/72 transition hover:border-plum/45 hover:text-aubergine"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedBlock>
  );
}

function ScorecardCTA() {
  return (
    <AnimatedBlock id="scorecard" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-lg border border-plum/20 bg-lavender-pale shadow-soft">
          <div className="grid lg:grid-cols-[0.76fr_1fr]">
            <div className="relative min-h-[320px]">
              <Image
                src={stockImages.scorecard}
                alt="Laptop and notebook on a desk"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
            </div>
            <div className="p-7 sm:p-10 lg:p-12">
              <SectionLabel>New to my work?</SectionLabel>
              <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
                Are you being seen as ready for promotion?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-body">
                Take this short scorecard to see what may be helping, or getting in the way of, your promotion,
                visibility, and next opportunity.
              </p>
              <div className="mt-8">
                <ButtonLink href="/scorecard">Take the Scorecard</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedBlock>
  );
}

function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: Connect this conversation form to CRM/email automation.
    setSubmitted(true);
  }

  return (
    <AnimatedBlock id="contact" className="pb-20 lg:pb-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.76fr_1fr] lg:px-10">
        <div>
          <SectionLabel>Next Step</SectionLabel>
          <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
            Ready to be seen more clearly for the leader you already are?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-body">
            Whether you are looking for individual coaching support or exploring a corporate engagement, let us start
            with a focused conversation about the gap you want to close.
          </p>
          <div className="mt-8 grid gap-3 text-base font-semibold text-plum">
            <Link href="mailto:hello@quiettoquite.com" className="premium-link">
              hello@quiettoquite.com
            </Link>
            <Link href="/contact" className="premium-link">
              Book a Discovery Call
            </Link>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-lg border border-taupe/40 bg-white/66 p-6 shadow-soft sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["Your Name", "name", "text"],
              ["Your Email", "email", "email"],
              ["Your Role", "role", "text"],
              ["Organisation Optional", "organization", "text"]
            ].map(([label, name, type]) => (
              <label key={name} className="grid gap-2 text-sm font-semibold text-aubergine">
                {label}
                <input
                  required={name !== "organization"}
                  name={name}
                  type={type}
                  className="min-h-12 rounded-[4px] border border-taupe/55 bg-ivory/60 px-4 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
                />
              </label>
            ))}
            <label className="grid gap-2 text-sm font-semibold text-aubergine sm:col-span-2">
              Tell me more about what you are looking for
              <textarea
                required
                name="message"
                rows={5}
                className="rounded-[4px] border border-taupe/55 bg-ivory/60 px-4 py-3 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
              />
            </label>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button type="submit" className="w-full sm:w-auto">
              Book a Conversation
            </Button>
            {submitted ? (
              <p className="text-sm font-semibold text-plum" role="status">
                Thank you. Your message has been captured locally for this prototype.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </AnimatedBlock>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <AboutAuthority />
      <ProblemSection />
      <WhoIHelp />
      <Transformation />
      <PathSelector />
      <SpotlightSections />
      <Testimonials />
      <FeaturedIn />
      <ScorecardCTA />
      <ContactSection />
    </>
  );
}
