import { MapPin, Clock, ShieldCheck } from "lucide-react";
import { siteConfig, ctas, trustStats } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { CTAGroup } from "@/components/ui/CTAGroup";

export function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 lg:pt-44 lg:pb-32">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="mb-8 shadow-xs">
            📍 Edmonton, Alberta · {siteConfig.serviceAreaExtended}
          </Badge>

          <h1 className="text-display-xl font-bold text-navy-900 text-balance">
            More Customers for Your Edmonton Business. A Partner You Can Actually Reach.
          </h1>

          <p className="text-lead mx-auto mt-7 text-pretty">
            We help Edmonton and area owners get more calls, bookings, and Google visibility — with
            strong local connections and support that understands Alberta business.
          </p>

          <div className="mt-11">
            <CTAGroup
              primaryHref={ctas.primary.href}
              primaryLabel={ctas.primary.label}
              phoneHref={siteConfig.phoneHref}
              phoneLabel={siteConfig.phone}
              className="mx-auto justify-center"
            />
          </div>

          <p className="mt-5 text-sm text-slate-500">
            Or{" "}
            <a
              href={ctas.secondary.href}
              className="font-semibold text-accent underline-offset-4 hover:underline"
            >
              request a free website review
            </a>{" "}
            — no strings attached.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {trustStats.map((stat) => (
              <div key={stat.label} className="surface-stat px-5 py-5 text-center">
                <p className="font-display text-2xl font-bold tracking-tight text-navy-900">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-2">
            {[
              { icon: MapPin, text: `${siteConfig.local.city} team · ${siteConfig.businessHours}` },
              { icon: Clock, text: siteConfig.responseTime },
              { icon: ShieldCheck, text: "Free call · No obligation" },
            ].map(({ icon: Icon, text }) => (
              <span key={text} className="flex items-center gap-2 text-sm text-slate-500">
                <Icon className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                {text}
              </span>
            ))}
          </div>
        </div>
      </Container>

      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/[0.06] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-navy-900/[0.03] blur-3xl"
        aria-hidden
      />
    </section>
  );
}
