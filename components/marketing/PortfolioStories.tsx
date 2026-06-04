import Link from "next/link";
import { getFeaturedProjects } from "@/lib/content";
import { ctas, siteConfig } from "@/lib/constants";
import { ArrowRight } from "@/components/icons";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function PortfolioStories() {
  const projects = getFeaturedProjects();

  return (
    <Section id="results">
      <Container>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Client results"
            title="Edmonton & Alberta Owners. Real Results."
            description={`Businesses in ${siteConfig.local.city} and across the province — here's what changed when they stopped settling for a website that didn't work.`}
          />
        </AnimatedSection>

        <div className="section-gap grid gap-6 lg:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => (
            <AnimatedSection key={project.slug} delay={index * 0.08}>
              <Card hover className="flex h-full flex-col" padding="lg">
                <div className="flex items-start justify-between gap-4">
                  <Badge>{project.industry}</Badge>
                  <span className="font-display text-xl font-bold tracking-tight text-success">
                    {project.metric}
                  </span>
                </div>

                <h3 className="mt-5 text-heading-md font-semibold text-navy-900">{project.headline}</h3>

                <div className="mt-6 flex-1 space-y-5">
                  {[
                    { label: "What was going wrong", text: project.challenge },
                    { label: "What we did", text: project.solution },
                  ].map((block) => (
                    <div key={block.label}>
                      <p className="text-eyebrow text-slate-500">{block.label}</p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{block.text}</p>
                    </div>
                  ))}
                  <div>
                    <p className="text-eyebrow text-slate-500">What changed</p>
                    <ul className="mt-3 grid grid-cols-3 gap-2.5">
                      {project.results.map((result) => (
                        <li key={result.label} className="surface-inset px-2 py-3 text-center">
                          <p className="font-display text-sm font-bold text-navy-900">{result.value}</p>
                          <p className="mt-1 text-[0.6875rem] leading-tight text-slate-500">{result.label}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {project.quote && (
                  <blockquote className="mt-5 border-l-2 border-accent/40 pl-4 text-sm italic leading-relaxed text-slate-600">
                    &ldquo;{project.quote}&rdquo;
                  </blockquote>
                )}

                <Link
                  href={`/case-studies/${project.slug}/`}
                  className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  Read their full story
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection
          className="section-gap flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4"
          delay={0.15}
        >
          <Button href="/case-studies/" variant="secondary" fullWidthMobile>
            See All Client Results
          </Button>
          <Button href={ctas.primary.href} fullWidthMobile>
            Could This Be Your Edmonton Business? Book a Free Call
          </Button>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
