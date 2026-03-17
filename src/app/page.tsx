import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemStatement } from "@/components/sections/ProblemStatement";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { MetricsBar } from "@/components/sections/MetricsBar";
import { FeaturesGrid } from "@/components/sections/FeaturesGrid";
import { UseCaseFocus } from "@/components/sections/UseCaseFocus";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemStatement />
      <ProductShowcase />
      <MetricsBar />
      <FeaturesGrid />
      <UseCaseFocus />
      <PricingPlans />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
