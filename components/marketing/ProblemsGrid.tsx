import { getProblems } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { DynamicIcon } from "@/components/icons";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTAGroup } from "@/components/ui/CTAGroup";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ProblemsGrid() {
  const problems = getProblems();

  return (
    <Section id="problems">
      <Container>
        <AnimatedSection>
          <SectionHeader
            eyebrow="You're not alone"
            title="Running a Business Is Hard Enough"
            description="If any of this sounds like your week, it's fixable — without becoming a tech expert."
          />
        </AnimatedSection>

        <div className="section-gap grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <AnimatedSection key={problem.id} delay={index * 0.06}>
              <Card hover className="h-full" padding="default">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-light ring-1 ring-accent/10">
                  <DynamicIcon name={problem.icon} className="h-5 w-5 text-accent" />
                </div>
                <h3 className="text-heading-md font-semibold text-navy-900">{problem.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{problem.description}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="section-gap" delay={0.15}>
          <div className="surface-inset mx-auto max-w-2xl px-6 py-10 text-center md:px-10 md:py-12">
            <p className="text-heading-md font-semibold text-navy-900">
              You shouldn&apos;t have to figure this out alone.
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 md:text-base">
              Book a free call — we&apos;ll listen, give honest advice, and only recommend what actually
              helps your business.
            </p>
            <div className="mt-8">
              <CTAGroup
                primaryHref={ctas.primary.href}
                primaryLabel={ctas.primary.label}
                secondaryHref={ctas.secondary.href}
                secondaryLabel={ctas.secondary.label}
                className="mx-auto justify-center"
              />
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
