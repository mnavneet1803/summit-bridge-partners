import { getFAQs } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FAQAccordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function FAQSection() {
  const faqs = getFAQs();

  return (
    <Section id="faq" variant="muted">
      <Container size="narrow">
        <AnimatedSection>
          <SectionHeader
            eyebrow="FAQ"
            title="Questions Owners Ask Us"
            description="Straight answers about cost, timing, and what it's like to work together."
          />
        </AnimatedSection>

        <AnimatedSection className="section-gap" delay={0.08}>
          <FAQAccordion items={faqs} />
        </AnimatedSection>

        <AnimatedSection className="mt-10 text-center" delay={0.12}>
          <p className="text-sm text-slate-600 md:text-base">Still have a question?</p>
          <Button href={ctas.primary.href} className="mt-4" size="lg" fullWidthMobile>
            Ask Us on a Free Call
          </Button>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
