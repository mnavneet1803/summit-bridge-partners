import Link from "next/link";
import { getServices } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { DynamicIcon, ArrowRight } from "@/components/icons";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ServicesGrid() {
  const services = getServices();

  return (
    <Section id="services" variant="muted">
      <Container>
        <AnimatedSection>
          <SectionHeader
            eyebrow="How we help"
            title="More Business, Less Headache"
            description="Plain talk: these are the things we do to bring you more customers and give you time back."
          />
        </AnimatedSection>

        <div className="section-gap grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.06}>
              <Card hover className="flex h-full flex-col" id={service.id}>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-xs ring-1 ring-border/60">
                  <DynamicIcon name={service.icon} className="h-5 w-5 text-accent" />
                </div>
                <p className="text-eyebrow text-accent">{service.outcome}</p>
                <h3 className="mt-2 text-heading-md font-semibold text-navy-900">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
                <Link
                  href={ctas.primary.href}
                  className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-accent"
                >
                  Ask on a free call
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="section-gap text-center" delay={0.12}>
          <p className="text-sm text-slate-600 md:text-base">Not sure what you need? That&apos;s what the free call is for.</p>
          <Button href={ctas.primary.href} size="lg" className="mt-5" fullWidthMobile>
            {ctas.primary.label}
          </Button>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
