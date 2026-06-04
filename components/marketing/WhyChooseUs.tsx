import { getWhyChooseUs } from "@/lib/content";
import { ctas, siteConfig } from "@/lib/constants";
import { DynamicIcon } from "@/components/icons";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function WhyChooseUs() {
  const items = getWhyChooseUs();

  return (
    <Section id="why-us" variant="muted">
      <Container>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Why us"
            title="Why Edmonton Owners Stick With Us"
            description="You've probably talked to web companies before. Here's what makes working with a local Alberta partner different."
          />
        </AnimatedSection>

        <div className="section-gap grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.06}>
              <Card className="h-full" variant="default">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-light ring-1 ring-accent/10">
                  <DynamicIcon name={item.icon} className="h-5 w-5 text-accent" />
                </div>
                <h3 className="text-heading-md font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="section-gap" delay={0.12}>
          <div className="surface-card mx-auto max-w-2xl px-6 py-10 text-center md:px-12 md:py-12">
            <p className="text-heading-md font-semibold text-navy-900">
              Based in {siteConfig.local.city}, {siteConfig.local.provinceAbbr} · {siteConfig.provinces.join(" · ")}
            </p>
            <Button href={ctas.primary.href} className="mt-6" size="lg" fullWidthMobile>
              {ctas.primary.label}
            </Button>
          </div>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
