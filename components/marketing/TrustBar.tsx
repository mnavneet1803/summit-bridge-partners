import { getTrustItems } from "@/lib/content";
import { siteConfig } from "@/lib/constants";
import { DynamicIcon } from "@/components/icons";
import { Container } from "@/components/ui/Container";

export function TrustBar() {
  const items = getTrustItems();

  return (
    <div className="border-y border-border/80 bg-white py-12 md:py-14">
      <Container>
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {items.map((item) => (
            <li key={item.label} className="flex gap-4 lg:flex-col lg:gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-light ring-1 ring-accent/10">
                <DynamicIcon name={item.icon} className="h-[1.125rem] w-[1.125rem] text-accent" />
              </div>
              <div>
                <span className="font-display text-sm font-semibold leading-snug text-navy-900">
                  {item.label}
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-sm text-slate-500">
          Questions before booking?{" "}
          <a
            href={siteConfig.phoneHref}
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            Call us at {siteConfig.phone}
          </a>
        </p>
      </Container>
    </div>
  );
}
