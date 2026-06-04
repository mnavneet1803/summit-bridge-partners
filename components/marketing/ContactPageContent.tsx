"use client";

import { useSearchParams } from "next/navigation";
import { Phone, Mail, Clock, CheckCircle } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactPageContent() {
  const searchParams = useSearchParams();
  const intent = searchParams.get("intent") === "review" ? "review" : "consultation";

  const formTitle =
    intent === "review" ? "Get Your Free Website Review" : "Book Your Free Consultation";

  return (
    <>
      <PageHero
        badge={`Free · No pressure · ${siteConfig.local.city} team`}
        title="Let's Have a Real Conversation"
        description="Tell us what's frustrating you — too few calls, an old website, no-shows, whatever it is. We'll reply within one business day, usually sooner."
      >
        <Button href={siteConfig.phoneHref} variant="secondary" fullWidthMobile>
          <Phone className="h-4 w-4" aria-hidden />
          Prefer to call? {siteConfig.phone}
        </Button>
      </PageHero>

      <Section spacing="compact">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-2">
              <h2 className="text-heading-md font-bold text-navy-900">Reach Us Directly</h2>

              <div className="mt-6 space-y-4">
                <a
                  href={siteConfig.phoneHref}
                  className="surface-card-interactive flex items-center gap-4 p-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light ring-1 ring-accent/10">
                    <Phone className="h-5 w-5 text-accent" aria-hidden />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-navy-900">{siteConfig.phone}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{siteConfig.businessHours}</p>
                  </div>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 px-1 text-slate-600 transition-colors hover:text-navy-900"
                >
                  <Mail className="h-5 w-5 text-accent" aria-hidden />
                  {siteConfig.email}
                </a>
                <p className="flex items-center gap-3 px-1 text-sm text-slate-600">
                  <Clock className="h-5 w-5 text-accent" aria-hidden />
                  {siteConfig.responseTime}
                </p>
              </div>

              <Card variant="muted" className="mt-8" padding="default">
                <h3 className="font-display font-semibold text-navy-900">What happens next</h3>
                <ol className="mt-5 space-y-4">
                  {[
                    "We read your message — usually the same day",
                    "We book a relaxed 30-minute call at a time that works for you",
                    "You get honest ideas, even if we're not the right fit",
                    "If it's a match, you get a written quote before anything starts",
                  ].map((step) => (
                    <li key={step} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden />
                      {step}
                    </li>
                  ))}
                </ol>
              </Card>

              <p className="mt-6 rounded-xl bg-accent-light px-4 py-3.5 text-sm font-medium text-navy-900 ring-1 ring-accent/10">
                📍 Based in {siteConfig.local.city}, {siteConfig.local.provinceAbbr}. Serving {siteConfig.serviceAreaExtended}.
              </p>
            </div>

            <div className="lg:col-span-3">
              <Card padding="lg" className="lg:sticky lg:top-28">
                <h2 className="text-heading-md font-bold text-navy-900">{formTitle}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-[0.9375rem]">
                  {intent === "review"
                    ? "Send your details and we'll review your current site — what's working, what's costing you customers, and what we'd fix first."
                    : "A few details so we know your business before the call. Takes about two minutes."}
                </p>
                <div className="mt-8">
                  <ContactForm defaultIntent={intent} />
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
