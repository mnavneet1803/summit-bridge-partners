import { createMetadata } from "@/lib/metadata";
import { getPortfolioProjects } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/marketing/CTABand";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Client Results",
  description:
    "See how Edmonton and Alberta business owners got more calls, bookings, and Google visibility — real stories, real numbers.",
  path: "/case-studies/",
});

export default function CaseStudiesPage() {
  const projects = getPortfolioProjects();

  return (
    <>
      <PageHero
        title="Owners Like You — Before & After"
        description="Contractors, dentists, restaurants, brokers. Here's what changed when they stopped settling for a website that didn't work."
      >
        <Button href={ctas.primary.href}>{ctas.primary.label}</Button>
      </PageHero>

      <Section>
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <AnimatedSection key={project.slug} delay={index * 0.08}>
                <Link href={`/case-studies/${project.slug}/`}>
                  <Card hover className="h-full">
                    <p className="font-display text-4xl font-bold text-success">{project.metric}</p>
                    <Badge className="mt-4">{project.industry}</Badge>
                    <h2 className="mt-3 font-display text-xl font-semibold text-navy-900">
                      {project.headline}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">{project.client}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Read their story
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Card>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand
        title="Want Results Like These?"
        description="Start with a free call. We'll tell you honestly what's realistic for your business and your market."
      />
    </>
  );
}
