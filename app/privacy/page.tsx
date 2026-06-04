import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/constants";
import { PageHero } from "@/components/marketing/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}.`,
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" description={`Last updated: June 2026`} />
      <Section>
        <Container size="narrow">
          <div className="space-y-6 text-slate-600 leading-relaxed">
            <p>
              {siteConfig.name} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy. This
              policy explains how we collect, use, and protect your personal information when you visit our
              website or contact us.
            </p>
            <h2 className="font-display text-xl font-semibold text-navy-900">Information We Collect</h2>
            <p>
              When you fill out our contact form, we collect your name, email address, phone number, business
              type, and message. We may also collect standard analytics data such as pages visited and browser
              type.
            </p>
            <h2 className="font-display text-xl font-semibold text-navy-900">How We Use Your Information</h2>
            <p>
              We use your information to respond to inquiries, schedule consultations, and provide our services.
              We do not sell or share your personal information with third parties for marketing purposes.
            </p>
            <h2 className="font-display text-xl font-semibold text-navy-900">Contact</h2>
            <p>
              Questions about this policy? Email us at{" "}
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
