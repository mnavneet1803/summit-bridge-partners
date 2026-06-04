import { getProcessSteps } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ProcessTimeline() {
  const steps = getProcessSteps();

  return (
    <Section id="process" variant="muted">
      <Container>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Simple process"
            title="Four Steps — No Stress"
            description="We keep it straightforward. You always know what's happening next and what it costs."
          />
        </AnimatedSection>

        <div className="section-gap grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, index) => (
            <AnimatedSection key={step.number} delay={index * 0.08}>
              <div className="relative text-center lg:text-left">
                {index < steps.length - 1 && (
                  <div
                    className="absolute left-[1.375rem] top-14 hidden h-px w-[calc(100%-1.375rem)] bg-gradient-to-r from-border to-transparent lg:block"
                    aria-hidden
                  />
                )}
                <div className="relative mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 font-display text-base font-bold text-white shadow-sm lg:mx-0">
                  {step.number}
                </div>
                <h3 className="mt-5 text-heading-md font-semibold text-navy-900">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="section-gap text-center" delay={0.15}>
          <Button href={ctas.primary.href} size="lg" fullWidthMobile>
            Start With a Free Call
          </Button>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
