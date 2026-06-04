import Link from "next/link";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { getProjectBySlug, getAllProjectSlugs, getPortfolioProjects } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/marketing/CTABand";

type PortfolioDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PortfolioDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return createMetadata({
    title: project.headline,
    description: project.challenge,
    path: `/portfolio/${slug}/`,
  });
}

export default async function PortfolioDetailPage({ params }: PortfolioDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const allProjects = getPortfolioProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <>
      <PageHero badge={project.industry} title={project.headline} description={project.client}>
        <Badge variant="accent">{project.metric}</Badge>
      </PageHero>

      <Section>
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                The Challenge
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-600">{project.challenge}</p>
            </div>

            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                Our Solution
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-600">{project.solution}</p>
            </div>

            <Card>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                Results
              </h2>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {project.results.map((result) => (
                  <div key={result.label} className="text-center">
                    <p className="font-display text-2xl font-bold text-navy-900">{result.value}</p>
                    <p className="mt-1 text-sm text-slate-500">{result.label}</p>
                  </div>
                ))}
              </div>
            </Card>

            {project.quote && (
              <blockquote className="border-l-4 border-accent pl-6">
                <p className="text-lg italic text-navy-900">&ldquo;{project.quote}&rdquo;</p>
                <footer className="mt-2 text-sm text-slate-500">— {project.client}</footer>
              </blockquote>
            )}
          </div>

          {nextProject && nextProject.slug !== slug && (
            <div className="mx-auto mt-16 max-w-3xl border-t border-border pt-8">
              <p className="text-sm text-slate-500">Next project</p>
              <Link
                href={`/portfolio/${nextProject.slug}/`}
                className="mt-2 font-display text-xl font-semibold text-navy-900 hover:text-accent"
              >
                {nextProject.headline} →
              </Link>
            </div>
          )}

          <div className="mt-12 text-center">
            <Button href={ctas.primary.href}>{ctas.primary.label}</Button>
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
