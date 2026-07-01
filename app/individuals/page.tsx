import { AnimatedSection } from "@/components/AnimatedSection";
import { ButtonLink } from "@/components/Button";
import { OfferCard } from "@/components/OfferCard";
import { PageHero } from "@/components/PageHero";
import { SectionLabel } from "@/components/SectionLabel";
import { individualFit } from "@/lib/content";

const pageImages = {
  hero: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1800&q=80"
};

export default function IndividualsPage() {
  return (
    <>
      <PageHero
        label="For Individuals"
        title="You do not need to prove more. You need to be recognised for what is already there."
        copy="I work with capable mid-career women leaders who are read as quiet — whether introverted or naturally reserved at work — and want to be seen as ready for promotion, bigger roles, and greater influence."
        image={pageImages.hero}
        imageAlt="Professional coaching conversation between two women leaders"
        primary={{ label: "Book a Discovery Call", href: "/contact" }}
        secondary={{ label: "Explore Ways to Work With Me", href: "#ways-to-work" }}
      />

      <AnimatedSection className="py-16">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8 lg:px-10">
          <p className="font-serif text-4xl font-semibold leading-tight text-aubergine text-balance sm:text-5xl">
            Your capability is not the problem. How it’s being read often is.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection id="ways-to-work" className="bg-white/35 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <SectionLabel>Ways to Work With Me</SectionLabel>
            <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine">Ways to Work With Me</h2>
            <p className="mt-6 text-lg leading-8 text-body">
              Whether you want a practical starting point, guided momentum, or tailored strategic support, there are
              three ways to work with me.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <OfferCard
              id="self-paced-program"
              title="Self-Paced Program"
              copy="A practical, action-based 7-session programme for quiet, capable women leaders who want to understand why they are being overlooked — and what to change so they are seen as ready for more.\n\nThrough 7 focused sessions, you’ll work through real workplace questions, use a clear framework to strengthen how you are seen, and create a 30-day plan for building greater visibility, leadership presence, and promotion readiness."
              cta="Join the Program"
              href="/contact"
            />
            <OfferCard
              id="perception-reset"
              title="Leadership Perception Reset"
              copy="A hybrid group coaching programme for quiet women leaders who want to shift how they are seen at work — and be seen as more visible, strategic, and ready for more.\n\nThrough 15 bite-sized recorded modules and weekly group coaching, you’ll learn how to position yourself more intentionally, understand the signals you may be sending, and strengthen your presence in the conversations and decisions that shape your career.\n\nBonus modules include navigating workplace politics and using AI as a practical partner for reflection, preparation, and visibility."
              cta="Apply for the Next Cohort"
              href="/contact"
            />
            <OfferCard
              title="1:1 Coaching"
              copy="Private coaching for quiet women leaders who want tailored support to strengthen executive presence, shift how they are seen, and position themselves more strategically — in their current role and for what comes next.\n\nThis is personalised, strategic support for the leadership moments that matter most: visibility, positioning, senior stakeholder presence, promotion readiness, high-stakes conversations, and stepping into a new role with greater credibility and confidence."
              cta="Apply for 1:1 Coaching"
              href="/contact"
              featured
            />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1fr] lg:px-10">
          <div>
            <SectionLabel>Why This Work Matters</SectionLabel>
            <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine">Why this matters</h2>
          </div>
          <div className="grid gap-5 text-lg leading-8 text-body">
            <p>
              Being quiet should not slow your progression. But in many workplaces, leadership readiness is still
              judged through narrow signals of visibility, confidence, and presence.
            </p>
            <p>
              That means thoughtful, capable, high-performing women can be underestimated — not because they are not
              ready, but because they are not always being recognised accurately.
            </p>
            <p>
              This work helps you change that in a way that feels strategic, credible, and true to who you are.
            </p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-white/35 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionLabel>Who This Is For</SectionLabel>
          <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine">This is for you if you are:</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {individualFit.map((item) => (
              <div key={item} className="rounded-lg border border-taupe/40 bg-ivory/70 p-5 text-lg font-semibold leading-7 text-aubergine">
                {item}
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8 lg:px-10">
          <SectionLabel>Next Step</SectionLabel>
          <h2 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance">
            You may not need to work harder. You may need to be seen more clearly.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-body">
            If you know you are capable of more, but are not yet being seen that way consistently, this is the work.
            Let’s strengthen how your leadership is seen — so your next opportunity is easier to claim.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact">Book a Discovery Call</ButtonLink>
            <ButtonLink href="#self-paced-program" variant="secondary">
              Join the Program
            </ButtonLink>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
