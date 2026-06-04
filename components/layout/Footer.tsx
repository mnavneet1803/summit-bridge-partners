import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig, footerLinks, ctas } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { CTAGroup } from "@/components/ui/CTAGroup";

export function Footer() {
  return (
    <footer className="bg-navy-950 pb-28 text-slate-400 lg:pb-12">
      <Container>
        <div className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] px-6 py-10 text-center md:px-12 md:py-14">
          <p className="text-eyebrow text-accent">Edmonton · Alberta</p>
          <p className="mt-3 font-display text-xl font-semibold text-white md:text-2xl">
            Ready for more customers and less hassle?
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Book a free call with our {siteConfig.local.city} team — or pick up the phone.{" "}
            {siteConfig.responseTime}.
          </p>
          <div className="mt-8">
            <CTAGroup
              primaryHref={ctas.primary.href}
              primaryLabel={ctas.primary.label}
              phoneHref={siteConfig.phoneHref}
              phoneLabel={`Call ${siteConfig.phone}`}
              className="mx-auto justify-center [&_a:first-child]:btn-primary-glow"
            />
          </div>
        </div>

        <div className="grid gap-12 border-b border-white/10 py-16 md:grid-cols-2 lg:grid-cols-5 lg:gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="font-display text-xl font-bold text-white">
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{siteConfig.description}</p>
            <div className="mt-7 space-y-3.5">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-3 text-sm transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <Phone className="h-4 w-4 text-accent" aria-hidden />
                </span>
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-sm transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <Mail className="h-4 w-4 text-accent" aria-hidden />
                </span>
                {siteConfig.email}
              </a>
              <p className="flex items-center gap-3 text-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden />
                </span>
                {siteConfig.local.city}, {siteConfig.local.provinceAbbr} · {siteConfig.serviceArea}
              </p>
              <p className="flex items-center gap-3 text-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5">
                  <Clock className="h-4 w-4 text-accent" aria-hidden />
                </span>
                {siteConfig.businessHours}
              </p>
            </div>
          </div>

          {[
            { title: "Company", links: footerLinks.company },
            { title: "How We Help", links: footerLinks.services },
            { title: "Industries", links: footerLinks.industries },
          ].map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-eyebrow text-slate-500">{group.title}</h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
          <p className="text-sm">
            © {new Date().getFullYear()} {siteConfig.name}. Proudly {siteConfig.local.city},{" "}
            {siteConfig.local.provinceAbbr}.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
