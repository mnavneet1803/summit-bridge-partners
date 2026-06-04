import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { getIndustryBySlug, getAllIndustrySlugs } from "@/lib/content";
import { ctas, siteConfig } from "@/lib/constants";
import { DynamicIcon } from "@/components/icons";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/marketing/CTABand";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) return {};

  return createMetadata({
    title: `${industry.name} Digital Solutions`,
    description: `${industry.headline}. We help ${industry.name.toLowerCase()} businesses in Edmonton and Alberta attract more customers and grow.`,
    path: `/industries/${slug}/`,
  });
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) notFound();

  return (
    <>
      <PageHero
        badge={industry.name}
        title={industry.headline}
        description={`We help ${industry.name.toLowerCase()} businesses in ${siteConfig.local.city} and across Alberta attract more customers, save time, and grow with confidence.`}
      >
        <Button href={ctas.primary.href}>{ctas.primary.label}</Button>
      </PageHero>

      <Section>
        <Container>
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-3">
            <AnimatedSection>
              <Card className="h-full">
                <h2 className="font-display text-lg font-semibold text-navy-900">Common Problems</h2>
                <ul className="mt-4 space-y-3">
                  {industry.problems.map((problem) => (
                    <li key={problem} className="flex gap-2 text-sm text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {problem}
                    </li>
                  ))}
                </ul>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <Card className="h-full">
                <h2 className="font-display text-lg font-semibold text-navy-900">How We Help</h2>
                <ul className="mt-4 space-y-4">
                  {industry.solutions.map((solution) => (
                    <li key={solution.title}>
                      <div className="flex gap-2">
                        <DynamicIcon name={industry.icon} className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <div>
                          <p className="text-sm font-semibold text-navy-900">{solution.title}</p>
                          <p className="mt-1 text-sm text-slate-600">{solution.description}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <Card className="h-full">
                <h2 className="font-display text-lg font-semibold text-navy-900">Expected Results</h2>
                <ul className="mt-4 space-y-3">
                  {industry.results.map((result) => (
                    <li
                      key={result}
                      className="flex items-center gap-2 rounded-lg bg-success/5 px-3 py-2 text-sm font-medium text-success"
                    >
                      <span aria-hidden>✓</span>
                      {result}
                    </li>
                  ))}
                </ul>
              </Card>
            </AnimatedSection>
          </div>

          {industry.testimonial && (
            <AnimatedSection className="mx-auto mt-12 max-w-3xl" delay={0.25}>
              <Card className="text-center">
                <blockquote>
                  <p className="text-lg italic text-navy-900">
                    &ldquo;{industry.testimonial.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-sm text-slate-500">
                    — {industry.testimonial.name}, {industry.testimonial.role}
                  </footer>
                </blockquote>
              </Card>
            </AnimatedSection>
          )}
        </Container>
      </Section>

      <CTABand
        title={`Ready to Grow Your ${industry.name} Business?`}
        description="Book a free consultation and let's discuss what's possible for your business."
      />
    </>
  );
}
