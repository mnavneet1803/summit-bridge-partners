import { Hero } from "@/components/marketing/Hero";
import { LocalProofBar } from "@/components/marketing/LocalProofBar";
import { TrustBar } from "@/components/marketing/TrustBar";
import { EdmontonTrust } from "@/components/marketing/EdmontonTrust";
import { ProblemsGrid } from "@/components/marketing/ProblemsGrid";
import { ServicesGrid } from "@/components/marketing/ServicesGrid";
import { IndustryShowcase } from "@/components/marketing/IndustryShowcase";
import { ProcessTimeline } from "@/components/marketing/ProcessTimeline";
import { PortfolioStories } from "@/components/marketing/PortfolioStories";
import { MetricsBand } from "@/components/marketing/MetricsBand";
import { WhyChooseUs } from "@/components/marketing/WhyChooseUs";
import { TestimonialsCarousel } from "@/components/marketing/TestimonialsCarousel";
import { FAQSection } from "@/components/marketing/FAQSection";
import { CTABand } from "@/components/marketing/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LocalProofBar />
      <TrustBar />
      <EdmontonTrust />
      <ProblemsGrid />
      <ServicesGrid />
      <IndustryShowcase />
      <ProcessTimeline />
      <PortfolioStories />
      <MetricsBand />
      <WhyChooseUs />
      <TestimonialsCarousel />
      <FAQSection />
      <CTABand />
    </>
  );
}
