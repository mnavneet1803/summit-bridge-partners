import { siteConfig, ctas } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function LocalProofBar() {
  return (
    <section className="border-y border-white/10 bg-navy-950 py-8 text-white md:py-10">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="text-center lg:max-w-md lg:text-left">
            <p className="text-eyebrow text-accent">Edmonton & Alberta</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Contractors, clinics, restaurants, brokers & more — across {siteConfig.serviceArea}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 lg:flex-1 lg:justify-center">
            {siteConfig.edmontonAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300"
              >
                {area}
              </span>
            ))}
          </div>

          <Button
            href={ctas.primary.href}
            variant="white"
            size="sm"
            className="mx-auto shrink-0 lg:mx-0"
            fullWidthMobile
          >
            Talk to Our Edmonton Team
          </Button>
        </div>
      </Container>
    </section>
  );
}
