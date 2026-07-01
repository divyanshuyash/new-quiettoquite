import { AnimatedSection } from "@/components/AnimatedSection";
import { ButtonLink } from "@/components/Button";
import { OfferCard } from "@/components/OfferCard";
import { PageHero } from "@/components/PageHero";
import { SectionLabel } from "@/components/SectionLabel";
import { corporateFit } from "@/lib/content";

const pageImages = {
  hero: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80"
};

export default function CorporatePage() {
  return (
    <>
      <PageHero
        label="For Organisations"
        title="Advance more capable women into visible, credible leadership."
        copy="I partner with organisations that want to strengthen how women leaders are recognised, supported, and progressed — through coaching, workshops, and leadership enablement grounded in progression, visibility, and stakeholder confidence."
        image={pageImages.hero}
        imageAlt="Leadership workshop for women leaders in a refined boardroom"
        primary={{ label: "Discuss a Corporate Engagement", href: "#contact" }}
        secondary={{ label: "Explore Offerings", href: "#offerings" }}
      />

      <AnimatedSection className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1fr] lg:px-10">
          <div>
            <SectionLabel>Intro</SectionLabel>
            <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
              Support for organisations committed to stronger women leadership pipelines
            </h2>
          </div>
          <div className="grid gap-5 text-lg leading-8 text-body">
            <p>
              Many organisations are investing in women leaders, high-potential talent, and succession pipelines — yet
              strong performance alone does not always translate into visibility, recognition, or progression.
            </p>
            <p>
              I work with organisations that want to close that gap more intentionally: helping women leaders strengthen
              how they are seen, while helping the wider system better recognise and back leadership potential.
            </p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="offerings" className="bg-white/35 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <SectionLabel>Corporate Offerings</SectionLabel>
            <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine">How I work with organisations</h2>
            <p className="mt-6 text-lg leading-8 text-body">
              Support can be tailored to your organisation’s pipeline priorities — from a focused workshop to a
              cohort-based coaching experience.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <OfferCard
              title="Coaching"
              copy="Cohort-based and 1:1 coaching for high-potential women leaders ready to strengthen visibility, executive presence, and next-role readiness.\n\nFocused on leadership positioning and stakeholder confidence, this work helps women translate strong performance into stronger recognition, influence, and progression.\n\nThis can include:"
              cta="Discuss Coaching Support"
              href="#contact"
            >
              <div className="grid gap-4">
                <div className="rounded-lg border border-taupe/35 bg-ivory/60 p-4">
                  <h3 className="font-semibold text-aubergine">Group Coaching</h3>
                  <p className="mt-2 text-sm leading-6 text-body">
                    For cohorts of women leaders navigating visibility, influence, readiness, and progression.
                  </p>
                </div>
                <div className="rounded-lg border border-taupe/35 bg-ivory/60 p-4">
                  <h3 className="font-semibold text-aubergine">1:1 Coaching</h3>
                  <p className="mt-2 text-sm leading-6 text-body">
                    Tailored support for women leaders at key transition points, promotion stages, or leadership inflection moments.
                  </p>
                </div>
              </div>
            </OfferCard>
            <OfferCard
              title="Workshops & Enablement"
              copy="High-impact workshops for women leaders, managers, and sponsors to strengthen influence, sponsorship, and advancement across the pipeline.\n\nDesigned to help organisations create clearer pathways for women to be seen, supported, and progressed into leadership.\n\nThis can include:"
              cta="Discuss Workshops & Enablement"
              href="#contact"
              featured
            >
              <div className="grid gap-4">
                {[
                  ["Workshops", "Practical sessions for women leaders focused on visibility, leadership presence, strategic positioning, and promotion readiness."],
                  ["Manager Enablement", "Support for managers to better identify, back, and develop women with leadership potential."],
                  ["Sponsorship Activation", "Sessions designed to strengthen the role of sponsors and senior stakeholders in advancing women more intentionally."]
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-lg border border-taupe/35 bg-ivory/60 p-4">
                    <h3 className="font-semibold text-aubergine">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-body">{copy}</p>
                  </div>
                ))}
              </div>
            </OfferCard>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1fr] lg:px-10">
          <div>
            <SectionLabel>Why This Matters</SectionLabel>
            <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine">Why this matters</h2>
          </div>
          <div className="grid gap-5 text-lg leading-8 text-body">
            <p>
              Advancing more women into leadership is not only about development. It is also about how leadership
              potential is interpreted, supported, and progressed inside the organisation.
            </p>
            <p>
              When capable women are consistently trusted to deliver but not equally seen as ready for more, progression
              slows and pipeline strength weakens.
            </p>
            <p>
              This work helps address that challenge from both sides: supporting women leaders directly, while
              strengthening the conditions around them for greater recognition, sponsorship, and advancement.
            </p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-white/35 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionLabel>Who This Is For</SectionLabel>
          <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine">
            Best suited for organisations that are:
          </h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {corporateFit.map((item) => (
              <div key={item} className="rounded-lg border border-taupe/40 bg-ivory/70 p-5 text-lg font-semibold leading-7 text-aubergine">
                {item}
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <SectionLabel>Engagement Approach</SectionLabel>
          <div className="rounded-lg border border-taupe/45 bg-white/62 p-7 shadow-soft sm:p-10">
            <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine">Every engagement is tailored</h2>
            <p className="mt-6 text-lg leading-8 text-body">
              Whether you need a standalone workshop, a cohort experience, or targeted coaching support, each engagement
              is shaped around your organisation’s context, leadership priorities, and pipeline goals.
            </p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="contact" className="bg-lavender-pale/55 py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8 lg:px-10">
          <SectionLabel>Next Step</SectionLabel>
          <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
            If you are investing in women leaders, let’s make that investment translate into progression.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-body">
            If your organisation is committed to building a stronger, more visible pipeline of women leaders, I’d be glad
            to explore the right coaching or workshop solution with you.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact">Discuss a Corporate Engagement</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Book a Conversation
            </ButtonLink>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
