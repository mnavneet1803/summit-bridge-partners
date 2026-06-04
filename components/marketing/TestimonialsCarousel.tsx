"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { getTestimonials } from "@/lib/content";
import { ctas, siteConfig } from "@/lib/constants";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function TestimonialsCarousel() {
  const testimonials = getTestimonials();
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const testimonial = testimonials[current];
  if (!testimonial) return null;

  return (
    <Section id="testimonials">
      <Container size="narrow">
        <AnimatedSection>
          <SectionHeader
            eyebrow="Testimonials"
            title="Hear From Edmonton-Area Owners"
            description={`Real businesses in ${siteConfig.local.city}, Sherwood Park, and across Alberta.`}
          />
        </AnimatedSection>

        <AnimatedSection className="section-gap" delay={0.08}>
          <Card padding="lg" className="relative overflow-hidden">
            <Quote className="absolute left-6 top-6 h-10 w-10 text-accent/15 md:left-8 md:top-8" aria-hidden />

            <blockquote className="relative px-2 text-center md:px-8">
              <p className="text-lg leading-relaxed text-navy-900 md:text-xl md:leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <footer className="mt-8">
                <cite className="not-italic">
                  <p className="font-display text-base font-semibold text-navy-900">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {testimonial.role}, {testimonial.business}
                  </p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-accent">
                    {testimonial.location}
                  </p>
                </cite>
              </footer>
            </blockquote>

            {testimonials.length > 1 && (
              <div className="mt-10 flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={prev}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white transition-colors hover:bg-slate-50"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrent(i)}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        i === current ? "w-6 bg-accent" : "w-2 bg-border"
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={next}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white transition-colors hover:bg-slate-50"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </div>
            )}
          </Card>
        </AnimatedSection>

        <AnimatedSection className="mt-10 text-center" delay={0.12}>
          <Button href={ctas.primary.href} size="lg" fullWidthMobile>
            {ctas.primary.label}
          </Button>
        </AnimatedSection>
      </Container>
    </Section>
  );
}
