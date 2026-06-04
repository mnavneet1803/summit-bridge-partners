"use client";

import { useState } from "react";
import Link from "next/link";
import { getIndustries } from "@/lib/content";
import { ctas } from "@/lib/constants";
import { DynamicIcon, ArrowRight } from "@/components/icons";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { cn } from "@/lib/utils";

export function IndustryShowcase() {
  const industries = getIndustries();
  const [activeSlug, setActiveSlug] = useState(industries[0]?.slug ?? "");

  const active = industries.find((i) => i.slug === activeSlug) ?? industries[0];

  if (!active) return null;

  return (
    <Section id="industries">
      <Container>
        <AnimatedSection>
          <SectionHeader
            eyebrow="Your industry"
            title="We Know Your Type of Business"
            description="Contractors, clinics, restaurants, brokers — pick yours and see what usually helps."
          />
        </AnimatedSection>

        <AnimatedSection className="section-gap" delay={0.08}>
          <div className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden">
            {industries.map((industry) => (
              <button
                key={industry.slug}
                type="button"
                onClick={() => setActiveSlug(industry.slug)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200",
                  activeSlug === industry.slug
                    ? "bg-navy-900 text-white shadow-md"
                    : "bg-white text-slate-600 ring-1 ring-border hover:bg-slate-50",
                )}
                aria-pressed={activeSlug === industry.slug}
              >
                <DynamicIcon name={industry.icon} className="h-4 w-4" />
                {industry.name}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-8 md:mt-10" delay={0.12} key={active.slug}>
          <Card padding="lg" className="overflow-hidden">
            <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
              <div>
                <h3 className="text-eyebrow text-slate-500">Sound familiar?</h3>
                <ul className="mt-4 space-y-3.5">
                  {active.problems.map((problem) => (
                    <li key={problem} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {problem}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-eyebrow text-slate-500">What we typically do</h3>
                <ul className="mt-4 space-y-5">
                  {active.solutions.map((solution) => (
                    <li key={solution.title}>
                      <p className="text-sm font-semibold text-navy-900">{solution.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{solution.description}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-inset flex flex-col p-6 lg:p-7">
                <h3 className="text-eyebrow text-slate-500">What owners often see</h3>
                <ul className="mt-4 flex-1 space-y-2.5">
                  {active.results.map((result) => (
                    <li
                      key={result}
                      className="flex items-start gap-2 rounded-lg bg-white px-3.5 py-2.5 text-sm font-medium text-success ring-1 ring-success/10"
                    >
                      <span className="mt-0.5" aria-hidden>
                        ✓
                      </span>
                      {result}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 space-y-3 border-t border-border/60 pt-6">
                  <Link
                    href={`/industries/${active.slug}/`}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                  >
                    More for {active.name.toLowerCase()}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                  <Button href={ctas.primary.href} size="md" className="w-full">
                    Free Call — {active.name}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </AnimatedSection>

        <AnimatedSection className="section-gap text-center" delay={0.15}>
          <Button href="/industries/" variant="secondary" fullWidthMobile>
            Browse All Industries
          </Button>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
