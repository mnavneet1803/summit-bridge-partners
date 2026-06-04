import { ctas, siteConfig } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { CTAGroup } from "@/components/ui/CTAGroup";

type CTABandProps = {
  title?: string;
  description?: string;
};

export function CTABand({
  title = "Let's Talk About Your Edmonton Business",
  description = "Book a free 30-minute call with our Edmonton team. Tell us what's not working — we'll give you honest advice, whether you hire us or not.",
}: CTABandProps) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <AnimatedSection>
          <div className="gradient-cta relative overflow-hidden rounded-[1.75rem] border border-white/10 px-6 py-14 text-center shadow-[var(--shadow-glow)] sm:px-12 md:py-20 md:px-16">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-white/5 blur-3xl"
              aria-hidden
            />

            <p className="relative text-eyebrow text-accent">
              📍 {siteConfig.local.city}, {siteConfig.local.province} · {siteConfig.businessHours}
            </p>

            <h2 className="relative mt-4 text-heading-lg font-bold text-white text-balance">
              {title}
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-body-lg text-slate-300 text-pretty">
              {description}
            </p>

            <div className="relative mt-10">
              <CTAGroup
                primaryHref={ctas.primary.href}
                primaryLabel={ctas.primary.label}
                phoneHref={siteConfig.phoneHref}
                phoneLabel={`Call ${siteConfig.phone}`}
                className="mx-auto justify-center"
              />
            </div>

            <p className="relative mt-6 text-sm text-slate-400">
              Free call · No obligation · Serving {siteConfig.serviceArea}
            </p>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
