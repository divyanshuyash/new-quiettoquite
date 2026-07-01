import { AnimatedSection } from "@/components/AnimatedSection";
import { ContactForm } from "@/components/ContactForm";
import { SectionLabel } from "@/components/SectionLabel";

export default function ContactPage() {
  return (
    <AnimatedSection className="pt-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
        <div>
          <SectionLabel>Book a Conversation</SectionLabel>
          <h1 className="font-serif text-5xl font-semibold leading-tight text-aubergine text-balance sm:text-6xl">
            Let us identify the visibility gap worth solving first.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-body">
            Share a little about your context, whether individual or corporate, and we will start with the most useful
            next conversation: what is happening now, what needs to shift, and which path fits.
          </p>
          <div className="mt-8 grid gap-4 text-base leading-7 text-body">
            <p className="rounded-lg border border-taupe/35 bg-white/58 p-5">
              For individuals, this call is about promotion readiness, visibility, and the moments where your leadership
              is not yet being read clearly.
            </p>
            <p className="rounded-lg border border-taupe/35 bg-white/58 p-5">
              For organisations, this call is about strengthening women leadership pipelines through coaching, workshops,
              sponsorship, and manager enablement.
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </AnimatedSection>
  );
}
