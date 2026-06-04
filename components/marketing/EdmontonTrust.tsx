import Link from "next/link";
import { MapPin, Search, Building2, ArrowRight } from "lucide-react";
import { siteConfig, ctas } from "@/lib/constants";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import edmontonContent from "@/content/edmonton.json";

export function EdmontonTrust() {
  const content = edmontonContent;

  return (
    <Section id="edmonton" variant="muted" spacing="default">
      <Container>
        <AnimatedSection>
          <div className="overflow-hidden rounded-[1.75rem] border border-accent/15 bg-gradient-to-br from-accent-light/80 via-white to-slate-50">
            <div className="grid gap-0 lg:grid-cols-2">
              <div className="p-8 md:p-10 lg:p-12">
                <p className="text-eyebrow text-accent">Local first</p>
                <h2 className="mt-3 text-heading-lg font-bold text-navy-900 text-balance">
                  {content.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
                  {content.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{content.intro}</p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {siteConfig.edmontonAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-xs"
                    >
                      <MapPin className="h-3 w-3 text-accent" aria-hidden />
                      {area}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={ctas.primary.href} fullWidthMobile>
                    {ctas.primary.label}
                  </Button>
                  <Button href={ctas.secondary.href} variant="secondary" fullWidthMobile>
                    {ctas.secondary.label}
                  </Button>
                </div>

                <p className="mt-5 text-xs text-slate-500">{content.footnote}</p>
              </div>

              <div className="border-t border-border/60 bg-white/60 p-8 md:p-10 lg:border-l lg:border-t-0">
                <div className="space-y-8">
                  <div>
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light ring-1 ring-accent/10">
                      <Building2 className="h-5 w-5 text-accent" aria-hidden />
                    </div>
                    <h3 className="text-heading-md font-semibold text-navy-900">
                      Local business understanding
                    </h3>
                    <ul className="mt-4 space-y-4">
                      {content.understanding.map((item) => (
                        <li key={item.title}>
                          <p className="text-sm font-semibold text-navy-900">{item.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light ring-1 ring-accent/10">
                      <Search className="h-5 w-5 text-accent" aria-hidden />
                    </div>
                    <h3 className="text-heading-md font-semibold text-navy-900">
                      Edmonton local SEO opportunities
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {content.localSeo.map((item) => (
                        <li key={item} className="flex gap-2 text-sm text-slate-600">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="surface-inset p-5">
                    <p className="text-eyebrow text-slate-500">Common in Edmonton</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {content.industries.map((industry) => (
                        <span
                          key={industry}
                          className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-navy-900 ring-1 ring-border/60"
                        >
                          {industry}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/industries/"
                      className="group mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
                    >
                      See industries we help
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="section-gap" delay={0.1}>
          <SectionHeader
            eyebrow="Alberta-wide when you need it"
            title="Edmonton Is Home Base — Alberta & Beyond"
            description="Most of our clients are in Edmonton and the surrounding area. We also take on projects across Alberta and Canada when it's the right fit."
            align="center"
          />
        </AnimatedSection>
      </Container>
    </Section>
  );
}
