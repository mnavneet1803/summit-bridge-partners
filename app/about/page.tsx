import { createMetadata } from "@/lib/metadata";
import { getTeam } from "@/lib/content";
import { siteConfig, ctas } from "@/lib/constants";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/marketing/CTABand";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Edmonton-based team helping Alberta business owners get more customers. Local contact, plain English, long-term support.",
  path: "/about/",
});

export default function AboutPage() {
  const team = getTeam();

  return (
    <>
      <PageHero
        badge={`📍 ${siteConfig.local.city}, ${siteConfig.local.province}`}
        title="We're on Your Side — Rooted in Edmonton"
        description="SummitBridge exists for Alberta owners who want more calls and bookings, not another confusing tech project. You get a local contact who explains things in plain English."
      >
        <Button href={ctas.primary.href}>{ctas.primary.label}</Button>
      </PageHero>

      <Section>
        <Container>
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <h2 className="font-display text-2xl font-bold text-navy-900 md:text-3xl">
                Who We Help in Edmonton & Alberta
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                If you run a contractor business, clinic, restaurant, brokerage, or any local service in
                Edmonton or the surrounding area — and you&apos;re tired of a website that doesn&apos;t bring in
                work — that&apos;s who we built this for.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                We&apos;re not freelancers juggling fifty projects or an agency that treats Edmonton like
                every other market. We have strong local connections here and stay accessible when you need
                help.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h2 className="font-display text-2xl font-bold text-navy-900 md:text-3xl">
                What Working With Us Feels Like
              </h2>
              <ul className="mt-4 space-y-4">
                {[
                  {
                    title: "One Edmonton contact",
                    text: "Same person from your first call through launch — not passed around a ticket queue.",
                  },
                  {
                    title: "Written quote before work starts",
                    text: "You know the cost, timeline, and what's included before you say yes.",
                  },
                  {
                    title: "We're here after launch",
                    text: "Seasonal updates, new services, busy periods — call us when you need us.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
                    <div>
                      <p className="font-semibold text-navy-900">{item.title}</p>
                      <p className="text-sm text-slate-600">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      <Section variant="muted">
        <Container>
          <AnimatedSection className="text-center">
            <h2 className="font-display text-2xl font-bold text-navy-900 md:text-3xl">
              The People You&apos;ll Actually Talk To
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Real people who know your project — based in Edmonton, serving Alberta.
            </p>
          </AnimatedSection>

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
            {team.map((member, index) => (
              <AnimatedSection key={member.name} delay={index * 0.1}>
                <Card className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-navy-900 font-display text-xl font-bold text-white">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <h3 className="font-display font-semibold text-navy-900">{member.name}</h3>
                  <p className="text-sm font-medium text-accent">{member.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <AnimatedSection className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-navy-900 md:text-3xl">
              Where We Work
            </h2>
            <p className="mt-4 text-slate-600">
              Home base is {siteConfig.local.city}, {siteConfig.local.province}. We serve{" "}
              {siteConfig.serviceAreaExtended}, plus select projects across Alberta and Canada.
            </p>
            <p className="mt-2 text-sm text-slate-500">{siteConfig.businessHours}</p>
            <Button href={ctas.primary.href} className="mt-8">
              {ctas.primary.label}
            </Button>
          </AnimatedSection>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
