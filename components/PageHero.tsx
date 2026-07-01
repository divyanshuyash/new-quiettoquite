import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CTAButtons } from "@/components/CTAButtons";
import { SectionLabel } from "@/components/SectionLabel";

export function PageHero({
  label,
  title,
  copy,
  image,
  imageAlt,
  primary,
  secondary
}: {
  label: string;
  title: string;
  copy: string;
  image: string;
  imageAlt: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}) {
  return (
    <AnimatedSection className="pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10 lg:pb-24">
        <div>
          <SectionLabel>{label}</SectionLabel>
          <h1 className="font-serif text-5xl font-semibold leading-[1.02] text-aubergine text-balance sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-body">{copy}</p>
          <CTAButtons className="mt-8" primary={primary} secondary={secondary} />
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-taupe/45 bg-lavender-pale shadow-soft sm:min-h-[480px]">
          <Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-aubergine/20 to-transparent" />
        </div>
      </div>
    </AnimatedSection>
  );
}
