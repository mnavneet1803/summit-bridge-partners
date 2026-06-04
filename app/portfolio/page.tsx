import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getPortfolioProjects } from "@/lib/content";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CTABand } from "@/components/marketing/CTABand";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata = createMetadata({
  title: "Portfolio",
  description:
    "See how we've helped Edmonton and Alberta businesses grow with websites, local Google visibility, and practical digital support.",
  path: "/portfolio/",
});

export default function PortfolioPage() {
  const projects = getPortfolioProjects();

  return (
    <>
      <PageHero
        title="Work That Drives Business Growth"
        description="Every project tells a story — from business challenge to measurable results."
      />

      <Section>
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <AnimatedSection key={project.slug} delay={index * 0.08}>
                <Link href={`/portfolio/${project.slug}/`}>
                  <Card hover className="h-full">
                    <div className="flex items-center justify-between">
                      <Badge>{project.industry}</Badge>
                      <span className="font-display font-bold text-success">{project.metric}</span>
                    </div>
                    <h2 className="mt-4 font-display text-xl font-semibold text-navy-900">
                      {project.headline}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">{project.challenge}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Read case study
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Card>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
