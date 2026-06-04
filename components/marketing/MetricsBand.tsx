import { getMetrics } from "@/lib/content";
import { ctas, siteConfig } from "@/lib/constants";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function MetricsBand() {
  const metrics = getMetrics();

  return (
    <Section variant="dark" spacing="compact">
      <Container>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Typical outcomes"
            title="What Edmonton-Area Owners Often See"
            description="Every business is different — but this is the kind of change our Alberta clients talk about."
            theme="dark"
          />
        </AnimatedSection>

        <div className="section-gap grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
          {metrics.map((metric, index) => (
            <AnimatedSection key={metric.label} delay={index * 0.06}>
              <div className="text-center lg:text-left">
                <p className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 font-display text-base font-semibold text-accent md:text-lg">
                  {metric.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{metric.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="section-gap text-center" delay={0.12}>
          <Button href={ctas.primary.href} variant="white" size="lg" fullWidthMobile>
            Find Out What&apos;s Possible for Your {siteConfig.local.city} Business
          </Button>
          <p className="mt-4 text-sm text-slate-500">
            Free call · {siteConfig.businessHours} · {siteConfig.local.city} team
          </p>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
