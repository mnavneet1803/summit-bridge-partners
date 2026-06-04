import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/constants";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

export const metadata = createMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.name}.`,
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Service" description={`Last updated: June 2026`} />
      <Section>
        <Container size="narrow">
          <div className="space-y-6 text-slate-600 leading-relaxed">
            <p>
              By using the {siteConfig.name} website and services, you agree to these terms. Please read them
              carefully.
            </p>
            <h2 className="font-display text-xl font-semibold text-navy-900">Services</h2>
            <p>
              We provide website development, digital marketing, automation, and related business growth
              services to Edmonton, Alberta, and select Canadian businesses. Specific deliverables, timelines, and pricing are outlined in
              individual project proposals.
            </p>
            <h2 className="font-display text-xl font-semibold text-navy-900">Consultations</h2>
            <p>
              Free consultations are provided without obligation. Recommendations shared during consultations
              are general guidance and may differ from formal project proposals.
            </p>
            <h2 className="font-display text-xl font-semibold text-navy-900">Contact</h2>
            <p>
              Questions about these terms? Email us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-accent hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
