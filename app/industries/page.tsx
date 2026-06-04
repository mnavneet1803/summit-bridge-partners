import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getIndustries } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { DynamicIcon, ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/marketing/CTABand";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata = createMetadata({
  title: "Industries We Serve",
  description:
    "Digital solutions tailored for contractors, real estate, restaurants, dentists, clinics, insurance brokers, accountants, and professional services.",
  path: "/industries/",
});

export default function IndustriesPage() {
  const industries = getIndustries();

  return (
    <>
      <PageHero
        title="Solutions Built for Your Industry"
        description="We understand the unique challenges of your business — because we've helped others just like you grow."
      />

      <Section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <AnimatedSection key={industry.slug} delay={index * 0.06}>
                <Link href={`/industries/${industry.slug}/`}>
                  <Card hover className="h-full">
                    <DynamicIcon name={industry.icon} className="mb-4 h-6 w-6 text-accent" />
                    <h2 className="font-display text-xl font-semibold text-navy-900">{industry.name}</h2>
                    <p className="mt-2 text-sm text-slate-600">{industry.headline}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Learn more
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Card>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-12 text-center" delay={0.2}>
            <p className="text-lg text-slate-600">Don&apos;t see your industry?</p>
            <Button href={ctas.primary.href} className="mt-4">
              Let&apos;s Talk About Your Business
            </Button>
          </AnimatedSection>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
