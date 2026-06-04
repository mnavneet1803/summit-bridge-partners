import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getServices, getProcessSteps } from "@/lib/content";
import { ctas, siteConfig } from "@/lib/constants";
import { DynamicIcon, ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/marketing/CTABand";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata = createMetadata({
  title: "How We Help",
  description:
    "Websites that get calls, Edmonton local Google visibility, online booking, and follow-ups that run themselves — for Alberta business owners.",
  path: "/services/",
});

export default function ServicesPage() {
  const services = getServices();
  const steps = getProcessSteps();

  return (
    <>
      <PageHero
        badge={`Serving ${siteConfig.local.city} & Alberta`}
        title="What We Do for Edmonton & Area Businesses"
        description="Every option below ties to something you care about: more calls, more bookings, showing up on Google when locals search, or getting hours back in your week."
      >
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button href={ctas.primary.href}>{ctas.primary.label}</Button>
          <Button href={siteConfig.phoneHref} variant="secondary">
            Call {siteConfig.phone}
          </Button>
        </div>
      </PageHero>

      <Section>
        <Container>
          <div className="space-y-16">
            {services.map((service, index) => (
              <AnimatedSection key={service.id} delay={index * 0.05} id={service.id}>
                <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light">
                      <DynamicIcon name={service.icon} className="h-6 w-6 text-accent" />
                    </div>
                    <p className="text-sm font-medium text-accent">{service.outcome}</p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 md:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 leading-relaxed text-slate-600">{service.description}</p>
                    <ul className="mt-6 space-y-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex gap-2 text-sm text-slate-600">
                          <span className="text-success" aria-hidden>
                            ✓
                          </span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Card className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                      Good to know
                    </p>
                    <p className="mt-2 font-display text-lg font-semibold text-navy-900">
                      Most {siteConfig.local.city}-area owners see a difference within the first 90 days — more
                      calls, better Google presence, or time back in their week.
                    </p>
                    <Link
                      href={ctas.primary.href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
                    >
                      Ask if this fits your business — free call
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </Card>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-16 text-center" delay={0.1}>
            <Button href={ctas.primary.href} size="lg" fullWidthMobile>
              Not Sure What You Need? Book a Free Call
            </Button>
          </AnimatedSection>
        </Container>
      </Section>

      <Section variant="muted">
        <Container>
          <AnimatedSection className="text-center">
            <h2 className="font-display text-2xl font-bold text-navy-900 md:text-3xl">
              How Getting Started Works
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              Four steps. No confusion. You approve everything before it goes live.
            </p>
          </AnimatedSection>
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <AnimatedSection key={step.number} delay={index * 0.08}>
                <div className="text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                    {step.number}
                  </div>
                  <h3 className="mt-3 font-display font-semibold text-navy-900">{step.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand
        title="Tell Us What's Not Working in Your Market"
        description={`A free 30-minute call with someone in ${siteConfig.local.city}. We'll listen first — then tell you honestly what we'd change for Edmonton and Alberta customers.`}
      />
    </>
  );
}
