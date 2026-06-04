import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/marketing/CTABand";

type CaseStudyDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return createMetadata({
    title: `Case Study: ${project.metric}`,
    description: project.headline,
    path: `/case-studies/${slug}/`,
  });
}

export default async function CaseStudyDetailPage({ params }: CaseStudyDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <>
      <PageHero badge="Case Study" title={project.headline} description={project.client}>
        <p className="font-display text-5xl font-bold text-success">{project.metric}</p>
      </PageHero>

      <Section>
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            <div>
              <Badge>{project.industry}</Badge>
              <h2 className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                Challenge
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-600">{project.challenge}</p>
            </div>

            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
                Solution
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-600">{project.solution}</p>
            </div>

            <Card>
              <h2 className="font-display text-lg font-semibold text-navy-900">Key Results</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {project.results.map((result) => (
                  <div key={result.label} className="rounded-xl bg-slate-50 p-4 text-center">
                    <p className="font-display text-2xl font-bold text-success">{result.value}</p>
                    <p className="mt-1 text-sm text-slate-500">{result.label}</p>
                  </div>
                ))}
              </div>
            </Card>

            {project.quote && (
              <blockquote className="rounded-2xl bg-accent-light p-8 text-center">
                <p className="text-lg text-navy-900">&ldquo;{project.quote}&rdquo;</p>
                <footer className="mt-3 text-sm text-slate-600">— {project.client}</footer>
              </blockquote>
            )}

            <div className="text-center">
              <Button href={ctas.primary.href}>{ctas.primary.label}</Button>
            </div>
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
