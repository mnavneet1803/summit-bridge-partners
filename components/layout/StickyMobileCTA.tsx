"use client";

import { useEffect, useState } from "react";
import { Phone, Calendar } from "lucide-react";
import { ctas, siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-white/95 p-3 shadow-[0_-8px_32px_rgba(11,18,32,0.08)] backdrop-blur-lg lg:hidden">
      <p className="mb-2.5 text-center text-[0.6875rem] font-medium uppercase tracking-wider text-slate-500">
        Free call · {siteConfig.local.city} team
      </p>
      <div className="flex gap-2.5">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[var(--radius-button)] border-2 border-navy-900/10 bg-slate-50 text-sm font-semibold text-navy-900 active:scale-[0.98]"
        >
          <Phone className="h-4 w-4" aria-hidden />
          Call
        </a>
        <Button href={ctas.primary.href} size="md" className="min-h-12 flex-[1.4]">
          <Calendar className="h-4 w-4" aria-hidden />
          Free Call
        </Button>
      </div>
    </div>
  );
}
