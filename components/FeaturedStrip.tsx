import { AnimatedSection } from "@/components/AnimatedSection";

export function FeaturedStrip() {
  // TODO: Replace this authority-led strip with verified press logos when approved logo assets are provided.
  return (
    <AnimatedSection className="border-y border-taupe/35 bg-white/35">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-7 text-sm font-semibold text-aubergine sm:px-8 md:grid-cols-3 lg:px-10">
        <p>Built on 20+ years of global HR leadership</p>
        <p className="text-body">Executive insight shaped across global markets</p>
        <p className="text-body">APAC · Europe · Americas</p>
      </div>
    </AnimatedSection>
  );
}
